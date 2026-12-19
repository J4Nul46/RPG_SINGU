import {balance} from './settings.mjs'

const minerals=balance.minerals
const supplies=balance.supplies
const equipment=balance.equipment
const miningRules=balance.mining,playerRules=balance.character
const districts=miningRules.districts
const shafts=balance.shafts.map(floor=>({...floor,
 deposits:floor.deposits.map(d=>({...d,regen:minerals[d.id].regen}))}))
const sites=shafts[0].sites
function chance(id,level){
 return shafts[level].deposits.find(d=>d.id===id)?.percent??0
}
function shaftSites(level){return shafts[level].sites}
function duration(player,ore){
 const tool=equipment[player.tool]
 return Math.ceil(miningRules.baseMs*(ore.strength??ore.hardness)*(ore.difficulty??1)/(tool.power*(1+tool.tech*(player.tec-playerRules.statBase)+tool.labor*(player.lab-playerRules.statBase))))
}
function inventory(){
 return Array.from({length:playerRules.slots},()=>null)
}
function newMiner(){
 const id=playerRules.initialTool,gear=[]
 gear[id]={life:equipment[id].life,charge:equipment[id].charge}
 const initial=code=>playerRules.stats.find(s=>s.code===code).initial
 return {tool:id,owned:[id],gear,tec:initial('TEC'),lab:initial('LAB'),bag:inventory(),cargo:inventory(),found:new Set(),job:null}
}
function readyTool(player){
 const spec=equipment[player.tool],state=player.gear[player.tool]
 return !!spec&&!!state&&player.owned.includes(player.tool)&&state.life>=miningRules.wear&&state.charge>=spec.cost
}
// Stage all debits before mutating the account. No currency or stock is minted.
function workshop(player,id,action){
 if(player.job||!Number.isInteger(id)||!equipment[id])return false
 const spec=equipment[id],item=player.gear[id]
 if(action==='equip'){
  if(!item||!player.owned.includes(id))return false
  player.tool=id;return true
 }
 const make=action==='craft'
 if(make?(!!item||id===playerRules.initialTool):(!item||!['parts','battery'].includes(action)))return false
 const field=make?'':supplies[action].restore
 if(!make&&item[field]>=spec[field])return false
 const recipe=make?spec.recipe:id===playerRules.initialTool?[]:supplies[action].recipe
 const next=player.bag.slice()
 for(const [ore,required] of recipe){
  let remaining=required
  for(let i=0;i<next.length&&remaining;i++){
   const stack=next[i]
   if(stack?.id!==ore)continue
   const used=Math.min(remaining,stack.count)
   next[i]=stack.count===used?null:{id:ore,count:stack.count-used}
   remaining-=used
  }
  if(remaining)return false
 }
 player.bag=next
 if(make){
  player.gear[id]={life:spec.life,charge:spec.charge}
  player.owned.push(id);player.tool=id
 }else item[field]=spec[field]
 return true
}
function expectedSupply(floor,draws=1000){
 return floor.deposits.map(d=>({id:d.id,grade:minerals[d.id].grade,units:draws*d.percent*d.units/100}))
}
function addStack(slots,id,count){
 const next=slots.slice()
 for(const empty of [false,true]){
  for(let i=0;i<next.length&&count;i++){
   const item=next[i]
   if(empty?item!==null:item?.id!==id)continue
   const before=item?.count??0,take=Math.min(count,playerRules.stack-before)
   next[i]={id,count:before+take}
   count-=take
  }
 }
 return count?null:next
}
function transferStack(player,location,from,slot,single){
 if(location.zone!=='cabin'||Math.hypot(location.x-balance.ship.lockerX,location.y-balance.ship.lockerY)>=balance.ship.reach||
    !['bag','cargo'].includes(from)||!Number.isInteger(slot)||slot<0||slot>=playerRules.slots||
    typeof single!=='boolean'||player.job)return false
 const src=player[from],dst=player[from==='bag'?'cargo':'bag'],item=src[slot]
 if(!item||!minerals[item.id]||!Number.isInteger(item.count)||item.count<1||item.count>playerRules.stack||src===dst)return false
 const n=single?1:item.count,next=addStack(dst,item.id,n)
 if(!next)return false
 dst.splice(0,dst.length,...next)
 src[slot]=item.count===n?null:{id:item.id,count:item.count-n}
 return true
}
// One authoritative instance per mine. All mutations are synchronous.
function createMine(random,level=0){
 const floor=shafts[level],locations=shaftSites(level)
 const supply=minerals.map(()=>0)
 function spawn(index,generation){
  const [x,y,area]=locations[index]
  let roll=Math.floor(random()*10000)
  const deposit=floor.deposits.find(d=>(roll-=Math.round(d.percent*100))<0)??floor.deposits.at(-1)
  const purity=miningRules.purityMin+Math.floor(random()*(miningRules.purityMax-miningRules.purityMin+1))
  const total=deposit.units
  return {index,x,y,area,generation,...deposit,purity,total,left:total,ready:0}
 }
 const veins=locations.map((_,i)=>spawn(i,1))
 function refresh(now){
  for(const v of veins)if(!v.left&&now>=v.ready)veins[v.index]=spawn(v.index,v.generation+1)
 }
 function valid(player,pos,v){
  return v&&v.left>0&&pos.zone===floor.key&&equipment[player.tool]?.rating>=v.strength&&Math.hypot(pos.x-v.x,pos.y-v.y)<=miningRules.range&&
   Number.isInteger(player.tool)&&equipment[player.tool]&&readyTool(player)&&
   [player.tec,player.lab].every(n=>Number.isInteger(n)&&n>=playerRules.statMin&&n<=playerRules.statMax)
 }
 function begin(player,pos,index,now){
  if(player.job||!Number.isInteger(index)||!Number.isFinite(now))return false
  const v=veins[index]
  if(!valid(player,pos,v))return false
  const ms=duration(player,v)
  player.job={zone:floor.key,index,generation:v.generation,tool:player.tool,x:pos.x,y:pos.y,start:now,ms}
  return true
 }
 function tick(player,pos,now){
  const j=player.job
  if(!j)return null
  const v=veins[j.index]
  if(j.zone!==floor.key||!valid(player,pos,v)||j.tool!==player.tool||j.generation!==v.generation||
     j.x!==pos.x||j.y!==pos.y||!Number.isFinite(now)||now<j.start){
   player.job=null
   return {error:'cancel'}
  }
  if(now-j.start<j.ms)return null
  player.job=null
  const amount=Math.min(v.left,v.purity>=miningRules.bonusAt?miningRules.bonusYield:miningRules.normalYield)
  const next=addStack(player.bag,v.id,amount)
  if(!next)return {error:'full'}
  player.gear[j.tool].life-=miningRules.wear
  player.gear[j.tool].charge-=equipment[j.tool].cost
  supply[v.id]+=amount
  player.bag=next
  player.found.add(v.id)
  v.left-=amount
  if(!v.left)v.ready=now+v.regen*1000
  return {id:v.id,amount}
 }
 return {veins,refresh,begin,tick,supply}
}


