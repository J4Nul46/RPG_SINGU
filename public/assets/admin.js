(()=>{
const $=s=>document.querySelector(s),box=$('article'),out=$('output')
let busy=false,config,bal,query='',cursor='',page='회원',chosen,offset=0
const codes={cr:'게임머니',xp:'경험치',level:'레벨',stats:'능력치 수정',reset:'능력치 초기화',recover:'광장 복귀·체력 회복',move:'위치 이동',item:'아이템',tool:'채굴 장비',weapon:'무기·방어구',plan:'설계도',kick:'강제 종료',ban:'정지',unban:'정지 해제',mute:'채팅 금지',unmute:'채팅 허용',gift:'전체 보상',config:'운영 설정',save:'밸런스 적용',backup:'저장 데이터 백업',inspect:'상세 조회',adjust:'캐릭터 변경',market:'거래',receive:'보상 수령',reject:'이상 요청'}
const stats={TEC:'기술',LAB:'노동',CAL:'계산',OPS:'운용',EXP:'탐험',NEG:'협상',SUR:'생존'}
function el(tag,text='',parent=box){const n=document.createElement(tag);n.textContent=text;parent.append(n);return n}
function btn(s,f,p=box){const n=el('button',s,p);n.onclick=async()=>{try{await f()}catch(e){out.textContent=e.message}};return n}
function input(s,value,p=box){
 const n=el('input','',p);n.placeholder=s;n.value=value??'';if(typeof value==='number')n.type='number';return n
}
function select(list,p=box){const n=el('select','',p);for(const [k,v] of list)el('option',v,n).value=k;return n}
function download(value){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)]));a.download='개척지-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
async function call(op,params={}){
 const v=await (await fetch('/api/manage',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,...params})})).json()
 if(v.error)throw Error(v.error)
 return v
}
async function change(op,params,label){
 if(busy)return
 const reason=prompt('작업 사유 · '+label)?.trim()
 if(!reason||!confirm(label+'\n사유 '+reason+'\n변경하시겠습니까?'))return
 busy=true
 try{
  const v=await call(op,{...params,reason,request:crypto.randomUUID()})
  if(op==='backup')download(v)
  out.textContent='처리 완료'
  await show()
 }finally{busy=false}
}
function check(title,value){const label=el('label',title),n=el('input','',label);n.type='checkbox';n.checked=!!value;return n}
async function inspect(u){
 const res=await call('inspect',{target:u.id}),a=JSON.parse(res.data),h=a.life
 box.replaceChildren();el('h3',u.login+' / '+a.nick+' · '+a.zone+' · 체력 '+a.hp+' · 잔액 '+h.cr+' · 은행 '+h.bank+' · 경험치 '+h.xp)
 const kind=select(['cr','item','tool','weapon','plan','xp','level','stats','reset','move','recover'].map(k=>[k,codes[k]]))
 const area=el('div')
 kind.onchange=()=>{
  area.replaceChildren()
  const k=kind.value,c={target:u.id,kind:k,rev:res.rev,amount:1}
  let obj,amount,bag
  const refs={}
  if(k==='item'){
   obj=select([...bal.minerals,...bal.factory.goods].map(g=>[g.id,g.name]),area)
   bag=checkIn(area,'광물 가방에 적용 (기본 보급함)')
  }
  if(k==='tool')obj=select(bal.equipment.map(g=>[g.id,g.name]),area)
  if(k==='weapon')obj=select(bal.frontier.goods.map((g,i)=>[i,g.name,g.item]).filter(x=>['attack','armor','hull'].includes(x[2])),area)
  if(k==='plan')obj=select(bal.frontier.quests.filter(g=>g.plan).map(g=>[g.id,g.plan]),area)
  if(k==='move')obj=select([['plaza','광장'],['port','우주항'],['field','사냥터'],['base','개척지'],['cabin','우주선'],...bal.shafts.map(g=>[g.key,g.name])],area)
  if(['item','cr','xp','level'].includes(k)){el('span',k==='level'?'목표 레벨':'지급은 양수, 회수는 음수',area);amount=input('',1,area)}
  if(k==='stats')for(const s in a.stats){el('span',stats[s],area);refs[s]=input('',a.stats[s],area)}
  btn('변경 검토',()=>{
   if(obj){if(k==='move')c.zone=obj.value;else c.index=+obj.value}
   if(bag)c.bag=bag.checked
   if(amount)c.amount=+amount.value
   if(k==='stats')c.stats=Object.fromEntries(Object.entries(refs).map(([k,v])=>[k,+v.value]))
   return change('adjust',c,u.login+' · '+codes[k]+' '+(obj?.selectedOptions[0]?.text||'')+' '+(c.stats?Object.entries(c.stats).map(([s,v])=>stats[s]+v).join(' '):c.amount))
  },area)
 }
 kind.onchange()
 const d=el('details');el('summary','캐릭터 전체 저장 정보',d);el('pre',JSON.stringify(a,null,2),d)
}
function checkIn(p,title){const label=el('label',title,p),n=el('input','',label);n.type='checkbox';return n}
function accounts(v){
 const text=input('아이디 또는 닉네임',query)
 btn('검색',()=>{query=text.value;cursor='';return show()})
 btn('처음',()=>{query=cursor='';return show()})
 for(const u of v.accounts){
  const row=el('div', (v.online.includes(u.id)?'● ':'○ ')+u.login+' / '+(u.nick||'미생성')+(u.muted?' · 채팅 차단':'')+(u.banned?' · '+u.reason+(u.ban_until?' '+new Date(u.ban_until).toLocaleString():' 영구'):''))
  row.dataset.owner=u.id
  if(u.nick)btn('상세·관리',()=>inspect(u),row)
  for(const op of ['kick',u.banned?'unban':'ban',u.muted?'unmute':'mute'])btn(codes[op],()=>{
   const m=op==='ban'?prompt('정지 기간(분) · 0은 영구 정지'):0
   if(m===null||m==='')return
   return change(op,{target:u.id,minutes:+m},u.login+' · '+codes[op]+(op==='ban'?(+m?' '+m+'분':' 영구'):''))
  },row)
 }
 if(v.accounts.length===40)btn('다음',()=>{cursor=v.accounts.at(-1).id;return show()})
}
function settings(v){
 const open=check('신규 가입',config.registration),pause=check('점검',config.maintenance),notice=input('전체 공지',config.notice)
 btn('설정 적용·전송',()=>change('config',{registration:open.checked,maintenance:pause.checked,notice:notice.value},'서버 운영 설정'))
 el('h3','전체 보상 · 다음 접속 시 한 번 지급')
 const kind=select([['cr','게임머니'],['xp','경험치']]),amount=input('',1)
 btn('지급 검토',()=>change('gift',{kind:kind.value,amount:+amount.value},'전체 '+v.users+'명 · '+codes[kind.value]+' '+amount.value))
 el('h3','게임 데이터')
 btn('캐릭터·시장·월드 저장본 내려받기',()=>change('backup',{},'전체 게임 저장본 다운로드'))
}
function editor(v){
 const changes=new Map(v.profile.changes.map(c=>[c.path,c.value]))
 const sections=['광맥','생명체','장비','성장','상점·경제','생산','건설','퀘스트']
 const group=select(sections.map((s,i)=>[i,s])),term=input('이름 검색','')
 const rows=el('div'),review=el('pre'),profile=()=>({version:1,changes:[...changes].map(([path,value])=>({path,value}))})
 const original=path=>path.split('.').reduce((x,k)=>x[k],bal)
 function compare(){review.textContent=[...changes].filter(([k,v])=>JSON.stringify(original(k))!==JSON.stringify(v)).map(([k,v])=>(labels.get(k)||k)+'　'+JSON.stringify(original(k))+' → '+JSON.stringify(v)).join('\n')}
 const labels=new Map()
 function draw(){
  rows.replaceChildren()
  function field(path,name){
   labels.set(path,name)
   if(!name.includes(term.value))return
   const row=el('div',name,rows),old=changes.get(path)??original(path),n=input('',old,row)
   n.onchange=()=>{changes.set(path,typeof old==='number'?Number(n.value):n.value);compare()}
  }
  const each=(list,key,title,cols)=>list.forEach((g,i)=>{for(const [k,label] of Object.entries(cols))field(key+'.'+i+'.'+k,title(g,i)+' · '+label)})
  const goods=[...bal.minerals,...bal.factory.goods],product=id=>goods.find(v=>v.id===id)?.name
  switch(+group.value){
   case 0:
    each(bal.minerals,'minerals',g=>g.name,{regen:'재생 초'})
    bal.shafts.forEach((s,i)=>each(s.deposits,'shafts.'+i+'.deposits',g=>s.name+' '+product(g.id),{percent:'출현율 %',units:'매장량',strength:'강도',difficulty:'난도'}));break
   case 1:
    each(bal.creatures.species,'creatures.species',g=>g.name,{hp:'체력',attack:'공격력',xp:'경험치',respawn:'재생 초'})
    for(const k of ['spawns','loot'])each(bal.creatures[k],'creatures.'+k,g=>bal.creatures.species[g.id].name+' '+(g.area||g.item),{percent:k==='loot'?'드롭률 %':'출현율 %'});break
   case 2:each(bal.equipment,'equipment',g=>g.name,{power:'성능',rating:'강도',life:'내구도',cost:'전력 소모',charge:'배터리'});break
   case 3:{
    field('frontier.threshold','기본 레벨당 경험치')
    labels.set('character.growth','레벨별 필요 경험치')
    const list=structuredClone(changes.get('character.growth')||bal.character.growth)
    el('p','현재 레벨과 다음 단계까지 필요한 경험치',rows)
    const l=input('',1,rows),x=input('',bal.frontier.threshold,rows)
    btn('추가·교체',()=>{changes.set('character.growth',[...list.filter(v=>v.level!==+l.value),{level:+l.value,xp:+x.value,points:0}]);draw();compare()},rows)
    for(const v of list)btn(v.level+'레벨 → '+v.xp+' 경험치 · 삭제',()=>{changes.set('character.growth',list.filter(a=>a!==v));draw();compare()},rows)
    break}
   case 4:
    field('frontier.fee','거래 수수료 %');field('frontier.tax','세금 %')
    each(bal.frontier.goods,'frontier.goods',g=>bal.frontier.npcs[g.shop].role+' '+g.name,{buy:'구매가',sell:'판매가'});break
   case 5:
    each(bal.factory.plans,'factory.plans',g=>product(g.product),{seconds:'생산 초',amount:'생산량',kw:'소비 전력'})
    bal.factory.plans.forEach((g,i)=>g.materials.forEach(([id],j)=>field('factory.plans.'+i+'.materials.'+j+'.1',product(g.product)+' · '+product(id)+' 필요량')));break
   case 6:
    each(bal.construction.buildings,'construction.buildings',g=>g.name,{power:'전력 (발전 +, 소비 −)'})
    bal.construction.buildings.forEach((g,i)=>g.cost.forEach(([id],j)=>field('construction.buildings.'+i+'.cost.'+j+'.1',g.name+' · '+product(id)+' 건설 비용')));break
   case 7:
    el('p','목표는 활동 코드와 수량, 선행 의뢰는 번호를 |로 구분합니다.',rows)
    each(bal.frontier.quests,'frontier.quests',g=>g.id+' '+g.title,{goals:'목표',pre:'선행 번호',xp:'경험치',cr:'화폐'});break
  }
 }
 group.onchange=term.oninput=draw;draw()
 btn('서버 검증 후 적용',()=>change('save',{version:config.version,profile:profile()},review.textContent||'설정 변경'))
 btn('설정 백업',()=>download(v.profile))
 el('h3','기록에서 복원');const versions=v.versions
 for(const v of versions)btn('#'+v.id+' '+new Date(v.at).toLocaleString(),()=>change('save',{version:config.version,restore:v.id},'설정 복원 #'+v.id))
}
async function show(){
 const v=await call('status',{search:query,cursor,market:page==='거래',offset})
 config=v.settings;box.replaceChildren()
 $('#state').textContent='가입 '+v.users+' · 접속 '+v.online.length+' · '+(config.maintenance?'점검':'정상')
 if(page==='회원'){bal=(await call('balance')).balance;accounts(v)}
 else if(page==='서버')settings(v)
 else if(page==='밸런스'){const data=await call('balance');bal=data.balance;editor(data)}
 else{
  if(offset)btn('이전',()=>{offset-=60;return show()})
  if(v.log.length===60)btn('다음',()=>{offset+=60;return show()})
  for(const l of v.log){const d=el('details');el('summary',new Date(l.at).toLocaleString()+' '+(codes[l.action]||l.action)+' · '+l.actor,d);el('pre',l.detail,d)}
 }
}
for(const k of ['회원','서버','거래','작업 내역','밸런스'])btn(k,()=>{page=k;offset=0;return show()},$('nav'))
show().catch(e=>out.textContent=e.message)
setInterval(async()=>{
 if(document.hidden||busy)return
 try{
  const v=await call('status',{search:query,cursor})
  $('#state').textContent='가입 '+v.users+' · 접속 '+v.online.length+' · '+(v.settings.maintenance?'점검':'정상')
  for(const row of document.querySelectorAll('[data-owner]'))row.firstChild.textContent=(v.online.includes(row.getAttribute('data-owner'))?'● ':'○ ')+row.firstChild.textContent.slice(2)
 }catch(e){out.textContent=e.message}
},20000)
})()

