import {balance} from './server/settings.mjs'
import {claim,claimHeight,baseDecor,sizes,rim} from './land.mjs'
import {covers} from './construction.mjs'
import {addStack,readyTool} from './minerals.mjs'

export const soil=balance.subsoil
// Pure elapsed-time settlement. A partial withdrawal during refill keeps the original clock.
export function settleSpring(node,time){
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
export function withdrawVein(node,n,time){
 if(!Number.isSafeInteger(n)||n<1||!Number.isFinite(time))return 0
 settleSpring(node,time)
 if(!node.left)return 0
 const taken=Math.min(node.left,n)
 node.left-=taken
 if(!node.left){node.emptyAt=time;node.credited=0}
 return taken
}
export function prepareGround(s,time,onReset=x=>{}){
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
export function digSite(s,x,y){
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
export function digQuote(s,a,x,y,layer){
 const q=digSite(s,x,y),row=soil.layers[layer],tool=balance.equipment[a.tool]
 const error=accessible(s,a,q)||(!tool||!readyTool(a)?'장비 정비 필요':
  !q.vein&&(!row||row.meters>soil.limits[a.tool])?'장비 깊이 초과':'')
 const ms=error?0:Math.ceil((q.vein?soil.veinMs:row.ms)/(tool.power*(1+tool.tech*(a.tec-balance.character.statBase)+tool.labor*(a.lab-balance.character.statBase))))
 return {...q,error,ms}
}
export function drawSoil(profile,layer,rng){
 const table=soil.layers[layer].table
 let n=Math.floor(rng()*10000)
 for(const row of soil.drops)if(row.profile===profile&&row.table===table){
  n-=Math.round(row.percent*100)
  if(n<0)return row
 }
 throw Error('굴착 확률 범위 오류')
}
// Host-owned actor, clock and RNG. Begin/finish are distinct revision-checked commits.
export function digAction(s,a,cmd,time,rng=Math.random){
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
