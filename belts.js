let anchors=[],routeMemo
const routing=()=>plan.open&&plan.mode==='build'&&plan.key==='belt'
function beltPoint(){
 const x=plan.x-plan.X,v=plan.y-plan.Y
 let y=v*Math.SQRT2
 for(let i=0;i<5;i++)y=v*Math.SQRT2+claimHeight(x,y)
 const a=anchors[0],step=a?beltPitch:designs.get('belt').snap
 const snap=(u,k=0)=>k+step*Math.round((u-k)/step)
 let point={x:snap(x,a?.x),y:snap(y,a?.y),face:null,axis:plan.dir%2},best=beltPitch
 if(!plan.shift)for(const b of estate.buildings){
  if(Math.abs(b.x-x)>110||Math.abs(b.y-y)>110)continue
  for(const q of portsOf(b)){
   if(q.input!==!!a)continue
   const u=q.x+[0,1,0,-1][q.face]*beltPitch/2,w=q.y+[1,0,-1,0][q.face]*beltPitch/2
   const d=Math.min(Math.hypot(x-u,y-w),Math.hypot(x-q.x,y-q.y))
   if(d<best){best=d;point={x:u,y:w,face:(q.face+2)%4,axis:plan.dir%2}}
  }
 }
 return point
}
function draftRoute(){
 const points=[...anchors],h=beltPoint(),prev=points.at(-1)
 if(!prev||prev.x!==h.x||prev.y!==h.y)points.push(h)
 else if(points.length===1&&h.face!=null)points[0]={...prev,endFace:h.face}
 const key=JSON.stringify([points,plan.dir,estate.revision])
 if(routeMemo?.key===key)return routeMemo
 const cells=[points[0]]
 for(const end of points.slice(1))for(const axis of end.axis?['x','y']:['y','x']){
  while(cells.at(-1)[axis]!==end[axis]&&cells.length<=blueprint.limit){
   const a=cells.at(-1)
   cells.push({...a,[axis]:a[axis]+clamp(end[axis]-a[axis],-beltPitch,beltPitch)})
  }
 }
 const face=(a,b)=>b.x>a.x?1:b.x<a.x?3:b.y>a.y?0:2
 const req={op:'route',cells:cells.map(({x,y})=>({x,y})),entry:points[0].face??(cells.length>1?face(cells[1],cells[0]):(plan.dir+2)%4),exit:(points.length>1?points.at(-1).face:points[0].endFace)??(cells.length>1?face(cells.at(-2),cells.at(-1)):plan.dir)}
 const tiles=traceBelts(req),seen=new Map()
 for(const b of tiles){
  const k=b.x+','+b.y
  if(seen.has(k)){seen.get(k).invalid=true;b.invalid=true}
  seen.set(k,b)
  if(!b.invalid)b.invalid=!!siteError(estate,p,b)
 }
 return routeMemo={key,tiles,req,cost:beltCost(tiles)}
}
function routeError(r){
 if(r.req.cells.some((p,i)=>i&&((p.x-r.req.cells[0].x)%beltPitch||(p.y-r.req.cells[0].y)%beltPitch)))return '포트 간격 불일치 · 설비 위치 조정'
 if(!r.tiles.length||r.tiles.length+estate.buildings.length>blueprint.limit)return '건설 한도 초과'
 if(r.tiles.some(b=>b.invalid))return '경로 충돌 · 간격 또는 방향 확인'
 if(!devMode&&r.cost.some(([id,n])=>[...miner.bag,...estate.stock].reduce((v,it)=>v+(it?.id===id?it.count:0),0)<n))return '재료 부족'
 for(const b of [r.tiles[0],r.tiles.at(-1)]){
  const hint=socketWarning(b)
  if(hint)return hint
 }
 return ''
}
function socketWarning(b){
 for(const other of estate.buildings){
  if(other.id===b.id||Math.abs(other.x-b.x)>110||Math.abs(other.y-b.y)>110)continue
  for(const a of portsOf(b))for(const z of portsOf(other)){
   if(a.x!==z.x||a.y!==z.y||(a.face+2)%4!==z.face)continue
   if(a.input===z.input)return a.input?'입력끼리 연결됨 · 방향 변경':'출력끼리 연결됨 · 방향 변경'
   if(!conveyor(b.key)&&!conveyor(other.key)&&!(recipesFor(a.input?other:b).length&&(a.input?b:other).key==='store'))return '사이에 벨트가 필요합니다'
  }
 }
 return ''
}
function commitRoute(){
 if(!anchors.length)return
 const r=draftRoute(),error=routeError(r)||changeEstate(r.req)
 if(!error)anchors=[]
 planMessage(error||'경로 설치 완료')
}
function drawRoute(r){
 for(const b of r.tiles){
  const y=Math.round(project(b.x,b.y))
  if(b.x+plan.X< -20||b.x+plan.X>W+20||y+plan.Y< -20||y+plan.Y>H+20)continue
  ctx.drawImage(buildingImage({...b,key:b.key??'belt'}),b.x-100,y-180)
  ctx.fillStyle=b.invalid?'#ff3429bb':'#79eac537'
  ctx.fillRect(b.x-beltPitch/2,y-beltPitch*.354,beltPitch,beltPitch*.707)
 }
}
addEventListener('keydown',e=>{
 if(!plan.open||zone!=='base'||e.repeat)return
 if(e.code==='KeyY'){
  const b=pickBuilding()
  if(beltTile(b?.key)&&!anchors.length)planMessage(changeEstate({op:'reverseLine',id:b.id})||'운송 방향 반전')
 }
 if(!routing())return
 if(e.ctrlKey&&e.code==='KeyZ'){e.preventDefault();anchors.pop()}
 if(e.code==='Enter')commitRoute()
})
const parcelArt=new Map(),trackPaths=new Map()
function parcel(id){
 if(parcelArt.has(id))return parcelArt.get(id)
 const c=surface(12,12)
 if(minerals[id])c.drawImage(oreImage(id),0,0,12,12)
 else{
  const i=plant.goods.findIndex(g=>g.id===id)
  const colors=['#958979','#cbb595','#a4b9bf','#d88856','#96a6b4','#c98249','#74aca0','#9f91be']
  const rows=['037e77','51a55a','3eff7c','7cff3e','7efffe','3c6666','db7edb','7e427e'][i%8]
  for(let j=0;j<3;j++){
   const bits=parseInt(rows.slice(j*2,j*2+2),16)
   for(let k=0;k<8;k++)if(bits>>k&1){
    c.fillStyle=ink;c.fillRect(k+1,j*2+2,3,5)
    c.fillStyle=colors[i%8];c.fillRect(k+2,j*2+2,2,2)
   }
  }
  c.fillStyle=white;c.fillRect(4,3,3,1)
 }
 parcelArt.set(id,c.canvas);return c.canvas
}
function trackPath(b){
 const key=b.key+'/'+b.dir+'/'+b.inFace+'/'+b.outFace
 if(trackPaths.has(key))return trackPaths.get(key)
 const ports=portsOf({...b,x:0,y:0})
 const a=ports.find(v=>v.input&&v.face===b.inFace)??ports.find(v=>v.input)
 const z=ports.find(v=>!v.input&&v.face===b.outFace)??ports.find(v=>!v.input)
 const curve=(a.face+2)%4!==z.face
 const path=Array.from({length:65},(_,j)=>{
  const t=j/64,f=curve?1-Math.sin(t*Math.PI/2):1-t,g=curve?1-Math.cos(t*Math.PI/2):t
  return [a.x*f+z.x*g,(a.y*f+z.y*g)*Math.SQRT1_2]
 })
 trackPaths.set(key,path);return path
}
function drawTransport(b,y){
 const path=trackPath(b),item=b.contents[0],mask=linkedFaces(estate,b)
 for(const face of [0,1,2,3])if(mask&(1<<face)){
  const [x,v]=face===b.dir?path[64]:path[0]
  if(beltTile(b)){
   ctx.fillStyle='#39474e'
   ctx.fillRect(Math.round(b.x+x)-(face%2?1:4),Math.round(y+v)-(face%2?3:1),face%2?2:8,face%2?6:2)
  }
 }
 const extra=(b.rate??0)*clamp(offlineTime()-estate.lastFactory,0,plant.tickMs)/(tierOf(b).beltSec*1000)
 const phase=((b.phase??0)+extra)%1
 ctx.fillStyle=b.rate?'#aab8af':'#585958'
 for(let i=0;i<4;i++){
  const [u,v]=path[Math.floor(((phase+i/4)%1)*64)]
  ctx.fillRect(Math.round(b.x+u)-1,Math.round(y+v)-3,3,2)
 }
 if(!item)return
 const [u,v]=path[Math.round(64*clamp((b.progress??0)+extra))]
 const x=Math.round(b.x+u),py=Math.round(y+v)
 ctx.drawImage(parcel(item.id),x-6,py-11)
 if(b.status==='적체'){ctx.fillStyle='#e29b65';ctx.fillRect(x-3,py,6,2)}
}
// Draw the same swept track for the ghost and the baked terrain layer.
function beltSkin(c,b){
 const path=trackPath({key:b.key,dir:b.dir})
 const half=beltPitch/2
 for(const [radius,color] of [[half-1,'#222c36'],[half-2,'#859197'],[half-3,'#46545b'],[half-4,'#303e46']]){
  c.fillStyle=color
  for(let i=0;i<=64;i++){
   const [x,y]=path[i],a=path[Math.max(i-1,0)],d=path[Math.min(64,i+1)]
   const dx=d[0]-a[0],dy=(d[1]-a[1])*Math.SQRT2,len=Math.hypot(dx,dy)||1
   for(let j=-Number(radius);j<=Number(radius);j++){
    const u=Math.round(x+j*dy/len),v=Math.round(y-j*dx/len*Math.SQRT1_2)
    if(Math.abs(u)<=half)c.fillRect(u,v,1,1)
   }
  }
 }
 for(const i of [8,24,40,56]){
  const [x,y]=path[i]
  c.fillStyle='#64717a';c.fillRect(Math.round(x)-1,Math.round(y),3,1)
 }
}
let joinCache=null
function linkedFaces(s,b){
 if(joinCache?.list!==s.buildings){
  const sockets=new Map(),joined=new Map()
  for(const it of s.buildings)for(const p of portsOf(it)){
   const match=sockets.get([p.x,p.y,(p.face+2)%4].join('/'))
   if(match&&match.input!==p.input){
    joined.set(it,(joined.get(it)??0)|(1<<p.face))
    joined.set(match.it,(joined.get(match.it)??0)|(1<<match.face))
   }
   sockets.set([p.x,p.y,p.face].join('/'),{...p,it})
  }
  joinCache={list:s.buildings,joined}
 }
 return joinCache.joined.get(b)??0
}
