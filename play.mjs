import {balance as b} from './settings.mjs'
import {terrain} from './map.mjs'
import {newMiner,createMine,shafts,transferStack,workshop,addStack,equipment} from '../minerals.mjs'
import {createEstate,buildingAction} from '../construction.mjs'
import {prepareGround,digAction} from '../subsoil.mjs'
import {manageFactory,settleFactory} from '../factory.mjs'
import {frontier as f,record,pioneer,claimQuest,bankMove,tradeNPC,npcPos,rankOf} from '../career.mjs'
import {deny} from './auth.mjs'
const c=b.character,w=b.creatures
export const encode=x=>JSON.stringify(x,(_,v)=>v instanceof Map?{$map:[...v]}:v instanceof Set?{$set:[...v]}:v)
export const decode=x=>JSON.parse(x,(_,v)=>v?.$map?new Map(v.$map):v?.$set?new Set(v.$set):v)
export function create(owner,q){
 const nick=String(q.nick||'').normalize('NFKC').trim()
 if(!/^[가-힣a-zA-Z0-9_]{2,16}$/.test(nick)||!Number.isInteger(q.look)||q.look<0||q.look>3)deny('닉네임 또는 외형을 확인하세요')
 const stats={},estate=createEstate(owner)
 let total=0
 for(const s of c.stats){
  const n=q.stats?.[s.code]
  if(!Number.isInteger(n)||n<c.statMin||n>c.statMax)deny('능력치 범위 오류')
  total+=n-s.initial;stats[s.code]=n
 }
 if(total)deny('능력치 합계를 확인하세요')
 const hp=w.hpBase+stats.SUR*w.hpSur
 prepareGround(estate,Date.now())
 return {...newMiner(),version:2,owner,nick,look:q.look,stats,tec:stats.TEC,lab:stats.LAB,hp,max:hp,life:pioneer(),samples:new Map(),seen:new Map(),regions:new Set(),estate,ship:{owner,dock:'plaza',trips:0},zone:'plaza',x:0,y:127,dir:7,seq:0}
}
export function migrate(a){
 if(a.version===1){
  a.life.stocks=Array.from(f.goods,(g,i)=>a.life.stocks[i]??g.stock)
  a.life.scores=f.jobs.map((_,i)=>a.life.scores[i]??0)
  a.version=2
 }
 if(a.version!==2)deny('저장 버전 불일치')
 return a
}
export function settle(a,now){
 const s=a.estate,{produced=0,transported=0,smelts=0}=s
 settleFactory(s,now);prepareGround(s,now)
 if(s.produced>produced)record(a.life,'produce',s.produced-produced,3)
 if(s.transported>transported)record(a.life,'ship',s.transported-transported)
 if(s.smelts>smelts)record(a.life,'forge',s.smelts-smelts)
}
export function move(a,q,dt,now){
 if(!a.hp||a.ship.arrive>now||![q.dx,q.dy].every(n=>[-1,0,1].includes(n))||!(dt>0))return
 const t=terrain(a),field=a.zone==='field'
 const distance=t.advance(a,q.dx,q.dy,Math.min(.2,dt),field?(1+a.stats.OPS*w.speedOps)*t.atmosphere(a.x,a.y,now/1000).pace:1)
 if(distance){a.dir=4+q.dx+3*q.dy;a.job=null;delete a.estate.dig;a.walk=now}
 if(field){
  const i=t.district(a.x,a.y)
  if(i!==a.region){record(a.life,'region'+i,1,a.regions.has(i)?-1:1);a.regions.add(i);a.region=i}
 }
}
export const near=(a,p)=>Math.hypot(a.x-p.x,a.y-p.y)
export function mining(a,state,now){
 const level=shafts.findIndex(s=>s.key===a.zone)
 if(level<0)return
 const m=createMine(Math.random,level)
 if(state.veins)m.veins.splice(0,m.veins.length,...state.veins)
 state.veins=m.veins;m.refresh(now);return m
}
function battle(a,state,q,now){
 const t=terrain(a),i=t.district(a.x,a.y),r=w.regions[i]
 const group=state[i]??=[]
 if(!group.length){
  for(let k=0;k<r.population;k++){
   let roll=Math.random()*100
   const row=w.spawns.filter(v=>v.area===r.area).find(v=>(roll-=v.percent)<0)
   if(!row)continue
   const s=w.species[row.id],x=Math.round(t.hub(i)+(k/r.population-.5)*w.width*.68)
   if(t.valid(x,109))group.push({id:s.id,x,y:109,hp:s.hp,home:x})
  }
 }
 const weapon=w.weapons[q.weapon===1?1:0]
 let target
 for(const m of group){
  const s=w.species[m.id],d=near(a,m)
  if(!m.hp&&now>=m.revive)Object.assign(m,{hp:s.hp,x:m.home,y:109,angry:false})
  if(!m.hp||d>w.aiRadius)continue
  if(d<=w.sight&&!a.seen.has(m.id)){a.seen.set(m.id,0);record(a.life,'observe')}
  const dt=Math.max(0,Math.min(.6,(now-(m.at||now))/1000));m.at=now
  if(d<s.sense&&(m.angry||s.temper!=='온순')&&a.hp){
   if(d<=s.reach&&!(m.next>now)&&t.canTraverse(m.x,m.y,a.x,a.y)){
    m.next=now+1000*s.delay
    a.hp=Math.max(0,a.hp-Math.max(w.minDamage,s.attack-a.stats.SUR*w.armorSur-a.life.armor-a.life.hull))
    if(!a.hp){a.revive=now+1000*w.revive;return}
   }else if(d>s.reach)t.advance(m,a.x-m.x,a.y-m.y,dt,s.speed/c.speed)
  }
  if(d<=weapon.reach&&(!target||d<near(a,target))&&t.canTraverse(a.x,a.y,m.x,m.y))target=m
 }
 if(q.op==='attack'&&target&&!(a.next>now)){
  a.next=now+weapon.delay*1000;a.action=now;a.dir=4+Math.sign(target.x-a.x)+3*Math.sign(target.y-a.y);if(a.dir===4)a.dir=7
  const s=w.species[target.id]
  target.angry=true
  target.hp=Math.max(0,target.hp-Math.max(w.minDamage,weapon.attack+a.stats[weapon.stat]*weapon.gain+a.life.attack-s.armor))
  if(!target.hp){
   target.revive=now+s.respawn*1000;a.life.xp+=s.xp;record(a.life,'observe');record(a.life,'kill',1,2);a.seen.set(s.id,a.seen.get(s.id)+1)
   let roll=Math.random()*100
   const l=w.loot.find(l=>l.id===s.id&&(roll-=l.percent)<0)
   if(l)a.samples.set(l.item,(a.samples.get(l.item)||0)+l.count)
  }
 }
}
export function play(a,q,state,now){
 const op=q.op==='relocate'?'move':q.op,h=a.life,t=terrain(a)
 if(op==='skip'){if(a.ship.arrive>now&&a.ship.trips>b.ship.skipAfter)a.ship.arrive=now;return}
 if(a.ship.arrive>now)deny('항행 중')
 if(!a.hp){
  if(now<a.revive)deny('구조 대기 중')
  Object.assign(a,{hp:a.max,x:-256,y:80});return
 }
 if(op==='gate'){
  const gate=t.settlements[a.zone].exits.find(([,x,y])=>Math.hypot(x-a.x,y-a.y)<b.ship.gateReach)
  if(!gate)deny('출입구로 접근하세요')
  const dest=a.zone==='cabin'?a.ship.dock:gate[0]
  if(dest==='cabin'&&a.zone!==a.ship.dock)deny('선박이 다른 지역에 있습니다')
  const back=t.settlements[dest].exits.find(([to])=>to===a.zone)||(dest==='cabin'?t.settlements.cabin.exits[0]:null)
  const [x,y]=back?[back[1],back[2]+75]:t.settlements[dest].at
  Object.assign(a,{zone:dest,x,y,region:null,job:null});delete a.estate.dig;record(h,'visit'+dest)
 }else if(op==='fly'&&a.zone==='cabin'&&Math.hypot(a.x,a.y+114)<b.ship.reach){
  a.ship.dock=a.ship.dock==='plaza'?'base':'plaza';a.ship.trips++;a.ship.arrive=now+b.ship.flightSec*1000
 }else if(op==='mine'){
  const m=mining(a,state,now)
  if(!m)deny()
  if(a.job){
   const v=m.tick(a,a,now)
   if(v&&!v.error)record(h,'mine',v.amount,0)
  }else if(!m.begin(a,a,q.index,now))deny('광맥 거리·강도·장비를 확인하세요')
 }else if(op==='tool'&&a.owned.includes(q.index)&&!a.job&&!a.estate.dig)a.tool=q.index
 else if(op==='title'&&Number.isInteger(q.index)&&h.scores[q.index]>=f.jobs[q.index]?.target)h.title=f.jobs[q.index].name
 else if(op==='repair'&&!a.job&&!a.estate.dig){if(!workshop(a,a.tool,q.action))deny('정비 재료 부족')}
 else if(op==='cargo'&&a.zone==='cabin'){if(!transferStack(a,a,q.from,q.slot,false))deny()}
 else if(a.zone==='base'&&['build','remove','move','route','transfer','reverseLine','factory','digStart','digFinish','digCancel'].includes(op)){
  const req={...q,op,revision:a.estate.revision}
  if(op==='factory'){const error=manageFactory(a.estate,a,req);if(error)deny(error)}
  else if(op.startsWith('dig')){
   const fixed=a.estate.dig?.key.startsWith('v')
   const v=digAction(a.estate,a,req,now);if(v.error)deny(v.error)
   if(op==='digFinish')record(h,fixed?'mine':'dig',1,0)
  }else{
   const v=buildingAction(a.estate,a,a.bag,req);if(v.error)deny(v.error)
   a.estate=v.estate;a.bag=v.bag
   if(op==='build')record(h,q.key)
  }
 }else if(a.zone==='field'&&['pulse','attack'].includes(op))battle(a,state,q,now)
 else if(op!=='settle'){
  const n=f.npcs[q.npc]
  if(!n||n.zone!==a.zone||near(a,npcPos(n,now))>f.reach)deny('주민에게 접근하세요')
  if(op==='talk')record(h,'talk'+n.id)
  else if(op==='quest'){
   const v=f.quests[q.index]
   if(!v||v.npc!==n.id||!claimQuest(h,v,a.estate.stock,now,q.choice))deny('조건·보급함 확인')
  }else if(op==='trade'){if(!tradeNPC(h,a,a.estate,a.samples,n.id,q.index,q.count,q.sell))deny('수량·잔액 확인')}
  else if(op==='bank'&&n.service==='bank'){if(!bankMove(h,q.count,q.deposit))deny('잔액 확인')}
  else if(op==='arcade'&&n.service==='game'){
   if(!h.startGame){
    if(h.cr<f.gameCost)deny('잔액 부족')
    h.cr-=f.gameCost;h.startGame=now
   }else{
    if(Math.abs(Math.cos((now-h.startGame)*2*Math.PI/f.gameMs))<=f.window)h.cr+=f.gamePrize
    h.startGame=0
   }
  }else if(op==='research'&&n.service==='research'&&h.events.dig&&a.estate.buildings.some(x=>x.key==='lab'))record(h,'research')
  else deny()
 }
 for(const id of h.tools)if(!a.owned.includes(id)){a.owned.push(id);a.gear[id]={life:equipment[id].life,charge:equipment[id].charge}}
 a.tec=Math.min(c.statMax,a.stats.TEC+rankOf(h)-1);a.lab=Math.min(c.statMax,a.stats.LAB+rankOf(h)-1)
}
