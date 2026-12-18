import {balance} from './server/settings.mjs'
import {designs,portsOf} from './construction.mjs'
import {digSite,soil,drawSoil,withdrawVein,settleSpring} from './subsoil.mjs'
import {addStack} from './minerals.mjs'

export const plant=balance.factory
export const conveyor=k=>beltTypes.has(k)
const beltTypes=new Set(['belt','bend','reverse','split','merge'])
export const products=[...balance.minerals,...plant.goods]
export const productName=id=>products.find(v=>v.id===id)?.name
const networks=new WeakMap()
const tierOf=b=>plant.tiers[b.level??0]
const planSets=new Map()
for(const key of designs.keys())planSets.set(key,plant.plans.filter(p=>key==='bench'||p.machine===key))
const recipesFor=b=>planSets.get(b.key)??[]
const formula=b=>recipesFor(b)[b.recipe??0]
function inputRecipe(b,id){
 const rows=recipesFor(b),current=formula(b)
 if(b.recipe==null&&b.key==='assembly'&&rows.filter(r=>r.materials.some(([k])=>k===id)).length>1)return null
 if(!current||current.materials.some(([k])=>k===id))return current
 if(b.key==='bench'||b.progress>0||current.materials.some(([k])=>qty(b,k)))return null
 const matches=rows.filter(r=>r.materials.some(([k])=>k===id))
 return matches.length===1?matches[0]:null
}
const qty=(b,id)=>b.contents.find(v=>v.id===id)?.count??0
const room=(b,id)=>{
 const spec=designs.get(b.key)
 if(conveyor(b.key))return b.contents.length&&!qty(b,id)?0:tierOf(b).batch-qty(b,id)
 return qty(b,id)||b.contents.length<spec.slots?balance.character.stack-qty(b,id):0
}
function adjust(b,id,n){
 const v=b.contents.find(v=>v.id===id)
 if(!Number.isSafeInteger(n)||!productName(id)||qty(b,id)+n<0||n>room(b,id))throw Error('inventory')
 if(v){
  v.count+=n
  if(!v.count)b.contents.splice(b.contents.indexOf(v),1)
 }else if(n>0)b.contents.push({id,count:n})
}
function topology(s){
 const cached=networks.get(s.buildings)
 if(cached&&cached.links===s.links)return cached
 const nodes=s.buildings.filter(b=>designs.get(b.key).power||['cell','pole'].includes(b.key))
 const byId=new Map(nodes.map(b=>[b.id,b])),adj=new Map(),inputs=new Map(),routes=new Map()
 const conductors=new Map()
 const socket=p=>[p.x,p.y,p.face].join('/')
 for(const b of nodes){
  adj.set(b,[]);routes.set(b,[])
  for(const p of portsOf(b)){
   if(p.input)inputs.set(socket(p),b)
   // Matching conveyor ends conduct in both directions, independently of cargo filters.
   if(!conveyor(b.key))continue
   const peer=conductors.get(socket({...p,face:(p.face+2)%4}))
   if(peer){adj.get(peer).push(b);adj.get(b).push(peer)}
   conductors.set(socket(p),b)
  }
 }
 for(const b of nodes)for(const p of portsOf(b))if(!p.input){
  const target=inputs.get(socket({...p,face:(p.face+2)%4}))
  if(target&&(conveyor(b.key)||conveyor(target.key)||recipesFor(b).length&&target.key==='store'))routes.get(b).push(target)
 }
 for(const [u,v] of s.links??[]){
  const a=byId.get(u),b=byId.get(v)
  if(a&&b&&Math.hypot(a.x-b.x,a.y-b.y)<=plant.wire){adj.get(a).push(b);adj.get(b).push(a)}
 }
 const seen=new Set(),grids=[]
 for(const root of nodes)if(!seen.has(root)){
  const members=[root];seen.add(root)
  for(const b of members)for(const v of adj.get(b))if(!seen.has(v)){members.push(v);seen.add(v)}
  grids.push({members,cells:members.filter(b=>b.key==='cell')})
 }
 const upstream=new Map()
 for(const [src,targets] of routes)for(const dest of targets){
  if(!upstream.has(dest))upstream.set(dest,[])
  upstream.get(dest).push(src)
 }
 const graph={grids,nodes,routes,upstream,links:s.links}
 networks.set(s.buildings,graph)
 return graph
}
function allowed(b,id){
 if(b.filter!=null&&b.filter!==id)return false
 if(b.key==='gen')return id===plant.fuel
 return !recipesFor(b).length||!!inputRecipe(b,id)
}
function produce(s,b,seconds,now,rng){
 const t=tierOf(b),p=formula(b),rig=b.key==='rig',bore=b.key==='bore'
 let cycle=p?.seconds,vein,q
 if(rig){
  vein=s.veins.find(v=>v.x===b.x&&v.y===b.y)
  if(!vein)return '광맥 없음'
  settleSpring(vein,now)
  if(!vein.left)return '재충전 대기'
  if(room(b,vein.ore)<Math.min(vein.left,plant.rigUnits*t.yield))return '출력 가득'
  cycle=plant.rigSec
 }else if(bore){
  q=digSite(s,b.x,b.y)
  if(q.vein)return '광맥 점유'
  const rule=soil.strata[q.profile],pit=s.pits[q.key]
  if(!q.left&&rule.renew&&now>=pit.emptyAt+rule.resetSec*1000){delete s.pits[q.key];q.left=rule.capacity}
  if(!q.left)return '지층 고갈'
  const layer=soil.layers[t.layer]
  cycle=plant.boreSec*layer.ms/soil.layers[0].ms
  if(soil.drops.some(r=>r.profile===q.profile&&r.table===layer.table&&r.count&&room(b,r.item<0?102+r.item:r.item)<r.count*t.yield))return '출력 가득'
 }else if(p){
  if(b.key==='bench'&&!b.manual)return '제작 대기'
  if(p.materials.some(([id,n])=>qty(b,id)<n))return '재료 부족'
  if(room(b,p.product)<p.amount)return '출력 가득'
 }else return '연결됨'
 b.progress=(b.progress??0)+seconds*t.speed/cycle
 if(b.progress>=1-1e-9){
  b.progress=Math.max(0,b.progress-1)
  let id,n
  if(rig){id=vein.ore;n=withdrawVein(vein,plant.rigUnits*t.yield,now)}
  else if(bore){
   const drop=drawSoil(q.profile,t.layer,rng)
   id=drop.item<0?102+drop.item:drop.item;n=drop.count*t.yield
   s.pits[q.key]={x:q.x,y:q.y,profile:q.profile,left:q.left-1,layer:t.layer,emptyAt:q.left===1?now:null}
   s.groundVersion=(s.groundVersion??0)+1
  }else{
   for(const [key,count] of p.materials){adjust(b,key,-count);b.used=(b.used??0)+count}
   id=p.product;n=p.amount
   if(b.manual){b.manual=false;b.enabled=false}
  }
  if(n)adjust(b,id,n)
  s.produced=(s.produced??0)+n;if(b.key==='kiln')s.smelts=(s.smelts??0)+n; b.made=(b.made??0)+n;b.cycles=(b.cycles??0)+1
 }
 return '생산 중'
}
function stepFactory(s,g,now,rng,fuelSupply){
 const dt=plant.tickMs/1000
 const sun=plant.minSun+(1-plant.minSun)*(.5+.5*Math.sin(now/1000*2*Math.PI/plant.solarSec))
 for(const grid of g.grids){
  let generation=0,demand=0,stored=0
  for(const b of grid.members){
   b.rate=0;b.draw=0
   if(b.enabled===false){b.status='정지';continue}
   const spec=designs.get(b.key)
   if(b.key==='gen'&&!fuelSupply?.(b)){
    if(!(b.fuelLeft>0)&&qty(b,plant.fuel)){adjust(b,plant.fuel,-1);b.fuelLeft=plant.fuelSec;b.used=(b.used??0)+1}
    if(!(b.fuelLeft>0)){b.status='연료 부족';continue}
    b.fuelLeft-=dt
   }
   if(spec.power>0){generation+=spec.power*(b.key==='solar'?sun:1);b.status='발전 중'}
   if(spec.power<0){b.draw=(formula(b)?.kw??-spec.power)*tierOf(b).watts;demand+=b.draw}
  }
  let spare=generation-demand
  for(const b of grid.cells){
   if(b.enabled===false)continue
   const energy=b.charge??0,h=dt/3600
   const flow=Math.min(plant.chargeKW,Math.max(-plant.chargeKW,spare))
   const next=Math.min(designs.get(b.key).energy,Math.max(0,energy+flow*h))
   spare-=(next-energy)/h;b.charge=next;stored+=next
  }
  const rate=demand?Math.max(0,Math.min(1,1+spare/demand)):1
  for(const b of grid.members){
   b.gridKW=generation;b.needKW=demand;b.actualKW=demand*rate;b.stored=stored
   if(b.enabled===false||b.key==='gen'&&b.status==='연료 부족')continue
   b.rate=b.draw?rate:1
   if(b.rate&&b.draw)b.runSeconds=(b.runSeconds??0)+dt*b.rate
   if(!b.rate){b.status='전력 부족';continue}
   if(designs.get(b.key).power>0)continue
   if(conveyor(b.key)){
    b.phase=((b.phase??0)+dt*rate/tierOf(b).beltSec)%1
    b.progress=b.contents.length?Math.min(1,(b.progress??0)+dt*rate/tierOf(b).beltSec):0
    b.status=b.contents.length?'운송 중':'대기'
   }else b.status=produce(s,b,dt*rate,now,rng)
  }
 }
 // One edge per tick. Newly arrived stacks cannot leave before their traversal completes.
 for(let i=0;i<g.nodes.length;i++){
  const b=g.nodes[(i+Math.floor(now/plant.tickMs))%g.nodes.length],belt=conveyor(b.key)
  if(!b.rate||!b.contents.length||b.key==='gen'||belt&&b.progress<1)continue
  const p=formula(b),out=g.routes.get(b)
  const item=b.contents.find(v=>!p||recipesFor(b).some(r=>r.product===v.id))
  if(!item)continue
  let sent=false
  for(let j=0;j<out.length;j++){
   const index=((b.cursor??0)+j)%out.length,to=out[index]
   if((!to.rate&&(to.key!=='gen'||to.enabled===false))||!allowed(to,item.id)||conveyor(to.key)&&to.contents.length)continue
   if(b.key==='split'&&b.outFace!=null){
    const port=portsOf(b).find(p=>p.face===b.outFace)
    if(!portsOf(to).some(q=>q.input&&q.x===port.x&&q.y===port.y))continue
   }
   const n=Math.min(room(to,item.id),item.count,tierOf(belt?b:to).batch)
   if(!n)continue
   if(recipesFor(to).length){
    const selected=inputRecipe(to,item.id)
    if(selected&&(to.recipe==null||selected!==formula(to))){to.recipe=recipesFor(to).indexOf(selected);to.progress=0}
   }
   adjust(to,item.id,n);adjust(b,item.id,-n)
   if(conveyor(to.key)){
    to.progress=0;to.from=b.id
    const from=portsOf(to).find(v=>v.input&&portsOf(b).some(q=>!q.input&&q.x===v.x&&q.y===v.y))
    to.inFace=from?.face
    if(to.key==='split'){
     const choices=g.routes.get(to)
     const dest=choices.map((_,j)=>choices[((to.cursor??0)+j)%choices.length]).find(v=>allowed(v,item.id)&&room(v,item.id)>0)
     to.outFace=dest?portsOf(to).find(v=>!v.input&&portsOf(dest).some(q=>q.input&&q.x===v.x&&q.y===v.y))?.face:undefined
    }
   }
   if(belt){b.progress=0;b.from=null}
   b.cursor=index+1;if(belt)s.transported=(s.transported??0)+n; b.sent=(b.sent??0)+n;sent=true;break
  }
  if(belt&&!sent){
   b.status='적체'
   if(b.key==='split'&&b.outFace!=null&&!out.some(to=>portsOf(to).some(p=>p.input&&portsOf(b).some(q=>q.face===b.outFace&&q.x===p.x&&q.y===p.y))))b.outFace=undefined
  }
 }
}
export function settleFactory(s,now,rng=Math.random,fuelSupply=null){
 if(!Number.isSafeInteger(now)||now<0)throw Error('clock')
 if(s.lastFactory==null){s.lastFactory=now;return 0}
 if(now<=s.lastFactory)return 0
 const ticks=Math.floor((now-s.lastFactory)/plant.tickMs)
 if(!ticks)return 0
 const graph=topology(s)
 const count=Math.min(ticks,Math.floor(plant.offlineSec*1000/plant.tickMs))
 if(graph.nodes.length)for(let i=1;i<=count;i++)stepFactory(s,graph,s.lastFactory+i*plant.tickMs,rng,fuelSupply)
 s.lastFactory+=ticks*plant.tickMs
 return count
}
export function manageFactory(s,a,req){
 if(!req||!Number.isSafeInteger(req.revision)||req.revision!==s.revision||s.owner!==a.owner||a.zone!=='base'||s.dig||a.job)return '권한·버전 확인'
 const b=s.buildings.find(v=>v.id===req.id)
 if(!b||b.owner!==a.owner||!(Math.hypot(b.x-a.x,b.y-a.y)<=plant.reach))return '설비에 접근하세요'
 const {action,item}=req
 if(action==='link'){
  const v=s.buildings.find(v=>v.id===req.target)
  if(!v||v===b||v.owner!==s.owner||Math.hypot(v.x-b.x,v.y-b.y)>plant.wire||![b,v].every(m=>designs.get(m.key).power||['cell','pole'].includes(m.key)))return '연결 거리·대상 확인'
  const links=s.links??[],old=links.find(pair=>pair.includes(v.id)&&pair.includes(b.id))
  s.links=old?links.filter(p=>p!==old):[...links,[b.id,v.id]]
 }else if(action==='toggle')b.enabled=b.enabled===false
 else if(action==='craft'&&formula(b)){
  b.manual=true;b.enabled=true
 }else if(action==='recipe'&&formula(b)){
  b.recipe=((b.recipe??(b.key==="assembly"?-1:0))+1)%recipesFor(b).length;b.progress=0;b.manual=false
 }else if(action==='filter'&&productName(item))b.filter=b.filter===item?null:item
 else if(action==='upgrade'&&(conveyor(b.key)||['rig','bore'].includes(b.key))){
  if(!plant.tiers[(b.level??0)+1])return '최고 등급'
  const stock=s.stock.slice()
  for(const [id,n] of plant.upgrade){
   let left=n
   for(let i=0;i<stock.length&&left;i++)if(stock[i]?.id===id){
    const used=Math.min(left,stock[i].count)
    stock[i]=used===stock[i].count?null:{id,count:stock[i].count-used};left-=used
   }
   if(left)return '보급함 재료 부족'
  }
  s.stock=stock;b.level=(b.level??0)+1
 }else if(['load','unload'].includes(action)&&productName(item)){
  const cargo=req.cargo===true
  if(cargo&&b.key!=='store')return '창고에서 화물 이송 가능'
  const slots=cargo?a.cargo:s.stock
  if(!Array.isArray(slots)||slots===b.contents)return '재고 오류'
  if(action==='load'){
   if(!allowed(b,item))return '필터·레시피 확인'
   const pos=slots.findIndex(v=>v?.id===item)
   if(pos<0)return '재고 없음'
   const stack=slots[pos],n=Math.min(stack.count,room(b,item))
   if(!n)return '공간 부족'
   if(recipesFor(b).length)b.recipe=recipesFor(b).indexOf(inputRecipe(b,item))
   adjust(b,item,n);slots[pos]=stack.count===n?null:{id:item,count:stack.count-n}
  }else{
   const n=qty(b,item)
   if(!n)return '설비 재고 없음'
   const next=addStack(slots,item,n)
   if(!next)return '저장 공간 부족'
   adjust(b,item,-n);slots.splice(0,slots.length,...next)
   if(conveyor(b.key))b.progress=0
  }
 }else return '지원하지 않는 작업'
 s.revision++;return ''
}
