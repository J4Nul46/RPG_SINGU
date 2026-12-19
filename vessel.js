"use strict"
// A single session-owned hull, independent of the location render cache.
const vessel={id:'LYRA-01',dock:'plaza',cargo:{slots:[]},modules:[],fuel:balance.ship.fuel,payloadLimit:balance.ship.payloadLimit,trips:0}
const docks=['plaza','base']
let flight=null,shipPanel='',choice=1
function cabinStrip(left,depth){
 const c=surface(stripWidth,stripHeight)
 c.save()
 c.translate(-left,-stripTop)
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 const outline='#182430',edgeMetal='#70818c'
 for(let i=0;i<64;i++){
  const x=left+i,a=Math.abs(x)
  if(a>370)continue
  const top=Math.round(Math.max(-142,(a-475)*.47))
  const bottom=Math.round(Math.min(178,(540-a)*.707))
  rect(x,top-74,1,bottom-top+111,outline)
  rect(x,top-71,1,4,edgeMetal)
  rect(x,top-63,1,59,a%60<4?'#465465':'#293947')
  if(a<156){
   rect(x,top-61,1,48,'#101f34')
   if(hash(x,1)>.86)rect(x,top-58+hash(x,3)*35,1,1,'#b9d5dc')
   if(vessel.dock==='base'){
    const h=Math.max(0,Math.round(16-x*x/1200))
    rect(x,top-13-h,1,h,'#61717c')
    rect(x,top-13-h,1,2,'#b8cfd1')
   }
   if(a%78<5)rect(x,top-63,1,55,edgeMetal)
  }
  rect(x,top-6,1,4,'#adb9b5')
  rect(x,bottom+4,1,9,edgeMetal)
  rect(x,bottom+19,1,6,a%46<24?'#526473':'#304152')
  for(let v=top;v<bottom;v++){
   const ix=(x+768)%48,iy=(v+340)%34
   const bay=a>158,walk=a<57||Math.abs(v-20)<35
   let color=bay?(x<0?'#505d63':'#746962'):walk?'#657683':'#52626e'
   if(ix===0||iy===0)color='#394651'
   else if(ix===1||iy===1)color='#788690'
   if(a>=339||v>161)color=ix<6?'#273642':'#404e59'
   if(a===58||a===59)color='#bca67e'
   if(a>150&&a<157&&Math.abs(v-20)>32)color=a===151?'#a5aca6':outline
   if(a>305&&a<311&&iy>8)color='#a1c1c4'
   rect(x,v,1,1,color)
   depth[(v-stripTop)*64+i]=Math.floor(v*Math.SQRT2)
  }
 }
 c.restore()
 return c
}
function interiorFixture(kind){
 const c=surface(200,224)
 c.translate(100,180)
 const dark='#202e3b',metal='#627481',pale='#acb9b6',lit='#96ced0'
 function b(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function shell(x,y,w,h){
  b(x,y,w,h,dark);b(x+2,y+2,w-4,h-6,metal);b(x+2,y+2,w-4,3,pale)
  for(let i=6;i<w-4;i+=12)b(x+i,y+h-8,4,2,dark)
 }
 if(kind==='helm'){
  for(let side=-1;side<=1;side++){
   const x=side*45-21,y=side?-56:-74
   shell(x,y,43,65);b(x+4,y+6,35,30,dark)
   for(let i=0;i<4;i++)b(x+7,y+10+i*6,29,1,'#395764')
   for(let i=0;i<24;i++)b(x+8+i,y+17+Math.round(5*Math.sin(i*.29+side)),1,2,lit)
   for(let i=0;i<6;i++)b(x+6+i*5,y+42,3,4,i%3?dark:'#d5ab70')
  }
  shell(-16,-20,32,36);b(-12,-16,24,25,'#344854');b(-9,-13,18,3,'#987058')
 }else if(kind==='locker'){
  for(let i=-2;i<=1;i++){
   const x=31*i
   shell(x,-82,31,88);b(x+4,-74,23,64,'#3a4856')
   for(let j=0;j<5;j++)b(x+7,-70+j*4,17,2,metal)
   b(x+8,-40,15,7,'#b48c61');b(x+10,-38,6,2,dark);b(x+6,-24,3,8,pale)
  }
 }else{
  shell(-64,-60,128,78);b(-59,-52,118,45,dark)
  b(-55,-22,109,13,'#d4ceba');b(-49,-29,25,9,'#ebe0ca')
  b(-17,-28,70,19,'#8f6254');b(-17,-28,7,19,'#ba937d')
  for(let i=0;i<7;i++)b(i*8,-26,2,15,'#80584f')
  b(-49,-48,54,3,'#eac694');b(38,-46,10,4,lit)
  for(let i=0;i<4;i++)b(-52+i*27,1,22,7,'#354653')
 }
 return c.canvas
}
function consoleAt(){
 const item=settlements.cabin.decor.find(([k,x,y])=>['helm','locker'].includes(String(k))&&Math.hypot(p.x-Number(x),p.y-Number(y))<balance.ship.reach)
 return item?String(item[0]):''
}
function chooseDock(){
 const dest=docks[choice]
 if(shipPanel!=='helm'||dest===vessel.dock||flight||consoleAt()!=='helm')return
 flight={dest,time:0,skip:vessel.trips>=balance.ship.skipAfter}
 shipPanel='';keys.clear()
}
function cabinInput(code){
 if(flight){
  if(flight.skip&&code==='Space')flight.time=balance.ship.flightSec
  return
 }
 if(code==='Escape'){shipPanel='';keys.clear();return}
 if(shipPanel){
  if(shipPanel==='helm'){
   if(['ArrowLeft','KeyA','Digit1'].includes(code))choice=0
   if(['ArrowRight','KeyD','Digit2'].includes(code))choice=1
   if(code==='Enter'||code==='KeyE')chooseDock()
  }else if(code==='KeyE')shipPanel=''
  return
 }
 if(code!=='KeyE')return
 const item=consoleAt()
 if(item){keys.clear();shipPanel=item;choice=1-docks.indexOf(vessel.dock)}
 else if(nearby())enter(vessel.dock,true)
}
function cabinClick(e){
 if(flight||transit||shipPanel!=='helm')return
 const x=(e.clientX/innerWidth-.5)*W/mapScale(),y=(e.clientY/innerHeight-.5)*H/mapScale()
 if(Math.abs(y)<32&&Math.abs(x)<290)choice=Number(x>0)
 if(Math.abs(y-76)<19&&Math.abs(x)<110)chooseDock()
}
function cabinUI(X,Y){
 ctx.save()
 const at=consoleAt()
 caption('LYRA  01    /    '+settlements[vessel.dock].name+' 정박',W/2,39,'#a8d5d3')
 for(const [k,x,y] of settlements.cabin.decor){
  const title={helm:'조종실 · 항법 장치',locker:'화물 창고',bunk:'생활실'}[k]
  if(title)caption((at===k?'[E]  ':'')+title,clamp(X+x,93,W-93),clamp(Y+project(x,y)-sizes[k][2]-16,78,H-60),at===k?'#ffcf83':white)
 }
 caption((nearby()?'[E]  ':'')+'하선  ›  '+settlements[vessel.dock].name,clamp(X-112,110,W-110),clamp(Y+98,85,H-58))
 if(!shipPanel)caption(at?'E   '+(at==='helm'?'항법 장치 열기':'화물 확인'):nearby()?'E   하선     /     위쪽 조종실에서 항행':'조종실 위쪽  ·  화물 창고 왼쪽  ·  출입문 아래쪽',W/2,H-32)
 else{
  ctx.fillStyle='#09121eb0';ctx.fillRect(0,0,W,H)
  ctx.translate(W/2,H/2);ctx.scale(mapScale(),mapScale())
  ctx.fillStyle='#172330';ctx.fillRect(-328,-113,656,226)
  if(shipPanel==='helm'){
   caption('LYRA  01    /    목적지 선택',0,-71,'#b8deda',17)
   docks.forEach((id,i)=>{
    const x=i*286-143
    caption((i+1)+'   '+settlements[id].name,x,-6,i===choice?'#f3c27d':white,16)
    caption(id===vessel.dock?'현재 위치':settlements[id].code,x,21,'#9ab8c5')
    if(choice===i){ctx.fillStyle='#cfac7d';ctx.fillRect(x-80,32,160,2)}
   })
   caption(docks[choice]===vessel.dock?'현재 정박 중   ·   ← → 선택   ESC 닫기':'← → 선택      Enter  출항      ESC 취소',0,80)
  }
 }
 ctx.restore()
}
const flightStars=Array.from({length:176},(_,i)=>[hash(11,i),hash(i,63),hash(i,8)])
function fly(dt){
 const run=flight
 run.time+=dt
 const t=run.time/balance.ship.flightSec*4.2
 if(run.time>=balance.ship.flightSec){
  vessel.dock=run.dest
  vessel.trips++
  settlements.cabin.exits[0][0]=vessel.dock
  flight=null;keys.clear();last=null
  strips.clear();depths.clear()
  arrival=performance.now()
  return
 }
 drawFlight(run,vessel.dock)
}
function drawFlight(run,origin){
 const t=run.time/balance.ship.flightSec*4.2
 const start=t<1.2,finish=t>=3
 const port=start?origin:run.dest
 const u=clamp(start?t/1.2:(4.2-t)/1.2)
 const orbit=clamp((t-1.03)/.55)*clamp((3.17-t)/.55)
 const x=Math.round(W/2),y=Math.round(H*.55+H*.09*(1-u))
 ctx.fillStyle='#0b1223';ctx.fillRect(0,0,W,H)
 const offset=Math.round(H*u*u)
 for(const [a,b,z] of flightStars){
  const sy=((b*H+z*(t*62+clamp((t-1)/2)*H*4))%H)|0
  ctx.fillStyle=z>.72?'#c4d4df':'#718599'
  ctx.fillRect(Math.floor(a*W),sy,1,1+Math.round(orbit*z*21))
 }
 const course=clamp((t-1.05)/2.07)
 ctx.drawImage(moon,Math.round(W*(run.dest==='base'?1.05-.65*course:.4+.65*course))-250,Math.round(-160+60*course))
 if(start||finish){
  const groundY=Math.round(H*.64)+offset
  if(port==='base'){
   ctx.drawImage(mountains[1],x-1050,groundY-130)
   ctx.drawImage(mountains[2],x-1030,groundY-82)
  }
  ctx.fillStyle=port==='base'?'#686966':'#384756';ctx.fillRect(0,groundY-15,W,H)
  for(let i=-10;i<=10;i++){
   ctx.fillStyle='#53626b';ctx.fillRect(x-165+Math.abs(i)*6,groundY+2*i,330-12*Math.abs(i),2)
   ctx.fillStyle='#d6ac72';ctx.fillRect(x-159+Math.abs(i)*6,groundY+2*i,3,2)
   ctx.fillRect(x+156-Math.abs(i)*6,groundY+2*i,3,2)
  }
  for(const side of [-1,1]){
   ctx.fillStyle='#283542';ctx.fillRect(x+side*178,groundY-71,10,84)
   ctx.fillStyle='#dfb57e';ctx.fillRect(x+side*178,groundY-69,10,12)
  }
 }
 const yaw=Math.round(Math.sin(t*3)*5*orbit)
 for(const side of [-1,1]){
  const fuel=Math.round((12+38*orbit+6*Math.sin(t*41))*clamp(u*5))
  for(let i=0;i<fuel;i++){
   const w=Math.ceil(8*(1-i/fuel))
   ctx.fillStyle=i<fuel*.5?'#bce4ee':'#5b93b5'
   ctx.fillRect(x+yaw+54*side-w,y-21+i,2*w,1)
  }
 }
 if(!sharedProps.has('ship'))sharedProps.set('ship',facility('ship'))
 ctx.drawImage(sharedProps.get('ship'),x-100+yaw,y-180)
 caption(start?'이륙':finish?'착륙 · '+settlements[port].name:'항행 중   ›   '+settlements[run.dest].name,x,H-68)
 if(run.skip)caption('SPACE   항행 연출 건너뛰기',x,H-31,'#a6bdc8',12)
 ctx.fillStyle='#0c131d'
 ctx.globalAlpha=Math.max(0,1-t*5,1-(4.2-t)*5)
 ctx.fillRect(0,0,W,H);ctx.globalAlpha=1
}

