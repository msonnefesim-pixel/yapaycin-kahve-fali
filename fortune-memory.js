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

function convexHullArea(points){
 if(points.length<3)return 0;
 const sorted=points.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 const cross=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
 const lower=[],upper=[];
 for(const p of sorted){while(lower.length>=2&&cross(lower[lower.length-2],lower[lower.length-1],p)<=0)lower.pop();lower.push(p);}
 for(let i=sorted.length-1;i>=0;i--){const p=sorted[i];while(upper.length>=2&&cross(upper[upper.length-2],upper[upper.length-1],p)<=0)upper.pop();upper.push(p);}
 lower.pop();upper.pop();const hull=lower.concat(upper);let area=0;
 for(let i=0;i<hull.length;i++){const a=hull[i],b=hull[(i+1)%hull.length];area+=a[0]*b[1]-b[0]*a[1];}
 return Math.abs(area)/2;
}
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
  const integral=new Float64Array((size+1)*(size+1)),integral2=new Float64Array((size+1)*(size+1));
  for(let y=1;y<=size;y++){let row=0,row2=0;for(let x=1;x<=size;x++){const value=gray[(y-1)*size+x-1];row+=value;row2+=value*value;const at=y*(size+1)+x;integral[at]=integral[at-size-1]+row;integral2[at]=integral2[at-size-1]+row2;}}
  const thresholdMap=new Uint8Array(size*size),radius=6;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   const x0=Math.max(0,x-radius),y0=Math.max(0,y-radius),x1=Math.min(size,x+radius+1),y1=Math.min(size,y+radius+1),stride=size+1;
   const count=(x1-x0)*(y1-y0),a=y1*stride+x1,b=y0*stride+x1,c=y1*stride+x0,d=y0*stride+x0;
   const localMean=(integral[a]-integral[b]-integral[c]+integral[d])/count;
   const localVariance=Math.max(0,(integral2[a]-integral2[b]-integral2[c]+integral2[d])/count-localMean*localMean);
   thresholdMap[y*size+x]=Math.max(42,Math.min(165,localMean-Math.max(5,Math.sqrt(localVariance)*.22)));
  }
  const seen=new Uint8Array(size*size),components=[];
  for(let start=0;start<gray.length;start++){
   if(seen[start]||gray[start]>thresholdMap[start])continue;
   const queue=[start];seen[start]=1;let head=0,minX=size,minY=size,maxX=0,maxY=0,total=0,sx=0,sy=0,perimeter=0,sxx=0,syy=0,sxy=0;
   while(head<queue.length){
    const at=queue[head++],x=at%size,y=Math.floor(at/size);total++;sx+=x;sy+=y;sxx+=x*x;syy+=y*y;sxy+=x*y;
    if(x<minX)minX=x;if(x>maxX)maxX=x;if(y<minY)minY=y;if(y>maxY)maxY=y;
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
     const nx=x+dx,ny=y+dy;
     if(nx<0||ny<0||nx>=size||ny>=size||gray[ny*size+nx]>thresholdMap[ny*size+nx])perimeter++;
    }
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
     if(!dx&&!dy)continue;const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=size||ny>=size)continue;
     const ni=ny*size+nx;if(!seen[ni]&&gray[ni]<=thresholdMap[ni]){seen[ni]=1;queue.push(ni);}
    }
   }
   if(total>=9&&total<=Math.floor(size*size*.24)){
    const w=maxX-minX+1,h=maxY-minY+1,ratio=Math.max(w,h)/Math.max(1,Math.min(w,h));
    const fill=total/(w*h),circularity=(4*Math.PI*total)/(perimeter*perimeter);
    const cx=sx/total,cy=sy/total,muXX=sxx/total-cx*cx,muYY=syy/total-cy*cy,muXY=sxy/total-cx*cy;const hullArea=convexHullArea(queue.map(at=>[at%size,Math.floor(at/size)]));const solidity=hullArea>0?Math.min(1,total/hullArea):1;let orientation=(.5*Math.atan2(2*muXY,muXX-muYY)*180/Math.PI)%180;if(orientation<0)orientation+=180;components.push({total,minX,minY,maxX,maxY,w,h,ratio,fill,circularity,perimeter,cx,cy,solidity,orientation});
   }
  }
  components.sort((a,b)=>b.total-a.total);
  const selected=components.slice(0,3),marks=selected.map((c,n)=>{
   const zoneX=c.cx<size*.34?'sol tarafında':c.cx>size*.66?'sağ tarafında':'orta bölümünde';
   const zoneY=c.cy<size*.34?'üst kısımda':c.cy>size*.66?'alt kısımda':'orta seviyede';
   let label,meaning,confidence;
   if(c.ratio>=2.5){label='Uzun-ince telve alanı';meaning='uzun ve dar bir geometrik yapı';confidence=Math.min(.88,.52+c.ratio*.055);}
   else if(c.circularity>=.34&&c.fill>=.48){label='Yuvarlağa yakın telve alanı';meaning='yuvarlaklığa yakın bir geometrik yapı';confidence=Math.min(.82,.5+c.circularity*.3);}
   else if(c.fill<.38||c.circularity<.16){label='Düzensiz telve alanı';meaning='sınırları girintili çıkıntılı bir geometrik yapı';confidence=.56;}
   else{label='Belirsiz telve alanı';meaning='tek bir geometrik sınıfa güvenle yerleştirilemeyen yapı';confidence=.45;}
   return {imageIndex,x:Math.round(c.cx/(size-1)*1000),y:Math.round(c.cy/(size-1)*1000),label,confidence,features:{areaPixels:c.total,boxWidth:c.w,boxHeight:c.h,aspectRatio:Number(c.ratio.toFixed(2)),fillRatio:Number(c.fill.toFixed(3)),circularity:Number(c.circularity.toFixed(3)),perimeter:c.perimeter,solidity:Number(c.solidity.toFixed(3)),orientationDegrees:Number(c.orientation.toFixed(1))},description:surfaceName+' görüntüsünün '+zoneY+' '+zoneX+' görünen telve alanı. '+meaning+'. Bu yalnızca geometrik sınıflandırmadır; kuş, kalp veya yol gibi gerçek sembol tanıması değildir.'};
  });
  return {dark:gray.filter(v=>v<105).length/(size*size),contrast:std,marks,components:components.length};
 }finally{if(bitmap&&bitmap.close)bitmap.close();}
}
async function makeOfflineReading(files,fingerprints,photoTypes=[]){
 const list=Array.from(files||[]),metrics=[],annotations=[];
 for(let i=0;i<list.length;i++){
  const result=await analyzeTelve(list[i],i,photoTypes[i]||"cup");
  metrics.push(result);annotations.push(...result.marks);
 }
 const isCup=(m)=> (photoTypes[m.imageIndex]||"cup")==="cup";
 const cupMetrics=metrics.filter((m,i)=>(photoTypes[i]||"cup")==="cup");
 const plateMetrics=metrics.filter((m,i)=>(photoTypes[i]||"cup")==="plate");
 const cupMarks=annotations.filter(isCup),plateMarks=annotations.filter(m=>!isCup(m));
 const source=cupMetrics.length?cupMetrics:metrics;
 const average=key=>source.reduce((s,m)=>s+m[key],0)/Math.max(1,source.length);
 const darkness=average("dark"),contrast=average("contrast");
 const elongated=cupMarks.filter(m=>m.label==="Uzun-ince telve alanı").length;
 const rounded=cupMarks.filter(m=>m.label==="Yuvarlağa yakın telve alanı").length;
 const irregular=cupMarks.filter(m=>m.label==="Düzensiz telve alanı").length;
 const dominant=elongated>rounded&&elongated>irregular?"uzun-ince alanlar":rounded>irregular?"yuvarlağa yakın alanlar":irregular?"düzensiz alanlar":"sınıflandırılamayan telve dokusu";
 const zones={upper:0,middle:0,lower:0,left:0,right:0};
 cupMarks.forEach(m=>{if(m.y<340)zones.upper++;else if(m.y>660)zones.lower++;else zones.middle++;if(m.x<340)zones.left++;if(m.x>660)zones.right++;});
 const zoneLead=Object.entries({üst:zones.upper,orta:zones.middle,alt:zones.lower}).sort((a,b)=>b[1]-a[1])[0];
 const zoneText=zoneLead[1]?"özellikle "+zoneLead[0]+" bölümde":"fincanın farklı bölümlerinde";
 const hash=String((fingerprints||[]).join("")).split("").reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,7);
 const choose=(arr,offset=0)=>arr[(hash+offset)%arr.length];
 const shapeEvidence=cupMarks.length
  ? "Fincan fotoğraflarında "+cupMarks.length+" alan ayrıştırıldı; "+elongated+" çizgisel, "+rounded+" yuvarlağa yakın ve "+irregular+" düzensiz biçimli alan var. En çok "+dominant+" öne çıkıyor."
  : "Bu fotoğraflarda fincan zemininden güvenle ayrılabilen belirgin telve alanı bulunmadı. Bu nedenle şekle dayalı iddialı bir yorum yapılmıyor.";
 const density=darkness>.30?"koyu telve yoğunluğu belirgin":darkness>.16?"orta düzeyde koyu telve dokusu":"daha açık ve seyrek telve dokusu";
 const positionText=cupMarks.length?(
  zones.upper>zones.middle&&zones.upper>zones.lower?"Fincanın ağız kısmına yakın bölümünde izler daha belirgin.":zones.lower>zones.middle&&zones.lower>zones.upper?"Fincanın alt tarafında telve izleri öne çıkıyor.":zones.middle?"Fincanın orta bölümündeki izler dikkat çekiyor.":"İzler fincanın farklı noktalarına dağılmış."
 ):"";
 const shapeText=cupMarks.length?(
  elongated>rounded&&elongated>irregular?"İnce ve uzayıp giden telve izleri birbirinden ayrılıyor.":rounded>irregular?"Daha toplu, yuvarlağa yakın telve kümeleri seçiliyor.":irregular?"Parçalı ve girintili çıkıntılı telve izleri bir arada duruyor.":"Telve izleri net bir biçim oluşturmadan dağılmış."
 ):"";
 const past=cupMarks.length
  ? positionText+" "+shapeText+" Geçmiş tarafında, bir süredir aklının bir köşesinde duran ve tam kapanmamış bir mesele hissi veriyor. Sanki bir konuyu kendi içinde defalarca tartmışsın. Falın diliyle, bu yükün hafiflemesi için geçmişte kalan bir konuşmanın ya da kararın yeniden önüne gelmesi mümkün."
  : "Fincanın geçmiş bölümünde belirgin telve izleri seçilemediği için olmayan bir şekle anlam yüklemek istemem. Yine de bu bölümün fal diliyle mesajı, geride bıraktığın bir konuyu artık bugünkü gözünle değerlendirmek.";
 const present=cupMarks.length
  ? "Şimdi fincanında "+(darkness>.30?"koyu ve dikkat çeken":darkness>.16?"orta yoğunlukta":"daha hafif")+" bir telve görünümü var. "+positionText+" Bu görüntü, aynı anda birkaç şeyi düşündüğün ve birinden gelecek sözü ya da gelişmeyi beklediğin bir dönemi çağrıştırıyor. İçlerinden birini netleştirmen diğerlerini de kolaylaştıracak gibi."
  : "Şu anki bölümde şekle dönüşen belirgin izler az. Falın bu kısmı biraz bekleme ve etrafındaki gelişmeleri gözlemleme dönemi gibi okunabilir; aceleyle karar vermeden önce içinin rahat etmesini bekle.";
 const future=cupMarks.length
  ? "Gelecek tarafında fincandaki izlerin dağılımı, önünde tek bir büyük değişimden çok adım adım açılacak birkaç konuyu düşündürüyor. Önce küçük bir haberleşme veya görüşme, ardından karar vermeni gerektiren bir konu gündeme gelebilir. Zamanı ve sonucu fotoğraftan kesin olarak çıkarmak mümkün değil; ama falın genel havası bekleyişten sonra hareketlenmeye işaret ediyor."
  : "Gelecek bölümünde belirgin bir şekil dayanağı yok. Bu yüzden sana kesin bir olay ya da tarih söylemeyeceğim. Falın sembolik mesajı, önüne çıkan seçenekleri sakince değerlendirip içine sinen yoldan ilerlemek.";
 const love=cupMarks.length
  ? "Aşk tarafında fincandaki dağınık izler, duygularını içinde tuttuğun ya da karşı taraftan netlik beklediğin bir durumu çağrıştırıyor. Geçmişten kalan bir kırgınlık varsa yeniden konuşulabilir. Hayatında biri varsa aranızdaki küçük bir meselenin açıklığa kavuşması; yalnızsan da önce bir iletişimle başlayacak yeni bir yakınlık ihtimali var. Fincan belirli bir kişiyi doğrulamıyor; burada öne çıkan şey karşılıklı adım."
  : "Aşk bölümünde belirgin bir şekil seçilmedi. Bu nedenle hayatına biri girecek ya da belirli biri dönecek diye kesin konuşamam. Falın bu kısmı, kalbini yoran belirsizliği açık bir konuşmayla geride bırakma temasını taşıyor.";
 const money=cupMarks.length
  ? "İş ve para tarafında fincandaki izlerin bir araya gelip yeniden ayrılması, üst üste gelen işler arasından birini önce tamamlayacağını düşündürüyor. Beklediğin bir görüşme, başvuru veya ödeme varsa bununla ilgili haber alma isteğin güçlü. Küçük bir fırsat gündeme gelebilir; yine de şartları netleşmeden söz verme veya büyük risk alma."
  : "İş ve para bölümünde yorumlanabilecek belirgin bir telve şekli yok. Bu nedenle kazanç ya da iş haberi uydurmayacağım. Falın mesajı, elindeki işleri sıraya koyup öncelikle sonuçlandırabileceğin konuya yönelmek.";
 const nearFuture=cupMarks.length
  ? "Yakın dönemde bir süredir beklettiğin bir konunun yeniden gündeme gelmesi ve ardından kısa bir görüşme ya da haberleşme yaşanması olası görünüyor. Fincandaki izler hareketli ama parçalı; yani her şey bir anda değil, peş peşe netleşebilir. Önüne gelen ilk gelişmeyi dikkatle dinle, kararını sonra ver."
  : "Yakın dönem için fincanda belirgin bir işaret görünmüyor. Bu bölümün sembolik mesajı, bekleyen işlerini sırayla ele almak ve yeni bir gelişme olduğunda hazırlıklı olmak.";
 const photoRows=metrics.map((m,i)=>{const kind=(photoTypes[i]||"cup")==="plate"?"tabak":"fincan";const labels=m.marks.map(x=>x.label);const tone=m.dark>.30?"koyu":m.dark>.16?"orta yoğunlukta":"daha açık";return (i+1)+". fotoğraf ("+kind+"): "+tone+" telve dokusu, "+m.marks.length+" ayrıştırılmış alan"+(labels.length?"; "+labels.join(", "):"; belirgin alan yok")+".";});
 const featureRows=annotations.map((m,i)=>{const f=m.features||{};return (i+1)+". "+m.label+": alan "+(f.areaPixels??0)+" px, kutu "+(f.boxWidth??0)+"×"+(f.boxHeight??0)+" px, en-boy "+(f.aspectRatio??0)+", doluluk "+(f.fillRatio??0)+", dairesellik "+(f.circularity??0)+", dışbükeylik doluluğu "+(f.solidity??0)+", ana yön "+(f.orientationDegrees??0)+"°.";});
 const darks=source.map(m=>m.dark),range=Math.max(...darks)-Math.min(...darks);
 const photoComparison=source.length>1?(range<.045?"Fincan fotoğraflarında koyu alan oranları birbirine yakın; farklı açılar benzer genel yoğunluk gösteriyor.": "Fincan fotoğrafları arasında koyu alan oranı değişiyor. Işık, açı ve kadraj bu farkı etkileyebilir; tek başına telvenin yer değiştirdiği anlamına gelmez."):"Karşılaştırma için birden fazla fincan fotoğrafı bulunmuyor.";
 const plateSummary=plateMetrics.length?"Tabak tarafında "+plateMetrics.length+" fotoğrafta "+plateMarks.length+" alan ayrıştırıldı. Tabak izleri fincan yorumunun şekil sayımına karıştırılmadı.":"Tabak fotoğrafı işaretlenmedi; tabak yorumu eklenmedi.";
 const details="YEREL GÖRÜNTÜ GÖZLEMİ\n"+shapeEvidence+"\n"+plateSummary+"\n\nFOTOĞRAF FOTOĞRAF\n"+photoRows.join("\n")+"\n\nAYRIŞTIRILAN ALANLARIN GEOMETRİSİ\n"+(featureRows.length?featureRows.join("\n"):"Ölçülebilir alan bulunamadı.")+"\n\nFOTOĞRAFLARIN TUTARLILIĞI\n"+photoComparison+"\n\nKONUM GÖZLEMİ\nFincan işaretlerinin "+zones.upper+" tanesi üst, "+zones.middle+" tanesi orta, "+zones.lower+" tanesi alt bölgede; "+zones.left+" tanesi sol ve "+zones.right+" tanesi sağ tarafta. Konumlar fotoğraf kadrajına göredir; fincanın gerçek yönü veya ağız-dip sınırı henüz otomatik tanınmıyor.\n\nAŞK VE İLİŞKİLER\n"+love+"\n\nİŞ VE PARA\n"+money+"\n\nYAKIN DÖNEM\n"+nearFuture+"\n\nNot: Bu yorum cihazdaki geometrik görüntü ölçümlerinden ve geleneksel fal anlatımından oluşturulur. Gerçek sembol tanıma, kişilik analizi veya kesin gelecek tahmini değildir.";
 const sections={past,present,future,love,money,nearFuture,details};
 const reading="GEÇMİŞ\n"+past+"\n\nŞİMDİ\n"+present+"\n\nGELECEK\n"+future+"\n\nAŞK VE İLİŞKİLER\n"+love+"\n\nİŞ VE PARA\n"+money+"\n\nYAKIN DÖNEM\n"+nearFuture;
 return {reading,sections,details,annotations:annotations.slice(0,9),annotationStatus:"offline",offline:true,metrics:{darkness:darkness,contrast:contrast,detectedAreas:cupMarks.length,plateAreas:plateMarks.length,cupPhotos:cupMetrics.length,platePhotos:plateMetrics.length,dominantShape:dominant,elongatedAreas:elongated,roundedAreas:rounded,irregularAreas:irregular}};
}