;


const frontier=balance.frontier
function pioneer(){
 return {cr:frontier.start,bank:0,xp:0,seq:0,log:[],scores:frontier.jobs.map(()=>0),events:{},active:{},done:{},track:null,branch:0,tools:[],plans:[],attack:0,armor:0,hull:0,title:null,stocks:frontier.goods.map(v=>v.stock),market:{orders:[],history:[],next:1}}
}
function xpAt(level){
 let xp=(level-1)*frontier.threshold
 for(const v of balance.character.growth)if(v.level<level)xp+=v.xp-frontier.threshold
 return xp
}
function rankOf(h){
 if(!balance.character.growth.length)return 1+Math.floor(h.xp/frontier.threshold)
 let lo=1,hi=Math.floor(h.xp/frontier.threshold)+balance.character.growth.length+2
 while(hi-lo>1){const mid=Math.floor((lo+hi)/2);if(xpAt(mid)<=h.xp)lo=mid;else hi=mid}
 return lo
}
function record(h,event,n=1,job=-1){
 h.events[event]=(h.events[event]??0)+n
 if(job>=0){h.scores[job]+=n;h.xp+=frontier.jobs[job].gain*n}
}
function journalEntry(h,msg){
 h.log.unshift(msg);h.log.length=Math.min(h.log.length,frontier.history)
}
function available(h,q,now){
 return (!q.secret||h.events[q.secret])&&(!q.branch||h.branch===q.branch)&&(!q.pre||q.pre.split('|').some(i=>h.done[i]))&&(!h.done[q.id]||q.type==='반복'&&now-h.done[q.id]>=frontier.repeatSec*1000)
}
const units=(slots,id)=>slots.reduce((n,v)=>n+(v?.id===id?v.count:0),0)
function take(slots,id,n){
 if(!Number.isSafeInteger(n)||n<=0||units(slots,id)<n)return false
 for(let i=0;i<slots.length&&n;i++)if(slots[i]?.id===id){
  const k=Math.min(n,slots[i].count)
  slots[i]=k===slots[i].count?null:{id,count:slots[i].count-k};n-=k
 }
 return true
}
function objectives(h,q,stock){
 return q.goals.split(' ').map(g=>{
  const [key,num]=g.split(':'),item=key.startsWith('deliver')?Number(key.slice(7)):null
  const have=item!=null?units(stock,item):(h.events[key]??0)-(h.active[q.id]?.[key]??0)
  return {key,item,have,need:+num}
 })
}
function claimQuest(h,q,stock,now,choice){
 if(frontier.quests[q?.id]!==q||!Number.isSafeInteger(now)||now<1||!available(h,q,now))return false
 if(!h.active[q.id]){
  h.active[q.id]={...h.events};h.track=q.id;return 'accepted'
 }
 const next=stock.slice()
 for(const o of objectives(h,q,stock))if(o.have<o.need||o.item!=null&&!take(next,o.item,o.need))return false
 if(q.choices&&(!Number.isInteger(choice)||!q.choices.split('|')[choice-1]))return false
 const out=q.ore<0?next:addStack(next,q.ore,1)
 if(!out||!Number.isSafeInteger(h.cr+q.cr))return false
 stock.splice(0,stock.length,...out)
 if(q.choices)h.branch=choice
 if(q.tool>=0&&!h.tools.includes(q.tool))h.tools.push(q.tool)
 if(q.plan)h.plans.push(q.plan)
 h.cr+=q.cr;h.xp+=q.xp;h.done[q.id]=now;delete h.active[q.id]
 if(h.track===q.id)h.track=null
 journalEntry(h,q.title+' +'+q.cr+' CR')
 return 'paid'
}
function tradeNPC(h,player,s,loot,shop,index,n,sell){
 const g=frontier.goods[index]
 if(!Number.isSafeInteger(index)||!g||g.shop!==shop||!Number.isSafeInteger(n)||n<1||typeof sell!=='boolean')return false
 const cost=n*(sell?g.sell:g.buy)
 if(!Number.isSafeInteger(h.stocks[index]+n)||!Number.isSafeInteger(cost)||!cost||!Number.isSafeInteger(h.cr+cost)||!sell&&(h.cr<cost||h.stocks[index]<n))return false
 const key=g.item
 if(key.startsWith('loot')){
  const name=key.slice(4)
  if(!sell||(loot.get(name)??0)<n)return false
  loot.set(name,loot.get(name)-n)
 }else if(key.startsWith('tool')){
  const id=Number(key.slice(4))
  if(n!==1||sell||player.owned.includes(id)||h.tools.includes(id))return false
  h.tools.push(id)
 }else if(['attack','armor','hull'].includes(key)){
  if(n!==1||sell||g.effect<=h[key])return false
  h[key]=g.effect
 }else{
  const id=Number(key),slots=balance.minerals[id]?player.bag:s.stock
  if(sell){if(!take(slots,id,n))return false}
  else{
   const next=addStack(slots,id,n)
   if(!next)return false
   slots.splice(0,slots.length,...next)
  }
 }
 h.cr+=sell?cost:-cost;h.stocks[index]+=sell?n:-n
 if(sell)record(h,'sell',1,4)
 journalEntry(h,g.name+' ×'+n+(sell?' +':' −')+cost+' CR')
 return true
}
function bankMove(h,n,deposit){
 if(!Number.isSafeInteger(n)||n<=0||typeof deposit!=='boolean'||(deposit?h.cr:h.bank)<n||!Number.isSafeInteger((deposit?h.bank:h.cr)+n))return false
 h.cr+=deposit?-n:n;h.bank+=deposit?n:-n
 if(deposit)record(h,'deposit')
 journalEntry(h,(deposit?'입금 ':'출금 ')+n+' CR');return true
}

function npcPos(n,t){
 const u=t*n.pace*.0005,c=Math.max(-1,Math.min(1,Math.sin(u)*1.4))
 return {x:n.x+Math.round(c*n.roam),y:n.y,frame:Math.abs(c)===1?0:Math.floor(t*n.pace/140)%8}
}

;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))

function chipLine(x){
 const facet=(v,k)=>{
  const i=Math.floor(v),f=v-i
  const a=Math.sin(i*31.47+k)*5432.21,b=Math.sin((i+1)*31.47+k)*5432.21
  return (a-Math.floor(a))*(1-f)+(b-Math.floor(b))*f-.5
 }
 return 9*facet(x/21,5)+4*facet(x/8,3)+1.45*facet(x/3,1)
}

