import {balance} from './server/settings.mjs'
import {claim,claimHeight,rim,baseDecor,sizes} from './land.mjs'
import {addStack} from './minerals.mjs'

export const blueprint=balance.construction
export const designs=new Map(blueprint.buildings.map(b=>[b.key,b]))
const natural=[...baseDecor,['ship',...claim.pad]]
export const depositType=id=>({0:'iron',1:'copper',3:'silica'})[id]
export function createEstate(owner,rng=Math.random){
 const types=blueprint.ore.slice()
 const [lo,hi]=blueprint.reserves
 const veins=blueprint.nodes.map(([x,y],i)=>{
  if(!types.length)types.push(...blueprint.ore)
  const [ore]=types.splice(Math.floor(rng()*types.length),1)
  return {id:i,ore,x,y,emptyAt:null,credited:0,left:Math.min(balance.subsoil.springs[i].max,lo+Math.floor(rng()*(hi-lo+1)))}
 })
 const estate={owner,body:claim.body,sector:claim.sector.slice(),revision:0,pits:{},loose:[0,0],veins,buildings:[],stock:Array(blueprint.storage).fill(null)}
 const offset=()=>Math.floor(rng()*(blueprint.scatter*2+1))-blueprint.scatter
 for(const vein of veins){
  const {x,y}=vein
  for(let n=0;n<=8;n++){
   vein.x=n===8?x:x+offset();vein.y=n===8?y:y+offset()
   if(!siteError(estate,{x:claim.pad[0],y:claim.pad[1]},{...vein,key:'rig',dir:0}))break
   if(n===8)throw Error('광맥 배치 불가')
  }
 }
 return estate
}
export function footprint(b){
 const spec=designs.get(b.key)
 return b.dir%2?{w:spec.d,d:spec.w}:{w:spec.w,d:spec.d}
}
export function portsOf(b){
 const spec=designs.get(b.key)
 return spec.ports.map(name=>{
  const face=(b.dir+(name==='in'?2:name.startsWith('left')?3:name.startsWith('right')?1:0))%4
  const {w,d}=footprint(b)
  return {face,input:name.toLowerCase().endsWith('in'),x:b.x+[0,w/2,0,-w/2][face],y:b.y+[d/2,0,-d/2,0][face]}
 })
}
export function covers(b,x,y,margin=0){
 const {w,d}=footprint(b)
 return Math.abs(b.x-x)<w/2+margin&&Math.abs(b.y-y)<d/2+margin
}
export const walkable=key=>['door','floor','pad','belt','bend','reverse'].includes(key)
function squaredCellOccupied(s,b){
 const unit=balance.subsoil.cell
 const cell=x=>Math.round(x/unit)
 return s.buildings.some(v=>v.key==='bore'&&v.id!==b.id&&cell(v.x)===cell(b.x)&&cell(v.y)===cell(b.y))
}
export function siteError(estate,actor,b){
 const spec=designs.get(b.key)
 if(!spec||![b.x,b.y,b.dir].every(Number.isSafeInteger)||b.dir<0||b.dir>3)return '잘못된 좌표'
 const {x,y,key}=b,{w,d}=footprint(b),left=x-w/2,right=x+w/2,top=y-d/2,bottom=y+d/2
 if(left<=-claim.extent||right>=claim.extent||bottom>=claim.south)return '영토 경계'
 if(key==='bore'&&squaredCellOccupied(estate,b))return '굴착 구역 점유'
 if(key==='rig'&&!estate.veins.some(v=>v.x===x&&v.y===y))return '광맥 중심에 설치'
 if(!walkable(key)&&covers(b,actor.x,actor.y,7))return '캐릭터와 겹침'
 if(Math.abs(x-claim.pad[0])<w/2+96&&Math.abs(y-claim.pad[1]-31)<d/2+68)return '착륙·승하차 구역'
 for(const [kind,a,c] of natural){
  const [u,v]=sizes[kind]
  if(Math.abs(Number(a)-x)<u+w/2&&Math.abs(Number(c)-y)<v+d/2)return '지형물과 겹침'
 }
 for(const v of estate.veins)if((v.x!==x||v.y!==y||key!=='rig')&&Math.abs(v.x-x)<w/2+25&&Math.abs(v.y-y)<d/2+16)return '광맥 점유'
 for(const it of estate.buildings){
  if(it.id===b.id||(it.key==='floor')!==(key==='floor'))continue
  const other=footprint(it)
  if(Math.abs(it.x-x)<(w+other.w)/2&&Math.abs(it.y-y)<(d+other.d)/2)return '시설과 겹침'
 }
 let low=Infinity,high=-Infinity
 for(let a=left;a<=right;a++){
  if(top<=rim(a)+10)return '영토 경계'
  for(let c=top;c<=bottom;c++){
   const z=claimHeight(a,c)
   low=Math.min(z,low);high=Math.max(z,high)
   if(high-low>blueprint.relief)return '경사·절벽'
  }
 }
 return ''
}
export function buildingAction(estate,actor,bag,req){
 const fail=error=>({error})
 if(estate.dig)return fail("굴착 중")
 if(!actor||actor.zone!=='base'||actor.owner!==estate.owner||!Number.isFinite(actor.x)||!Number.isFinite(actor.y))return fail('소유권 또는 위치 오류')
 if(!req||req.revision!==estate.revision||!Number.isSafeInteger(req.revision))return fail('이미 처리된 요청')
 const {op,id,x,y,dir}=req
 if(!Array.isArray(bag)||bag===estate.stock||![bag,estate.stock].every(slots=>slots.every(s=>s===null||Number.isInteger(s.id)&&(balance.minerals[s.id]||slots===estate.stock&&balance.factory.goods.some(v=>v.id===s.id))&&Number.isInteger(s.count)&&s.count>0&&s.count<=balance.character.stack)))return fail('재고 오류')
 const old=estate.buildings.find(v=>v.id===id)
 if(op==='route')return layBelts(estate,actor,bag,req)
 if(op==='reverseLine')return reverseLine(estate,actor,bag,old)
 const list=estate.buildings.slice()
 let stock=estate.stock.slice(),inventory=bag.slice()
 if(op==='transfer'){
  const {slot,from,single}=req
  if(!['bag','stock'].includes(from)||!Number.isInteger(slot)||typeof single!=='boolean')return fail('이송 오류')
  const src=from==='bag'?inventory:stock,item=src[slot]
  if(item&&!balance.minerals[item.id])return fail('산업 자재')
  if(!item)return fail('빈 슬롯')
  const n=single?1:item.count,next=addStack(from==='bag'?stock:inventory,item.id,n)
  if(!next)return fail('공간 부족')
  src[slot]=item.count===n?null:{id:item.id,count:item.count-n}
  if(from==='bag')stock=next
  else inventory=next
 }else if(op==='remove'){
  if(!old||old.owner!==actor.owner||old.charge>0)return fail('철거 불가')
  if(old.contents.length){
   if(!beltTile(old.key)&&!['split','merge'].includes(old.key))return fail('재고부터 회수하세요')
   for(const item of old.contents){
    const next=addStack(stock,item.id,item.count)
    if(!next)return fail('운송품 회수 공간 부족')
    stock=next
   }
  }
  for(const [ore,n] of old.paid){
   const refund=Math.floor(n*blueprint.refund)
   if(!refund)continue
   const next=addStack(stock,ore,refund)
   if(next)stock=next
   else {
    inventory=addStack(inventory,ore,refund)
    if(!inventory)return fail('반환 공간 부족')
   }
  }
  list.splice(list.indexOf(old),1)
 }else{
  const create=op==='build'
  if(!create&&(op!=='move'||!old||old.owner!==actor.owner))return fail('수정 불가')
  if(create&&list.length>=blueprint.limit)return fail('건설 한도')
  const key=create?req.key:old.key,spec=designs.get(key)
  if(!spec)return fail('시설 코드 오류')
  const b=create?{id:estate.revision+1,owner:estate.owner,key,x,y,dir,status:'placed',contents:[],paid:spec.cost.map(r=>r.slice())}:{...old,x,y,dir}
  if(!create&&old.contents.length&&['belt','bend','reverse','split','merge'].includes(key))return fail('운송 중')
  if(!create&&['bore','rig'].includes(old.key))b.progress=0
  const error=siteError(estate,actor,b)
  if(error)return fail(error)
  if(create){
   for(const [ore,n] of spec.cost){
    let need=n
    for(const slots of [inventory,stock])for(let i=0;i<slots.length&&need;i++){
     const item=slots[i]
     if(item?.id!==ore)continue
     const use=Math.min(need,item.count)
     slots[i]=use===item.count?null:{id:ore,count:item.count-use}
     need-=use
    }
    if(need)return fail('자원 부족')
   }
   list.push(b)
  }else list[list.indexOf(old)]=b
 }
 if(op==='transfer')return {error:'',bag:inventory,estate:{...estate,stock,revision:estate.revision+1}}
 return {error:'',bag:inventory,estate:{...estate,stock,buildings:list,links:(estate.links??[]).filter(pair=>!['remove','move'].includes(op)||!pair.includes(id)),revision:estate.revision+1}}
}


