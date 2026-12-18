// Offline clock only. Production time and random rolls are supplied by the account host.
let digLayer=0,digX=0,digY=0,soilCheck=0,rareFind=null
const holes=new Map()
function pitSprite(layer){
 if(holes.has(layer))return holes.get(layer)
 const c=surface(40,32),w=Math.min(14,soil.cell*.39)
 for(let j=-7;j<=7;j++){
  const r=Math.round(w*Math.sqrt(1-j*j/50)+hash(j,42)*2)
  c.fillStyle=j<0?'#46494b':'#aa9d89';c.fillRect(19-r,15+j,r*2+3,1)
  c.fillStyle=j<0?'#272e37':'#514f4d';c.fillRect(21-r,15+j,r*2-1,1)
  if(Math.abs(j)<5){
   c.fillStyle=j<2?'#202631':'#36383c';c.fillRect(23-r,15+j,Math.max(1,r*2-5),1)
  }
 }
 for(let k=0;k<18;k++){
  const a=hash(k,14)*Math.PI*2,r=w+hash(k,26)*4
  const x=Math.round(20+Math.cos(a)*r),y=Math.round(15+Math.sin(a)*r*.63)
  c.fillStyle='#37393b';c.fillRect(x,y,3,2)
  c.fillStyle=k%2?'#aaa295':'#827f77';c.fillRect(x,y-1,2,2)
  c.fillStyle='#cdc2a9';c.fillRect(x,y-1,1,1)
 }
 c.fillStyle='#121925';c.fillRect(16,14,8,Math.min(5,layer+1))
 holes.set(layer,c.canvas);return c.canvas
}
function paintPits(c,left){
 for(const pit of Object.values(estate.pits)){
  if(pit.x<left-21||pit.x>=left+stripWidth+21)continue
  c.drawImage(pitSprite(pit.layer),pit.x-20,Math.round(project(pit.x,pit.y))-15)
 }
}
function clearPitCache(x){
 for(const left of strips.keys())if(left<x+21&&left+stripWidth>x-21){
  strips.delete(left);depths.delete(left)
 }
}
function springText(v){
 const r=soil.springs[v.id]
 const wait=v.emptyAt==null||!r.renew?'':' · '+(v.left?'재생 중':Math.max(0,Math.ceil((v.emptyAt-offlineTime())/1000+r.waitSec+60/r.perMinute))+'초')
 return minerals[v.ore].name+' '+v.left+'/'+r.max+wait
}
function targetSoil(mx,my){
 const x=Math.round(mx-digX)
 let y=(my-digY)*Math.SQRT2
 for(let i=0;i<6;i++)y=(my-digY)*Math.SQRT2+claimHeight(x,y)
 const v=estate.veins.find(v=>Math.abs(v.x-x)<22&&Math.abs(project(v.x,v.y)+digY-my-10)<20)
 return v?{x:v.x,y:v.y}:{x,y:Math.round(y)}
}
function commandDig(op,extra={}){
 const actor={...miner,...p,zone,owner:sandboxOwner}
 const result=digAction(estate,actor,{op,revision:estate.revision,...extra},offlineTime())
 miner.bag=actor.bag
 return result
}
function startDig(mx,my){
 if(machinePanel||wireStart||saveFailed||estate.dig||!saveReady||transit||chart||book||plan.open)return
 const point=targetSoil(mx,my)
 const result=commandDig('digStart',{...point,layer:digLayer})
 if(result.error){notifyMiner(result.error);return}
 const job=estate.dig
 const a=Math.round(Math.atan2(job.y-p.y,job.x-p.x)*4/Math.PI)
 facing=[5,8,7,6,3,0,1,2][(a+8)%8]
}
function digInput(code){
 if(estate.dig&&['Escape','KeyB','KeyT','KeyI','KeyG','KeyE','KeyM'].includes(code)){
  commandDig('digCancel')
  if(code==='Escape')return true
 }
 if(plan.open||book||chart||estate.dig)return false
 if(code==='KeyQ'){
  const next=digLayer+1
  digLayer=soil.layers[next]?.meters<=soil.limits[miner.tool]?next:0
  notifyMiner('굴착 깊이 '+soil.layers[digLayer].meters+' m');return true
 }
 return false
}
function digTick(moving){
 const t=offlineTime()
 if(soil.layers[digLayer].meters>soil.limits[miner.tool])digLayer=0
 if(t>=soilCheck){
  soilCheck=t+1000
  prepareGround(estate,t,clearPitCache)
 }
 const job=estate.dig
 if(!job)return
 if(moving||book||transit||plan.open||chart||saveFailed){commandDig('digCancel');return}
 if(t<job.start+job.ms)return
 const result=commandDig('digFinish')
 if(result.error){
  if(estate.dig)commandDig('digCancel')
  notifyMiner(result.error);return
 }
 const r=result.reward
 record(life,job.key.startsWith("v")?"mine":"dig",1,0)
 clearPitCache(job.x)
 persistClaim()
 if(r.item>=0)selectedOre=r.item
 const label=r.item===-3?'발견 없음':(r.item<0?soil.loose[r.item+2]:minerals[r.item].name)+' +'+r.count
 notifyMiner(label)
 if(r.special)rareFind={...job,label,t:performance.now()}
}
function digHUD(X,Y){
 digX=X;digY=Y
 const job=estate.dig,now=performance.now()
 const point=job??targetSoil(plan.x,plan.y)
 const q=digQuote(estate,{...p,...miner},point.x,point.y,digLayer)
 ctx.save()
 if(job||Math.hypot(q.x-p.x,q.y-p.y)<=soil.range){
  const u=X+q.x,v=Y+project(q.x,q.y)
  ctx.strokeStyle=q.error?'#d49278':'#9bccba'
  ctx.beginPath();ctx.ellipse(u,v,14,8,0,0,Math.PI*2);ctx.stroke()
  const rule=soil.strata[q.profile]
  const reset=!q.vein&&!q.left&&rule.renew?' · '+Math.max(0,Math.ceil((estate.pits[q.key].emptyAt-offlineTime())/1000+rule.resetSec))+'초':''
  const info=q.vein?springText(q.vein):soil.profiles[q.profile]+' · 잔량 '+q.left+reset
  caption(info+'  '+(q.error||((q.ms/1000).toFixed(1)+'초')),u,v+34,ice,12)
  if(job){
   ctx.fillStyle=ink;ctx.fillRect(u-45,v+12,90,5)
   ctx.fillStyle=gold;ctx.fillRect(u-45,v+12,90*clamp((offlineTime()-job.start)/job.ms),5)
  }
 }
 if(rareFind&&now-rareFind.t<1600){
  const v=(now-rareFind.t)/1600,u=X+rareFind.x,y=Y+project(rareFind.x,rareFind.y)
  ctx.globalAlpha=1-v
  ctx.fillStyle='#ffdf99'
  for(let i=0;i<12;i++)ctx.fillRect(u+Math.cos(i*2.4)*(12+v*46),y-55*v+Math.sin(i*2.4)*15,2,3)
  caption('희귀 발견  ·  '+rareFind.label,u,y-38-v*36,gold,16)
  ctx.globalAlpha=1
 }
 if(now<until)caption(notice,W/2,H-110,gold)
 caption('클릭 굴착   Q 깊이 '+soil.layers[digLayer].meters+' / '+soil.limits[miner.tool]+' m   T 장비   B 건설   I 보급함',W/2,H-71,ice)
 caption('암석 '+estate.loose[0]+'    먼지 '+estate.loose[1],W-100,41)
 ctx.restore()
}
