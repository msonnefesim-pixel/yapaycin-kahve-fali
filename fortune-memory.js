(function(){
'use strict';
const KEY='yapaycin-fal-memory-v1',LIMIT=20;
function readHistory(){try{const v=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(v)?v:[];}catch{return [];}}
function distance(a,b){if(typeof a!=='string'||typeof b!=='string'||a.length!==16||b.length!==16)return 64;let bits=0;for(let i=0;i<16;i++){let x=parseInt(a[i],16)^parseInt(b[i],16);while(x){bits+=x&1;x>>=1;}}return bits;}
async function fingerprint(file){let bitmap;try{bitmap=await createImageBitmap(file);const canvas=document.createElement('canvas');canvas.width=9;canvas.height=8;const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(bitmap,0,0,9,8);const data=ctx.getImageData(0,0,9,8).data,gray=[];for(let i=0;i<72;i++){const p=i*4;gray.push(.299*data[p]+.587*data[p+1]+.114*data[p+2]);}let hash='';for(let y=0;y<8;y++)for(let x=0;x<8;x++)hash+=gray[y*9+x]>gray[y*9+x+1]?'1':'0';let hex='';for(let i=0;i<64;i+=4)hex+=parseInt(hash.slice(i,i+4),2).toString(16);return hex;}finally{if(bitmap&&bitmap.close)bitmap.close();}}
async function fingerprintFiles(files){return Promise.all(Array.from(files).map(fingerprint));}
function findRepeat(fingerprints){const current=Array.from(fingerprints||[]);if(current.length<3)return null;let best=null,bestMatches=0;for(const item of readHistory()){if(!Array.isArray(item.fingerprints))continue;const old=item.fingerprints,used=new Set();let matches=0;for(const hash of current){let candidate=-1,score=65;for(let i=0;i<old.length;i++){if(used.has(i))continue;const d=distance(hash,old[i]);if(d<score){score=d;candidate=i;}}if(candidate>=0&&score<=7){used.add(candidate);matches++;}}if(matches>=Math.min(3,current.length,old.length)&&matches>bestMatches){bestMatches=matches;best=item;}}return best;}
function save(fingerprints,reading){const history=readHistory();history.unshift({id:Date.now().toString(36),createdAt:new Date().toISOString(),fingerprints:Array.from(fingerprints||[]),reading:String(reading?.reading||'').slice(0,9000),sections:reading?.sections||null,details:String(reading?.details||'').slice(0,4000)});try{localStorage.setItem(KEY,JSON.stringify(history.slice(0,LIMIT)));return true;}catch{try{localStorage.setItem(KEY,JSON.stringify(history.slice(0,5)));return true;}catch{return false;}}}
function dateLabel(item){try{return new Date(item.createdAt).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});}catch{return 'önceki bir tarihte';}}

