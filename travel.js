"use strict"
const route=['base','plaza','port','field','mine']
const visited=new Set(['plaza'])
const roomCache=new Map()
let transit=null
const fadeSeconds=.42
let chart=false,selection=1,arrival=0
function nearby(){
 return settlements[zone].exits.find(([,x,y,kind])=>Math.hypot(x-p.x,y-p.y)<balance.ship.gateReach&&(kind!=="adit"||p.y>y&&Math.abs(p.x-x)<61))
}
function enter(id,gate){
 if(flight||shipPanel||(!gate&&[id,zone].some(z=>z==="base"||z==="cabin")))return
 if((id==="cabin"&&zone!==vessel.dock)||(zone==="cabin"&&id!==vessel.dock))return
 if(transit||!settlements[id]||id===zone)return
 if(gate?!nearby()||nearby()[0]!==id:!visited.has(id)||!nearby())return
 const [,x,y,kind]=nearby()
 keys.clear()
 chart=false
 miner.job=null
 transit={id,gate,x,y:y+(kind==='ship'?25:2),door:nearby(),out:true,elapsed:0}
}
function updateTransit(dt){
 const tr=transit
 if(!tr)return
 tr.elapsed+=dt
 if(tr.elapsed<fadeSeconds)return
 if(tr.out){
  switchArea(tr.id,tr.gate)
  tr.out=false
  tr.elapsed=0
  tr.x=p.x
  tr.door=nearby()
  tr.y=tr.door?tr.door[2]+(tr.door[3]==='ship'?25:2):p.y-50
 }else{
  transit=null
  keys.clear()
  facing=7
  stride=idleTime=0
 }
}
function transitPose(){
 const {x,y,out,elapsed}=transit
 const u=clamp(elapsed/fadeSeconds)
 const progress=out?u:1-u
 const f=1-(1-progress)**1.55
 const dx=x-p.x,dy=y-p.y
 const sx=Math.abs(dx)>Math.abs(dy)*.4?Math.sign(dx):0
 const sy=Math.abs(dy)>Math.abs(dx)*.4?Math.sign(dy):0
 const dir=out?4+sx+3*sy:7
 const index=Math.floor((out?f:1-f)*Math.hypot(dx,dy)/4)%8
 return {x:p.x+dx*f,y:p.y+dy*f,frame:poses[dir]?.walk[index]??fallbackPilot,progress,fade:progress*progress*(3-2*progress)}
}
function switchArea(id,gate){
 const destination=settlements[id]
 const exit=destination.exits.find(([to])=>to===zone)
 roomCache.set(zone,{objects,strips,depths,props})
 const saved=roomCache.get(id)
 roomCache.delete(id)
 if(roomCache.size>1)roomCache.delete(roomCache.keys().next().value)
 zone=id
 if(inMine())localMine=offlineFloors.get(id)
 props=saved?.props??fixtures(id)
 strips=saved?.strips??new Map()
 depths=saved?.depths??new Map()
 if(zone==='field')indexRocks()
 objects=saved?.objects??makeObjects()
 const [x,y]=gate&&exit?[exit[1],exit[2]+75]:destination.at
 p.x=cx=x;p.y=y;cy=project(x,y)
 keys.clear();stride=idleTime=0;facing=7;last=null
 record(life,'visit'+id);persistClaim()
 visited.add(id);chart=false;arrival=performance.now()
}
function travelInput(e){
 if(changingMode||!saveReady||transit||e.repeat)return
 if(townKey(e))return
 if(zone==='base'&&plantKey(e.code))return
 if(zone==='base'&&digInput(e.code))return
 if(builderKey(e.code))return
 if(zone==="field"&&huntInput(e.code))return
 if(minerKey(e.code))return
 if(zone==="cabin"){cabinInput(e.code);return}
 if(e.code==='KeyM'){chart=!chart;selection=inMine()?4:route.indexOf(zone);keys.clear();return}
 if(e.code==='Escape'){chart=false;return}
 if(chart){
  if(['ArrowLeft','KeyA'].includes(e.code))selection=(selection+4)%5
  if(['ArrowRight','KeyD'].includes(e.code))selection=(selection+1)%5
  if(e.code==='Enter'||e.code==='KeyE')enter(route[selection],false)
  if(/^Digit[1-5]$/.test(e.code)){selection=Number(e.code.slice(-1))-1;enter(route[selection],false)}
 }else if(e.code==='KeyE'){
  const gate=nearby()
  if(gate)enter(gate[0],true)
 }
}
addEventListener('keydown',travelInput)
function mapScale(){return Math.min(1,W/850,H/350)}
addEventListener('click',e=>{
 if(town)return
 if(zone==="cabin"){cabinClick(e);return}
 if(transit||!chart)return
 const s=mapScale(),x=(e.clientX/innerWidth-.5)*W/s,y=(e.clientY/innerHeight-.5)*H/s
 const id=Math.round(x/155)+2
 if(Math.abs(y)<42&&route[id]&&Math.abs(x-(id-2)*155)<73){selection=id;enter(route[id],false)}
})
function caption(str,x,y,color=white,size=14){
 ctx.font='bold '+size+'px "Malgun Gothic",monospace'
 ctx.textAlign='center'
 const w=Math.ceil(ctx.measureText(str).width/2)+10
 ctx.fillStyle='#172330ec';ctx.fillRect(Math.round(x)-w,Math.round(y)-17,w*2,25)
 ctx.fillStyle=color;ctx.fillText(str,Math.round(x),Math.round(y))
}
function stationUI(X,Y,t){
 const room=settlements[zone],gate=nearby()
 ctx.save()
 for(const exit of room.exits){
  const [to,x,y,kind,method]=exit
  const sx=X+x,sy=Y+project(x,y)-sizes[kind][2]-20
  if(zone==="field"&&(sx<0||sx>W))continue
  caption((gate===exit?'[E]  ':'')+method+'  ›  '+settlements[to].name.split(' ·')[0],clamp(sx,100,W-100),clamp(sy,84,H-60),gate===exit?'#ffe1a5':'#cedad9')
 }
 caption((zone==='field'?regionLabel():room.name)+'    M  지도',W/2,40,room.color,15)
 if(!chart&&gate)caption(gate[0]==='cabin'?'E   개인 우주선 탑승':'E   '+gate[4]+' 이용     /     M   빠른 이동',W/2,H-34)
 else if(!chart&&t-arrival<6000)caption('WASD   이동      E   시설 이용      M   노선도',W/2,H-34)
 if(chart){
  ctx.fillStyle='#09121daf';ctx.fillRect(0,0,W,H)
  ctx.translate(W/2,H/2);ctx.scale(mapScale(),mapScale())
  ctx.fillStyle='#172330';ctx.fillRect(-408,-126,816,252)
  caption('개척지 이동 노선     /     '+room.code,0,-83,'#e4d4b4',17)
  ctx.fillStyle='#657684';ctx.fillRect(-310,-3,620,3)
  route.forEach((id,i)=>{
   const x=(i-2)*155,c=visited.has(id)?settlements[id].color:'#87919b'
   ctx.fillStyle=c;ctx.fillRect(x-6,-8,12,12)
   caption((i+1)+'  '+settlements[id].name.split(' ·')[0],x,-23,c)
   caption(zone===id?'현재 위치':id==='base'?'개인선 전용':visited.has(id)?'등록됨':'미방문',x,32,c,12)
   if(i===selection){ctx.fillStyle=gold;ctx.fillRect(x-57,47,114,2)}
  })
  caption(zone==='base'||route[selection]==='base'?'개척지는 개인 우주선의 항법 장치로 이동합니다   ·   ESC 닫기':!gate?'이동 시설에 접근하면 등록한 거점으로 이동할 수 있습니다   ·   ESC 닫기':
   !visited.has(route[selection])?'먼저 연결된 시설을 통해 방문하세요   ·   ESC 닫기':'← → 선택    Enter 이동    /    번호 키 또는 클릭    /    ESC 닫기',0,96)
 }
 ctx.restore()
}

