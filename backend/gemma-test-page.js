export const gemmaTestPage = `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#151515"><title>YaPaYCiN • Gemma Deneme</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#111;color:#f4f4f4;font:16px system-ui,sans-serif;padding:20px}
main{max-width:620px;margin:auto}h1{font-size:24px;color:#ff6b6b}p{color:#bbb;line-height:1.5}
section{background:#202020;border:1px solid #383838;border-radius:14px;padding:16px;margin:14px 0}
label{display:block;margin:12px 0 6px;color:#ddd}input,select,button{width:100%;padding:13px;border-radius:9px;border:1px solid #555;background:#292929;color:white;font-size:16px}
button{background:#a52828;border:0;font-weight:700;margin-top:16px}button:disabled{opacity:.5}
#result{white-space:pre-wrap;line-height:1.6;overflow-wrap:anywhere}small{color:#aaa}
</style></head><body><main>
<h1>☕ YaPaYCiN Gemma Denemesi</h1>
<p>Bu ekran yalnızca deneme içindir. Fotoğraflar kalıcı olarak saklanmaz. Ana uygulamanın fal akışını değiştirmez.</p>
<section>
<label for="token">Gizli deneme anahtarı</label><input id="token" type="password" autocomplete="off" placeholder="Cloudflare'da tanımlanan anahtar">
<label for="kind">Fal türü</label><select id="kind"><option value="standard">Standart fal (yaklaşık 1.500 karakter)</option><option value="personal">Kişiye özel fal (yaklaşık 4.000 karakter)</option></select>
<label for="photos">Fincan / tabak fotoğrafları (1–4 adet)</label><input id="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple>
<small>Fotoğraflar gönderilmeden önce küçültülür. En fazla 4 fotoğraf.</small>
<button id="send">Gemma ile falı dene</button>
</section>
<section><div id="status" role="status">Denemeye hazır.</div><p id="meta"></p><div id="result"></div></section>
</main>
<script>
const $=id=>document.getElementById(id);
function readFile(file){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>{const img=new Image();img.onload=()=>{const scale=Math.min(1,1600/Math.max(img.width,img.height));const canvas=document.createElement('canvas');canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);resolve(canvas.toDataURL('image/jpeg',.78));};img.onerror=reject;img.src=reader.result;};reader.onerror=reject;reader.readAsDataURL(file);});}
$('send').addEventListener('click',async()=>{
 const files=[...$('photos').files];if(!files.length||files.length>4){$('status').textContent='Lütfen 1–4 fotoğraf seç.';return;}
 if(!$('token').value){$('status').textContent='Deneme anahtarını gir.';return;}
 $('send').disabled=true;$('status').textContent='Fotoğraflar hazırlanıyor…';$('result').textContent='';$('meta').textContent='';
 try{
  const images=await Promise.all(files.map(readFile));
  $('status').textContent='Gemma fincanı inceliyor…';
  const response=await fetch('/experiment/gemma',{method:'POST',headers:{'Content-Type':'application/json','X-Gemma-Test-Token':$('token').value},body:JSON.stringify({kind:$('kind').value,images})});
  const data=await response.json();
  if(!response.ok)throw new Error(data.error||'Deneme başarısız.');
  $('status').textContent='Deneme tamamlandı.';
  $('meta').textContent='Model: '+data.model+' • Karakter: '+data.characterCount+(data.usage?' • Kullanım: '+JSON.stringify(data.usage):' • Kullanım bilgisi modelden dönmedi.');
  $('result').textContent=data.reading;
 }catch(e){$('status').textContent='Hata: '+(e.message||'Bilinmeyen hata');}
 finally{$('send').disabled=false;}
});
</script></body></html>`;