async function analyzeTelve(file,imageIndex){
 let bitmap;
 try{
  bitmap=await createImageBitmap(file);
  const size=96,canvas=document.createElement('canvas');canvas.width=size;canvas.height=size;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(bitmap,0,0,size,size);
  const pixels=ctx.getImageData(0,0,size,size).data,gray=new Float32Array(size*size),hist=new Uint32Array(256);
  let sum=0,sum2=0;
  for(let p=0;p<size*size;p++){const k=p*4,l=.299*pixels[k]+.587*pixels[k+1]+.114*pixels[k+2];gray[p]=l;hist[Math.max(0,Math.min(255,Math.round(l)))]++;sum+=l;sum2+=l*l;}
  const mean=sum/(size*size),std=Math.sqrt(Math.max(0,sum2/(size*size)-mean*mean));
  const threshold=Math.max(58,Math.min(142,mean-std*.28));
  const seen=new Uint8Array(size*size),components=[];
  for(let start=0;start<gray.length;start++){
   if(seen[start]||gray[start]>threshold)continue;
   const queue=[start];seen[start]=1;let head=0,minX=size,minY=size,maxX=0,maxY=0,total=0,sx=0,sy=0;
   while(head<queue.length){
    const at=queue[head++],x=at%size,y=Math.floor(at/size);total++;sx+=x;sy+=y;
    if(x<minX)minX=x;if(x>maxX)maxX=x;if(y<minY)minY=y;if(y>maxY)maxY=y;
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
     if(!dx&&!dy)continue;const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=size||ny>=size)continue;
     const ni=ny*size+nx;if(!seen[ni]&&gray[ni]<=threshold){seen[ni]=1;queue.push(ni);}
    }
   }
   if(total>=9&&total<=Math.floor(size*size*.24)){
    const w=maxX-minX+1,h=maxY-minY+1,ratio=Math.max(w,h)/Math.max(1,Math.min(w,h));
    components.push({total,minX,minY,maxX,maxY,w,h,ratio,cx:sx/total,cy:sy/total});
   }
  }
  components.sort((a,b)=>b.total-a.total);
  const selected=components.slice(0,2),marks=selected.map((c,n)=>{
   const zoneX=c.cx<size*.34?'sol tarafında':c.cx>size*.66?'sağ tarafında':'orta bölümünde';
   const zoneY=c.cy<size*.34?'üst kısımda':c.cy>size*.66?'alt kısımda':'orta seviyede';
   const label=c.ratio>2.35?'Çizgisel telve izi':c.total>95?'Yoğun telve kümesi':'Küçük telve kümesi';
   return {imageIndex,x:Math.round(c.cx/(size-1)*1000),y:Math.round(c.cy/(size-1)*1000),label,description:'Fincan görüntüsünün '+zoneY+' '+zoneX+' görünen, yaklaşık '+Math.round(c.total)+' piksellik koyu telve alanı.'};
  });
  return {dark:gray.filter(v=>v<105).length/(size*size),contrast:std,marks,components:components.length};
 }finally{if(bitmap&&bitmap.close)bitmap.close();}
}
async function makeOfflineReading(files,fingerprints){
 const metrics=[],annotations=[];
 for(let i=0;i<Array.from(files).length;i++){
  const result=await analyzeTelve(files[i],i);metrics.push(result);annotations.push(...result.marks);
 }
 const avg=metrics.reduce((s,m)=>s+m.dark,0)/Math.max(1,metrics.length);
 const spread=metrics.reduce((s,m)=>s+m.contrast,0)/Math.max(1,metrics.length);
 const pools={
  past:['Geride kalan dönemde bir konuyu kendi içinde tartıp biçmişsin. Her şeyi hemen çözmek yerine zamana bırakman sana iyi gelmiş olabilir.','Geçmişte yarım kalmış bir konuşma ya da ertelenmiş bir karar zihninde yer etmiş. Artık ona bugünkü gözünle bakma zamanı yaklaşıyor.','Son dönemde enerjini birden fazla konuya bölmüş olabilirsin. Önceliklerini sadeleştirmek seni yeniden rahatlatacak.','Bir süredir beklediğin bir gelişme istediğin hızda ilerlememiş. Bu bekleyiş sana neyi gerçekten istediğini göstermiş olabilir.','Yakın geçmişte çevrendeki birinin desteği ya da küçük bir jesti moralini yükseltmiş.'],
  present:['Şu sıralar önünde birkaç seçenek var gibi. Acele karar vermeden, içine en çok sinen yolu seçmek iyi gelebilir.','Bugünün ana teması denge: başkalarının beklentileriyle kendi ihtiyaçlarını aynı terazide tutmaya çalışıyorsun.','Aklını meşgul eden bir meselede küçük ama somut bir adım atma zamanı. Büyük değişim bazen böyle başlar.','İletişim ve açıklık öne çıkıyor. İçinde tuttuğun bir düşünceyi sakin bir dille paylaşmak rahatlatıcı olabilir.','Kendine ayıracağın kısa bir mola, düşüncelerini toparlamana yardımcı olabilir.'],
  future:['Önümüzdeki dönemde bir haberleşme veya görüşme için fırsat doğabilir. Sonucu zorlamadan, açık fikirle yaklaş.','Yakın zamanda küçük bir plan değişikliği gündeme gelebilir. Esnek kalman beklenmedik bir kolaylık sağlayabilir.','Önündeki günlerde bir konuyu netleştirme ihtimali var. Karar verirken tutarlı davranışlara da bak.','Yeni bir başlangıç için ufak bir hazırlık yapman gerekebilir. Adım adım ilerlemek daha sağlam hissettirecek.','Sosyal çevrenden gelecek bir davet ya da sohbet moralini tazeleyebilir.'],
  love:['Aşk ve ilişkilerde açık iletişim öne çıkıyor. Beklentini sakin ve net biçimde anlatmak yanlış anlaşılmaları azaltabilir.','Kalbini yoran bir konuda kendine karşı dürüst olma zamanı. Sana huzur veren bağları beslemek önemli.','Bir ilişkide küçük bir ilgi veya samimi bir konuşma aradaki sıcaklığı artırabilir. Tutarlı davranışlara dikkat et.'],
  work:['İş ve para tarafında planlı hareket etmek öne çıkıyor. Küçük bir düzenleme bile kontrol hissini artırabilir.','Bir sorumluluğu paylaşmak veya yardım istemek işleri kolaylaştırabilir. Her şeyi tek başına üstlenmek zorunda değilsin.','Harcamalarda öncelik belirlemek ve acele kararları ertelemek daha rahat hissettirebilir.']
 };
 const hash=(fingerprints||[]).join('').split('').reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,7);
 const pick=(key,offset=0)=>pools[key][(hash+offset+Math.floor(avg*100)+Math.floor(spread))%pools[key].length];
 const sections={past:pick('past'),present:pick('present',3),future:pick('future',7)};
 const shapeSummary=annotations.length
  ?'Fotoğraflarda '+annotations.length+' belirgin koyu telve alanı seçildi. İşaretler fotoğraf üzerinde gösterildi; bunlar kuş, kalp gibi sembol tanıma sonucu değildir, yalnızca görüntüdeki telve kümelerinin konum ve biçim tarifidir.'
  :'Fotoğraflarda eşikleme ve alan analiziyle güvenilir biçimde ayrılabilecek belirgin bir telve kümesi bulunamadı. Bu nedenle sembol varmış gibi işaretleme yapılmadı.';
 const details='Yerel görüntü incelemesi\\n'+shapeSummary+'\\n\\nGenel yorum\\n'+(avg>.24?'Görüntülerde koyu alanlar görece yoğun. Bu, zihnini meşgul eden konuları ağır ağır sadeleştirme temasıyla yorumlanabilir.':'Görüntülerde koyu alanlar daha dağınık. Bu, seçenekleri sakinlikle değerlendirme ve küçük adımlara odaklanma temasıyla yorumlanabilir.')+'\\n\\nAşk ve ilişkiler\\n'+pick('love',11)+'\\n\\nİş ve para\\n'+pick('work',17)+'\\n\\nYakın dönem\\n'+sections.future;
 const reading='GEÇMİŞ\\n'+sections.past+'\\n\\nŞİMDİ\\n'+sections.present+'\\n\\nGELECEK\\n'+sections.future+'\\n\\n'+details;
 return {reading,sections,details,annotations:annotations.slice(0,6),annotationStatus:'offline',offline:true,metrics:{darkness:avg,contrast:spread,detectedAreas:annotations.length}};
}

window.YaPaYCiNFalMemory={fingerprintFiles,findRepeat,save,dateLabel,makeOfflineReading};
})();