const FAL_SOZLUGU={
 kus:{name:"Kuş",themes:["haber","mesaj","beklenen haberleşme"],reading:"Beklediğin bir haberin veya iletişimin gündeme gelmesi şeklinde yorumlanır."},
 kalp:{name:"Kalp",themes:["aşk","sevgi","duygusal yakınlık"],reading:"Duygusal bir yakınlaşma, sevgi alışverişi veya gönül meselesi olarak yorumlanır."},
 yol:{name:"Yol",themes:["yolculuk","görüşme","yeni süreç"],reading:"Bir görüşme, gidilecek bir yer veya önünde açılan yeni bir süreç anlamı taşır."},
 balik:{name:"Balık",themes:["kısmet","kazanç","bereket"],reading:"Geleneksel fal dilinde kısmet, maddi fırsat ve bereketle ilişkilendirilir."},
 anahtar:{name:"Anahtar",themes:["çözüm","yeni kapı","ev veya iş fırsatı"],reading:"Bir meselenin çözülmesi ya da yeni bir kapının açılması şeklinde okunur."},
 yuzuk:{name:"Yüzük",themes:["bağlılık","söz","ciddi ilişki"],reading:"Bir bağın güçlenmesi, verilen söz veya ilişkinin ciddileşmesi temasını taşır."},
 ev:{name:"Ev",themes:["yuva","aile","yerleşim"],reading:"Aile, ev düzeni, taşınma veya yuva ile ilgili konuları anlatır."},
 agac:{name:"Ağaç",themes:["köklü gelişme","aile","sabır"],reading:"Zamanla güçlenen bir gelişme, aile bağları ve sabırla büyüyen işler olarak yorumlanır."},
 dag:{name:"Dağ",themes:["engel","sabır","aşılacak zorluk"],reading:"Önünde duran bir engeli, sabır isteyen bir işi veya aşamalı ilerlemeyi simgeler."},
 yildiz:{name:"Yıldız",themes:["şans","umut","öne çıkma"],reading:"Umut veren bir gelişme, şansın açılması veya görünür bir başarı olarak okunur."},
 cicek:{name:"Çiçek",themes:["mutluluk","güzel haber","takdir"],reading:"Sevindirici haber, güzel bir jest veya takdir görme teması taşır."},
 insan:{name:"İnsan figürü",themes:["yüz yüze görüşme","destek","karşılaşma"],reading:"Bir kişiyle yapılacak görüşme, destek veya önemli bir karşılaşma şeklinde yorumlanır."},
 yilan:{name:"Yılan",themes:["temkin","kıskançlık","karmaşık durum"],reading:"Geleneksel yorumda temkinli olmayı ve çevrendeki karmaşık bir durumu dikkatle değerlendirmeyi anlatır."},
 kopek:{name:"Köpek",themes:["dostluk","sadakat","destek"],reading:"Güvenilir bir dostun desteği veya sadık bir kişinin yanında olması olarak yorumlanır."},
 at:{name:"At",themes:["hareket","hızlı gelişme","özgürlük"],reading:"Hızlanan bir süreç, hareketlilik veya özgürleşme isteği anlamına gelir."},
 gemi:{name:"Gemi",themes:["uzak yol","seyahat","beklenen gelişme"],reading:"Uzaklarla ilgili haber, seyahat veya uzun süredir beklenen bir gelişme şeklinde okunur."},
 goz:{name:"Göz",themes:["nazar","dikkat","üzerinde göz olması"],reading:"Geleneksel fal dilinde nazar, dikkat çekmek veya çevrenin ilgisiyle ilişkilendirilir."},
 merdiven:{name:"Merdiven",themes:["adım adım yükseliş","ilerleme","emek"],reading:"Emek vererek aşama aşama ilerlemek ve hedefe yaklaşmak anlamı taşır."},
 saat:{name:"Saat",themes:["zamanlama","bekleyiş","yaklaşan vakit"],reading:"Zamanı gelen bir konu, bekleyişin sona ermesi veya doğru anı kollamak şeklinde yorumlanır."},
 daginik_noktalar:{name:"Dağınık noktalar",themes:["küçük haberler","ufak kısmetler","hareketlilik"],reading:"Peş peşe gelecek küçük haberler veya ufak fırsatlar olarak yorumlanabilir."}
};
function getFortuneDictionary(){return Object.entries(FAL_SOZLUGU).map(([key,value])=>({key,...value}));}
function interpretSymbol(key){const item=FAL_SOZLUGU[String(key||"").toLocaleLowerCase("tr-TR")];return item?{...item}:null;}

function getHistory(kind){return readHistory().filter(item=>kind==="personal"?item.kind==="personal":kind==="standard"?(item.kind!=="personal"):true).map(item=>({...item}));}
function removeHistory(id){const next=readHistory().filter(item=>item.id!==id);try{localStorage.setItem(KEY,JSON.stringify(next));return true;}catch{return false;}}
window.YaPaYCiNFalMemory={fingerprintFiles,findRepeat,save,dateLabel,getHistory,removeHistory,makeOfflineReading,getFortuneDictionary,interpretSymbol};
})();