function visitorFrame(step){
 const c=surface(36,52)
 const offset=[0,3,5,3,0,-3,-5,-3][step],bob=Math.abs(offset)>3?1:0
 const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 for(const side of [-1,1]){
  const x=15+side*offset
  box(x,32,6,13,'#394553');box(x,44,8,4,'#26313c')
 }
 c.translate(0,bob)
 box(11,17,13,18,'#405761');box(12,18,12,13,'#6a8585')
 box(13,9,12,10,'#be9273');box(23,13,4,3,'#bd8c6d')
 box(12,6,11,5,'#514543');box(10,9,6,8,'#514543')
 box(21,12,3,2,ink);box(10,18,15,3,'#c6936a')
 box(9,21,7,12,'#546c75');box(12-offset,27,6,6,'#354352')
 box(11-offset,31,9,7,'#aa8266');box(12-offset,31,7,1,'#e4c696')
 return c.canvas
}
const visitors=Array.from({length:8},(_,i)=>visitorFrame(i))
function crowd(t,behind){
 if(zone!=='plaza')return
 for(const [y,r,phase] of [[-10,188,0],[242,130,2.7]]){
  if((p.y>=y)!==behind)continue
  const cycle=t*.00038+phase,x=Math.round(Math.sin(cycle)*r)
  ctx.save();ctx.translate(x,Math.round(project(x,y)))
  ctx.fillStyle='#202c3960';ctx.beginPath();ctx.ellipse(3,1,12,4,0,0,Math.PI*2);ctx.fill()
  if(Math.cos(cycle)<0)ctx.scale(-1,1)
  ctx.drawImage(visitors[Math.abs(Math.floor(x/4))%8],-18,-48)
  ctx.restore()
 }
}
function activity(t){
 if(zone!=='plaza'&&zone!=='port'&&!inMine())return
 const mine=inMine(),y=mine?74:zone==='plaza'?180:155
 const x=Math.round(Math.sin(t*.00038)*(mine?174:304))
 const v=Math.round(project(x,y))
 ctx.save();ctx.translate(x,v)
 ctx.fillStyle='#15253470';ctx.fillRect(-16,0,32,5)
 ctx.translate(0,mine?0:-7+Math.round(Math.sin(t*.004)*2))
 ctx.fillStyle=ink;ctx.fillRect(-16,-15,32,16);ctx.fillRect(-12,-20,24,5)
 ctx.fillStyle=mine?'#aa7355':'#9ba9ae';ctx.fillRect(-14,-13,28,10)
 ctx.fillStyle=steel;ctx.fillRect(-8,-18,16,4);ctx.fillRect(-10,-11,20,5)
 ctx.fillStyle='#bfdbdd';ctx.fillRect(Math.cos(t*.00038)>0?5:-9,-10,4,2)
 ctx.restore()
}


