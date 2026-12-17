(function(){
'use strict';
const KEY='yapaycin-fal-memory-v1',LIMIT=20;
function readHistory(){try{const v=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(v)?v:[];}catch{return [];}}
function distance(a,b){if(typeof a!=='string'||typeof b!=='string'||a.length!==16||b.length!==16)return 64;let bits=0;for(let i=0;i<16;i++){let x=parseInt(a[i],16)^parseInt(b[i],16);while(x){bits+=x&1;x>>=1;}}return bits;}
async function fingerprint(file){let bitmap;try{bitmap=await createImageBitmap(file);const canvas=document.createElement('canvas');canvas.width=9;canvas.height=8;const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(bitmap,0,0,9,8);const data=ctx.getImageData(0,0,9,8).data,gray=[];for(let i=0;i<72;i++){const p=i*4;gray.push(.299*data[p]+.587*data[p+1]+.114*data[p+2]);}let hash='';for(let y=0;y<8;y++)for(let x=0;x<8;x++)hash+=gray[y*9+x]>gray[y*9+x+1]?'1':'0';let hex='';for(let i=0;i<64;i+=4)hex+=parseInt(hash.slice(i,i+4),2).toString(16);return hex;}finally{if(bitmap&&bitmap.close)bitmap.close();}}
async function fingerprintFiles(files){return Promise.all(Array.from(files).map(fingerprint));}
function findRepeat(fingerprints){const current=Array.from(fingerprints||[]);if(current.length<3)return null;let best=null,bestMatches=0;for(const item of readHistory()){if(!Array.isArray(item.fingerprints))continue;const old=item.fingerprints,used=new Set();let matches=0;for(const hash of current){let candidate=-1,score=65;for(let i=0;i<old.length;i++){if(used.has(i))continue;const d=distance(hash,old[i]);if(d<score){score=d;candidate=i;}}if(candidate>=0&&score<=7){used.add(candidate);matches++;}}if(matches>=Math.min(3,current.length,old.length)&&matches>bestMatches){bestMatches=matches;best=item;}}return best;}
function save(fingerprints,reading,kind="standard"){const history=readHistory();history.unshift({id:Date.now().toString(36),kind:kind==="personal"?"personal":"standard",createdAt:new Date().toISOString(),fingerprints:Array.from(fingerprints||[]),reading:String(reading?.reading||'').slice(0,9000),sections:reading?.sections||null,details:String(reading?.details||'').slice(0,4000),language:reading?.language==="en"?"en":"tr"});const retained=[...history.filter(item=>item.kind==="personal").slice(0,LIMIT),...history.filter(item=>item.kind!=="personal").slice(0,LIMIT)].sort((a,b)=>String(b.createdAt||"").localeCompare(String(a.createdAt||"")));try{localStorage.setItem(KEY,JSON.stringify(retained));return true;}catch{try{localStorage.setItem(KEY,JSON.stringify(retained.slice(0,10)));return true;}catch{return false;}}}
function dateLabel(item,language){try{return new Date(item.createdAt).toLocaleString(language==="en"?"en-US":"tr-TR",{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',hour12:false});}catch{return 'önceki bir tarihte';}}

async function analyzeTelve(file,imageIndex,surfaceType="cup"){
 const surfaceName=surfaceType==="plate"?"Tabak":"Fincan";
 let bitmap;
 try{
  bitmap=await createImageBitmap(file);
  const size=96,canvas=document.createElement('canvas');canvas.width=size;canvas.height=size;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.fillStyle='#fff';ctx.fillRect(0,0,size,size);const scale=Math.min(size/bitmap.width,size/bitmap.height),drawWidth=bitmap.width*scale,drawHeight=bitmap.height*scale;ctx.drawImage(bitmap,(size-drawWidth)/2,(size-drawHeight)/2,drawWidth,drawHeight);
  const pixels=ctx.getImageData(0,0,size,size).data,gray=new Float32Array(size*size),hist=new Uint32Array(256);
  let sum=0,sum2=0;
  for(let p=0;p<size*size;p++){const k=p*4,l=.299*pixels[k]+.587*pixels[k+1]+.114*pixels[k+2];gray[p]=l;hist[Math.max(0,Math.min(255,Math.round(l)))]++;sum+=l;sum2+=l*l;}
  const mean=sum/(size*size),std=Math.sqrt(Math.max(0,sum2/(size*size)-mean*mean));
  const threshold=Math.max(58,Math.min(142,mean-std*.28));
  const seen=new Uint8Array(size*size),components=[];
  for(let start=0;start<gray.length;start++){
   if(seen[start]||gray[start]>threshold)continue;
   const queue=[start];seen[start]=1;let head=0,minX=size,minY=size,maxX=0,maxY=0,total=0,sx=0,sy=0,perimeter=0;
   while(head<queue.length){
    const at=queue[head++],x=at%size,y=Math.floor(at/size);total++;sx+=x;sy+=y;
    if(x<minX)minX=x;if(x>maxX)maxX=x;if(y<minY)minY=y;if(y>maxY)maxY=y;
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
     const nx=x+dx,ny=y+dy;
     if(nx<0||ny<0||nx>=size||ny>=size||gray[ny*size+nx]>threshold)perimeter++;
    }
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
     if(!dx&&!dy)continue;const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=size||ny>=size)continue;
     const ni=ny*size+nx;if(!seen[ni]&&gray[ni]<=threshold){seen[ni]=1;queue.push(ni);}
    }
   }
   if(total>=9&&total<=Math.floor(size*size*.24)){
    const w=maxX-minX+1,h=maxY-minY+1,ratio=Math.max(w,h)/Math.max(1,Math.min(w,h));
    const fill=total/(w*h),circularity=(4*Math.PI*total)/(perimeter*perimeter);
    components.push({total,minX,minY,maxX,maxY,w,h,ratio,fill,circularity,perimeter,cx:sx/total,cy:sy/total});
   }
  }
  components.sort((a,b)=>b.total-a.total);
  const selected=components.slice(0,3),marks=selected.map((c,n)=>{
   const zoneX=c.cx<size*.34?'sol tarafında':c.cx>size*.66?'sağ tarafında':'orta bölümünde';
   const zoneY=c.cy<size*.34?'üst kısımda':c.cy>size*.66?'alt kısımda':'orta seviyede';
   let label,meaning,confidence;
   if(c.ratio>=2.5){label='Yol/çizgi benzeri iz';meaning='Fal geleneğinde yol ve ilerleyiş çağrışımıyla okunabilir';confidence=Math.min(.92,.58+c.ratio*.07);}
   else if(c.circularity>=.34&&c.fill>=.48){label='Yuvarlak telve kümesi';meaning='Bir araya gelme veya tamamlanma çağrışımı taşıyabilir';confidence=Math.min(.88,.55+c.circularity*.35);}
   else if(c.fill<.38||c.circularity<.16){label='Düzensiz birleşik şekil';meaning='Birden fazla konunun iç içe geçmesi çağrışımıyla yorumlanabilir';confidence=.58;}
   else{label='Yoğun telve biçimi';meaning='Belirgin bir sembole benzetmek için yeterli şekil özelliği yok';confidence=.5;}
   return {imageIndex,x:Math.round(c.cx/(size-1)*1000),y:Math.round(c.cy/(size-1)*1000),label,confidence,description:surfaceName+' görüntüsünün '+zoneY+' '+zoneX+' görünen telve alanı. '+meaning+'. Bu, geometrik benzerliktir; kesin sembol tanısı değildir.'};
  });
  return {dark:gray.filter(v=>v<105).length/(size*size),contrast:std,marks,components:components.length};
 }finally{if(bitmap&&bitmap.close)bitmap.close();}
}
async function makeOfflineReading(files,fingerprints,photoTypes=[]){
 const metrics=[],annotations=[];
 for(let i=0;i<Array.from(files).length;i++){
  const result=await analyzeTelve(files[i],i,photoTypes[i]||"cup");
  metrics.push(result);
  annotations.push(...result.marks);
 }
 const cupMetrics=metrics.filter((m,i)=>(photoTypes[i]||"cup")==="cup");
 const plateMetrics=metrics.filter((m,i)=>(photoTypes[i]||"cup")==="plate");
 const cupAnnotations=annotations.filter(m=>(photoTypes[m.imageIndex]||"cup")==="cup");
 const plateAnnotations=annotations.filter(m=>(photoTypes[m.imageIndex]||"cup")==="plate");
 const count=Math.max(1,cupMetrics.length||metrics.length);
 const sourceMetrics=cupMetrics.length?cupMetrics:metrics;
 const avg=sourceMetrics.reduce((s,m)=>s+m.dark,0)/Math.max(1,sourceMetrics.length);
 const spread=sourceMetrics.reduce((s,m)=>s+m.contrast,0)/Math.max(1,sourceMetrics.length);
 const totalMarks=cupAnnotations.length;
 const elongated=cupAnnotations.filter(m=>m.label==='Yol/çizgi benzeri iz').length;
 const rounded=cupAnnotations.filter(m=>m.label==='Yuvarlak telve kümesi').length;
 const irregular=cupAnnotations.filter(m=>m.label==='Düzensiz birleşik şekil').length;
 const plateSummary=plateMetrics.length?'Tabak incelemesi: '+plateMetrics.length+' tabak fotoğrafında '+plateAnnotations.length+' telve alanı ayrıştırıldı. Bu alanlar fincan sembollerinden ayrı tutuldu.':'Tabak fotoğrafı işaretlenmedi; tabak yorumu eklenmedi.';
 const hash=(fingerprints||[]).join('').split('').reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,7);
 const pick=(items,offset=0)=>items[(hash+offset)%items.length];
 const positions=annotations.map(m=>m.description);
 const shapeText=totalMarks
  ? 'Yüklenen '+metrics.length+' fotoğrafın birlikte incelenmesinde '+totalMarks+' telve alanı ayrıştırıldı. Bunların '+elongated+' tanesi uzun/çizgisel, '+rounded+' tanesi yuvarlağa yakın, '+irregular+' tanesi düzensiz kümeler olarak sınıflandı. Bu sınıflama gerçek bir kuş, kalp veya insan silueti tanıdığı anlamına gelmez.'
  : 'Fotoğraflarda arka plan ve fincan gölgesinden güvenle ayrılabilecek telve alanı bulunamadı. Bu yüzden belirli bir sembol gördüğümü iddia etmiyorum.';
 const dominant=elongated>rounded&&elongated>irregular?'çizgisel izler':rounded>irregular?'yuvarlak kümeler':irregular?'düzensiz kümeler':'dağınık telve dokusu';
 const photoRows=metrics.map((m,i)=>{
  const labels=m.marks.map(x=>x.label);
  const photoDominant=labels.length
   ? (labels.filter(x=>x==='Yol/çizgi benzeri iz').length>=labels.filter(x=>x==='Yuvarlak telve kümesi').length&&labels.filter(x=>x==='Yol/çizgi benzeri iz').length>=labels.filter(x=>x==='Düzensiz birleşik şekil').length?'çizgisel izler'
    :labels.filter(x=>x==='Yuvarlak telve kümesi').length>=labels.filter(x=>x==='Düzensiz birleşik şekil').length?'yuvarlak kümeler':'düzensiz kümeler')
   :'belirgin ayrışan telve alanı yok';
  const tone=m.dark>.30?'koyu':m.dark>.16?'orta yoğunlukta':'daha açık';
  return (i+1)+'. fotoğraf ('+((photoTypes[i]||"cup")==="plate"?'tabak':'fincan')+'): '+tone+' telve dokusu, '+m.marks.length+' ayrıştırılmış alan; baskın görünüm '+photoDominant+'.';
 });
 const darkValues=metrics.map(m=>m.dark);
 const darkRange=Math.max(...darkValues)-Math.min(...darkValues);
 const markCounts=metrics.map(m=>m.marks.length);
 const markRange=Math.max(...markCounts)-Math.min(...markCounts);
 const photoComparison=metrics.length>1
  ? (darkRange<.045&&markRange===0
    ? 'Fotoğraflar arasında telve yoğunluğu ve ayrıştırılan alan sayısı birbirine yakın; farklı açılar benzer bir genel görünüm veriyor.'
    : darkValues[darkValues.length-1]>darkValues[0]+.045
     ? 'Son fotoğraflarda koyu telve oranı ilk fotoğrafa göre daha yüksek. Bu, açı ve ışık farkından da kaynaklanabileceği için tek başına fincanın başka bir bölümünde daha fazla telve olduğu şeklinde kesin yorumlanamaz.'
     : darkValues[darkValues.length-1]<darkValues[0]-.045
      ? 'Son fotoğraflarda koyu telve oranı ilk fotoğrafa göre daha düşük. Işık ve çekim açısı bu farkı etkileyebilir; bu yüzden değişimi temkinli değerlendiriyorum.'
      : 'Fotoğraflar arasında telve kümelerinin sayısı veya biçimi değişiyor. Ayrı görüntüler aynı fincanın farklı açılarını gösterdiğinden bu farkları tek bir bütünün parçaları olarak ele alıyorum.')
  : 'Tek fotoğraf yüklendiği için fotoğraflar arası karşılaştırma yapılamadı.';
 const density=avg>.30?'koyu alanların görece yoğun':avg>.16?'orta düzeyde koyu alan içeren':'daha açık ve dağınık';
 const past=totalMarks
  ? pick([
    'Geçmiş bölümünde öne çıkan tema, fincanın farklı açılarında da iz bırakan '+dominant+'. Fal geleneğinde bu görünüm, bir süredir zihninde taşıdığın konuların izlerinin henüz tamamen silinmediği şeklinde okunabilir.',
    'Fincanın görüntülerinde birden fazla telve kümesi seçiliyor. Bu, geçmişte aynı anda ilgilenmen gereken birkaç başlığın birikmiş olabileceğini düşündüren, sembolik bir anlatım sunuyor.'
   ],0)
  : 'Geçmişe dair belirgin bir şekil seçilemediği için bu bölüm daha genel: geride kalan bir konuyu kendi hızında kapatmaya ve bugünkü ihtiyaçlarına göre yeniden değerlendirmeye odaklanabilirsin.';
 const present=totalMarks
  ? 'Şu an fincanda '+dominant+' dikkat çekiyor. Telve alanlarının '+density+' olması, falın sembolik dilinde önceliklerini sadeleştirme ve enerjini tek bir noktada toplama temasını öne çıkarıyor. '+pick(['Her şeyi aynı anda çözmek yerine bir konuyu netleştirmen iyi gelebilir.','Aklındaki seçenekleri küçük parçalara ayırıp sırayla ele almak rahatlatıcı olabilir.','İçinde tuttuğun bir düşünceyi uygun zamanda açıkça ifade etmek gündeme gelebilir.'],1)
  : 'Şimdiki dönemde net bir sembol dayanağı olmadığı için fincanın genel tonuna bakıyorum. Görüntüler '+density+'; bu da acele etmeden düşüncelerini toparlama ve küçük adımlara yönelme temasıyla yorumlanabilir.';
 const future=elongated
  ? 'Çizgisel izlerin varlığı fal geleneğinde yol, hareket veya bir görüşmeye hazırlanma çağrışımı taşır. Yakın dönemde bir planı netleştirme ya da kısa bir hareketlilik ihtimali üzerine düşünebilirsin; bu kesin bir gelecek haberi değildir.'
  : rounded
   ? 'Yuvarlağa yakın kümeler geleneksel yorumda bir araya gelme, tamamlanma veya bekleyen bir konunun kapanışını çağrıştırır. Önümüzdeki dönemde yarım kalan bir işi toparlamak için fırsat kollayabilirsin.'
   : 'Gelecek bölümünde net bir sembol seçilemedi. Bu nedenle kesin bir olay söylemek yerine, önündeki günlerde planlarını gözden geçirip sana iyi gelen seçeneğe alan açmanı öneren sakin bir yorum bırakıyorum.';
 const love=pick([
  'Aşk ve ilişkiler tarafında küçük işaretlerden büyük sonuçlar çıkarmadan, karşılıklı ve açık iletişime alan aç. Tutarlı davranışlar sözlerden daha çok şey anlatır.',
  'İlişkilerde yakınlık ve kişisel alan dengesini korumak öne çıkıyor. İçinden geçenleri yumuşak ama net biçimde paylaşmak iyi gelebilir.',
  'Kalp konularında acele karar yerine gözlem zamanı. Sana huzur veren bağları besle, belirsizlikleri ise konuşarak netleştir.'
 ],2);
 const work=pick([
  'İş ve para konusunda görünen telve kümelerini kesin bir kazanç işareti saymıyorum. Sembolik tema, dağınık işleri sıraya koymak ve küçük ama somut bir adım atmak.',
  'Sorumlulukları tek başına yüklenmek yerine gerektiğinde destek istemek işleri hafifletebilir. Harcamalarda da önceliklerini belirlemek sana kontrol hissi verir.',
  'İş tarafında bir görüşme veya planı netleştirme düşüncesi öne çıkabilir. Karar verirken sezgini dinle ama somut koşulları da gözden geçir.'
 ],3);
 const evidence=positions.length?positions.map((p,i)=>(i+1)+'. '+p).join('\n'):'Belirgin telve alanı işaretlenmedi.';
 const details='Yerel telve incelemesi\n'+shapeText+'\n'+plateSummary+'\n\nFotoğraf fotoğraf inceleme\n'+photoRows.join('\n')+'\n\nFotoğrafların birlikte karşılaştırması\n'+photoComparison+'\n\nFotoğraflarda seçilen alanlar\n'+evidence+'\n\nGenel yorum\n'+ 'Bu yorum, cihazındaki görüntü işleme motorunun koyu alanları ve geometrik biçimleri ayırmasına dayanıyor. Fotoğraflarda '+dominant+' öne çıktı; bu özellikler geleneksel fal diliyle ihtiyatlı biçimde yorumlandı.'+'\n\nAşk ve ilişkiler\n'+love+'\n\nİş ve para\n'+work+'\n\nYakın dönem\n'+future+'\n\nNot: İnternet bağlantısı olmadığında çalışan yerel yorumdur; gerçek sembol tanıma veya kesin gelecek tahmini değildir.';
 const sections={past,present,future};
 const reading='GEÇMİŞ\n'+past+'\n\nŞİMDİ\n'+present+'\n\nGELECEK\n'+future+'\n\n'+details;
 return {reading,sections,details,annotations:annotations.slice(0,9),annotationStatus:'offline',offline:true,metrics:{darkness:avg,contrast:spread,detectedAreas:totalMarks,plateAreas:plateAnnotations.length,cupPhotos:cupMetrics.length,platePhotos:plateMetrics.length,dominantShape:dominant}};
}

function getHistory(kind){return readHistory().filter(item=>kind==="personal"?item.kind==="personal":kind==="standard"?(item.kind!=="personal"):true).map(item=>({...item}));}
function removeHistory(id){const next=readHistory().filter(item=>item.id!==id);try{localStorage.setItem(KEY,JSON.stringify(next));return true;}catch{return false;}}
window.YaPaYCiNFalMemory={fingerprintFiles,findRepeat,save,dateLabel,getHistory,removeHistory,makeOfflineReading};
})();