const rim=x=>-238+18*Math.cos(x*.02)+8*Math.sin(x*.06)
// Surface coordinates are local to a claim, independent of the station.
const claim={
 body:'Aster-04',sector:[0,0],extent:880,south:465,
 pad:[-41,27],craters:[[-498,156,105,30],[382,296,119,39],[704,44,74,24],[-748,-147,51,14]],
 plots:[[343,95,235,120],[-223,239,221,133],[184,363,112,109]]
}
function ridgeLine(x){return -73+17*Math.sin(x*.021)+7*Math.sin(x*.051)+chipLine(x-117)}

function claimHeight(x,y){
 const d=ridgeLine(x)-y
 const pass=clamp((83-Math.abs(Math.abs(x)-416))/51)
 const shelf=clamp(d/10)*.53+clamp((d-8-6*Math.sin(x*.037))/9)*.28+clamp((d-22-5*Math.sin(x*.071))/6)*.19
 const terrace=78*(shelf*(1-pass)+pass*clamp((d+60)/127))
 let plain=clamp((Math.abs(x)-530)/120)
 if(plain&&y>240)plain*=clamp((Math.hypot(x<0?x+718:x-662,x<0?y-322:y-349)-38)/40)
 let z=terrace+plain*6*Math.sin(x*.019)*Math.cos(y*.033)
 for(const [a,b,r,h] of claim.craters){
  if(Math.abs(x-a)>r+20||Math.abs(y-b)>r+20)continue
  const radius=Math.hypot(x-a,y-b)
  z+=8*clamp(1-Math.abs(radius-r)/18)-h*clamp((r-radius)/(r*.65))
 }
 return z
}

const baseDecor=[['light',-142,53],['light',60,53],['freight',-172,-17],
   ['rock',-835,42],['rock',-611,-133],['rock',-593,313],['rock',-781,188],
   ['rock',-278,-145],['rock',-499,425],['rock',-33,-157],['rock',306,-148],
   ['rock',584,72],['rock',810,-133],['rock',780,215],['rock',537,405],
   ['rock',-20,256],['mast',-512,-51],['mast',508,-47]]
const sizes={stairs:[51,32,68],tunnel:[60,28,89],helm:[68,30,79],locker:[62,26,91],bunk:[64,30,65],mast:[10,8,90],iron:[40,18,24],copper:[40,18,24],silica:[40,18,24],adit:[67,18,83],winch:[22,13,34],portal:[50,24,111],hatch:[60,26,100],ship:[79,41,105],lift:[61,26,123],market:[68,32,93],goods:[68,32,93],clock:[33,24,135],light:[9,8,80],bench:[40,13,25],freight:[40,24,51],array:[64,27,70],tank:[32,22,89],cart:[34,17,39],rock:[56,32,95],relay:[56,36,140]}

;




