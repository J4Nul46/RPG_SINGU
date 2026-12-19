// Offline-only save. The account, material balances and structures share one CAS record.
const sandboxOwner=devMode?'sandbox-pilot':'offline-pilot'
let estate=createEstate(sandboxOwner),database,saveVersion=0,saveStatus='불러오는 중',saveFailed=false
let writing=Promise.resolve(),saveReady=false
function storageFault(){
 saveFailed=true;saveStatus='저장 불가 · 이전 저장 유지 · 다른 탭 또는 브라우저 설정 확인'
}
function snapshot(){
 return structuredClone({estate,life,atlas:{xp:combat.xp,regions:combat.regions,seen:combat.seen,samples:combat.samples},player:{...miner,job:null}})
}
function persistClaim(){
 if(!saveReady||saveFailed)return
 const record=snapshot()
 saveStatus='저장 중'
 writing=writing.then(()=>new Promise((resolve,reject)=>{
  if(saveFailed){resolve(true);return}
  const tx=database.transaction('claims','readwrite'),store=tx.objectStore('claims')
  const read=store.get(sandboxOwner)
  read.onsuccess=()=>{
   if((read.result?.version??0)!==saveVersion){tx.abort();return}
   store.put({...record,version:saveVersion+1},sandboxOwner)
  }
  tx.oncomplete=()=>{saveVersion++;saveStatus='';resolve(true)}
  tx.onabort=()=>reject(tx.error)
 })).catch(storageFault)
}
function readClaim(){
 return new Promise((resolve,reject)=>{
  const request=indexedDB.open(devMode?'singularity-dev-sandbox':'singularity-offline-construction',1)
  request.onupgradeneeded=()=>request.result.createObjectStore('claims')
  request.onerror=()=>reject(request.error)
  request.onblocked=()=>reject(Error("blocked"))
  request.onsuccess=()=>{
   database=request.result
   const read=database.transaction('claims').objectStore('claims').get(sandboxOwner)
   read.onerror=()=>reject(read.error)
   read.onsuccess=()=>resolve(read.result)
  }
 })
}
function restoreCareer(saved){
 if(saved.life)Object.assign(life,saved.life)
 if(saved.atlas)Object.assign(combat,saved.atlas)
}
const estateLoaded=(async()=>{
 try{
  const saved=await readClaim()
  if(saved){
   if(saved.estate.owner!==sandboxOwner||saved.estate.body!==claim.body||!saved.estate.buildings.every(b=>designs.has(b.key)))throw Error('incompatible')
   restoreCareer(saved)
   estate=saved.estate;saveVersion=saved.version
   Object.assign(miner,saved.player);vessel.cargo.slots=miner.cargo
  }
  syncCareer()
  if(devMode)devEquipment()
  const upgrade=!estate.pits||!estate.loose||estate.veins.some(v=>!v.left&&v.emptyAt==null)
  delete estate.dig
  estate.lastFactory=offlineTime()
  prepareGround(estate,estate.lastFactory)
  saveReady=true;saveStatus=''
  if(saved&&upgrade)persistClaim()
  if(!saved){
   for(const [ore,n] of blueprint.offlineKit){
    const stock=addStack(estate.stock,ore,n)
    if(!stock)throw Error('kit')
    estate.stock=stock
   }
   persistClaim()
  }
 }catch{storageFault();saveReady=true}
})()
function changeEstate(command){
 if(!saveReady||saveFailed)return saveStatus
 const result=offlineBuild(estate,{owner:sandboxOwner,zone,...p},miner.bag,{...command,revision:estate.revision})
 if(result.error)return result.error
 if(command.op==='build')record(life,command.key)
 if(command.op==='route')record(life,'belt')
 const previous=estate.buildings
 estate=result.estate;miner.bag=result.bag
 if(command.op!=='transfer'){
  props=fixtures('base');objects=makeObjects()
  const changed=[...previous.filter(b=>!estate.buildings.includes(b)),...estate.buildings.filter(b=>!previous.includes(b))]
  for(const x of strips.keys())if(changed.some(b=>x<b.x+185&&x+stripWidth>b.x-108)){
   strips.delete(x);depths.delete(x)
  }
 }
 persistClaim()
 return ''
}
function baseScene(){
 const structures=estate.buildings.map(b=>{
  const {w,d}=footprint(b),img=buildingImage(b)
  const base=Math.round(project(b.x,b.y)),ground=['floor','pad','belt','bend','reverse'].includes(b.key)
  return {x:b.x,y:b.y+(ground?-500:d/2),base,w:w/2,h:d,type:b.key,img,spans:ground?[]:silhouette(img),depth:ground?-900+(b.key==='floor'?0:1):b.y+d/2+height(b.x,b.y),ground}
 })
 return structures
}
const facilityAtlas=new Map()
function buildingImage(b){
 const token=b.key+'-'+b.dir
 if(facilityAtlas.has(token))return facilityAtlas.get(token)
 const c=surface(200,224),{w,d}=footprint(b),k=b.key,h=Math.round(d*.707),l=-w/2,t=-Math.floor(h/2)
 c.translate(100,180)
 const line='#24313b',shadowColor='#394955',dark='#53646c',mid='#819093',light='#bcc2b9',cream='#ded6bd',warm='#c58e57',cool='#89c9c3'
 function box(x,y,a,b,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b))}
 function plate(x,y,a,b,color=mid){
  box(x,y,a,b,line);box(x+1,y+1,a-2,b-2,color)
  box(x+1,y+1,a-2,1,light);box(x+a-3,y+2,2,b-3,'#1b2b3947')
  box(x+1,y+b-3,a-2,2,'#17243552')
 }
 function vent(x,y,a,b){
  box(x,y,a,b,line)
  for(let i=1;i<b;i+=3)box(x+1,y+i,a-2,1,dark)
 }
 function block(x,y,a,b,z,color=mid){
  plate(x,y-z+b-2,a,z+2,dark)
  for(let i=3;i<a-2;i+=10){
   box(x+i,y+b-z,2,z-1,shadowColor);box(x+i+2,y+b-z,1,z-2,mid)
  }
  plate(x,y-z,a,b,color)
  box(x+2,y-z+b,a-4,2,'#19293699')
 }
 function tank(x,y,r,z,color){
  for(let i=-r;i<=r;i++){
   const j=Math.floor(Math.sqrt(r*r-i*i)*.55)
   box(x+i,y-z+j,1,z,i< -r*.5?mid:i<0?color:i<r*.6?dark:shadowColor)
   box(x+i,y-z-j,1,j*2+1,light)
   for(const n of [.24,.8])box(x+i,y-z+j+z*n,1,2,line)
   box(x+i,y+j,1,1,line)
  }
  plate(x-4,y-z-3,9,6,dark)
 }
 function arrow(x,y,dir,color){
  for(let i=0;i<5;i++)for(const sign of [-1,1]){
   const a=sign*i,v=3-i
   box(x+[a,v,a,-v][dir]-1,y+[v,a,-v,a][dir]-1,2,2,color)
  }
 }
 let z=0
 if(k!=='door')plate(l,t,w,h,dark)
 if(k==='pad'||k==='floor'){
  for(let y=t+2;y<t+h-3;y+=10)for(let x=l+2;x<l+w-3;x+=16){
   box(x,y,Math.min(15,l+w-x-1),Math.min(9,t+h-y-1),k==='pad'?shadowColor:'#657378')
   box(x+1,y+1,2,1,mid)
  }
  if(k==='pad'){
   for(const s of [-1,1]){
    box(s*19-3,-14,6,29,cream)
    for(let j=-30;j<=30;j+=10)box(s*60,j,5,5,warm)
    for(const v of [-1,1])box(s*48-8,v*31,16,2,light)
   }
   box(-18,-2,36,5,cream)
  }
 }else if(['home','lab','store'].includes(k)){
  z=k==='store'?35:42
  block(l,t,w,h,z,k==='lab'?'#859fa0':k==='home'?light:'#938777')
  const front=t+h
  for(const x of [l+3,-l-9])plate(x,front-z,6,z,mid)
  if(k==='store'){
   vent(-14,front-25,28,24)
   for(let i=0;i<4;i++)box(-12+i*7,front-27,4,3,warm)
   for(let x=l+7;x<-l-5;x+=7)box(x,t-z+3,2,h-7,dark)
  }else{
   box(l+11,front-32,w-22,10,line)
   for(let x=l+13;x<-l-16;x+=8)box(x,front-30,6,5,cool)
   plate(-7,front-20,14,20,shadowColor);box(-4,front-18,8,2,warm)
   if(k==='lab'){tank(4,-z,14,9,cool);box(13,-z-28,2,22,line);box(12,-z-29,4,3,warm)}
   else {plate(-18,-z-10,36,19,dark);vent(-14,-z-7,28,13)}
  }
 }else if(k==='wall'||k==='door'||k==='fence'){
  z=k==='fence'?17:29
  if(k==='wall')block(l,t,w,h,z)
  if(k==='fence'){
   for(const level of [5,12])box(l,t-level,w,h,dark)
  }
  for(const s of [-1,1]){
   const x=s*(w/2-3)-2,y=s*(h/2-3)
   plate(x,y-z,5,z,mid);box(x,y-z,5,3,k==='door'?cool:warm)
  }
  if(k==='door')plate(l,t-z,w,h,dark)
 }else if(k==='lamp'){
  z=38;plate(-3,-37,6,38,dark);plate(-6,-43,12,9,mid);box(-5,-41,10,4,'#ffe3a6')
  glow(c,0,-39,18,'#ffe4aa50')
 }else if(k==='drum'){z=21;tank(0,1,10,z,warm)}
 else if(k==='bench'){
  z=14;block(l,t,w,h,z,'#92816a');vent(l+4,t-z+4,11,8)
  plate(-2,-z-9,12,10,line);box(0,-z-7,7,5,cool);box(l+3,3,9,3,warm)
 }else if(conveyor(k)){
  z=2
  for(let i=t+2;i<t+h-2;i+=4)box(l+2,i,w-4,2,line)
  if(beltTile(k))beltSkin(c,b)
  if(k==='split'||k==='merge'){
   plate(l+2,t+1,w-4,h-2,shadowColor)
   for(const s of [-1,1])arrow(10*s,0,k==='split'?(s===1?1:3):(s===1?3:1),cool)
  }
 }else{
  z=18;block(l,t,w,h,z,mid)
  if(k==='solar'){
   for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++){
    plate(i*11-5,j*12-24,11,12,'#405974')
    box(i*11-3,j*12-21,7,1,'#87aabe')
   }
  }
  if(k==='pole'){plate(-3,-54,6,53,dark);plate(-10,-52,20,6,warm);box(-1,-57,3,4,cool)}
  if(k==='assembly'){
   block(-24,-16,48,27,26,light)
   for(const s of [-1,1]){plate(s*14-4,-48,8,32,warm);plate(s*7-8,-49,16,6,dark)}
   vent(-13,-12,26,10)
  }
  if(k==='bore'){tank(0,-14,17,26,dark);tank(0,-40,10,12,warm);vent(-9,-18,18,12)}
  if(k==='rig'){
   for(const x of [-15,10]){plate(x,-58,6,54,warm);box(x,-45,6,6,line)}
   for(let j=0;j<7;j++)plate(-7+j*.5,-46+j*5,15-j,6,j%2?dark:light)
   plate(-19,-62,38,12,warm);vent(-13,-60,26,8)
  }
  if(k==='kiln'){
   tank(-4,-17,14,24,'#ab7653');tank(13,-19,5,34,dark)
   plate(-11,-6,22,12,line);box(-8,-4,16,5,'#ca8654')
  }
  if(k==='mill'){
   block(l+4,t+3,w-8,18,33,dark)
   for(let i=-1;i<=1;i++)tank(i*11,-18,5,9,light)
   vent(l+6,t+h-14,w-12,9)
  }
  if(k==='gen'){
   for(let j=-1;j<=1;j++)tank(j*12,-18,6,20,warm)
   vent(-13,-6,26,11);box(11,-21,4,9,cool)
  }
  if(k==='cell'){
   for(let j=-1;j<=1;j++)plate(j*8-3,-33,7,20,'#668c8a')
   for(let i=0;i<3;i++)box(-10+i*7,-3,5,3,cool)
  }
 }
 // External couplers follow the same faces used by the future logistics graph.
 if(!beltTile(k))for(const port of portsOf({...b,x:0,y:0})){
  const px=Math.round(port.x*.83),py=Math.round(port.y*.56)-z
  if(port.face%2)plate(px-3,py-6,7,13,port.input?dark:warm)
  else plate(px-6,py-3,13,7,port.input?dark:warm)
  box(px-2,py-1,5,3,port.input?cool:cream)
 }
 const edgeX=[0,w/2-4,0,-w/2+4][b.dir],edgeY=[h/2-3,0,-h/2+3,0][b.dir]
 if(!['lamp','drum','wall','door','fence'].includes(k)){
  if(!beltTile(k))box(edgeX-4,edgeY-z-3,9,7,line)
  if(beltTile(k))arrow(0,-1,b.dir,warm)
  else arrow(edgeX,edgeY-z,b.dir,warm)
 }else box(edgeX-1,edgeY-z,3,2,cream)
 facilityAtlas.set(token,c.canvas);return c.canvas
}
const plan={open:false,group:0,key:'home',dir:0,mode:'build',id:0,x:0,y:0,shift:false,X:0,Y:0,note:'',until:0}
const categories=['기지','구조','설비','물류','공장']
const buildScale=()=>Math.min(1,H/506,W/815)
const menuItems=()=>blueprint.buildings.filter(v=>v.group===plan.group&&!['bend','reverse'].includes(v.key))
function planReset(mode='build'){
 anchors=[];plan.mode=mode;plan.id=0;plan.note=''
}
function builderKey(code){
 if(zone!=='base'||book||chart)return false
 if(code==='Escape'&&anchors.length){anchors=[];return true}
 if(code==='KeyB'||plan.open&&code==='Escape'){
  if(code==='Escape'&&plan.mode!=='build'){planReset();return true}
  plan.open=!plan.open;planReset();keys.clear();return true
 }
 if(!plan.open)return false
 if(code==='KeyR')plan.dir=(plan.dir+1)%4
 if(code==='KeyV')planReset('select')
 if(code==='KeyX')planReset('remove')
 if(/^Digit[1-5]$/.test(code)){plan.group=Number(code.at(-1))-1;planReset();plan.key=menuItems()[0].key}
 return true
}
function planMouse(e){
 plan.x=e.clientX/innerWidth*W;plan.y=e.clientY/innerHeight*H;plan.shift=e.shiftKey
}
addEventListener('mousemove',planMouse)
function proposed(){
 const spec=designs.get(plan.key),unit=plan.shift?1:spec.snap
 let x=Math.round((plan.x-plan.X)/unit)*unit,y=(plan.y-plan.Y)*Math.SQRT2
 for(let j=0;j<5;j++)y=(plan.y-plan.Y)*Math.SQRT2+claimHeight(x,y)
 y=Math.round(y/unit)*unit
 if(plan.key==='rig'){
  const v=estate.veins.find(v=>Math.hypot(v.x-x,project(v.x,v.y)+plan.Y-plan.y)<32)
  if(v){x=v.x;y=v.y}
 }
 const candidate={id:plan.id,key:plan.key,x,y,dir:plan.dir}
 if(!plan.shift&&plan.key!=='rig'&&spec.ports.length){
  let best=beltPitch
  for(const v of estate.buildings)if((conveyor(v.key)||conveyor(plan.key)||v.key==="store"||plan.key==="store")&&v.id!==plan.id&&Math.abs(v.x-x)<96&&Math.abs(v.y-y)<96)
   for(const a of portsOf({...candidate,x,y}))for(const b of portsOf(v)){
    const d=Math.hypot(a.x-b.x,a.y-b.y)
    if(a.input!==b.input&&(a.face+2)%4===b.face&&d<best){best=d;candidate.x=x+b.x-a.x;candidate.y=y+b.y-a.y}
   }
 }
 return candidate
}
function pickBuilding(){
 const x=plan.x-plan.X,y=plan.y-plan.Y
 const ordered=estate.buildings.filter(b=>covers(b,x,b.y)&&Math.abs(y-project(b.x,b.y))<=footprint(b).d*.355+2)
 return ordered.find(b=>b.key!=='floor')??ordered[0]
}
function planMessage(s){plan.note=s;plan.until=performance.now()+2000}
addEventListener('click',e=>{
 if(!plan.open||zone!=='base'||transit)return
 planMouse(e)
 const scale=buildScale(),u=plan.x/scale,v=plan.y/scale
 if(u<242&&v<480){
  if(v>=52&&v<84){
   plan.group=clamp(Math.floor((u-12)/45),0,4);planReset();plan.key=menuItems()[0].key
  }else if(v>=86&&v<356){
   const next=menuItems()[Math.floor((v-86)/45)]
   if(next){planReset();plan.key=next.key}
  }else if(v>=432&&v<474)planReset(u<83?'build':u<159?'select':'remove')
  return
 }
 if(routing()){
  if(e.detail===2){commitRoute();return}
  const point=beltPoint(),last=anchors.at(-1)
  if(!last||point.x!==last.x||point.y!==last.y)anchors.push(point)
  return
 }
 if(plan.mode==='select'||plan.mode==='remove'){
  const old=pickBuilding()
  if(!old){planMessage('시설 바닥을 선택하세요');return}
  if(plan.mode==='remove'){
   const error=changeEstate({op:'remove',id:old.id})
   planMessage(error||'철거 완료');return
  }
  plan.id=old.id;plan.key=old.key;plan.dir=old.dir;plan.group=designs.get(old.key).group;plan.mode='move'
  return
 }
 const error=changeEstate({...proposed(),op:plan.mode})
 if(!error&&plan.mode==='move')planReset('select')
 planMessage(error||'배치 완료')
})
let snapSheet=null
function gridSheet(step){
 if(snapSheet?.step===step)return snapSheet.canvas
 const c=surface(2*claim.extent,700)
 c.fillStyle='#b1d6d455'
 for(let x=Math.ceil(-claim.extent/step)*step;x<claim.extent;x+=step)
  for(let y=Math.ceil((rim(x)+10)/step)*step;y<claim.south;y+=step)
   c.fillRect(x+claim.extent,Math.round(project(x,y))+310,1,1)
 snapSheet={step,canvas:c.canvas}
 return c.canvas
}
function builderOverlay(X,Y){
 plan.X=X;plan.Y=Y
 const scale=buildScale(),b=proposed(),spec=designs.get(plan.key),{w,d}=footprint(b)
 const placing=plan.mode==='build'||plan.mode==='move',preview=placing?offlineBuild(estate,{owner:sandboxOwner,zone,...p},miner.bag,{...b,op:plan.mode,revision:estate.revision}):null
 const error=saveFailed?saveStatus:preview?.error
 ctx.save()
 ctx.translate(X,Y)
 ctx.drawImage(gridSheet(spec.snap),-claim.extent,-310)
 for(const v of estate.buildings){
  if(v.x+X< -90||v.x+X>W+90)continue
  for(const port of portsOf(v)){
   ctx.fillStyle=port.input?'#53acff':'#ff973f'
   ctx.fillRect(Math.round(port.x)-3,Math.round(project(port.x,port.y))-3,6,6)
  }
 }
 for(const node of estate.veins){
  if(Math.abs(node.x+X-W/2)>W/2+60)continue
  caption(springText(node),node.x,project(node.x,node.y)-46,ice,12)
 }
 const routeView=routing()?draftRoute():null
 if(routeView)drawRoute(routeView)
 else if(placing&&(plan.x>242*scale||plan.y>480*scale)){
  const v=Math.round(project(b.x,b.y))
  ctx.globalAlpha=.75;ctx.drawImage(buildingImage(b),b.x-100,v-180);ctx.globalAlpha=1
  ctx.fillStyle=error?'#ff7f685e':'#80e7c458';ctx.strokeStyle=error?'#ff9c80':'#aeefd5'
  ctx.fillRect(b.x-w/2,v-d*.354,w,d*.707);ctx.strokeRect(b.x-w/2,v-d*.354,w,d*.707)
  for(const port of portsOf(b)){
   ctx.fillStyle=port.input?'#53acff':'#ff973f';ctx.fillRect(port.x-3,project(port.x,port.y)-3,6,6)
  }
  const tip=error||socketWarning(b)
  caption(tip||'설치 가능',b.x,v+Math.ceil(d*.36)+25,tip?'#ffad92':ice,12)
 }else if(!placing){
  const target=pickBuilding()
  if(target){
   const spec=designs.get(target.key)
   caption(spec.name+(plan.mode==='remove'?'  반환 '+target.paid.map(([id,n])=>minerals[id].name+' '+Math.floor(n*blueprint.refund)).join(' '):''),target.x,project(target.x,target.y)-65,gold)
  }
 }
 ctx.restore();ctx.save();ctx.scale(scale,scale)
 const label=(s,x,y,color=white,size=13)=>{
  ctx.fillStyle=color;ctx.font='bold '+size+'px Malgun Gothic';ctx.textAlign='left';ctx.fillText(s,x,y)
 }
 ctx.fillStyle='#112130f5';ctx.fillRect(10,10,231,465)
 label('ASTER  /  건설',22,37,ice,16);label(estate.buildings.length+' 동',177,36)
 categories.forEach((name,i)=>label(i+1+' '+name,14+i*45,72,plan.group===i?gold:white,11))
 menuItems().forEach((v,i)=>{
  const row=86+i*45
  ctx.fillStyle=v.key===plan.key?'#455d67':'#233542';ctx.fillRect(16,row,218,43)
  const icon=buildingImage({key:v.key,dir:0}),size=Math.min(156,Math.max(54,v.w,v.d+35))
  ctx.drawImage(icon,100-size/2,Math.min(224-size,165-size/2),size,size,21,row+2,48,40)
  label(v.name,79,row+19);label(v.w+' × '+v.d,79,row+35,ice,11)
 })
 label(plan.mode==='move'?'재배치 · 비용 없음':spec.name+'  '+['남','동','북','서'][plan.dir]+'  '+w+'×'+d,22,369,gold)
 ;(routeView?.cost??spec.cost).forEach(([id,n],i)=>{
  const have=[...miner.bag,...estate.stock].reduce((s,it)=>s+(it?.id===id?it.count:0),0)
  const x=20+i*72
  ctx.drawImage(oreImage(id),x,380,22,22);label(minerals[id].name,x+22,395,white,11)
  label((devMode?'∞':have)+' / '+n,x+5,417,!devMode&&have<n?'#ff9882':ice)
 })
 ;['설치','V 이동','X 철거'].forEach((name,i)=>{
  ctx.fillStyle=(i===0?plan.mode==='build':i===2?plan.mode==='remove':plan.mode!=='remove'&&plan.mode!=='build')?'#526b71':'#2c4051'
  ctx.fillRect(16+i*74,433,70,34);label(name,28+i*74,454)
 })
 ctx.restore()
 const cx=(W+240*scale)/2
 if(routeView){caption('클릭 연장 · R 꺾임 · Enter/더블클릭 설치 · Ctrl+Z 취소 · Esc 초기화',cx,H-28);caption(performance.now()<plan.until?plan.note:routeError(routeView)||routeView.tiles.length+'칸 · Y 기존 라인 반전',cx,H-59,gold);return}
 caption('R 회전   Shift 자유 배치   WASD 이동   B 종료',cx,H-28)
 caption(performance.now()<plan.until?plan.note:placing?'클릭 배치  ·  파랑 입력 / 주황 출력':'시설 바닥 클릭  ·  Esc 취소',cx,H-59,gold)
}
