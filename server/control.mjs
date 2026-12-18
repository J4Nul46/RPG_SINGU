import {sql,admin,json,deny} from './auth.mjs'
import {balance as b,production,applyLive} from './settings.mjs'
import {encode,decode} from './play.mjs'
import {resolveProfile,diff} from '../balance/rules.mjs'
import {take,units,rankOf,xpAt} from '../career.mjs'
import {addStack,shafts} from '../minerals.mjs'
import {terrain} from './map.mjs'
import fields from '../balance/fields.ko.json' with {type:'json'}
const ok=n=>Number.isSafeInteger(n)&&n>=0
const send=(ws,data)=>{try{ws.send(encode(data))}catch{}}
const livePath=/^(minerals\.\d+\.regen|shafts\.\d+\.deposits\.\d+\.(percent|units|strength|difficulty)|creatures\.(species\.\d+\.(hp|attack|xp|respawn)|(?:spawns|loot)\.\d+\.percent)|equipment\.\d+\.(power|rating|life|cost|charge)|frontier\.(threshold|fee|tax|goods\.\d+\.(buy|sell)|quests\.\d+\.(goals|xp|cr|pre))|factory\.plans\.\d+\.(seconds|amount|kw|materials\.\d+\.1)|construction\.buildings\.\d+\.(power|cost\.\d+\.1)|character\.growth)$/
function install(w,profile){
 const next=resolveProfile(profile)
 applyLive(next)
 for(const [i,f] of shafts.entries())f.deposits=b.shafts[i].deposits.map(d=>({...d,regen:b.minerals[d.id].regen}))
 w.profile=profile
}
export async function configure(w){
 const e=w.env,c=await sql(e,'SELECT * FROM controls').first()
 w.config=c
 install(w,c.version?JSON.parse((await sql(e,'SELECT profile FROM versions WHERE id=?',c.version).first()).profile):production)
}
export function adjust(a,q){
 const h=a.life,k=q.kind,i=q.index,n=q.amount
 if(!Number.isSafeInteger(n)||Math.abs(n)>1000000000)deny('수량 범위 오류')
 if(['cr','xp'].includes(k)){
  if(!n||!ok(h[k]+n))deny('잔액 또는 경험치 부족')
  h[k]+=n
 }else if(k==='level'){
  if(n<1||n>1000000||!ok(xpAt(n)))deny()
  h.xp=xpAt(n)
 }else if(k==='item'){
  if(!Number.isInteger(i)||!n||!(b.minerals[i]||b.factory.goods.some(g=>g.id===i)))deny()
  const slots=q.bag&&b.minerals[i]?a.bag:a.estate.stock
  if(n<0){if(!take(slots,i,-n))deny('재고 부족')}
  else{const next=addStack(slots,i,n);if(!next)deny('공간 부족');slots.splice(0,slots.length,...next)}
 }else if(k==='tool'){
  const t=b.equipment[i]
  if(n!==1||!Number.isInteger(i)||!t||a.owned.includes(i))deny('장비 확인')
  a.owned.push(i);a.gear[i]={life:t.life,charge:t.charge}
 }else if(k==='weapon'){
  const g=b.frontier.goods[i]
  if(n!==1||!g||!['attack','armor','hull'].includes(g.item)||h[g.item]>=g.effect)deny('현재 등급 확인')
  h[g.item]=g.effect
 }else if(k==='plan'){
  const plan=b.frontier.quests[i]?.plan
  if(!plan||n!==1||h.plans.includes(plan))deny('설계도 확인')
  h.plans.push(plan)
 }else if(k==='stats'||k==='reset'){
  for(const s of b.character.stats){
   const v=k==='reset'?s.initial:q.stats?.[s.code]
   if(!Number.isInteger(v)||v<b.character.statMin||v>b.character.statMax)deny('스탯 범위 오류')
   a.stats[s.code]=v
  }
  a.max=b.creatures.hpBase+a.stats.SUR*b.creatures.hpSur;a.hp=Math.min(a.max,a.hp)
 }else if(k==='recover'||k==='move'){
  const area=k==='recover'?'plaza':q.zone,t=terrain(a)
  if(!Object.hasOwn(t.settlements,area))deny()
  const [x,y]=t.settlements[area].at
  Object.assign(a,{zone:area,x,y,region:null,job:null});delete a.estate.dig
  if(!terrain(a).valid(x,y))deny('이동 지점 차단')
  if(area==='base')a.ship.dock='base'
  a.ship.arrive=0
  if(k==='recover'){a.hp=a.max;a.revive=0}
 }else deny()
 a.tec=Math.min(b.character.statMax,a.stats.TEC+rankOf(h)-1)
 a.lab=Math.min(b.character.statMax,a.stats.LAB+rankOf(h)-1)
 a.seq++
}
export async function receive(w,row){
 const gifts=(await sql(w.env,'SELECT g.id,g.payload FROM pending p JOIN gifts g ON p.gift=g.id WHERE p.owner=? LIMIT 20',row.a.owner).all()).results
 if(!gifts.length)return
 const copy=structuredClone(row),writes=[]
 for(const g of gifts){
  const q=JSON.parse(g.payload),id=row.a.owner,before=copy.a.life[q.kind]
  adjust(copy.a,q)
  writes.push(sql(w.env,'DELETE FROM pending WHERE owner=? AND gift=?',id,g.id),sql(w.env,'INSERT INTO audit VALUES(?,?,?,?)',Date.now(),q.actor,'receive',JSON.stringify({target:id,gift:g.id,before,after:copy.a.life[q.kind],reason:q.reason})))
 }
 await w.commit([copy],null,writes);Object.assign(row,copy)
}
function summary(a){
 return {zone:a.zone,x:a.x,y:a.y,hp:a.hp,cr:a.life.cr,xp:a.life.xp,stats:a.stats,owned:a.owned,plans:a.life.plans,attack:a.life.attack,armor:a.life.armor,hull:a.life.hull,bag:a.bag,stock:a.estate.stock}
}
export async function manage(w,u,q){
 const e=w.env,id=u.id,target=q.target||'',op=q.op,at=Date.now()
 if(!admin(u)||!await sql(e,"SELECT id FROM users WHERE id=? AND token=? AND role='root' AND banned=0 AND until>?",id,u.token,at).first())deny()
 const all=async(query,...params)=>(await sql(e,query,...params).all()).results
 const audit=(before,after)=>sql(e,'INSERT INTO audit VALUES(?,?,?,?)',at,id,op,JSON.stringify({target:target||'전체',before,after,reason:q.reason||'조회'}))
 const sockets=w.ctx.getWebSockets()
 if(op==='status'){
  const key='%'+String(q.search||'').slice(0,100)+'%'
  const rows=await all('SELECT u.id,login,nick,banned,ban_until,reason,muted FROM users u LEFT JOIN saves s ON s.id=u.id WHERE (login LIKE ? OR nick LIKE ?) AND u.id>? ORDER BY u.id LIMIT 40',key,key,q.cursor||'')
  return json({online:sockets.map(s=>s.deserializeAttachment().id),users:(await sql(e,'SELECT count(*) n FROM users').first()).n,accounts:rows,settings:w.config,log:await all('SELECT * FROM audit '+(q.market?"WHERE action='market' ":'')+'ORDER BY at DESC LIMIT 60 OFFSET ?',ok(q.offset)?q.offset:0)})
 }
 if(op==='balance')return json({balance:b,fields,profile:w.profile,versions:await all('SELECT * FROM versions ORDER BY id DESC LIMIT 30')})
 const peer=[...w.peers.entries()].find(([,p])=>p.a.owner===target)
 const load=async()=>peer?{a:structuredClone(peer[1].a),rev:peer[1].rev}:await w.load(target)
 if(op==='inspect'){const row=await load();await audit(null,{rev:row.rev}).run();return json({data:encode(row.a),rev:row.rev})}
 if(typeof q.reason!=='string'||!q.reason.trim()||q.reason.length>240||!/^[-a-f0-9]{36}$/.test(q.request))deny('사유와 요청 번호가 필요합니다')
 const once=sql(e,'INSERT INTO commands VALUES(?,?,?)',q.request,id,at)
 if(op==='backup'){
  for(const p of w.peers.values())if(p.dirty){await w.commit([p]);p.dirty=false}
  await e.DB.batch([once,audit(null,'게임 저장본 내보내기')])
  return json({at,saves:await all('SELECT * FROM saves'),shared:await all('SELECT * FROM shared'),gifts:await all('SELECT * FROM gifts'),pending:await all('SELECT * FROM pending')})
 }
 if(op==='save'){
  if(q.version!==w.config.version)deny('설정이 변경됐습니다. 다시 열어주세요')
  const profile=q.restore!=null?JSON.parse((await sql(e,'SELECT profile FROM versions WHERE id=?',q.restore).first()).profile):q.profile
  if(q.restore==null)for(const c of profile.changes){
   if(!livePath.test(c.path))deny('허용되지 않은 설정')
   if(c.path==='character.growth'){
    if(!Array.isArray(c.value)||c.value.length>500||c.value.some(v=>!ok(v.xp)||v.xp<1||v.xp>1e9||!ok(v.level)||v.level<1||v.level>1000000))deny('레벨 설정 오류')
   }else if(c.path.endsWith('.goals')||c.path.endsWith('.pre')){
    if(typeof c.value!=='string'||c.value.length>256)deny()
   }else if(!Number.isFinite(c.value)||c.value>1e9)deny()
  }
  const next=resolveProfile(profile),changes=diff(b,next)
  if(!changes.length)deny('변경 사항이 없습니다')
  const version=(await sql(e,'SELECT COALESCE(MAX(id),0)+1 n FROM versions').first()).n
  const writes=[once,audit(w.profile,profile)]
  if(!w.config.version)writes.push(sql(e,'INSERT OR IGNORE INTO versions(id,at,actor,profile) VALUES(0,?,?,?)',at,id,JSON.stringify(w.profile)))
  await e.DB.batch([...writes,sql(e,'INSERT INTO versions VALUES(?,?,?,?)',version,at,id,JSON.stringify(profile)),sql(e,'UPDATE controls SET version=?',version)])
  w.config.version=version;install(w,profile)
  for(const ws of sockets)send(ws,{changes:profile.changes,notice:'운영 설정이 변경되었습니다'})
 }else if(op==='config'){
  const after={registration:+(q.registration===true),maintenance:+(q.maintenance===true),notice:String(q.notice||'').slice(0,160)}
  await e.DB.batch([once,audit(w.config,after),sql(e,'UPDATE controls SET registration=?,maintenance=?,notice=?',after.registration,after.maintenance,after.notice)])
  Object.assign(w.config,after)
  for(const ws of sockets){send(ws,after);if(after.maintenance&&!admin(ws.deserializeAttachment()))ws.close(4001,'maintenance')}
 }else if(op==='gift'){
  if(!['cr','xp'].includes(q.kind)||!ok(q.amount)||!q.amount||q.amount>1000000000)deny()
  const gift={kind:q.kind,amount:q.amount,actor:id,reason:q.reason}
  await e.DB.batch([once,sql(e,'INSERT INTO gifts VALUES(?,?)',q.request,JSON.stringify(gift)),sql(e,'INSERT INTO pending SELECT id,? FROM users',q.request),audit(null,{...gift,gift:q.request})])
  for(const ws of sockets)send(ws,{notice:'전체 보상이 도착했습니다. 재접속 시 수령합니다.'})
 }else if(op==='adjust'){
  const row=await load(),before=encode(row.a)
  if(row.rev!==q.rev)deny('저장본이 변경되었습니다. 다시 조회하세요')
  adjust(row.a,q)
  await w.commit([row],null,[once,audit(summary(decode(before)),summary(row.a)),sql(e,'INSERT INTO snapshots VALUES(?,?,?,?)',q.request,target,before,at)])
  if(peer){Object.assign(peer[1],row,{dirty:false});await w.sync(peer[0],row.a)}
 }else if(['ban','unban','mute','unmute','kick'].includes(op)){
  const old=await sql(e,'SELECT login,role,banned,ban_until,reason,muted FROM users WHERE id=?',target).first()
  if(!old||admin(old))deny()
  const v={...old},kick=['kick','ban','unban'].includes(op)
  if(op==='ban'||op==='unban'){
   if(!ok(q.minutes)||q.minutes>5256000)deny()
   v.banned=+(op==='ban');v.ban_until=v.banned&&q.minutes?at+q.minutes*60000:0;v.reason=v.banned?q.reason:''
  }
  if(op==='mute'||op==='unmute')v.muted=+(op==='mute')
  await e.DB.batch([once,audit(old,{...v,kick}),sql(e,'UPDATE users SET banned=?,ban_until=?,reason=?,muted=?,token=CASE WHEN ? THEN NULL ELSE token END WHERE id=?',v.banned,v.ban_until,v.reason,v.muted,+kick,target)])
  if(kick)for(const s of w.ctx.getWebSockets(target)){s.close(4001,'revoked');await w.flush(s)}
 }else deny()
 return json({ok:true})
}
