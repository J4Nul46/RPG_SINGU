// ASTER build panel and ground overlay, restored from the offline builder. Actions are server requests.
const categories=['기지','구조','설비','물류','공장']
let buildGroup=0,buildKey='home',buildNote='',buildUntil=0,gridCache=null
const buildScale=()=>Math.min(1,H/506,W/815)
const menuItems=()=>blueprint.buildings.filter(v=>v.group===buildGroup&&!['bend','reverse'].includes(v.key))
const buildMode=()=>placing==='remove'?'remove':placing==='pick'||movingId?'select':'build'
const haveOf=id=>[...selfPlayer.bag,...estate.stock].reduce((n,it)=>n+(it?.id===id?it.count:0),0)
function buildMessage(s){buildNote=s;buildUntil=performance.now()+2500}
function buildOpen(){
 if(!designs.has(placing)&&placing!=='pick'&&placing!=='remove')placing=buildKey
}
function buildChoose(key){buildKey=key;placing=key;anchors=[];movingId=0}
function buildCategory(i){buildGroup=clamp(i,0,4);buildChoose(menuItems()[0].key)}
function buildMove(){placing='pick';anchors=[];movingId=0}
function buildRemove(){placing='remove';anchors=[];movingId=0}
function buildCandidate(x,y,dir,shift){
 const spec=designs.get(placing),unit=shift?1:spec.snap
 const c={key:placing,x:Math.round(x/unit)*unit,y:Math.round(y/unit)*unit,dir}
 if(!shift&&placing!=='rig'&&spec.ports.length){
  let best=beltPitch
  for(const v of estate.buildings)if((conveyor(v.key)||conveyor(placing)||v.key==='store'||placing==='store')&&v.id!==movingId&&Math.abs(v.x-c.x)<96&&Math.abs(v.y-c.y)<96)
   for(const a of portsOf(c))for(const b of portsOf(v)){
    const d=Math.hypot(a.x-b.x,a.y-b.y)
    if(a.input!==b.input&&(a.face+2)%4===b.face&&d<best){best=d;c.x+=b.x-a.x;c.y+=b.y-a.y}
   }
 }
 return c
}
function pickBuilding(){
 const x=plan.x-plan.X,y=plan.y-plan.Y
 const hits=estate.buildings.filter(b=>Math.abs(b.x-x)<footprint(b).w/2&&Math.abs(y-project(b.x,b.y))<=footprint(b).d*.355+2)
 return hits.find(b=>b.key!=='floor')??hits[0]
}
function gridSheet(step){
 if(gridCache?.step===step)return gridCache.canvas
 const c=surface(2*claim.extent,700)
 c.fillStyle='#b1d6d455'
 for(let x=Math.ceil(-claim.extent/step)*step;x<claim.extent;x+=step)
  for(let y=Math.ceil((rim(x)+10)/step)*step;y<claim.south;y+=step)
   c.fillRect(x+claim.extent,Math.round(project(x,y))+310,1,1)
 gridCache={step,canvas:c.canvas}
 return c.canvas
}
function routeIssue(r){
 if(r.req.cells.some((p,i)=>i&&((p.x-r.req.cells[0].x)%beltPitch||(p.y-r.req.cells[0].y)%beltPitch)))return '포트 간격 불일치 · 설비 위치 조정'
 if(!r.tiles.length||r.tiles.length+estate.buildings.length>blueprint.limit)return '건설 한도 초과'
 if(r.tiles.some(b=>b.invalid))return '경로 충돌 · 간격 또는 방향 확인'
 if(r.cost.some(([id,n])=>haveOf(id)<n))return '재료 부족'
 for(const b of [r.tiles[0],r.tiles.at(-1)]){const hint=socketWarning(b);if(hint)return hint}
 return ''
}
function buildCaption(str,x,y,color=white,size=14){
 ctx.font='bold '+size+'px Malgun Gothic';ctx.textAlign='center'
 const w=Math.ceil(ctx.measureText(str).width/2)+10
 ctx.fillStyle='#172330ec';ctx.fillRect(Math.round(x)-w,Math.round(y)-17,w*2,25)
 ctx.fillStyle=color;ctx.fillText(str,Math.round(x),Math.round(y))
}
// World layer, drawn inside the camera translate.
function buildWorld(){
 const scale=buildScale(),spec=designs.get(placing),mode=buildMode()
 const step=(spec&&mode!=='remove'?spec.snap:designs.get('floor')?.snap)||4
 ctx.drawImage(gridSheet(step),-claim.extent,-310)
 for(const v of estate.buildings){
  if(v.x+X<-90||v.x+X>W+90)continue
  for(const port of portsOf(v)){ctx.fillStyle=port.input?'#53acff':'#ff973f';ctx.fillRect(Math.round(port.x)-3,Math.round(project(port.x,port.y))-3,6,6)}
 }
 for(const node of estate.veins){
  if(Math.abs(node.x+X-W/2)>W/2+60)continue
  buildCaption(springText(node),node.x,project(node.x,node.y)-46,ice,12)
 }
 const outside=plan.x>242*scale||plan.y>480*scale
 const route=placing==='belt'&&!movingId?draftRoute():null
 if(route){drawRoute(route);return}
 if(mode!=='remove'&&spec&&aim&&outside){
  const b={id:movingId||undefined,key:placing,dir,x:aim.x,y:aim.y},{w,d}=footprint(b),v=Math.round(project(b.x,b.y))
  let error=siteError(estate,selfPlayer,b)
  if(!error&&!movingId&&spec.cost.some(([id,n])=>haveOf(id)<n))error='재료 부족'
  ctx.globalAlpha=.75;ctx.drawImage(buildingImage(b),b.x-100,v-180);ctx.globalAlpha=1
  ctx.fillStyle=error?'#ff7f685e':'#80e7c458';ctx.strokeStyle=error?'#ff9c80':'#aeefd5'
  ctx.fillRect(b.x-w/2,v-d*.354,w,d*.707);ctx.strokeRect(b.x-w/2,v-d*.354,w,d*.707)
  for(const port of portsOf(b)){ctx.fillStyle=port.input?'#53acff':'#ff973f';ctx.fillRect(port.x-3,project(port.x,port.y)-3,6,6)}
  const tip=error||socketWarning(b)
  buildCaption(tip||'설치 가능',b.x,v+Math.ceil(d*.36)+25,tip?'#ffad92':ice,12)
 }else if(mode!=='build'&&outside){
  const target=pickBuilding()
  if(target){
   buildCaption(designs.get(target.key).name+(mode==='remove'?'  반환 '+(target.paid||[]).map(([id,n])=>minerals[id].name+' '+Math.floor(n*blueprint.refund)).join(' '):''),target.x,project(target.x,target.y)-65,gold)
  }
 }
}
// Screen layer: the 231 x 465 ASTER panel and bottom hints.
function buildPanel(){
 const scale=buildScale(),mode=buildMode(),spec=designs.get(buildKey)
 const route=placing==='belt'&&!movingId?draftRoute():null
 ctx.save();ctx.scale(scale,scale)
 const label=(s,x,y,color=white,size=13)=>{ctx.fillStyle=color;ctx.font='bold '+size+'px Malgun Gothic';ctx.textAlign='left';ctx.fillText(s,x,y)}
 ctx.fillStyle='#112130f5';ctx.fillRect(10,10,231,465)
 label('ASTER  /  건설',22,37,ice,16);label(estate.buildings.length+' 동',177,36)
 categories.forEach((name,i)=>label(i+1+' '+name,14+i*45,72,buildGroup===i?gold:white,11))
 menuItems().forEach((v,i)=>{
  const row=86+i*45
  ctx.fillStyle=v.key===buildKey&&mode!=='remove'?'#455d67':'#233542';ctx.fillRect(16,row,218,43)
  const icon=buildingImage({key:v.key,dir:0}),size=Math.min(156,Math.max(54,v.w,v.d+35))
  ctx.drawImage(icon,100-size/2,Math.min(224-size,165-size/2),size,size,21,row+2,48,40)
  label(v.name,79,row+19);label(v.w+' × '+v.d,79,row+35,ice,11)
 })
 const active=designs.get(placing)||spec
 label(mode==='select'&&movingId?'재배치 · 비용 없음':mode==='remove'?'철거':active.name+'  '+['남','동','북','서'][dir]+'  '+footprint({key:active.key,dir}).w+'×'+footprint({key:active.key,dir}).d,22,369,gold)
 if(mode!=='remove')(route?.cost??active.cost).forEach(([id,n],i)=>{
  const x=20+i*72,have=haveOf(id)
  ctx.drawImage(oreImage(id),x,380,22,22);label(minerals[id].name,x+22,395,white,11)
  label(have+' / '+n,x+5,417,have<n?'#ff9882':ice)
 })
 ;['설치','V 이동','X 철거'].forEach((name,i)=>{
  ctx.fillStyle=(i===0?mode==='build':i===2?mode==='remove':mode==='select')?'#526b71':'#2c4051'
  ctx.fillRect(16+i*74,433,70,34);label(name,28+i*74,454)
 })
 ctx.restore()
 const cx=(W+240*scale)/2
 if(route){
  buildCaption('클릭 연장 · R 꺾임 · Enter/더블클릭 설치 · Ctrl+Z 취소 · Esc 초기화',cx,H-28)
  buildCaption(performance.now()<buildUntil?buildNote:routeIssue(route)||route.tiles.length+'칸 · Y 기존 라인 반전',cx,H-59,gold)
  return
 }
 buildCaption('R 회전   Shift 자유 배치   WASD 이동   B 종료',cx,H-28)
 buildCaption(performance.now()<buildUntil?buildNote:mode==='build'?'클릭 배치  ·  파랑 입력 / 주황 출력':'시설 바닥 클릭  ·  Esc 취소',cx,H-59,gold)
}
function buildPanelClick(e){
 const scale=buildScale(),u=e.clientX*W/innerWidth/scale,v=e.clientY*H/innerHeight/scale
 if(!(u<242&&v<480))return false
 if(v>=52&&v<84)buildCategory(Math.floor((u-12)/45))
 else if(v>=86&&v<356){const next=menuItems()[Math.floor((v-86)/45)];if(next)buildChoose(next.key)}
 else if(v>=432&&v<474){if(u<83)buildChoose(buildKey);else if(u<159)buildMove();else buildRemove()}
 return true
}
screenCanvas.addEventListener('click',e=>{
 if(screen!=='build'||dialogOpen)return
 if(buildPanelClick(e)){e.stopImmediatePropagation();e.preventDefault()}
},true)