// Direction codes follow the world axes, clockwise on the plan's control dial.
export const beltTile=k=>['belt','bend','reverse'].includes(k)
export const beltPitch=designs.get('belt').w
export function beltShape(input,dir){
 const delta=(input-dir+4)%4
 return {dir,key:delta===2?'belt':delta===3?'bend':delta===1?'reverse':null}
}
export function traceBelts(req){
 const cells=req.cells
 if(!Array.isArray(cells)||!cells.length||cells.length>blueprint.limit||
  ![req.entry,req.exit].every(v=>Number.isInteger(v)&&v>=0&&v<4)||
  cells.some(c=>!c||!Number.isSafeInteger(c.x)||!Number.isSafeInteger(c.y)))return []
 function face(a,b){
  const dx=b.x-a.x,dy=b.y-a.y
  if(Math.abs(dx)+Math.abs(dy)!==beltPitch||dx&&dy)return -1
  return dx>0?1:dx<0?3:dy>0?0:2
 }
 return cells.map(({x,y},i)=>{
  const input=i?face(cells[i],cells[i-1]):req.entry
  const dir=i+1<cells.length?face(cells[i],cells[i+1]):req.exit
  const shape=beltShape(input,dir)
  return {x,y,...shape,invalid:input<0||dir<0||!shape.key}
 })
}
export function beltCost(tiles){
 const totals=new Map()
 for(const b of tiles)for(const [id,count] of designs.get(b.key??'belt').cost)
  totals.set(id,(totals.get(id)??0)+count)
 return [...totals]
}
function layBelts(s,actor,bag,req){
 const tiles=traceBelts(req)
 if(!tiles.length||s.buildings.length+tiles.length>blueprint.limit)return {error:'경로 길이 확인'}
 let result={estate:s,bag,error:''}
 for(const b of tiles){
  if(b.invalid)return {error:'경로가 끊겼거나 되돌아갑니다'}
  const next=buildingAction(result.estate,actor,result.bag,{...b,op:'build',revision:result.estate.revision})
  if(next.error)return next
  result=next
 }
 return result
}
// Only follow matching sockets, stopping at splitters, merges and machinery.
function reverseLine(s,actor,bag,start){
 if(!start||!beltTile(start.key))return {error:'벨트를 선택하세요'}
 const sockets=new Map(),members=new Set([start])
 const code=(p,f)=>p.x+','+p.y+','+f
 for(const b of s.buildings)if(beltTile(b.key))
  for(const p of portsOf(b))sockets.set(code(p,p.face),{b,input:p.input})
 for(const b of members){
  if(b.owner!==actor.owner)return {error:'소유권 오류'}
  for(const p of portsOf(b)){
   const link=sockets.get(code(p,(p.face+2)%4))
   if(link&&link.input!==p.input)members.add(link.b)
  }
 }
 const buildings=s.buildings.map(b=>{
  if(!members.has(b))return b
  const dir=portsOf(b).find(p=>p.input).face
  return {...b,...beltShape(b.dir,dir),progress:b.contents.length?1-(b.progress??0):0,from:null,inFace:undefined,outFace:undefined}
 })
 return {error:'',estate:{...s,buildings,revision:s.revision+1},bag}
}
