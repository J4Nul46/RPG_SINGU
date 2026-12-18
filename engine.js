"use strict";
const screenCanvas=document.querySelector('canvas'),ctx=screenCanvas.getContext('2d')
let zoom=1,W=screenCanvas.width,H=screenCanvas.height
function resize(){
 const scale=Math.max(innerWidth/1450,innerHeight/720)*zoom
 W=screenCanvas.width=Math.round(innerWidth/scale)
 H=screenCanvas.height=Math.round(innerHeight/scale)
 ctx.imageSmoothingEnabled=false
}
resize()
addEventListener('resize',resize)
addEventListener('wheel',e=>{if(transit||flight||shipPanel)return;zoom=clamp(zoom*Math.exp(-e.deltaY*.001),.82,1.65);resize()})
const sky=background(),moon=planet(),mountains=[0,1,2].map(ridge)
const fallbackPilot=defaultPilot()
const poses=pilotFrames(fallbackPilot)
const sharedProps=new Map(), silhouettes=new WeakMap()
function silhouette(img){
 if(!silhouettes.has(img)){
  const rgba=img.getContext('2d').getImageData(0,0,img.width,img.height).data
  const spans=[]
  for(let row=0;row<img.height;row++){
   let start=-1
   for(let x=0;x<=img.width;x++){
    const solid=x<img.width&&rgba[4*(row*img.width+x)+3]>=128
    if(solid&&start<0)start=x
    if(!solid&&start>=0){
     spans.push([row-180,start-100,x-100])
     start=-1
    }
   }
  }
  silhouettes.set(img,spans)
 }
 return silhouettes.get(img)
}
zone="plaza"
props=fixtures(zone)
function makeObjects(){const scene=props.map(([type,x,y,w,b,h])=>{
 let cached
 function image(){
 if(cached)return cached
 if(Object.hasOwn(strataColors,type))return cached=formationSprite(type,x,w,h)
 const img=type==="arch"?caveRoof():type==="rock"?outcrop(x,w,h):sharedProps.get(type)??(["mast","relay"].includes(type)?sprite(type,w,h):facility(type))
 if(type!=='rock')sharedProps.set(type,img)
 cached=img
 return img
 }
 return {x,y,w,h,type,get img(){return image()},get spans(){return silhouette(image())},base:Math.round(project(x,y)),depth:y+height(x,y)}
})
return [...scene,...(zone==='base'?baseScene():[])].sort((a,b)=>a.depth-b.depth)}
let objects=makeObjects()

const p={x:0,y:127},keys=new Set()
addEventListener('keydown',e=>{if(saveReady&&!town&&!huntBlocked()&&!book&&!transit&&!flight&&!shipPanel&&!e.repeat)keys.add(e.code)})
addEventListener('keyup',e=>keys.delete(e.code))
addEventListener('blur',()=>{keys.clear();miner.job=null})
const hunt=createHunt(p),combat=hunt.state
let cx=p.x,cy=project(p.x,p.y),last=null,stride=0,facing=7,idleTime=0
const masks=new WeakMap()
function shadow(ctx,x,y,w,img){
 if(!masks.has(img)){
  const c=surface(200,224)
  c.drawImage(img,0,0);c.globalCompositeOperation='source-in'
  c.fillStyle='#202e39';c.fillRect(0,0,200,224)
  masks.set(img,c.canvas)
 }
 ctx.save();ctx.translate(x,y)
 ctx.fillStyle='#23303b60';ctx.beginPath();ctx.ellipse(0,0,w,w*.36,0,0,Math.PI*2);ctx.fill()
 ctx.globalAlpha=.34;ctx.transform(1,0,-.58,-.39,0,0)
 ctx.drawImage(masks.get(img),-100,-180)
 ctx.restore()
}
// Bake the projected ground and static silhouettes together on first use.
// At 45 degrees, screen row v=(y-z)/sqrt(2). On the same ray,
 // larger y means larger z and therefore a nearer surface.
