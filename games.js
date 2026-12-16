(()=> {
 const $=id=>document.getElementById(id),picker=$("gamePicker"),stage=$("gameStage");
 const panels={mines:$("minesPanel"),colors:$("colorsPanel"),snake:$("snakePanel"),match3:$("match3Panel")};
 let current="";
 function openGame(name){
  current=name;picker.hidden=true;stage.hidden=false;Object.entries(panels).forEach(([k,v])=>v.hidden=k!==name);
  const info={mines:["💣 Mayın Tarlası","Sayılar çevredeki mayınları gösterir. Uzun basarak bayrak koy."],colors:["🟣 Renk Patlatma","Aynı renkten bitişik en az iki topa dokun."],snake:["🐍 Yılan","Yemleri topla; duvarlara ve kendi gövdene çarpma."],match3:["🍬 3’lü Eşleştirme","Yan yana iki taşı değiştir. Yatay veya dikey en az üç aynı renk taşı patlat!"]};
  $("gameTitle").textContent=info[name][0];$("gameHelp").textContent=info[name][1];
  if(name==="mines")newMines();if(name==="colors")newColors();if(name==="snake")resetSnake();if(name==="match3")newMatch3();
 }
 picker.addEventListener("click",e=>{const b=e.target.closest("[data-game]");if(b)openGame(b.dataset.game);});
 $("gameBack").onclick=()=>{stopSnake();stage.hidden=true;picker.hidden=false;current="";};
 // Mayın Tarlası
 const levels={easy:[8,8,10],medium:[10,10,15],hard:[12,12,25]};let mine=null;
 function newMines(){
  const [rows,cols,count]=levels[$("mineLevel").value],cells=Array.from({length:rows*cols},()=>({mine:false,open:false,flag:false,n:0}));
  let placed=0;while(placed<count){const i=Math.floor(Math.random()*cells.length);if(!cells[i].mine){cells[i].mine=true;placed++;}}
  cells.forEach((c,i)=>{if(c.mine)return;const y=Math.floor(i/cols),x=i%cols;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const yy=y+dy,xx=x+dx;if(yy>=0&&yy<rows&&xx>=0&&xx<cols&&cells[yy*cols+xx].mine)c.n++;}});
  mine={rows,cols,count,cells,flags:0,ended:false};$("mineBoard").style.setProperty("--cols",cols);renderMines();
 }
 function renderMines(){
  const st=mine;if(!st)return;$("mineStatus").textContent="Mayın: "+(st.count-st.flags);const board=$("mineBoard");board.replaceChildren();
  st.cells.forEach((c,i)=>{const b=document.createElement("button");b.type="button";b.className="mine-cell"+(c.open?" open":"");b.textContent=c.flag?"🚩":c.open?(c.mine?"💣":c.n||""):"";if(c.open&&c.n)b.style.color=["","#78d5ff","#80e59c","#ffb86b","#e9a0ff","#ff8e9d"][Math.min(c.n,5)];b.addEventListener("click",()=>reveal(i));let timer;b.addEventListener("touchstart",()=>{timer=setTimeout(()=>flag(i),430);},{passive:true});b.addEventListener("touchend",()=>clearTimeout(timer));b.addEventListener("contextmenu",e=>{e.preventDefault();flag(i);});board.append(b);});
 }
 function reveal(i){
  const st=mine,c=st?.cells[i];if(!st||st.ended||c.open||c.flag)return;
  if(c.mine){st.ended=true;st.cells.forEach(x=>{if(x.mine)x.open=true;});$("mineStatus").textContent="Mayın! Oyun bitti.";renderMines();return;}
  const q=[i];while(q.length){const j=q.pop(),x=st.cells[j];if(x.open||x.flag||x.mine)continue;x.open=true;if(!x.n){const y=Math.floor(j/st.cols),xx=j%st.cols;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const yy=y+dy,xxx=xx+dx,k=yy*st.cols+xxx;if(yy>=0&&yy<st.rows&&xxx>=0&&xxx<st.cols&&!st.cells[k].open)q.push(k);}}}
  if(st.cells.filter(x=>!x.mine&&x.open).length===st.rows*st.cols-st.count){st.ended=true;$("mineStatus").textContent="Tebrikler! Kazandın!";}renderMines();
 }
 function flag(i){const st=mine;if(!st||st.ended||st.cells[i].open)return;st.cells[i].flag=!st.cells[i].flag;st.flags+=st.cells[i].flag?1:-1;renderMines();}
 $("mineRestart").onclick=newMines;$("mineLevel").onchange=newMines;
 // Renk Patlatma (SameGame)
 const colors=["#e84f68","#4f9fe8","#f3b84b","#62c98a","#a77bea"];let grid=[],score=0;
 function newColors(){score=0;grid=Array.from({length:8},()=>Array.from({length:8},()=>Math.floor(Math.random()*5)));$("colorScore").textContent="Puan: 0";$("colorMessage").textContent="En az iki aynı renk topa dokun.";drawColors();}
 function drawColors(){const board=$("colorBoard");board.replaceChildren();grid.forEach((row,y)=>row.forEach((v,x)=>{const b=document.createElement("button");b.type="button";b.className="color-ball"+(v<0?" empty":"");b.style.background=v<0?"transparent":colors[v];if(v>=0)b.onclick=()=>popGroup(y,x);board.append(b);}));}
 function popGroup(y,x){
  const color=grid[y][x];if(color<0)return;const stack=[[y,x]],seen=new Set([y*8+x]),group=[];
  while(stack.length){const [a,b]=stack.pop();group.push([a,b]);for(const [dy,dx] of [[1,0],[-1,0],[0,1],[0,-1]]){const yy=a+dy,xx=b+dx,k=yy*8+xx;if(yy>=0&&yy<8&&xx>=0&&xx<8&&!seen.has(k)&&grid[yy][xx]===color){seen.add(k);stack.push([yy,xx]);}}}
  if(group.length<2)return;group.forEach(([a,b])=>grid[a][b]=-1);score+=group.length*group.length*5;
  for(let xcol=0;xcol<8;xcol++){const vals=grid.map(row=>row[xcol]).filter(v=>v>=0);for(let yrow=7;yrow>=0;yrow--)grid[yrow][xcol]=vals.pop()??-1;}
  const cols=[];for(let xcol=0;xcol<8;xcol++){const col=grid.map(row=>row[xcol]);if(col.some(v=>v>=0))cols.push(col);}
  grid=Array.from({length:8},(_,y)=>Array.from({length:8},(_,x)=>cols[x]?.[y]??-1));
  $("colorScore").textContent="Puan: "+score;drawColors();let moves=false;
  for(let yy=0;yy<8;yy++)for(let xx=0;xx<8;xx++){const v=grid[yy][xx];if(v>=0&&((yy<7&&grid[yy+1][xx]===v)||(xx<7&&grid[yy][xx+1]===v)))moves=true;}
  if(!moves)$("colorMessage").textContent=grid.every(row=>row.every(v=>v<0))?"Harika! Kazandın!":"Hamle kalmadı. Oyun bitti.";
 }
 $("colorRestart").onclick=newColors;
 // 3'lü Eşleştirme
 const matchColors=["#f04f68","#4d9fe8","#f2b84b","#5bc98a","#a77bea","#f28ac2"];
 let matchGrid=[],matchScore=0,matchMoves=0,matchSelected=null,matchBusy=false;
 function randomMatchColor(){return Math.floor(Math.random()*matchColors.length);}
 function newMatch3(){
  matchGrid=Array.from({length:8},()=>Array.from({length:8},()=>randomMatchColor()));
  // Başlangıç tahtasında hazır eşleşme bırakma.
  for(let y=0;y<8;y++)for(let x=0;x<8;x++){
   while((x>=2&&matchGrid[y][x]===matchGrid[y][x-1]&&matchGrid[y][x]===matchGrid[y][x-2])||(y>=2&&matchGrid[y][x]===matchGrid[y-1][x]&&matchGrid[y][x]===matchGrid[y-2][x]))matchGrid[y][x]=randomMatchColor();
  }
  matchScore=0;matchMoves=0;matchSelected=null;matchBusy=false;
  $("match3Score").textContent="Puan: 0";$("match3Moves").textContent="Hamle: 0";
  $("match3Message").textContent="Bir taşa dokun, sonra yanındaki taşla yer değiştir. Üç aynı renk yan yana gelince patlar!";
  drawMatch3();
 }
 function findMatch3(){
  const found=new Set();
  for(let y=0;y<8;y++)for(let x=0;x<8;x++){
   const v=matchGrid[y][x];let end=x+1;while(v>=0&&end<8&&matchGrid[y][end]===v)end++;
   if(v>=0&&end-x>=3)for(let xx=x;xx<end;xx++)found.add(y*8+xx);
   end=y+1;while(v>=0&&end<8&&matchGrid[end][x]===v)end++;
   if(v>=0&&end-y>=3)for(let yy=y;yy<end;yy++)found.add(yy*8+x);
  }
  return found;
 }
 function drawMatch3(){
  const board=$("match3Board");board.replaceChildren();
  matchGrid.forEach((row,y)=>row.forEach((v,x)=>{
   const b=document.createElement("button");b.type="button";b.className="match-gem"+(matchSelected&&matchSelected.y===y&&matchSelected.x===x?" selected":"");
   b.style.background=matchColors[v];b.setAttribute("aria-label","Renk "+(v+1));b.addEventListener("click",()=>tapMatch3(y,x));board.append(b);
  }));
 }
 function tapMatch3(y,x){
  if(matchBusy)return;
  if(!matchSelected){matchSelected={y,x};drawMatch3();return;}
  const a=matchSelected;matchSelected=null;
  if(a.y===y&&a.x===x){drawMatch3();return;}
  if(Math.abs(a.y-y)+Math.abs(a.x-x)!==1){matchSelected={y,x};drawMatch3();return;}
  const temp=matchGrid[a.y][a.x];matchGrid[a.y][a.x]=matchGrid[y][x];matchGrid[y][x]=temp;
  let hits=findMatch3();
  if(!hits.size){
   const back=matchGrid[a.y][a.x];matchGrid[a.y][a.x]=matchGrid[y][x];matchGrid[y][x]=back;
   $("match3Message").textContent="Bu değişiklik eşleşme oluşturmadı. Başka iki taş dene!";
   drawMatch3();return;
  }
  matchMoves++;matchBusy=true;$("match3Moves").textContent="Hamle: "+matchMoves;
  resolveMatch3(hits);
 }
 function resolveMatch3(hits){
  while(hits.size){
   matchScore+=hits.size*10;
   for(const k of hits)matchGrid[Math.floor(k/8)][k%8]=-1;
   for(let x=0;x<8;x++){
    const remain=[];for(let y=7;y>=0;y--)if(matchGrid[y][x]>=0)remain.push(matchGrid[y][x]);
    for(let y=7;y>=0;y--)matchGrid[y][x]=remain[7-y]??randomMatchColor();
   }
   hits=findMatch3();
  }
  matchBusy=false;$("match3Score").textContent="Puan: "+matchScore;
  $("match3Message").textContent="Güzel hamle! Devam et, yeni eşleşmeler zincirleme patlayabilir. 🍬";
  drawMatch3();
 }
 $("match3Restart").onclick=newMatch3;
 // Nokia tarzı Yılan
 const W=15,H=20;let snake=[],food,dir="right",next="right",timer=null,running=false,points=0,best=Number(localStorage.getItem("yapaycinSnakeBest")||0),touch=null;
 function resetSnake(){stopSnake();snake=[{x:5,y:10},{x:4,y:10},{x:3,y:10}];dir=next="right";points=0;$("snakeScore").textContent="Puan: 0";$("snakeBest").textContent="Rekor: "+best;placeFood();drawSnake();$("snakeStart").textContent="Başlat";}
 function stopSnake(){if(timer)clearInterval(timer);timer=null;running=false;}
 function placeFood(){do{food={x:Math.floor(Math.random()*W),y:Math.floor(Math.random()*H)};}while(snake.some(p=>p.x===food.x&&p.y===food.y));}
 function drawSnake(){const board=$("snakeBoard");board.replaceChildren();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=document.createElement("div");d.className="snake-cell";if(snake[0]?.x===x&&snake[0]?.y===y)d.classList.add("head");else if(snake.some((p,i)=>i>0&&p.x===x&&p.y===y))d.classList.add("body");if(food?.x===x&&food?.y===y)d.classList.add("food");board.append(d);}}
 function setDir(d){const opp={up:"down",down:"up",left:"right",right:"left"};if(opp[d]!==dir)next=d;}
 function tick(){dir=next;const h={...snake[0]};if(dir==="up")h.y--;if(dir==="down")h.y++;if(dir==="left")h.x--;if(dir==="right")h.x++;const ate=h.x===food.x&&h.y===food.y,body=ate?snake:snake.slice(0,-1);if(h.x<0||h.x>=W||h.y<0||h.y>=H||body.some(p=>p.x===h.x&&p.y===h.y)){stopSnake();$("snakeStart").textContent="Tekrar oyna";$("snakeScore").textContent="Oyun bitti! Puan: "+points;return;}snake.unshift(h);if(ate){points+=10;if(points>best){best=points;localStorage.setItem("yapaycinSnakeBest",best);}$("snakeScore").textContent="Puan: "+points;$("snakeBest").textContent="Rekor: "+best;placeFood();}else snake.pop();drawSnake();}
 $("snakeStart").onclick=()=>{if(running){stopSnake();$("snakeStart").textContent="Devam et";return;}if($("snakeStart").textContent==="Tekrar oyna")resetSnake();running=true;$("snakeStart").textContent="Duraklat";timer=setInterval(tick,145);};
 document.querySelectorAll(".snake-pad button").forEach(b=>b.onclick=()=>setDir(b.dataset.dir));
 document.addEventListener("keydown",e=>{if(current!=="snake")return;const m={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"};if(m[e.key]){e.preventDefault();setDir(m[e.key]);}});
 $("snakeBoard").addEventListener("touchstart",e=>{const t=e.changedTouches[0];touch={x:t.clientX,y:t.clientY};},{passive:true});
 $("snakeBoard").addEventListener("touchend",e=>{if(!touch)return;const t=e.changedTouches[0],dx=t.clientX-touch.x,dy=t.clientY-touch.y;if(Math.max(Math.abs(dx),Math.abs(dy))>18)setDir(Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up"));touch=null;},{passive:true});
})();
