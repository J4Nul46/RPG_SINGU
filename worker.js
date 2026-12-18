import {DurableObject} from 'cloudflare:workers'
import {sql,limit,auth,deny,account,json,admin,random} from './server/auth.mjs'
import {create,decode,encode,migrate,move,settle,play,mining,near} from './server/play.mjs'
import {exchange} from './market.mjs'
import {balance} from './server/settings.mjs'
import {manage,configure,receive} from './server/control.mjs'
import panel from './client/admin.html'
import initialSQL from './migrations/0001.sql'
import accountsSQL from './migrations/0002.sql'

// Direct Wrangler deploys skip npm's deploy script. Initialize on the first API request.
let ready=false
async function ensureDatabase(db){
 if(ready)return
 const exists=async()=>!!await db.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name='controls'").first()
 if(!await exists()){
  const previous=await db.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name='users'").first()
  const statements=[db.prepare("CREATE TABLE IF NOT EXISTS d1_migrations (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT UNIQUE, applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL)")]
  for(const [name,source] of [['0001.sql',previous?'':initialSQL],['0002.sql',accountsSQL]]){
   for(const line of source.split(';').map(s=>s.trim()).filter(Boolean))statements.push(db.prepare(line))
   statements.push(db.prepare('INSERT OR IGNORE INTO d1_migrations(name) VALUES(?)').bind(name))
  }
  try{await db.batch(statements)}catch(err){
   if(!await exists()){console.error('D1 initialization failed',err.message);deny('D1 초기화 실패 · 서버 로그 확인')}
  }
 }
 ready=true
}
const message=e=>e.cause==='safe'?e.message:'서버 처리 실패'
const audit=(e,id,op,info)=>sql(e,'INSERT INTO audit VALUES(?,?,?,?)',Date.now(),id,op,JSON.stringify(info))
export default {
 async fetch(r,e){
  try{
   const u=new URL(r.url),path=u.pathname
   if(path==='/assets/admin.js'){const u=await account(r,e);return admin(u)?e.ASSETS.fetch(r):new Response('Forbidden',{status:403})}
   if(!path.startsWith('/api/')&&path!='/admin'&&path!='/ws')return e.ASSETS.fetch(r)
   if(!r.url.startsWith('https:')&&!['localhost','127.0.0.1'].includes(u.hostname))deny()
   if(path!='/admin'&&r.headers.get('Origin')!==u.origin)deny('잘못된 출처')
   if(path==='/ws'){
    if(r.headers.get('Upgrade')!=='websocket')deny()
   }else if(path!='/admin'&&(r.method!=='POST'||!r.headers.get('Content-Type')?.startsWith('application/json')||Number(r.headers.get('Content-Length')||Infinity)>65536))deny()
   await ensureDatabase(e.DB)
   const op=path.slice(5)
   if(['register','login','logout'].includes(op)){
    await limit(e,'ip'+r.headers.get('CF-Connecting-IP'),36,60000)
    return await auth(r,e,op,await r.json())
   }
   const user=await account(r,e)
   if(!user)return json({error:'로그인이 필요합니다',expired:true})
   if(path==='/admin'){
    if(!admin(user))return new Response('Forbidden',{status:403})
    return new Response(panel,{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store','Content-Security-Policy':"default-src 'self'; frame-ancestors 'none'; object-src 'none'"}})
   }
   if(op==='me'){
    const save=await sql(e,'SELECT nick FROM saves WHERE id=?',user.id).first()
    return json({nick:save?.nick,id:user.id,admin:admin(user),stats:balance.character.stats})
   }
   if(op==='create'){
    const a=create(user.id,await r.json())
    if(!(await sql(e,'INSERT OR IGNORE INTO saves(id,nick,data) VALUES(?,?,?)',user.id,a.nick.toLowerCase(),encode(a)).run()).meta.changes)deny('닉네임 중복 또는 기존 캐릭터')
    return json({})
   }
   if(path!='/ws'&&(op!=='manage'||!admin(user)))deny()
   await limit(e,'join'+user.id,30,60000)
   const headers=new Headers(r.headers)
   headers.set('actor',encodeURIComponent(JSON.stringify(user)))
   return await e.WORLD.get(e.WORLD.idFromName('frontier-1')).fetch(new Request(r,{headers}))
  }catch(err){if(err.cause!=='safe')console.error('Request failed',new URL(r.url).pathname,err.message);return json({error:message(err)})}
 }
}
const room=a=>['base','cabin'].includes(a.zone)?a.zone+a.owner:a.zone
const pos=a=>({x:a.x,y:a.y,dir:a.dir,nick:a.nick,look:a.look,zone:a.zone,walk:a.walk,action:a.action,working:!!a.job,hp:a.hp,title:a.life.title})
const send=(ws,data)=>{try{ws.send(encode(data))}catch{}}
const marketOps=['buy','sell','stall','direct','cancel','fill','orders']
export class World extends DurableObject{
 constructor(ctx,env){super(ctx,env);this.peers=new Map();this.config=null;this.profile=null;this.queue=/** @type {Promise<any>} */(Promise.resolve())}
 /** @template T @param {()=>Promise<T>} fn @returns {Promise<T>} */
 run(fn){const v=this.queue.then(fn);this.queue=v.catch(()=>{});return v}
 async load(id){
  const row=await sql(this.env,'SELECT data,rev FROM saves WHERE id=?',id).first()
  if(!row)deny('캐릭터를 생성하세요')
  const a=migrate(decode(row.data))
  if(a.owner!==id)deny()
  return {a,rev:row.rev}
 }
 async shared(key){
  const row=await sql(this.env,'SELECT * FROM shared WHERE id=?',key).first()
  return {key,state:row?decode(row.data):key==='market'?{orders:[],history:[],next:1}:{},rev:row?.rev??-1}
 }
 async commit(rows,shared,extra=[]){
  const e=this.env
  const updates=rows.map(({a,rev})=>sql(e,'UPDATE saves SET data=?,rev=CASE WHEN rev=? THEN rev+1 ELSE -1 END WHERE id=?',encode(a),rev,a.owner))
  if(shared){
   const {key,state,rev}=shared
   updates.push(rev<0?sql(e,'INSERT INTO shared(id,data) VALUES(?,?)',key,encode(state)):sql(e,'UPDATE shared SET data=?,rev=CASE WHEN rev=? THEN rev+1 ELSE -1 END WHERE id=?',encode(state),rev,key))
  }
  await e.DB.batch([...updates,...extra])
  for(const row of rows)row.rev++
 }
 fetch(r){return this.run(async()=>{
  const u=JSON.parse(decodeURIComponent(r.headers.get('actor')))
  if(!this.config)await configure(this)
  if(r.method==='POST'){
   try{return await manage(this,u,await r.json())}catch(err){return json({error:err.cause==='safe'?err.message:err.message.includes('잘못된 밸런스')?err.message:'중복 요청 또는 처리 실패'})}
  }
  const config=this.config
  if(config.maintenance&&!admin(u))deny('점검 중')
  if(!await sql(this.env,'SELECT id FROM users WHERE id=? AND token=? AND banned=0 AND until>?',u.id,u.token,Date.now()).first())deny()
  for(const old of this.ctx.getWebSockets(u.id)){await this.flush(old);old.close(4001,'duplicate')}
  const row=await this.load(u.id)
  await receive(this,row);settle(row.a,Date.now());await this.commit([row])
  const [client,ws]=Object.values(new WebSocketPair())
  this.ctx.acceptWebSocket(ws,[u.id])
  const tag={...u,key:random(),last:0}
  ws.serializeAttachment(tag)
  this.peers.set(ws,{...row,at:Date.now(),saved:Date.now(),checked:0})
  send(ws,{changes:this.profile.changes,key:tag.key,notice:config?.notice,now:Date.now()})
  await this.sync(ws,row.a)
  return new Response(null,{status:101,webSocket:client})
 })}
 schedule(){
  if(this.timer||!Array.from(this.peers.values()).some(p=>p.a.zone==='field'))return
  this.timer=setTimeout(()=>this.run(async()=>{
   const now=Date.now()
   try{
    const field=[...this.peers.entries()].filter(([s,p])=>p.a.zone==='field'&&s.readyState===1)
    if(!field.length)return
    const shared=this.field??=await this.shared('field')
    for(const [ws,p] of field){
     if(ws.deserializeAttachment().until<=now){ws.close(4001,'expired');continue}
     const a=p.a
     if(!a.hp&&a.revive>now)continue
     const hp=a.hp,seen=a.seen.size
     play(a,{op:'pulse'},shared.state,now)
     if(a.hp!==hp||a.seen.size!==seen){p.dirty=true;send(ws,{self:a})}
    }
    const dirty=field.map(([,p])=>p).filter(p=>p.dirty&&now-p.saved>=5000)
    if(dirty.length||shared.rev<0){
     await this.commit(dirty,shared);shared.rev++
     for(const row of dirty){row.dirty=false;row.saved=now}
    }
    for(const [ws,p] of field)send(ws,{area:this.visible(p.a,shared.state)})
   }finally{this.timer=null;this.schedule()}
  }),500)
 }
 async sync(ws,a){
  this.schedule()
  const stored=a.zone==='field'&&this.field?this.field:await this.shared(a.zone)
  const area=stored.state,now=Date.now(),changed=!area.veins||area.veins.some(v=>!v.left&&v.ready<=now)
  if(mining(a,area,now)&&changed)await this.commit([],stored)
  if(a.zone==='plaza')send(ws,{stalls:(await this.shared('market')).state.orders.filter(o=>o.op==='stall')})
  send(ws,{self:a,area:this.visible(a,area),now:Date.now()})
  for(const [s,p] of this.peers)if(s!==ws&&room(p.a)===room(a)&&near(p.a,a)<balance.creatures.sight*2){send(s,{peer:pos(a)});send(ws,{peer:pos(p.a)})}
 }
 visible(a,state){return a.zone==='field'?{mobs:Object.values(state).flat().filter(m=>near(a,m)<balance.creatures.sight*2)}:state}
 async flush(ws){
  const p=this.peers.get(ws)
  if(p?.dirty)await this.commit([p])
  if(p)for(const s of this.peers.keys())send(s,{left:p.a.nick})
  this.peers.delete(ws)
 }
 webSocketClose(ws){return this.run(async()=>{await this.flush(ws);try{ws.close()}catch{}})}
 webSocketError(ws){return this.webSocketClose(ws)}
 webSocketMessage(ws,data){return this.run(async()=>{
  const tag=ws.deserializeAttachment(),now=Date.now(),id=tag.id
  try{
   if(typeof data!=='string'||data.length>16384||tag.until<=now){ws.close(4001,'expired');return}
   if(!this.config)await configure(this)
   if(ws.readyState!==1||this.config.maintenance&&!admin(tag)){ws.close(4001,'closed');return}
   const q=JSON.parse(data)
   if(typeof q?.op!=='string'||q.op.length>24)deny()
   if(!Number.isSafeInteger(q.n)||q.n<=tag.last||q.key!==tag.key)deny('중복 요청')
   if(!(tag.window>now)){tag.window=now+1000;tag.count=0;tag.actions=0}
   tag.last=q.n;tag.count++;if(q.op!=='move')tag.actions++
   ws.serializeAttachment(tag)
   if(tag.count>20||tag.actions>6){ws.close(4008,'rate');return}
   let p=this.peers.get(ws)
   if(!p){if(ws.readyState!==1||!this.ctx.getWebSockets(id).includes(ws))return;p={...await this.load(id),at:now,saved:now,checked:0};this.peers.set(ws,p)}
   if(now-p.checked>10000||!['move','ping'].includes(q.op)){
    if(!await sql(this.env,'SELECT id FROM users WHERE id=? AND token=? AND banned=0 AND until>?',id,tag.token,now).first()){ws.close(4001,'expired');return}
    p.checked=now
   }
   const a=p.a
   if(q.op==='ping'){if(a.zone.startsWith('mine')){await this.sync(ws,a);return}if(p.dirty){await this.commit([p]);p.dirty=false;p.saved=now}for(const [s,v] of this.peers)if(room(v.a)===room(a)&&near(v.a,a)<balance.creatures.sight*2)send(s,{peer:pos(a)});return}
   if(q.op==='move'){
    if(![q.dx,q.dy].every(n=>[-1,0,1].includes(n))||!q.dx&&!q.dy)deny()
    move(a,q,(now-p.at)/1000,now);p.at=now;p.dirty=true
    if(now-p.saved>5000){await this.commit([p]);p.saved=now;p.dirty=false}
    for(const [s,v] of this.peers)if(room(v.a)===room(a)&&near(v.a,a)<balance.creatures.sight*2)send(s,{peer:pos(a)})
    return
   }
   if(q.op==='chat'){
    if((await sql(this.env,'SELECT muted FROM users WHERE id=?',id).first())?.muted)deny('채팅 금지 상태입니다')
    if(typeof q.text!=='string'||!q.text.trim()||q.text.length>160)deny()
    for(const [s,v] of this.peers)if(q.to?(v.a.nick===q.to||s===ws):room(v.a)===room(a))send(s,{chat:(q.to?'[귓속말] ':'')+a.nick+' › '+q.text})
    return
   }
   if(q.seq!==a.seq){send(ws,{self:a});return}
   const row={a:structuredClone(a),rev:p.rev},next=row.a,rows=[row],extra=[]
   settle(next,now)
   let shared
   if(marketOps.includes(q.op)){
    if(a.zone!=='plaza')deny()
    shared=await this.shared('market')
    const book=shared.state
    if(q.op!=='orders'){
     const accounts=new Map(),other=q.op==='fill'?book.orders.find(o=>o.id===q.id)?.owner:null
     if(other&&other!==id){
      const peer=[...this.peers.values()].find(v=>v.a.owner===other)
      rows.push(peer?{a:structuredClone(peer.a),rev:peer.rev}:await this.load(other))
     }
     for(const {a:v} of rows)accounts.set(v.owner,{cr:v.life.cr,stock:v.estate.stock,seq:v.seq})
     if(q.op==='direct'){
      q.peer=(await sql(this.env,'SELECT id FROM saves WHERE nick=?',String(q.peer).toLowerCase()).first())?.id
      if(q.peer)accounts.set(q.peer,{})
     }
     if(!exchange(book,accounts,id,q))deny('주문·잔액·보급함 확인')
     for(const {a:v} of rows){const d=accounts.get(v.owner);v.life.cr=d.cr;v.estate.stock=d.stock}
     extra.push(audit(this.env,id,'market',q.op==='fill'?{order:q.id,other,...book.history[0]}:{op:q.op,id:q.id}))
    }
    next.life.market={orders:[],history:[],next:1}
   }else{
    if(q.op==='pulse')deny()
    if(q.op==='mine'||q.op==='attack')shared=a.zone==='field'&&this.field?structuredClone(this.field):await this.shared(a.zone)
    play(next,q,shared?.state,now)
   }
   next.seq++
   await this.commit(rows,shared,extra)
   if(shared?.key==='field'){shared.rev++;this.field=shared}
   for(const r of rows)for(const [s,v] of this.peers)if(v.a.owner===r.a.owner){
    Object.assign(v,r,{saved:now,dirty:false})
    if(r.a.zone!==a.zone){for(const o of this.peers.keys())send(o,{left:a.nick});await this.sync(s,r.a)}
    else send(s,{self:r.a,now})
   }
   if(shared?.key==='market'){
    for(const [s,v] of this.peers)if(v.a.zone==='plaza')send(s,{stalls:shared.state.orders.filter(o=>o.op==='stall'),book:{history:shared.state.history,orders:shared.state.orders.filter(o=>!o.peer||[o.peer,o.owner].includes(v.a.owner))}})
   }else if(shared)for(const [s,v] of this.peers)if(room(v.a)===room(a))send(s,{area:this.visible(v.a,shared.state)})
  }catch(err){
   if(!err.cause)console.error(err.message)
   send(ws,{error:message(err)})
   if(!tag.report||now-tag.report>60000){tag.report=now;ws.serializeAttachment(tag);await audit(this.env,id,'reject',message(err)).run()}
  }
 })}
}