const blueprint=balance.construction
const designs=new Map(blueprint.buildings.map(b=>[b.key,b]))
const natural=[...baseDecor,['ship',...claim.pad]]
const depositType=id=>({0:'iron',1:'copper',3:'silica'})[id]
function createEstate(owner,rng=Math.random){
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
function footprint(b){
 const spec=designs.get(b.key)
 return b.dir%2?{w:spec.d,d:spec.w}:{w:spec.w,d:spec.d}
}
function portsOf(b){
 const spec=designs.get(b.key)
 return spec.ports.map(name=>{
  const face=(b.dir+(name==='in'?2:name.startsWith('left')?3:name.startsWith('right')?1:0))%4
  const {w,d}=footprint(b)
  return {face,input:name.toLowerCase().endsWith('in'),x:b.x+[0,w/2,0,-w/2][face],y:b.y+[d/2,0,-d/2,0][face]}
 })
}
function covers(b,x,y,margin=0){
 const {w,d}=footprint(b)
 return Math.abs(b.x-x)<w/2+margin&&Math.abs(b.y-y)<d/2+margin
}
const walkable=key=>['door','floor','pad','belt','bend','reverse'].includes(key)
function squaredCellOccupied(s,b){
 const unit=balance.subsoil.cell
 const cell=x=>Math.round(x/unit)
 return s.buildings.some(v=>v.key==='bore'&&v.id!==b.id&&cell(v.x)===cell(b.x)&&cell(v.y)===cell(b.y))
}
function siteError(estate,actor,b){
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
function buildingAction(estate,actor,bag,req){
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
const beltTile=k=>['belt','bend','reverse'].includes(k)
const beltPitch=designs.get('belt').w
function beltShape(input,dir){
 const delta=(input-dir+4)%4
 return {dir,key:delta===2?'belt':delta===3?'bend':delta===1?'reverse':null}
}
function traceBelts(req){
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
function beltCost(tiles){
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

;





const soil=balance.subsoil
// Pure elapsed-time settlement. A partial withdrawal during refill keeps the original clock.
function settleSpring(node,time){
 const rule=soil.springs[node.id]
 if(!rule.renew||node.emptyAt==null)return
 const elapsed=Math.max(0,time-node.emptyAt-rule.waitSec*1000)
 const grown=Math.floor(elapsed*rule.perMinute/60000)
 const delta=grown-(node.credited??0)
 if(delta<=0)return
 node.left=Math.min(rule.max,node.left+delta)
 node.credited=grown
 if(node.left===rule.max){delete node.emptyAt;delete node.credited}
}
function withdrawVein(node,n,time){
 if(!Number.isSafeInteger(n)||n<1||!Number.isFinite(time))return 0
 settleSpring(node,time)
 if(!node.left)return 0
 const taken=Math.min(node.left,n)
 node.left-=taken
 if(!node.left){node.emptyAt=time;node.credited=0}
 return taken
}
function prepareGround(s,time,onReset=x=>{}){
 s.pits??={}
 s.loose??=[0,0]
 for(const node of s.veins){
  if(!node.left&&node.emptyAt==null)node.emptyAt=time
  settleSpring(node,time)
 }
 for(const [key,pit] of Object.entries(s.pits)){
  const r=soil.strata[pit.profile]
  if(!pit.left&&r.renew&&time>=pit.emptyAt+r.resetSec*1000){delete s.pits[key];onReset(pit.x)}
 }
}
function digSite(s,x,y){
 const vein=s.veins.find(v=>Math.hypot(v.x-x,v.y-y)<=soil.cell*.65)
 if(vein)return {x:vein.x,y:vein.y,key:'v'+vein.id,vein,profile:0,left:vein.left}
 x=Math.round(x/soil.cell)*soil.cell;y=Math.round(y/soil.cell)*soil.cell
 const key=x+','+y,pit=s.pits?.[key]
 const profile=pit?.profile??Number(claim.craters.some(([u,v,r])=>Math.hypot(x-u,y-v)<=r+soil.craterMargin))
 return {x,y,key,vein:null,profile,left:pit?.left??soil.strata[profile].capacity}
}
function accessible(s,a,q){
 const {x,y,vein}=q
 if(Math.hypot(a.x-x,a.y-y)>soil.range)return '거리 초과'
 if(!q.left)return '매장량 고갈'
 if(s.buildings.some(b=>covers(b,x,y,soil.cell/3)))return '시설 점유'
 if(vein)return ''
 const half=soil.cell/2
 if(Math.abs(x)+half>=claim.extent||y+half>=claim.south||y-half<rim(x)+10)return '경계 밖'
 if(Math.abs(x-claim.pad[0])<96+half&&Math.abs(y-claim.pad[1])<68+half)return '착륙장'
 if(s.veins.some(v=>Math.abs(v.x-x)<half+25&&Math.abs(v.y-y)<half+16))return '광맥 주변'
 for(const [kind,u,v] of baseDecor){
  const [w,d]=sizes[kind]
  if(Math.abs(x-Number(u))<w+half&&Math.abs(y-Number(v))<d+half)return '지형물 점유'
 }
 const z=claimHeight(x,y)
 for(const u of [-half,0,half])for(const v of [-half,0,half])
  if(Math.abs(claimHeight(x+u,y+v)-z)>soil.slope)return '경사·절벽'
 return ''
}
function digQuote(s,a,x,y,layer){
 const q=digSite(s,x,y),row=soil.layers[layer],tool=balance.equipment[a.tool]
 const error=accessible(s,a,q)||(!tool||!readyTool(a)?'장비 정비 필요':
  !q.vein&&(!row||row.meters>soil.limits[a.tool])?'장비 깊이 초과':'')
 const ms=error?0:Math.ceil((q.vein?soil.veinMs:row.ms)/(tool.power*(1+tool.tech*(a.tec-balance.character.statBase)+tool.labor*(a.lab-balance.character.statBase))))
 return {...q,error,ms}
}
function drawSoil(profile,layer,rng){
 const table=soil.layers[layer].table
 let n=Math.floor(rng()*10000)
 for(const row of soil.drops)if(row.profile===profile&&row.table===table){
  n-=Math.round(row.percent*100)
  if(n<0)return row
 }
 throw Error('굴착 확률 범위 오류')
}
// Host-owned actor, clock and RNG. Begin/finish are distinct revision-checked commits.
function digAction(s,a,cmd,time,rng=Math.random){
 const fail=error=>({error,reward:null})
 if(!cmd||!Number.isSafeInteger(time)||!Number.isSafeInteger(cmd.revision)||!a.owned?.includes(a.tool)||!Number.isFinite(a.tec)||!Number.isFinite(a.lab)||s.owner!==a.owner||s.body!==soil.body||a.zone!=='base'||a.job||
  !Number.isFinite(a.x)||!Number.isFinite(a.y)||cmd.revision!==s.revision)return fail('요청 불가')
 const job=s.dig
 if(cmd.op==='digCancel'){
  if(!job)return fail('진행 중인 굴착 없음')
  delete s.dig;s.revision++;return fail('')
 }
 if(cmd.op==='digStart'){
  if(job||![cmd.x,cmd.y,cmd.layer].every(Number.isSafeInteger)||!soil.layers[cmd.layer])return fail('잘못된 굴착 요청')
  const q=digQuote(s,a,cmd.x,cmd.y,cmd.layer)
  if(q.error)return fail(q.error)
  s.dig={x:q.x,y:q.y,layer:cmd.layer,ax:a.x,ay:a.y,tool:a.tool,start:time,ms:q.ms,key:q.key}
  s.revision++;return fail('')
 }
 if(cmd.op!=='digFinish'||!job||job.tool!==a.tool||job.ax!==a.x||job.ay!==a.y||
  time-job.start<job.ms)return fail('위치·시간 확인')
 const q=digQuote(s,a,job.x,job.y,job.layer)
 if(q.error||q.key!==job.key||time-job.start<q.ms)return fail(q.error||'굴착 조건 변경')
 if(!q.vein&&soil.drops.some(r=>r.profile===q.profile&&r.table===soil.layers[job.layer].table&&r.item>=0&&r.percent>0&&!addStack(a.bag,r.item,r.count))){
  delete s.dig;s.revision++
  return fail('가방 공간 부족')
 }
 const reward=q.vein?{item:q.vein.ore,count:Math.min(q.left,soil.veinYield),special:0}:drawSoil(q.profile,job.layer,rng)
 const next=reward.item>=0?addStack(a.bag,reward.item,reward.count):a.bag
 // A full bag cannot be used to reroll a failed deposit.
 if(!next){
  delete s.dig;s.revision++
  return fail('가방 공간 부족')
 }
 if(q.vein)withdrawVein(q.vein,reward.count,time)
 else{
  const pit={x:q.x,y:q.y,profile:q.profile,layer:job.layer,left:q.left-1,emptyAt:q.left===1?time:null}
  s.pits[q.key]=pit
 }
 if(reward.item===-2||reward.item===-1)s.loose[reward.item+2]+=reward.count
 if(reward.item>=0)a.found.add(reward.item)
 a.bag=next
 const gear=a.gear[a.tool]
 gear.life-=balance.mining.wear
 gear.charge-=balance.equipment[a.tool].cost
 delete s.dig;s.revision++
 return {error:'',reward}
}

;





const plant=balance.factory
const conveyor=k=>beltTypes.has(k)
const beltTypes=new Set(['belt','bend','reverse','split','merge'])
const products=[...balance.minerals,...plant.goods]
const productName=id=>products.find(v=>v.id===id)?.name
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
function settleFactory(s,now,rng=Math.random,fuelSupply=null){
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
function manageFactory(s,a,req){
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

;
"use strict";
const wild=balance.creatures,westEdge=-558,eastEdge=westEdge+wild.width*wild.regions.length
const widths=wild.regions.reduce((n,r)=>n+r.span,0)
const borders=[westEdge]
for(const r of wild.regions)borders.push(borders.at(-1)+(eastEdge-westEdge)*r.span/widths)
const spanAt=i=>borders[i+1]-borders[i],hub=i=>borders[i]+spanAt(i)*.5
const fieldArea=(eastEdge-westEdge)*(wild.north+wild.south)
const outerMix=y=>ease((Math.abs(y-90)-300)/280)
// Broad lateral lobes beyond the original valley share the same geological coordinate.
function geologicalX(x,y){
 const f=outerMix(y)
 if(!f)return x
 return x+f*(y<0?1:-1)*wild.width*(.57+.31*Math.sin(x*.0018+y*.005))
}
const trailX=i=>i===0?[63,660]:[hub(i)-spanAt(i)*.26,hub(i)+spanAt(i)*.26,...(i===1?[hub(i)]:[])]
const tracks=wild.regions.map((_,i)=>trailX(i))
function crossing(x){
 const i=district(x,109)
 const lane=tracks[i].reduce((a,b)=>Math.abs(x-a)<Math.abs(x-b)?a:b)
 return {i,lane,dist:Math.abs(x-lane)}
}
function outerTrail(x,side){
 return side<0?-.57*wild.north+45*Math.sin(x*.007):.67*wild.south+43*Math.cos(x*.009)
}
function basinSite(i,side){
 return {x:Math.round(hub(i)),y:Math.round(side<0?-.84*wild.north:.88*wild.south)}
}
// A warped contact surface shared by rock, collision, climate and discovery.
function fault(i,y){
 return borders[i]+92*Math.sin(y*.011+i*4)+34*Math.sin(y*.027-i)+12*Math.cos(y*.045+i)
}
function contact(x){
 for(let i=1;i<wild.regions.length;i++)if(x<borders[i]+320)return i
 return wild.regions.length-1
}
// The upper basalt shelf and lower impact basin cut across several valley provinces.
function lobe(x,y){
 const north=y<0
 const radius=north?wild.north:wild.south
 if(Math.abs(y)<radius*.39)return 0
 const center=hub(north?1:5),reach=wild.width*(north?1.36:1.64)
 const distance=Math.abs(x-center+125*Math.cos(y*.011))
 if(distance>reach)return 0
 return ease((Math.abs(y)-radius*.41-45*Math.sin(x*.009))/175)*ease((reach-distance)/390)
}
function district(x,y=105){
 if(lobe(x,y)>.5)return y<0?2:5
 x=geologicalX(x,y)
 const i=contact(x)
 return x<fault(i,y)?i-1:i
}
function atmosphere(x,y,time){
 const cover=lobe(x,y),province=wild.regions[y<0?2:5]
 x=geologicalX(x,y)
 const i=contact(x),u=ease((x-fault(i,y)+164)/328)
 const left=wild.regions[i-1],right=wild.regions[i]
 const mix=k=>(left[k]+(right[k]-left[k])*u)*(1-cover)+province[k]*cover
 const gravity=mix('gravity')+mix('flux')*Math.sin(time*2*Math.PI/wild.pulseSec+x*.016+y*.009)
 const temp=mix('tempC')
 return {temp,gravity,pace:mix('mobility')/Math.sqrt(gravity),sight:wild.sight*mix('visibility'),
  drain:mix('drain')*gravity*(1+Math.max(0,Math.abs(temp)-wild.thermalLimit)*wild.thermalLoss),
  regen:wild.regenRate*mix('recovery'),output:mix('output')}
}
const mineFace={x:288,y:-30}
// Eroded western beds break into shorter, steeper columns east of the pass.
const formations=[
 {crest:20,bench:29,fault:16,spur:12,tilt:.19},
 {crest:36,bench:16,fault:27,spur:7,tilt:-.08}
]
function ease(v){const u=clamp(v);return u*u*(3-2*u)}
// Offset overlapping lenses in world units, independent of chunk boundaries.
function lens(x,seed){
 const n=Math.floor(x/61),t=x/61-n
 const point=i=>{
  let v=Math.imul(i+seed,0x45d9f3b)
  v=Math.imul(v^(v>>>16),0x45d9f3b)
  return ((v^(v>>>16))>>>0)/4294967296
 }
 return point(n)*(1-ease(t))+point(n+1)*ease(t)
}
// Piecewise planar chips affect the height field itself, including subpixel motion.
function geology(x){
 const transition=ease((x+26)/202)
 const [west,east]=formations
 const mix=k=>west[k]+(east[k]-west[k])*transition
 const flutes=Math.sin(x*.084)+.48*Math.cos(x*.173)+.23*Math.sin(x*.391)
 const strata=3*Math.sin(x*.035)+1.4*Math.sin(x*.123)
 const protect=ease((Math.abs(x-mineFace.x)-58)/58)
 const ridge=23*(lens(x,17)-.5)+7*(lens(2.6*x,43)-.5)
 const chips=chipLine(x)
 const lip=-52+protect*(ridge+flutes*4.8+chips)+(1-protect)*(mineFace.y+17)
 const crown=mix('crest'),step=mix('bench'),split=mix('fault')
 const high=lip-8+protect*chipLine(x+31)*.56-protect*(step*(.57+.89*lens(x,41))+flutes*mix('spur')*.35)
 const mid=lip-4-protect*(step*(.2+.46*lens(x,8))+strata*.63)
 const cap=106+protect*(ridge*.8+flutes*5+strata)
 const seam=contact(x)
 const bank=protect*ease((Math.abs(x-63)-35)/68)
 const cross=crossing(x)
 return {cross,northSite:basinSite(cross.i,-1),southSite:basinSite(cross.i,1),seam,lip,high,mid,cap,bank,transition,tilt:mix('tilt'),
  upper:bank*crown*(.36+.92*lens(1.7*x,30)),lower:bank*split*(.31+1.15*lens(x,89)),
  pass:ease((Math.abs(x-63)-32)/49),spur:Math.sin(x*.022)*16+chips,
  buttress:ease((Math.abs(x)-174)/118)*ease((590-Math.abs(x))/105)*(42+12*Math.cos(x*.04)+3*flutes),
  roll:4*Math.sin(x*.025),channel:64+24*Math.sin(x*.015)+12*Math.cos(x*.029)}
}
const profiles=new Map()
function profileAt(x){
 if(!Number.isInteger(x)||x>eastEdge+1100||x< -1025)return geology(x)
 let profile=profiles.get(x)
 if(!profile){profile=geology(x);profiles.set(x,profile)}
 return profile
}
function originalPass(x,y,g){
 const below=g.lip-y
 const apron=clamp(below/9)
 const middle=clamp((g.mid-y)/6)
 const upper=clamp((g.high-y)/8)
 const cliff=apron*(g.cap-g.upper-g.lower)+middle*g.lower+upper*g.upper
 const ramp=106*ease((46-y)/157)
 const plateau=ease((-105-y)/68)
 let z=ramp+(cliff-ramp)*g.pass
 z+=(106-g.cap)*g.pass*plateau
 z+=g.roll*Math.cos(y*.031)
 if(y>g.lip-1){
  const margin=ease((y-g.lip)/25)*ease((297-y)/114)
  const bed=Math.abs(y-g.channel)
  if(g.buttress&&y>75){
   const front=218+g.spur+g.roll
   z+=g.buttress*ease((y-front+119)/107)*ease((front-y)/14)
  }
  z+=margin*(7*ease((bed-29)/56)-10*ease((38-bed)/38)+
   5*Math.sin(x*.014+y*.024)*Math.sin(y*.017))
 }
 if(Math.abs(x+205)<90&&Math.abs(y-135)<90){
  const r=Math.hypot(x+205,y-135)
  z+=-18*ease((70-r)/40)+6*ease(1-Math.abs(r-70)/16)
 }
 return z
}
function valley(x,y,g){
 if(x<=516)return originalPass(x,y,g)
 const i=g.seam,u=mixAt(g,x,y)
 const h=u===1?landform(i,x,y,g):u===0?landform(i-1,x,y,g):
  (1-u)*landform(i-1,x,y,g)+u*landform(i,x,y,g)
 return x>=831?h:h+(originalPass(x,y,g)-h)*ease((831-x)/315)
}
function hillside(x,y,g){
 const side=y<0?-1:1,ax=geologicalX(x,y),i=contact(ax)
 const f=mixAt({seam:i},ax,y),w=outerTrail(x,side),d=y-w
 const undulate=11*Math.sin(x*.009+y*.013)+6*Math.cos(y*.028-x*.004)
 function relief(k){
  const u=ax-hub(k)
  switch(k){
   case 0:return undulate
   case 1:return 94*ease((Math.abs(d+30*Math.sin(x*.013))-81+g.roll)/22)
   case 2:{
    const t=clamp((d+420+g.spur)/86,0,10)
    return 27*(Math.floor(t)+ease((t%1-.8)/.2))-120
   }
   case 3:return 23*Math.sin(.023*u+.017*y)+undulate
   case 4:return 64*ease((Math.sin(.018*u+.013*y)+.1)/.28)-25
   case 5:{const r=Math.sqrt(u*u+d*d);return 31*ease((r-118)/12)+43*ease((r-210)/18)-45}
   default:return 37*Math.cos(.019*Math.sqrt(u*u+d*d))+26*Math.sin(.024*u-.017*y)
  }
 }
 const land=f===0?relief(i-1):f===1?relief(i):relief(i-1)*(1-f)+relief(i)*f
 const cover=lobe(x,y)
 const substrate=cover?land+(relief(side<0?2:5)-land)*cover:land
 let z=undulate+(substrate-undulate)*ease((Math.abs(d)-35)/102)
 const site=side<0?g.northSite:g.southSite,dx=x-site.x,dy=(y-site.y)*side
 z+=(undulate-z)*(1-ease((Math.abs(dx)-34)/123))
 if(Math.abs(dx)<154&&Math.abs(dy)<154){
  const r=Math.hypot(dx,dy),opening=ease((Math.abs(dx)-28)/33)
  z+=-29*ease((110-r)/89)+56*ease(1-Math.abs(r-96)/26)*(dy<0?opening:1)
 }
 return z
}
function stairFlight(y){
 const t=clamp((y-145)/wild.stepRun,0,Math.floor(90/wild.stepRise))
 return (Math.floor(t)+ease((t%1-.23)/.61))*wild.stepRise
}
function escarpment(x,y,g){
 const outer=outerMix(y)
 let z=outer===1?hillside(x,y,g):valley(x,y,g)
 if(outer>0&&outer<1)z+=(hillside(x,y,g)-z)*outer
 const {i,lane,dist}=g.cross
 if(dist>=153||i===0&&lane===63&&y>=-205&&y<=375)return z
 const v=y-109
 const join=ease((Math.abs(v)-16)/75)
 const gate=1-ease((dist-32)/121)
 let grade
 if(i===1){
  // The two rim elevations are connected to the floor by long, reversible grades.
  grade=-30+184*ease((-v-17)/263)+98*ease((v-17)/158)
 }else if(i===0)grade=106*ease((45-y)/164)
 else if(i===2)grade=y>109?stairFlight(y):88*ease((-v-18)/155)
 else if(i===4)grade=137*ease((-v-18)/208)
 else if(i===5)grade=28
 else grade=12*Math.sin(x*.012+y*.009)
 const side=y<0?-1:1
 const fade=ease((Math.abs(y-outerTrail(x,side))-25)/228)
 const weight=i===0&&lane===63?outer:i<=2?1:join
 const path=grade*fade+8*Math.sin(x*.009+y*.013)*(1-fade)
 return z+(path-z)*weight*gate
}
function mixAt(g,x,y){
 const i=g.seam,d=x-borders[i]
 return Math.abs(d)>310?Number(d>0):ease((x-fault(i,y)+164)/328)
}
function landform(i,x,y,g){
 const a=x-hub(i),w=y-109,roll=g.roll,chip=g.spur*.35
 const wave=Math.sin(a*.009),rough=roll*.5+chip*.25
 const pass=ease((Math.abs(w)-24)/112)
 switch(i){
 case 0:return 13*Math.sin(a*.006+y*.009)+9*Math.cos(a*.011-y*.019)+rough
 case 1:{
  const d=77+wave*28+chip+rough-w
  const wall=-68-wave*29-chip-w
  const breach=ease((Math.abs(Math.sin(.006*a))-.14)/.35)
  return -30+rough+152*ease(wall/19)+32*ease((wall-49+chip)/12)
    +breach*(68*ease(-d/15)+30*ease((-d-47)/23))
 }
 case 2:{
  const t=Math.max(0,Math.abs(w+wave*16)+chip+roll)/71
  const steps=Math.floor(t)+ease((t%1-.68)/.22)
  const ramp=ease((Math.abs(Math.sin(a*.008))-.1)/.28)
  return rough+(19+7*ease(-w/34))*(t+(steps-t)*ramp)
 }
 case 3:return rough+18*Math.cos(a*.016+y*.013)+pass*(13*Math.sin(.027*a-.031*y)+31*ease((-y+chip)/64))
 case 4:{
  const crack=Math.abs(w-104-24*Math.sin(a*.022)-chip)
  return rough+11*wave+111*ease((-y+chip+27*wave)/21)+34*ease((-y-91+chip)/36)
    -pass*36*ease((13-crack)/10)*ease((Math.abs(a+230)-43)/37)+pass*9*Math.sin(.04*y+wave)
 }
 case 5:{
  const r=Math.sqrt(a*a+w*w)+rough
  const rim=35*ease((r-104)/15)+41*ease((r-192)/19)+46*ease((r-284)/23)
  const trail=122*ease((r-53)/307)
  return rough-92+trail+(rim-trail)*pass+23*ease(1-Math.abs(r-342)/58)
 }
 default:{
  const r=Math.sqrt(a*a+w*w)
  return 22*Math.sin(.013*a+.011*y)+rough+pass*(44*Math.cos(r*.022)+52*ease((Math.sin(.023*a+.015*y)+.3)/.17))
 }
 }
}
const edge=x=>profileAt(x).lip
function mineToe(x){const n=mineLevel();return -204+4*Math.sin(x*.043+n)+.75*chipLine(x+71+n*19)}
function cliffToe(x,south=false){
 if(inMine())return mineToe(x)
 if(zone==='base')return ridgeLine(x)
 const g=profileAt(x)
 return south?218+g.spur+g.roll:g.lip
}
let zone='field'
function inMine(){return zone==='mine'||zone.startsWith('mine-')}
function mineLevel(){return zone==='mine'?0:Number(zone.slice(5))-1}
function floorRelief(x,y){
 if(zone==='mine')return 0
 let value=0
 for(const [a,b,w,h,z] of shafts[mineLevel()].relief){
  const d=((x-a)/w)**2+((y-b)/h)**2
  if(d<1)value+=z*ease(1-d)
 }
 return value*ease((Math.abs(y-74)-21)/45)
}
function outdoors(){return zone==='field'||zone==='base'}
function height(x,y){
 if(zone==='cabin')return 0
 if(zone==='base')return claimHeight(x,y)
 if(zone!=='field'){
  if(inMine()){
   const d=mineToe(x)-y
   const back=clamp(d/17)
   return floorRelief(x,y)+3*Math.sin(x/45)*Math.cos(y/42)-24*clamp((y-105)/90)+
    back*(124+17*Math.sin(x*.038))+61*clamp((d-17+7*Math.cos(x*.05))/16)
  }
  return 24*clamp((-y-35)/74)
 }
 return escarpment(x,y,profileAt(x))
}
const project=(x,y)=>(y-height(x,y))*Math.SQRT1_2
/** @type {[string,number,number,number,number,number][]} */ let props=[
 ['relay',-131,42,56,36,140],['rock',192,60,38,24,69],['rock',-314,-130,48,27,87],
 ['mast',-22,-163,10,8,90],['mast',119,-153,10,8,90],['mast',13,36,10,8,90],
 ['rock',301,-135,59,35,112],['rock',-389,101,65,40,122],['rock',355,230,52,30,94],
 ['rock',-74,293,37,21,70],['mast',-275,240,10,8,90],['relay',410,64,56,36,140],
 ['rock',-494,-18,39,24,74],['rock',-506,294,47,28,90],['mast',230,282,10,8,90]
]
const rockCells=new Map()
function indexRocks(){
 rockCells.clear()
 for(const item of props){
  const [,x,,w]=item
  for(let k=Math.floor((x-w-7)/wild.chunk);k<=Math.floor((x+w+7)/wild.chunk);k++){
   if(!rockCells.has(k))rockCells.set(k,[])
   rockCells.get(k).push(item)
  }
 }
}
function valid(x,y){
 const inside=inMine()?Math.abs(x)<470+40*Math.cos(y*.03)&&y>mineToe(x)+3&&y<350:zone==="cabin"?y> -176&&y<224&&Math.abs(x)<Math.min(334,454+y*1.5,513-y):zone==="base"?Math.abs(x)<claim.extent&&y>rim(x)+10&&y<claim.south:zone==="field"?x>westEdge&&x<eastEdge&&y> -wild.north&&y<wild.south:Math.abs(x)<510&&y> -192&&y<350
 if(zone==="base"&&estate.buildings.some(b=>!walkable(b.key)&&covers(b,x,y,5)))return false
 return inside&&!(zone==='field'&&rockCells.size?rockCells.get(Math.floor(x/wild.chunk))??[]:props).some(([kind,a,b,w,h])=>kind!=="arch"&&((x-a)/(w+6))**2+((y-b)/(h+5))**2<1)
}
function groundRule(x,y,grade){
 if(grade>balance.character.maxSlope)return 'cliff'
 if(y>=145&&y<145+wild.stepRun*Math.floor(90/wild.stepRise)&&Math.abs(x-hub(2))<spanAt(2)*.45&&crossing(x).dist<=32)return 'stair'
 return grade<.12?'level':'ramp'
}
function canTraverse(x,y,u,v){
 const length=Math.hypot(u-x,v-y)
 if(!length)return valid(u,v)
 const n=Math.ceil(length/wild.walkSample),run=length/n
 let z=height(x,y)
 for(let k=1;k<=n;k++){
  const a=x+(u-x)*k/n,b=y+(v-y)*k/n,h=height(a,b)
  if(!valid(a,b))return false
  const rise=Math.abs(h-z),kind=groundRule(a,b,rise/run)
  if(kind==='cliff'||kind==='stair'&&rise>wild.stepRise)return false
  z=h
 }
 return true
}
function advance(p,dx,dy,dt,multiplier=1){
 const len=Math.hypot(dx,dy)
 if(!len)return 0
 const distance=balance.character.speed*multiplier*dt,n=Math.ceil(distance/wild.walkSample),step=distance/n/len
 let moved=0
 for(let i=0;i<n;i++){
  for(const [a,b] of [[dx*step,0],[0,dy*step]]){
   const x=p.x+a,y=p.y+b
   if(zone==="field"?canTraverse(p.x,p.y,x,y):valid(x,y)&&Math.abs(height(x,y)-height(p.x,p.y))<=balance.character.maxSlope*Math.hypot(a,b)){
    p.x=x;p.y=y;moved+=Math.hypot(a,b)
   }
  }
 }
 return moved
}






;
"use strict";
function hash(x,y){
 let n=Math.imul(x,374761393)+Math.imul(y,668265263)
 n=Math.imul(n^(n>>>13),1274126177)
 return ((n^(n>>>16))>>>0)/4294967296
}
function noise(x,y,s){
 const a=Math.floor(x/s),b=Math.floor(y/s),u=x/s-a,v=y/s-b
 return (hash(a,b)*(1-u)+hash(a+1,b)*u)*(1-v)+(hash(a,b+1)*(1-u)+hash(a+1,b+1)*u)*v
}

;"use strict"
const settlements={
 plaza:{name:'중앙 경제 광장',code:'ORBIT  01',color:'#d6a371',at:[0,127],
  exits:[['cabin',-297,42,'hatch','탑승구'],['port',297,42,'hatch','연결문']],
  decor:[['goods',-303,-175],['market',309,-175],['market',-178,-109],['goods',186,-109],['clock',0,-83],['bench',-136,106],['bench',136,106],['light',-410,-120],['light',410,-120],['freight',-388,224],['goods',369,265],['market',-180,295],['market',180,152],['light',-74,244],['light',74,244]]},
 base:{name:'개인 개척지',code:'ASTER  04',color:'#b7c8ad',at:[-41,102],
  exits:[['cabin',...claim.pad,'ship','탑승']],
  decor:[...baseDecor]},
 cabin:{name:'개인 우주선',code:'LYRA  01',color:'#9fc8cc',at:[-112,160],
  exits:[['plaza',-112,85,'hatch','하선']],
  decor:[['helm',0,-114],['locker',balance.ship.lockerX,balance.ship.lockerY],['freight',-269,68],['freight',-241,143],['bunk',236,-60],['bench',222,94],['light',-107,-128],['light',107,-128]]},
 port:{name:'우주항',code:'DOCK  07',color:'#9abdd0',at:[-310,107],
  exits:[['plaza',-310,42,'hatch','연결문'],['field',232,20,'ship','셔틀']],
  decor:[['light',101,26],['light',362,26],['goods',-212,-106],['freight',-411,-107],['freight',-187,176],['tank',406,238],['bench',-31,255],['light',105,260],['light',359,260]]},
 field:{name:'공용 사냥터 · 개척 평원',code:'KEPLER  07',color:'#deba90',at:[-256,80],
  exits:[['port',-256,4,'ship','셔틀'],['mine',mineFace.x,mineFace.y,'adit','광산 입구']],decor:[['winch',375,-5],['rock',201,-11]]},
 mine:{name:'공용 광산 · 제1갱도',code:'SHAFT  B1',color:'#dbad73',at:[0,-64],
  exits:[['field',0,-131,'lift','승강기']],
  decor:[['light',-98,-110],['light',98,-110],['cart',-259,74],['cart',291,74],['freight',-366,-116],['light',-230,189],['light',230,189],['rock',-408,36],['rock',398,-113],['rock',425,247],['rock',-350,290],['rock',-194,-136],['rock',181,-122],['rock',111,277],['tank',-92,267]]}
}
// Bidirectional passages share one fixture type on both landings.
const passageNames={stairs:'계단',tunnel:'연결 터널',lift:'산업 승강기'}
for(const [i,floor] of shafts.entries()){
 const next=shafts[i+1],prev=shafts[i-1]
 const exits=prev?[[prev.key,0,-131,prev.link,passageNames[prev.link]]]:settlements.mine.exits.slice()
 if(next)exits.push([next.key,...floor.down,floor.link,passageNames[floor.link]])
 const decor=prev?[
  ['light',-96,-130],['light',96,-130],['light',-225,110],['light',224,110],
  ['cart',i%2?-258:263,74],['freight',i%2?300:-300,-120],
  ...floor.rocks.map(([x,y])=>['rock',x,y])
 ]:settlements.mine.decor
 settlements[floor.key]={name:'제'+floor.floor+'갱도 · '+floor.name,code:'SHAFT  B'+floor.floor,
 color:'#dbad73',at:[0,-56],exits,decor}
}
const fieldProps=props
// Individual geological assemblages. Reserve the transverse trail and landing pads.
for(let i=1;i<wild.regions.length;i++){
 const mid=hub(i),width=spanAt(i)
 const put=(type,d,y,w,h)=>{
  const x=Math.round(mid+d),b=Math.round(w*.54)
  if(crossing(x).dist<w+30||Math.abs(y-109)<b+18||Math.abs(d+230)<115&&i===4)return
  if(fieldProps.some(([,u,v,r])=>Math.hypot(x-u,y-v)<(w+r)*.81))return
  fieldProps.push([type,x,Math.round(y),w,b,h])
 }
 const count=[0,21,32,17,13,24,11][i]
 for(let j=0;j<count;j++){
  const f=hash(j,77+i),g=hash(j,29*i),side=j%2?1:-1
  const d=width*((j+f)/count-.5)*.91
  if(i===1)put('mesa',d,109+side*(74+g*53)+27*Math.sin(.009*d),29+Math.floor(32*f),Math.floor(65+76*g))
  if(i===2)put('basalt',d,109+side*(68+g*159),24+Math.floor(27*f),Math.floor(45+81*f))
  if(i===3)put('quartz',d,109+side*(62+g*181),23+Math.floor(40*g),Math.floor(60+105*f))
  if(i===4)put('glacier',d,side<0?-22+g*56:275+g*62,39+Math.floor(23*f),Math.floor(65+80*g))
  if(i===5){
   const theta=j*2.4,r=188+156*g
   put('ejecta',r*Math.cos(theta),109+r*Math.sin(theta),17+Math.floor(f*29),Math.floor(34+54*g))
  }
  if(i===6)put('inversion',d,109+side*(71+170*g),24+Math.floor(f*27),Math.floor(86+76*g))
 }
 if(i===4)for(const y of [166,208,250]){
  for(const side of [-1,1])fieldProps.push(['glacier',Math.round(mid)-230+side*66,y,39,26,99])
  fieldProps.push(['arch',Math.round(mid)-230,y+1,0,0,105])
 }
}
for(let i=0;i<wild.regions.length;i++)for(const side of [-1,1]){
 const site=basinSite(i,side)
 for(let j=0;j<28;j++){
  const x=Math.round(hub(i)+spanAt(i)*(hash(j+i*77,side)-.5))
  const y=Math.round(side<0?-280-hash(x,j)*(wild.north-330):449+hash(x,j)*(wild.south-500))
  const k=district(x,y),w=21+Math.floor(hash(x,y)*31)
  if(crossing(x).dist<w+32||Math.abs(y-outerTrail(x,side))<64||
    Math.abs(x-site.x)<125||fieldProps.some(([,a,b,r])=>Math.hypot(x-a,y-b)<r+w))continue
  fieldProps.push([['rock','mesa','basalt','quartz','glacier','ejecta','inversion'][k],x,y,w,Math.round(w*.55),Math.round(w*(k===3?3:2))])
 }
}

/** @returns {[string,number,number,number,number,number][]} */
function fixtures(id){
 const room=settlements[id]
 const all=id==='field'?fieldProps.slice():[]
 for(const [kind,x,y] of [...room.decor,...room.exits.map(([to,x,y,k])=>[k,x,y])]){
  const [w,b,h]=sizes[kind]
  all.push([kind,x,y,w,b,h])
 }
 if(id==='base')for(const v of estate.veins){
  if(!estate.buildings.some(b=>b.key==='rig'&&b.x===v.x&&b.y===v.y)){
   const type=depositType(v.ore),[w,d,h]=sizes[type]
   all.push([type,v.x,v.y,w,d,h])
  }
 }
 return all
}

let estate
const maps=new Map()
let baseStamp=''
export function terrain(a){
 zone=a.zone;estate=a.estate
 const stamp=a.owner+':'+estate.revision+':'+estate.groundVersion
 if(zone==='base'&&stamp!==baseStamp||!maps.has(zone)){
  if(zone==='base')baseStamp=stamp
  props=fixtures(zone);maps.set(zone,props)
  if(zone==='field')indexRocks()
 }else props=maps.get(zone)
 return {valid,advance,district,canTraverse,settlements,hub,atmosphere}
}