let strips=new Map(), depths=new Map()
const solidTag=8192, emptyDepth=-32768
const pageHeight=384
const pageKey=(left,top)=>zone==='field'?left+top*65536:left
function loadStrip(left,stripTop=-320,stripHeight=896){
 const key=pageKey(left,stripTop)
 const depth=new Int16Array(stripWidth*stripHeight).fill(emptyDepth)
 const c=outdoors()||inMine()?terrainStrip(left,depth,stripTop,stripHeight):deckStrip(left,depth)
 // Absolute world-to-strip transform for both cached objects and shadows.
 c.setTransform(1,0,0,1,-left,-stripTop)
 if(zone==='base')paintPits(c,left)
 for(const a of objects){
  if(a.base+100<stripTop||a.base-180>=stripTop+stripHeight||a.x+175<left||a.x-100>=left+stripWidth)continue
  if(!('ground' in a&&a.ground))shadow(c,a.x,a.base,a.w,a.img)
  c.drawImage(a.img,a.x-100,a.base-180)
  // Encode only opaque sprite runs. Transparent gaps and lamp halos stay open.
  for(const [dy,x0,x1] of a.spans){
   const row=a.base+dy-stripTop
   const lo=Math.max(0,a.x+x0-left),hi=Math.min(stripWidth,a.x+x1-left)
   if(lo<hi&&row>=0&&row<stripHeight)
    depth.fill(solidTag+a.y,row*stripWidth+lo,row*stripWidth+hi)
  }
 }
 depths.set(key,depth)
 strips.set(key,c.canvas)
 return c.canvas
}
// Restore only foreground fragments intersecting the pilot and its shadow.
function foreground(px,py,footY,footZ,leftPad=22,topPad=54){
 if(zone==='field'){
  for(let top=Math.floor((py-topPad)/pageHeight)*pageHeight;top<py+30;top+=pageHeight)
   restorePage(px,py,footY,footZ,leftPad,topPad,top,pageHeight)
 }else restorePage(px,py,footY,footZ,leftPad,topPad,stripTop,stripHeight)
}
function restorePage(px,py,footY,footZ,leftPad,topPad,stripTop,stripHeight){
 const bottom=Math.min(py+30,stripTop+stripHeight)
 for(let left=Math.floor((px-leftPad)/stripWidth)*stripWidth;left<px+Math.max(leftPad,50);left+=stripWidth){
  const key=pageKey(left,stripTop),depth=depths.get(key)
  if(!depth)continue
  const lo=Math.max(0,px-leftPad-left),hi=Math.min(stripWidth,px+Math.max(leftPad,50)-left)
  let spans=0
  for(let v=Math.max(stripTop,py-topPad);v<bottom;v++){
   const offset=(v-stripTop)*stripWidth
   let start=-1
   // Terrain must clear the sole, so a flat floor never covers boots or shadows.
   const threshold=Math.max(footY+2,footZ+v*Math.SQRT2+3)
   for(let x=lo;x<=hi;x++){
    const d=depth[offset+x]
    const nearer=x<hi&&(d>=solidTag-3000?d-solidTag>footY:d>threshold)
    if(nearer&&start<0)start=x
    if(!nearer&&start>=0){
     if(!spans++)ctx.beginPath()
     ctx.rect(left+start,v,x-start,1)
     start=-1
    }
   }
  }
  if(spans){
   ctx.save()
   ctx.clip()
   ctx.drawImage(strips.get(key),left,stripTop)
   ctx.restore()
  }
 }
}
let pending=false,viewLeft=0,viewRight=0
function rightLimit(){return zone==='field'?Math.ceil((eastEdge+1024)/stripWidth)*stripWidth:1024}
function warmBorder(){
 pending=false
 if(zone==='field'){
  const pair=borderQueue.shift()
  if(pair){
   const [left,top]=pair
   if(!strips.has(pageKey(left,top)))loadStrip(left,top,pageHeight)
   pending=true;setTimeout(warmBorder,0)
  }
  return
 }
 for(const x of [viewLeft-stripWidth,viewRight+stripWidth]){
  if(x>=-1024&&x<rightLimit()&&!strips.has(x)){
   loadStrip(x)
   pending=true
   setTimeout(warmBorder,0)
   break
  }
 }
}
function bounds(X){
 viewLeft=Math.max(-1024,Math.floor(-X/stripWidth)*stripWidth)
 viewRight=Math.min(rightLimit()-stripWidth,Math.floor((W-1-X)/stripWidth)*stripWidth)
}
let borderQueue=[]
function fieldGround(Y){
 const first=Math.floor(-Y/pageHeight)*pageHeight,last=Math.floor((H-1-Y)/pageHeight)*pageHeight
 const live=new Set()
 borderQueue=[]
 for(let top=first-pageHeight;top<=last+pageHeight;top+=pageHeight){
  const dy=Math.max(0,top+Y-H,-Y-top-pageHeight)
  if(dy>78)continue
  for(let left=viewLeft-stripWidth;left<=viewRight+stripWidth;left+=stripWidth){
   const key=pageKey(left,top)
   live.add(key)
   if(top<first||top>last||left<viewLeft||left>viewRight){
    if(!strips.has(key))borderQueue.push([left,top])
   }else ctx.drawImage(strips.get(key)??loadStrip(left,top,pageHeight),left,top)
  }
 }
 for(const key of strips.keys())if(!live.has(key)){strips.delete(key);depths.delete(key)}
 if(!pending&&borderQueue.length){pending=true;setTimeout(warmBorder,0)}
}
function ground(X,Y){
 bounds(X)
 if(zone==='field'){fieldGround(Y);return}
 const sy=Math.max(0,-Y-stripTop),h=Math.min(stripHeight-sy,H-Y-stripTop-sy)
 for(let left=viewLeft;left<=viewRight;left+=stripWidth){
  const img=strips.get(left)??loadStrip(left)
  ctx.drawImage(img,0,sy,stripWidth,h,left,stripTop+sy,stripWidth,h)
 }
 if(!pending&&((viewLeft>-1024&&!strips.has(viewLeft-stripWidth))||
 (viewRight<rightLimit()-stripWidth&&!strips.has(viewRight+stripWidth)))){
  pending=true
  setTimeout(warmBorder,0)
 }
}
const motes=Array.from({length:48},(_,i)=>[hash(i,1),hash(i,8),i*2])
function hud(){
 const x=26,y=26

 ctx.fillStyle=ink;ctx.fillRect(x-5,y-5,137,38)
 ctx.font='bold 14px monospace';ctx.fillStyle=white
 ctx.fillStyle=devMode?gold:white;ctx.fillText(devMode?'F8 ON · K 자재':'F8 샌드박스 OFF',x,y+9)
 ctx.fillStyle=ice
 ctx.fillText('Z '+String(Math.round(height(p.x,p.y))).padStart(3,' ')+' M',x,y+26)
 ctx.fillStyle=steel;ctx.fillRect(x+68,y+20,54,4)
 ctx.fillStyle=gold;ctx.fillRect(x+68,y+20,Math.round(clamp(height(p.x,p.y)/110)*54),4)
}
function tick(t){
 if(changingMode){requestAnimationFrame(tick);return}
 factoryTick()
 const dt=clamp((t-(last??t))/1000,0,.08);last=t
 if(flight){fly(dt);requestAnimationFrame(tick);return}
 updateTransit(dt)
 const dx=Number(keys.has('KeyD'))-Number(keys.has('KeyA')),dy=Number(keys.has('KeyS'))-Number(keys.has('KeyW'))
 const oldX=p.x,oldY=p.y
 if(!town&&!machinePanel&&!huntBlocked()&&!book&&!chart&&!transit&&!shipPanel)advance(p,dx,dy,dt,zone==='field'?combat.speed*combat.air.pace*(combat.energy>0?1:wild.exhaustedPace):1)
 const distance=Math.hypot(p.x-oldX,p.y-oldY)
 if(zone==='base')digTick(distance>0)
 miningTick(distance>0)
 if(distance)facing=4+Math.sign(p.x-oldX)+3*Math.sign(p.y-oldY)
 stride=distance?(stride+distance)%32:0
 idleTime=distance?0:idleTime+dt
 if(zone==="field"&&!transit&&!town)huntStep(dt,distance>0)
 if(saveReady)careerTick()
 const pose=poses[facing]
 const frame=distance?pose?.walk?.[Math.floor(stride/4)]:pose?.idle?.[Math.floor(idleTime/.95)%2]
 const motion=transit?transitPose():null
 const pilot=motion?.frame??(frame?.width&&frame.height?frame:fallbackPilot)
 const k=1-Math.exp(-10*dt)
 cx+=(p.x-cx)*k;cy+=(project(p.x,p.y)-cy)*k
 const X=Math.round(W/2-clamp(cx,-Math.max(0,1023-W/2),Math.max(0,rightLimit()-1-W/2))),Y=Math.round(zone==="field"?H*.56-cy:Math.max(H-501,H*.7-cy))
 const horizon=zone==="field"?Math.min(H,Y-wild.north*.707+175):zone==="cabin"?H:Math.min(H,Y-(outdoors()?176:125))
 if(horizon>0){
 ctx.save();ctx.beginPath();ctx.rect(0,0,W,horizon);ctx.clip()
 ctx.fillStyle='#101b28';ctx.fillRect(0,0,W,H)
 if(!inMine()){
 const scroll=zone==="field"?Math.sin(cx/850)*300:cx
 ctx.drawImage(sky,Math.round(W/2-900-scroll*.024),Math.round(H*.25-420-cy*.023))
 ctx.drawImage(moon,Math.round(W*.68-250-scroll*.115),Math.round(H*.16-213-cy*.1))
 if(outdoors())mountains.forEach((img,i)=>ctx.drawImage(img,Math.round(W/2-1050-scroll*(.23+i*.2)),Math.round(H*.7-340+i*31-cy*(.3+i*.22))))
 }
 ctx.restore()
 }
 ctx.save();ctx.translate(X,Y)
 ground(X,Y)
 if(zone==='base')plantWorld(X,Y)
 const actor=motion??p
 const px=Math.round(actor.x),py=Math.round(project(actor.x,actor.y))
 const trafficY=inMine()?74:zone==="plaza"?180:155
 if(inMine())drawVeins(false,X,Y)
 if(zone==="field")drawWild(X,Y,true)
 crowd(t,true);drawResidents(X,Y,t,true)
 if(p.y>=trafficY)activity(t)
 if(motion){
  animateEntrance(motion.progress)
  ctx.save()
  ctx.globalAlpha=1-clamp((motion.progress-.61)/.34)
 }
 shadow(ctx,px,py,12,pilot)
 const bob=miner.job?Math.round(2*Math.cos((performance.now()-miner.job.start)*Math.PI*2/equipment[miner.tool].period)):0
 if(zone==="field"&&!motion)drawHunter(pilot,px,py)
 else ctx.drawImage(pilot,px-100,py-180+bob)
 if(inMine()||zone==='base'&&estate.dig)miningMotion(px,py)
 if(motion)ctx.restore()
 foreground(px,py,actor.y,height(actor.x,actor.y))
 if(inMine())drawVeins(true,X,Y)
 if(zone==="field")drawWild(X,Y,false)
 crowd(t,false);drawResidents(X,Y,t,false)
 if(p.y<trafficY)activity(t)
 ctx.restore()
 const climate=zone==='field'?district(p.x,p.y):0
 const drift=[.026,.067,.015,-.009,-.055,.012,-.021][climate]
 ctx.fillStyle=['#e4dacc50','#eab48f66','#99908f80','#aec7ed76','#dbefffaa','#b3b88a75','#c5a8da88'][climate]
 if(outdoors()||inMine())for(const [u,v,i] of motes){
 const x=((u*W+t*drift-cx*1.32)%W+W)%W,y=((v*H+(climate===4?t*.042:0)+8*Math.sin(i+t*.002)-cy*1.18)%H+H)%H
 ctx.fillRect(x|0,y|0,1+i%4,1)
 }
 if(motion){
  ctx.save()
  ctx.globalAlpha=motion.fade
  ctx.fillStyle='#0c131d'
  ctx.fillRect(0,0,W,H)
  ctx.restore()
 }else{
  hud()
  if(zone==='base'&&machinePanel)showPlant()
  else if(plan.open&&zone==='base')builderOverlay(X,Y)
  else if(!minePanel()){
   if(zone==="cabin")cabinUI(X,Y)
   else stationUI(X,Y,t)
  }
  oreUI()
  if(zone==='base'&&!book&&!chart&&!plan.open&&!machinePanel){digHUD(X,Y);plantHint()}
  if(saveStatus)caption(saveStatus,W/2,78,saveFailed?'#ffaa83':ice)
  if(zone==="field")huntUI()
  townHUD(t)
 }
 requestAnimationFrame(tick)
}
bounds(Math.round(W/2-cx))
for(let x=viewLeft-stripWidth;x<=viewRight+stripWidth;x+=stripWidth){
 if(x>=-1024&&x<rightLimit())loadStrip(x)
}
requestAnimationFrame(tick)