// Reveal the recess by sliding cropped sections of the cached door sprite.
function animateEntrance(progress){
 const door=transit.door
 if(!door)return
 const [,x,y,kind]=door
 const base=Math.round(project(x,y))
 const open=clamp(progress*2.4)
 if(kind==='portal'){
  ctx.save()
  ctx.globalAlpha=open*.65
  ctx.fillStyle='#b6dcd9'
  ctx.beginPath();ctx.ellipse(x,base-53,30,35,0,0,Math.PI*2);ctx.fill()
  ctx.restore()
  return
 }
 if(['ship','stairs','tunnel'].includes(kind))return
 const item=objects.find(a=>a.x===x&&a.y===y&&a.type===kind)
 if(!item)return
 const half=kind==='adit'?38:35
 const h=kind==='adit'?54:74
 const slide=Math.round(half*open)
 const remain=half-slide
 const top=base-h
 ctx.fillStyle='#101921'
 ctx.fillRect(x-half,top,half*2,h+2)
 ctx.fillStyle='#27343e'
 ctx.fillRect(x-half+6,top+5,half*2-12,h-6)
 ctx.fillStyle='#151f2a'
 ctx.fillRect(x-half+10,top+9,half*2-20,h-10)
 ctx.fillStyle=kind==='hatch'?'#8baeb8':'#c49663'
 for(const side of [-1,1])ctx.fillRect(x+side*(half-9),top+12,2,h-24)
 for(let i=0;i<3;i++)ctx.fillRect(x-14-i*4,base-8+i*4,28+i*8,1)
 if(remain){
  ctx.drawImage(item.img,100-remain,180-h,remain,h+2,x-half,top,remain,h+2)
  ctx.drawImage(item.img,100,180-h,remain,h+2,x+slide,top,remain,h+2)
 }
}
