const initialBalance=structuredClone(balance)
let appliedPaths=[]
const $=s=>document.querySelector(s),authBox=$('#auth'),createBox=$('#create'),panel=$('aside'),chat=$('#chat'),log=$('#log')
const tones=[white,'#9fbdd2','#d59d79','#90bdab'],skins=[poses],keys=new Set(),others=new Map(),faces=new Map()
let selfPlayer,estate,area={},ws,sessionKey,seq=0,offset=0,stop=false,mode,screen='',npc,book={orders:[],history:[]},search='',selected=0,placing='',dir=0,aim,link,weapon=0,transit=false
let stallList=[],movingId=0,digLayer=0,anchors=[],routeMemo
const plan={x:0,y:0,X:0,Y:0,shift:false,dir:0}
let cx=0,cy=0,X=0,Y=0,refreshAt=0,lastMove=0,lock=false,track=null,fade=0,timeout
const now=()=>Date.now()+offset
function notify(s){$('output').textContent=s;clearTimeout(timeout);timeout=setTimeout(()=>$('output').textContent='',5000)}
function append(el,label,action){
 const n=document.createElement(action?'button':'div');n.textContent=label
 if(action)n.onclick=action
 el.append(n);return n
}
async function api(name,data={}){
 const r=await fetch('/api/'+name,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
 const v=await r.json()
 if(v.error)throw Error(v.error)
 return v
}
let otpVisible=false
const modes={login:'로그인',register:'회원가입'}
function form(k){
 mode=k;$('#submit').textContent=modes[k]
 const join=k==='register'
 authBox.elements.confirm.hidden=authBox.elements.email.hidden=!join
 authBox.elements.confirm.required=join
 authBox.elements.email.disabled=!join
 authBox.elements.password.required=true
 authBox.elements.password.autocomplete=join?'new-password':'current-password'
 authBox.elements.otp.hidden=join||!otpVisible
 $('#nav').replaceChildren()
 if(!join)append($('#nav'),otpVisible?'인증기 닫기':'인증기 사용',()=>{otpVisible=!otpVisible;form(mode)})
 for(const id in modes)if(k!==id)append($('#nav'),modes[id],()=>form(id))
}
form('login')

authBox.onsubmit=async ev=>{
 ev.preventDefault()
 try{
  const data=Object.fromEntries(new FormData(authBox));data.remember=authBox.elements.remember.checked
  await api(mode,data)
  authBox.elements.password.value=authBox.elements.confirm.value=''
  authBox.elements.otp.value=''
  await start()
 }catch(e){notify(e.message)}
}
createBox.onsubmit=async ev=>{
 ev.preventDefault()
 const stats=Object.fromEntries([...document.querySelector('#stats').querySelectorAll('input')].map(n=>[n.name,+n.value]))
 try{await api('create',{stats,nick:createBox.elements.nick.value,look:createBox.elements.look.selectedIndex});await start()}catch(e){notify(e.message)}
}
async function start(){
 let me
 try{me=await api('me')}catch(e){if(!e.message.includes('로그인이'))notify('서버에 연결할 수 없습니다');return}
 authBox.hidden=$('#nav').hidden=true
 $('header').hidden=false;$('header a').hidden=!me.admin
 if(!me.nick){
  createBox.hidden=false;$('#stats').replaceChildren()
  for(const s of me.stats){
   const input=document.createElement('input');input.name=s.code;input.type='number';input.value=s.initial;input.min=String(balance.character.statMin);input.max=String(balance.character.statMax)
   append($('#stats'),s.code).append(input)
  }
  return
 }
 connect()
}
$('#logout').onclick=async()=>{try{await api('logout');stop=true;ws?.close();location.reload()}catch{notify('로그아웃 실패')}}
function send(op,args={}){
 if(!sessionKey||ws.readyState!==1)return
 ws.send(JSON.stringify({...args,op,key:sessionKey,n:++seq,seq:selfPlayer?.seq}))
}
function connect(){
 const sock=ws=new WebSocket(location.origin.replace('http','ws')+'/ws')
 sock.onclose=e=>{
  sessionKey=null;keys.clear()
  if(stop)return
  if(e.code===4001){notify('세션 만료·점검 또는 다른 기기 접속');$('#logout').textContent='다시 로그인';$('#logout').onclick=()=>location.reload();return}
  notify('연결 복구 중')
  setTimeout(async()=>{try{await api('me');connect()}catch{location.reload()}},3500)
 }
 sock.onmessage=e=>{
  const m=JSON.parse(e.data,(_,x)=>x?.$map?new Map(x.$map):x?.$set?new Set(x.$set):x)
  if(m.changes){
   const base=initialBalance
   for(const path of appliedPaths){
    const keys=path.split('.'),k=keys.pop()
    keys.reduce((v,i)=>v[i],balance)[k]=structuredClone(keys.reduce((v,i)=>v[i],base)[k])
   }
   appliedPaths=[]
   for(const {path,value} of m.changes){
    const keys=path.split('.'),k=keys.pop()
    keys.reduce((v,i)=>v[i],balance)[k]=value;appliedPaths.push(path)
   }
  }
  if(m.key){sessionKey=m.key;others.clear()}
  if(m.now)offset=m.now-Date.now()
  if(m.notice||m.error)notify(m.notice||m.error)
  if(m.chat){append(log,m.chat);if(log.childElementCount>4)log.firstChild.remove()}
  if(m.left)others.delete(m.left)
  if(m.area)area=m.area
  if(m.stalls)stallList=m.stalls
  if(m.book){book=m.book;if(screen==='market')menu(screen)}
  if(m.peer&&selfPlayer){
   if(m.peer.nick===selfPlayer.nick){Object.assign(selfPlayer,m.peer);if(!m.peer.working)selfPlayer.job=null}
   else others.set(m.peer.nick,{...m.peer,px:others.get(m.peer.nick)?.px??m.peer.x,py:others.get(m.peer.nick)?.py??m.peer.y,stamp:Date.now()})
  }
  if(m.self){
   const a=m.self,change=!selfPlayer||a.zone!==zone
   const rebuild=change||a.zone==='base'&&(estate.revision!==a.estate.revision||estate.groundVersion!==a.estate.groundVersion)
   selfPlayer=a;estate=a.estate;vessel.dock=a.ship.dock
   $('#title').hidden=true;$('footer').hidden=false
   if(change){zone=a.zone;cx=a.x;cy=project(a.x,a.y);others.clear();menu('');fade=performance.now()}
   if(rebuild){props=fixtures(zone);indexRocks();objects=makeObjects();strips.clear();depths.clear();borderQueue=[]}
   $('header span').textContent=a.nick+'　Lv.'+rankOf(a.life)+'　'+settlements[zone].name+'　HP '+a.hp+' / '+a.max+'　'+a.life.cr+' CR　'
   if(screen&&screen!=='market')menu(screen)
  }
 }
}
const dist=o=>Math.hypot(o.x-selfPlayer.x,o.y-selfPlayer.y)
const closest=list=>list.reduce((v,o)=>!v||dist(o)<dist(v)?o:v,null)
function resident(){return frontier.npcs.find(n=>n.zone===zone&&dist(npcPos(n,now()))<=frontier.reach)}
function gate(){return settlements[zone].exits.find(([,x,y])=>dist({x,y})<balance.ship.gateReach)}
function num(msg){return Number(prompt(msg,'1'))}
function menu(name){
 const scroll=name===screen?panel.scrollTop:0
 screen=name;panel.hidden=!name;panel.replaceChildren()
 if(!name){placing='';anchors=[];movingId=0;keys.clear();return}
 const a=selfPlayer,h=a.life,add=(s,fn)=>append(panel,s,fn),cmd=(s,op,data={})=>add(s,()=>send(op,data))
 add('× 닫기',()=>menu(''))
 if(name==='npc'){
  const n=npc
  const c=surface(72,104);c.drawImage(face(n,0,true),0,0,72,104);c.canvas.style.cssText='position:static;width:72px;height:104px';panel.append(c.canvas)
  add(n.name+' · '+n.role);add(frontier.quests.find(q=>q.npc===n.id&&h.done[q.id]&&q.after)?.after.split('|')[h.branch-1]||n.line)
  if(n.service==='market')add('거래소 · 노점',()=>{menu('market');send('orders')})
  if(n.service==='bank'){
   add('예금 '+h.bank+' CR')
   for(const deposit of [true,false])add(deposit?'입금':'출금',()=>send('bank',{npc:n.id,count:num('CR'),deposit}))
   h.log.forEach(s=>add(s))
  }
  if(n.service==='research')cmd('지층 표본 분석','research',{npc:n.id})
  if(n.service==='game')cmd(h.startGame?'궤도 중앙에서 정지':'궤도 맞추기 '+frontier.gameCost+' CR','arcade',{npc:n.id})
  for(const q of frontier.quests.filter(q=>q.npc===n.id)){
   if(h.done[q.id])add(q.ending)
   if(!available(h,q,now()))continue
   add(q.title+' · '+q.line)
   const yes=h.active[q.id]
   if(yes)add(goals(q))
   const labels=yes&&q.choices?q.choices.split('|'):[yes?'완료 보고':'수락']
   labels.forEach((s,i)=>cmd(s,'quest',{npc:n.id,index:q.id,choice:i+1}))
  }
  frontier.goods.forEach((g,index)=>{
   if(g.shop!==n.id)return
   add(g.name+'　재고 '+h.stocks[index]+(g.effect?'　'+g.tier+'등급 / '+(g.item.startsWith('tool')?equipment[a.tool].rating:h[g.item])+' → '+g.effect:''))
   for(const sell of [false,true]){
    const price=sell?g.sell:g.buy
    if(price)add((sell?'판매 ':'구매 ')+price,()=>{const count=g.effect?1:num('수량');if(count>0&&confirm(g.name+' × '+count+'　'+count*price+' CR'))send('trade',{index,sell,npc:n.id,count})})
   }
  })
 }else if(name==='market'){
  add('보급함 거래 · 수수료 '+frontier.fee+'% · 세금 '+frontier.tax+'%')
  add('검색 '+search,()=>{search=prompt('품목명',search)||'';menu(name)})
  for(const o of book.orders.filter(o=>productName(o.item)?.includes(search)).sort((x,y)=>x.price-y.price)){
   const mine=o.owner===a.owner
   cmd((mine?'취소 ':o.op==='buy'?'납품 ':'구매 ')+productName(o.item)+' ×'+o.count+' 단가 '+o.price,mine?'cancel':'fill',{id:o.id})
  }
  for(const item of products.filter(o=>o.name.includes(search))){
   add(item.name+'　최근 '+book.history.filter(o=>o.item===item.id).slice(0,3).map(o=>o.price).join(' / '))
   for(const [op,label] of Object.entries({buy:'구매',sell:'판매',stall:'노점',direct:'직거래'}))add(label,()=>{
    const count=num('수량'),price=num('단가 CR')
    if(count>0&&price>0)send(op,{item:item.id,count,price,peer:op==='direct'?prompt('상대 닉네임'):null})
   })
  }
 }else if(name==='journal'){
  frontier.jobs.forEach((j,index)=>cmd(j.name+' '+h.scores[index]+'/'+j.target,'title',{index}))
  add('설계도 '+h.plans.join(' · '))
  for(const q of frontier.quests)if(available(h,q,now())||h.done[q.id]){
   const n=frontier.npcs[q.npc]
   add((h.active[q.id]?'◆ ':h.done[q.id]?'✓ ':'! ')+q.title+' · '+settlements[n.zone].name+' '+n.name,()=>{track=track===q.id?null:q.id})
   if(h.active[q.id])add(goals(q))
  }
  add('광물 '+[...a.found].map(i=>minerals[i].name).join(' · '))
  add('생물 '+[...a.seen].map(([i,k])=>wild.species[i].name+' '+k).join(' · '))
  add('지역 '+[...a.regions].map(i=>wild.regions[i].area).join(' · '))
 }else if(name==='bag'){
  for(const index of a.owned)cmd((a.tool===index?'◆ ':'')+equipment[index].name+' '+a.gear[index].life,'tool',{index})
  cmd('수리','repair',{action:'parts'});cmd('충전','repair',{action:'battery'})
  for(const [label,from,slots] of [['가방','bag',a.bag],['보급함','stock',estate.stock],['화물','cargo',a.cargo]]){
   add(label)
   slots.forEach((o,slot)=>{if(o){
    const text=productName(o.id)+' ×'+o.count
    if(zone==='base'&&from!=='cargo'||zone==='cabin'&&from!=='stock')cmd(text,zone==='base'?'transfer':'cargo',{from,slot,single:false})
    else add(text)
   }})
  }
  for(const [k,n] of a.samples)add(k+' ×'+n)
 }else if(name==='build'){
  add('R 회전 · 좌클릭 배치 · 벨트 경유점 후 Enter')
  for(const d of designs.values())add(d.name+' · '+d.cost.map(([id,n])=>productName(id)+' '+n).join(' '),()=>{placing=d.key;anchors=[];movingId=0})
  add('이동 · 회전',()=>{placing='pick';movingId=0});add('철거',()=>placing='remove')
  soil.layers.forEach((l,i)=>add('굴착 '+(i+1)+'단계',()=>{digLayer=i;menu('')}))
 }else if(name==='plant'){
  const b=estate.buildings.find(o=>o.id===selected)
  if(!b)return menu('')
  add(designs.get(b.key).name+' '+(b.status||'')+' '+Math.floor((b.progress||0)*100)+'%')
  add('전력 '+(b.gridKW||0).toFixed(1)+' / '+(b.needKW||0).toFixed(1)+' kW · 누적 생산 '+(b.made||0))
  const recipe=formula(b)
  if(recipe)add(recipe.materials.map(([i,n])=>productName(i)+' ×'+n).join(' + ')+' → '+productName(recipe.product)+' ×'+recipe.amount)
  if(beltTile(b))cmd('운송 반전','reverseLine',{id:b.id})
  for(const v of b.contents)add(productName(v.id)+' ×'+v.count)
  for(const [action,label] of Object.entries({toggle:'가동 전환',recipe:'다음 공정',craft:'1회 제작',upgrade:'승급'}))if(action==='toggle'||action==='upgrade'&&(conveyor(b.key)||['rig','bore'].includes(b.key))||recipe&&['recipe','craft'].includes(action))cmd(label,'factory',{id:b.id,action})
  add(link?'전선 연결':'전선 시작',()=>{if(link){send('factory',{id:b.id,action:'link',target:link});link=null}else link=b.id;menu('')})
  for(const item of products){
   add(item.name)
   for(const [action,label] of Object.entries({load:'넣기',unload:'회수',filter:'필터'}))cmd(label,'factory',{id:b.id,action,item:item.id})
  }
 }
 panel.scrollTop=scroll
}
function goals(q){
 return objectives(selfPlayer.life,q,estate.stock).map(o=>(o.item!==null?productName(o.item)+' 납품':goalLabels[o.key]||frontier.npcs[+o.key.slice(4)]?.name||o.key)+' '+o.have+'/'+o.need).join(' · ')
}
