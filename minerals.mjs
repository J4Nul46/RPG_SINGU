import {balance} from './server/settings.mjs'
export const minerals=balance.minerals
export const supplies=balance.supplies
export const equipment=balance.equipment
const miningRules=balance.mining,playerRules=balance.character
export const districts=miningRules.districts
export const shafts=balance.shafts.map(floor=>({...floor,
 deposits:floor.deposits.map(d=>({...d,regen:minerals[d.id].regen}))}))
export const sites=shafts[0].sites
export function chance(id,level){
 return shafts[level].deposits.find(d=>d.id===id)?.percent??0
}
export function shaftSites(level){return shafts[level].sites}
export function duration(player,ore){
 const tool=equipment[player.tool]
 return Math.ceil(miningRules.baseMs*(ore.strength??ore.hardness)*(ore.difficulty??1)/(tool.power*(1+tool.tech*(player.tec-playerRules.statBase)+tool.labor*(player.lab-playerRules.statBase))))
}
export function inventory(){
 return Array.from({length:playerRules.slots},()=>null)
}
export function newMiner(){
 const id=playerRules.initialTool,gear=[]
 gear[id]={life:equipment[id].life,charge:equipment[id].charge}
 const initial=code=>playerRules.stats.find(s=>s.code===code).initial
 return {tool:id,owned:[id],gear,tec:initial('TEC'),lab:initial('LAB'),bag:inventory(),cargo:inventory(),found:new Set(),job:null}
}
export function readyTool(player){
 const spec=equipment[player.tool],state=player.gear[player.tool]
 return !!spec&&!!state&&player.owned.includes(player.tool)&&state.life>=miningRules.wear&&state.charge>=spec.cost
}
// Stage all debits before mutating the account. No currency or stock is minted.
export function workshop(player,id,action){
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
export function expectedSupply(floor,draws=1000){
 return floor.deposits.map(d=>({id:d.id,grade:minerals[d.id].grade,units:draws*d.percent*d.units/100}))
}
export function addStack(slots,id,count){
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
export function transferStack(player,location,from,slot,single){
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
export function createMine(random,level=0){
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

