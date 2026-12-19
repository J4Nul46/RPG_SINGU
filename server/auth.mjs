const enc=new TextEncoder()
export const random=()=>crypto.randomUUID().replaceAll('-','')+crypto.randomUUID().replaceAll('-','')
export const hash=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(s))),v=>v.toString(16).padStart(2,'0')).join('')
export function deny(message='요청을 처리할 수 없습니다'){throw new Error(message,{cause:'safe'})}
export const sql=(env,q,...a)=>env.DB.prepare(q).bind(...a)

export const json=(data,headers={})=>Response.json(data,{headers:{'Cache-Control':'no-store',...headers}})

function cookie(r,t,s){return {'Set-Cookie':(r.url.startsWith('https:')?'__Host-sid='+t+'; Secure':'sid='+t)+'; HttpOnly; SameSite=Strict; Path=/; Max-Age='+s}}
export async function account(r,e){
 const t=r.headers.get('cookie')?.match(r.url.startsWith('https:')?/(?:^|; )__Host-sid=([a-f0-9]{64})(?:;|$)/:/(?:^|; )sid=([a-f0-9]{64})(?:;|$)/)?.[1]
 return t&&await sql(e,'SELECT id,token,until,role,login FROM users WHERE token=? AND banned=0 AND until>?',await hash(t),Date.now()).first()
}
export async function password(p,s,e){
 if(!e.PEPPER||e.PEPPER.length<32)deny('서버 인증 설정 누락')
 const pepper=await crypto.subtle.importKey('raw',enc.encode(e.PEPPER),{name:'HMAC',hash:'SHA-256'},false,['sign'])
 const material=await crypto.subtle.sign('HMAC',pepper,enc.encode(p))
 const key=await crypto.subtle.importKey('raw',material,'PBKDF2',false,['deriveBits'])
 // Workers caps each PBKDF2 call at 100,000 iterations. Six independently
 // salted blocks retain the intended aggregate work without exceeding it.
 const blocks=[]
 for(let i=0;i<(s.startsWith('w2_')?6:1);i++){
  const bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',iterations:s.startsWith('w2_')?100000:600000,salt:enc.encode(s+':'+i)},key,256)
  blocks.push(new Uint8Array(bits).join(','))
 }
 return s+'.'+await hash(blocks.join('|'))
}
export async function limit(e,key,max,ms){
 const now=Date.now()
 const row=await sql(e,'INSERT INTO limits VALUES(?,1,?) ON CONFLICT(id) DO UPDATE SET n=CASE WHEN expiry<=? THEN 1 ELSE n+1 END,expiry=CASE WHEN expiry<=? THEN excluded.expiry ELSE expiry END RETURNING n',await hash(key),now+ms,now,now).first()
 if(row.n>max)deny('요청이 많습니다. 잠시 후 다시 시도하세요.')
}
const rootDigest='3169730971a0e1ef676ff155cfe7e6a023414099b413dc651b4c7b0b0d823a8e'
export const reserved=async login=>await hash(login)===rootDigest
export const admin=u=>u?.role==='root'
export async function otp(seed,step){
 const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'
 let bits=''
 for(const ch of seed){
  const i=alphabet.indexOf(ch);if(i<0)deny('인증기 설정 확인')
  bits+=i.toString(2).padStart(5,'0')
 }
 const key=await crypto.subtle.importKey('raw',Uint8Array.from(bits.match(/.{8}/g),s=>parseInt(s,2)),{name:'HMAC',hash:'SHA-1'},false,['sign'])
 const buf=new DataView(new ArrayBuffer(8));buf.setBigUint64(0,BigInt(step))
 const sig=new DataView(await crypto.subtle.sign('HMAC',key,buf))
 return String((sig.getUint32(sig.getUint8(19)&15)&2147483647)%1000000).padStart(6,'0')
}
export async function auth(r,e,op,b){
 const now=Date.now(),p=b.password
 if(op==='logout'){
  const u=await account(r,e)
  if(u)await sql(e,'UPDATE users SET token=NULL WHERE token=?',u.token).run()
  return json({},cookie(r,'',0))
 }
 const login=String(b.login||'').trim().toLowerCase()
 if(!['login','register'].includes(op)||!login||login.length>254)deny('아이디를 확인하세요')
 await limit(e,'login:'+login,10,60000)
 if(typeof p!=='string'||p.length<12||p.length>128)deny('비밀번호는 12~128자입니다')
 const token=random(),seconds=b.remember===true?604800:28800,digest=await hash(token),until=now+seconds*1000
 if(op==='register'){
  if(!/^[a-z0-9_]{4,24}$/.test(login)||await reserved(login))deny('예약된 아이디이거나 형식 오류입니다. 영문·숫자·밑줄 4~24자')
  if(p!==b.confirm)deny('비밀번호 확인이 일치하지 않습니다')
  const email=String(b.email||'').trim()
  if(email&&(email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)))deny('선택 이메일 형식을 확인하세요')
  const result=await sql(e,'INSERT OR IGNORE INTO users(id,login,email,pw,token,until) SELECT ?,?,?,?,?,? FROM controls WHERE id=1 AND registration=1',random(),login,email||null,await password(p,'w2_'+random(),e),digest,until).run()
  if(!result.meta.changes)deny('이미 사용 중인 아이디이거나 신규 가입이 중지되었습니다')
 }else{
  let u=await sql(e,'SELECT * FROM users WHERE login=? COLLATE NOCASE',login).first()
  // The deployment secret only provisions an absent reserved account.
  if(!u&&await reserved(login)){
   const initial=e.ADMIN_PASSWORD
   if(typeof initial!=='string'||initial.length<12||initial.length>128||initial===e.PEPPER)deny('관리자 초기 비밀번호 설정을 확인하세요')
   const expected=await hash(initial),actual=await hash(p)
   let mismatch=0
   for(let i=0;i<64;i++)mismatch|=expected.charCodeAt(i)^actual.charCodeAt(i)
   if(mismatch)deny('아이디 또는 비밀번호를 확인하세요')
   const pw=await password(p,'w2_'+random(),e)
   await sql(e,"INSERT OR IGNORE INTO users(id,login,pw,role) SELECT ?,?,?,'root' WHERE NOT EXISTS(SELECT 1 FROM users WHERE role='root')",random(),login,pw).run()
   u=await sql(e,'SELECT * FROM users WHERE login=? COLLATE NOCASE',login).first()
  }
  const pw=await password(p,u?.pw.split('.')[0]||random(),e)
  let diff=0
  for(let i=0;i<pw.length;i++)diff|=pw.charCodeAt(i)^(u?.pw.charCodeAt(i)||0)
  if(!u||diff)deny('아이디 또는 비밀번호를 확인하세요')
  if(u.banned&&(!u.ban_until||u.ban_until>now))deny('정지된 계정 · '+u.reason)
  let step=-1
  if(admin(u)&&e.ADMIN_TOTP){
   const current=Math.floor(now/30000)
   for(const n of [current,current-1,current+1])if(n>u.otp_step&&b.otp===await otp(e.ADMIN_TOTP,n))step=n
   if(step<0)deny('새 인증기 코드를 입력하세요')
  }
  const result=await sql(e,'UPDATE users SET token=?,until=?,banned=0,otp_step=? WHERE id=? AND pw=? AND (banned=0 OR ban_until BETWEEN 1 AND ?) AND (?=-1 OR otp_step<?)',digest,until,step,u.id,pw,now,step,step).run()
  if(!result.meta.changes)deny()
 }
 return json({ok:true},cookie(r,token,seconds))
}
