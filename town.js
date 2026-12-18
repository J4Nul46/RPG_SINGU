const life=pioneer(),residents=new Map(),faces=new Map()
let town=null,speaker=null,rowIndex=0,amount=1,askPrice=10,selling=false,reply='',searchWord='',orderKind=0,category=0,signalStart=0
const goalLabels={mine:'광산 채굴',kill:'토벌',observe:'생물 발견',lab:'연구소 설치',dig:'지면 굴착',research:'개척지 세라와 분석',solar:'태양광 설치',cell:'배터리 설치',rig:'자동 채굴기 설치',ship:'벨트 운송',forge:'제련',deposit:'입금',sell:'상점 판매',wall:'벽체 설치',door:'출입문 설치',visitport:'우주항 방문'}
for(const n of frontier.npcs){
 if(!residents.has(n.zone))residents.set(n.zone,[])
 residents.get(n.zone).push(n)
}
function syncCareer(){
 for(const id of life.tools)if(!miner.owned.includes(id)){
  miner.owned.push(id);miner.gear[id]={life:equipment[id].life,charge:equipment[id].charge}
 }
 for(const code of ['TEC','LAB'])miner[code.toLowerCase()]=Math.min(balance.character.statMax,rankOf(life)+balance.character.stats.find(v=>v.code===code).initial-1)
}
let lastCareer=-1
function careerTick(){
 if(life.rank!==rankOf(life)){life.rank=rankOf(life);syncCareer()}
 if(zone!=='field'){lastCareer=-1;return}
 const sector=district(p.x,p.y)
 if(lastCareer!==sector){
  const tag='region'+sector
  record(life,tag,1,life.events[tag]?-1:1);lastCareer=sector;persistClaim()
 }
 if(combat.xp!==(life.combatXP??0)||combat.seen.size!==(life.known??0)){
  const kills=[...combat.seen.values()].reduce((a,b)=>a+b.kills,0)
  if(kills>(life.kills??0))record(life,'kill',kills-(life.kills??0),2)
  if(combat.seen.size>(life.known??0)||kills>(life.kills??0))record(life,'observe',Math.max(1,combat.seen.size-(life.known??0)))
  life.xp+=Math.max(0,combat.xp-(life.combatXP??0))
  Object.assign(life,{combatXP:combat.xp,known:combat.seen.size,kills});persistClaim()
 }
}
function nearestResident(){
 let d=frontier.reach,best=null
 for(const n of residents.get(zone)??[]){
  const q=npcPos(n,performance.now()),r=Math.hypot(q.x-p.x,q.y-p.y)
  if(r<d){best=n;d=r}
 }
 return best
}
function face(n,frame,talk){
 const k=n.id*16+frame+8*Number(talk)
 if(faces.has(k))return faces.get(k)
 const c=surface(36,52)
 c.drawImage(visitors[frame],0,0)
 function box(x,y,w,h,v){c.fillStyle=v;c.fillRect(x,y,w,h)}
 const skin=['#cda58a','#986e59','#ddbda3','#b88866'][n.id%4],hair=['#38333a','#8b6552','#cdc1a8','#494b54','#5a3836'][n.id%5]
 box(12,9,13,10,skin);box(12,5,13,6,hair);box(10,8,5,7+n.id%5,hair)
 box(20,12,3,2,ink);box(22,16,3,talk?2:1,talk?ink:'#895c53')
 box(10,19,16,4,n.color);box(19,23,5,9,n.color);box(20,24,3,1,white)
 if(n.id%3===0){box(10,5,16,4,n.color);box(12,8,17,2,ink)}
 if(n.id%3===1){box(17,11,10,4,'#344557');box(20,11,6,1,ice)}
 if(n.id%3===2){box(10,11,5,7,n.color);box(11,12,2,3,ice)}
 if(n.id===11){box(11,6,16,13,'#475567');box(14,10,12,3,ice)}
 faces.set(k,c.canvas);return c.canvas
}
const offered=n=>frontier.quests.filter(q=>q.npc===n.id&&available(life,q,offlineTime()))
const readyQuest=q=>life.active[q.id]&&objectives(life,q,estate.stock).every(o=>o.have>=o.need)
function drawResidents(X,Y,t,behind){
 if(zone==='plaza'&&behind===(p.y>=220)){
  const stall=life.market.orders.find(o=>o.op==='stall')
  if(stall){
   const y=Math.round(project(44,220))
   ctx.save();ctx.translate(44,y)
   ctx.fillStyle=ink;ctx.fillRect(-33,-40,66,42)
   ctx.fillStyle='#687988';ctx.fillRect(-30,-36,60,32)
   ctx.fillStyle='#273745';ctx.fillRect(-26,-32,52,17)
   for(let i=-32;i<32;i+=8){ctx.fillStyle=i%16?gold:'#637579';ctx.fillRect(i,-42,8,11)}
   ctx.fillStyle=ice;ctx.fillRect(-22,-23,7,6);ctx.fillRect(-12,-26,9,9)
   caption(productName(stall.item)+' ×'+stall.count+'  '+stall.price+' CR',0,-50,gold,11)
   ctx.restore()
  }
 }
 for(const n of residents.get(zone)??[]){
  if((n.y<=p.y)!==behind||n.x+X< -60||n.x+X>W+60)continue
  const {x,y,frame}=npcPos(n,t),v=Math.round(project(x,y))
  if(v+Y<0||v+Y>H+85)continue
  ctx.save();ctx.fillStyle='#11233066';ctx.beginPath();ctx.ellipse(x,v,12,4,0,0,Math.PI*2);ctx.fill()
  ctx.drawImage(face(n,frame,speaker===n&&t%400<200),x-18,v-48)
  const qs=offered(n),done=qs.some(readyQuest)
  if(done||qs.some(q=>!life.active[q.id])){
   ctx.fillStyle=done?'#9ae0bd':gold
   const h=v-61+Math.round(Math.sin(t*.004))
   if(done){for(let i=0;i<9;i++)ctx.fillRect(x+i-5,h+5-Math.abs(3-i),3,3)}
   else{ctx.fillRect(x-1,h,3,7);ctx.fillRect(x-1,h+9,3,3)}
  }
  if(zone==='plaza'||Math.hypot(p.x-x,p.y-y)<frontier.reach)caption(n.role,x,v-67,ice,11)
  ctx.restore()
 }
}
function goalText(q){
 return objectives(life,q,estate.stock).map(o=>{
  const label=goalLabels[o.key]??(o.item!=null?productName(o.item)+' 보급함 납품':o.key.startsWith('talk')?frontier.npcs[+o.key.slice(4)].name+' 대화':wild.regions[+o.key.slice(6)]?.area)
  return label+' '+Math.min(o.have,o.need)+'/'+o.need
 }).join('   ·   ')
}
function pageTown(id){
 town=id;rowIndex=0;reply='';amount=1;selling=false;keys.clear()
 if(!id)speaker=null
}
function commitTown(msg){
 reply=msg;syncCareer();persistClaim()
}
function buyText(g){
 if(g.item.startsWith('tool'))return '강도 '+equipment[miner.tool].rating+' → '+g.effect
 if(g.effect)return '현재 +'+life[g.item]+' → +'+g.effect
 return g.item.startsWith('loot')?'사냥 표본':+g.item>=100?'개척지 보급함':'가방'
}
const allOrders=['판매 주문','구매 주문','개인 노점']
function townRows(){
 const rows=[],add=(label,fn,detail='')=>rows.push({label,fn,detail})
 if(town==='talk'){
  const n=speaker
  if(frontier.goods.some(g=>g.shop===n.id))add('상점 열기',()=>pageTown('shop'))
  if(n.service==='bank')add('계좌 확인',()=>pageTown('bank'))
  if(n.service==='game')add('궤도 맞추기',()=>pageTown('game'))
  if(n.service==='market')add('거래소 · 개인 노점',()=>pageTown('orders'))
  if(n.service==='research')add('지층 표본 연구',()=>{
   if(!estate.buildings.some(v=>v.key==='lab')||!life.events.dig){reply='연구 시설과 지면 굴착 기록이 필요합니다';return}
   record(life,'research');commitTown('규소 격자에서 반복 파형을 분리했습니다.')
  })
  for(const q of offered(n)){
   const act=choice=>{
    const r=claimQuest(life,q,estate.stock,offlineTime(),choice)
    if(!r){reply=goalText(q);return}
    commitTown(r==='paid'?q.ending:'수락 · '+goalText(q));rowIndex=0
   }
   if(q.choices&&readyQuest(q))q.choices.split('|').forEach((text,i)=>add(text,()=>act(i+1),q.line))
   else add((readyQuest(q)?'✓ 보상 수령':life.active[q.id]?'진행 중':'! '+q.type)+'   '+q.title,()=>act(0),life.active[q.id]?goalText(q):q.line)
  }
  add('지난 대화 듣기',()=>{reply=frontier.quests.filter(q=>life.done[q.id]&&q.npc===n.id).at(-1)?.ending??n.line})
 }else if(town==='journal'){
  add('성장 · 업적 · 도감',()=>pageTown('career'))
  for(const q of frontier.quests){
   if(!life.active[q.id]&&(!life.done[q.id]||q.type==='반복'&&available(life,q,offlineTime()))){
    if(available(life,q,offlineTime())){const n=frontier.npcs[q.npc];add('! '+q.title+'  /  '+n.name,()=>{},settlements[n.zone].name+' · '+n.role+'   '+q.line)}
    continue
   }
   add((life.active[q.id]?life.track===q.id?'◆ ':'◇ ':'✓ ')+q.title+'  /  '+frontier.npcs[q.npc].name,()=>{
    if(life.active[q.id]){life.track=life.track===q.id?null:q.id;commitTown(life.track==null?'추적 해제':'목표 추적 중')}
   },life.active[q.id]?goalText(q)+'  ·  '+q.cr+' CR / '+q.xp+' XP':q.ending)
  }
 }else if(town==='career'){
  frontier.jobs.forEach((j,i)=>add((life.scores[i]>=j.target?'★ ':'☆ ')+j.name+'   '+life.scores[i]+' / '+j.target,()=>{
   if(life.scores[i]>=j.target){life.title=j.name;commitTown('칭호 장착 · '+j.name)}
  },'기술 '+miner.tec+'  노동 '+miner.lab+'  공격 +'+life.attack+'  방어 +'+(life.armor+life.hull)))
  add('광물 '+miner.found.size+'   생물 '+combat.seen.size+'   지역 '+combat.regions.size,()=>{},[...combat.regions].map(i=>wild.regions[i].area).join(' · '))
  add('설계도 · '+(life.plans.join(', ')||'미획득'),()=>{})
 }else if(town==='shop'){
  frontier.goods.forEach((g,i)=>{
   if(g.shop!==speaker.id||!(selling?g.sell:g.buy))return
   const held=g.item.startsWith('loot')?combat.samples.get(g.item.slice(4))??0:units(+g.item>=100?estate.stock:miner.bag,+g.item)
   add((g.tier?g.tier+'등급  ':'')+g.name+'     '+(selling?g.sell:g.buy)+' CR     '+(selling?'보유 '+held:'재고 '+life.stocks[i]),()=>{
    if(tradeNPC(life,miner,estate,combat.samples,speaker.id,i,amount,selling))commitTown(life.log[0])
    else reply='잔액·보유량·장비 등급·공간을 확인하세요'
   },buyText(g)+'   × '+amount+'   합계 '+(selling?g.sell:g.buy)*amount+' CR')
  })
 }else if(town==='bank'){
  for(const deposit of [true,false])add((deposit?'입금 ':'출금 ')+amount+' CR',()=>{
   if(bankMove(life,amount,deposit))commitTown(life.log[0]);else reply='잔액 부족'
  },'예금 '+life.bank+' CR')
  for(const log of life.log)add(log,()=>{})
 }else if(town==='game'){
  add(signalStart?'중앙에서 Enter':'시작 · '+frontier.gameCost+' CR',()=>{
   if(!signalStart){
    if(life.cr<frontier.gameCost)return
    life.cr-=frontier.gameCost;signalStart=performance.now();commitTown('중앙 구간을 노리세요')
   }else{
    const win=Math.abs(signalPhase())<=frontier.window
    signalStart=0;if(win)life.cr+=frontier.gamePrize
    commitTown(win?'성공 +'+frontier.gamePrize+' CR':'궤도 이탈')
   }
  },'게임 전용 CR · 현금 결제 및 환전 불가')
 }else if(town==='orders'){
  const request=cmd=>{
   const a={cr:life.cr,seq:life.seq,stock:estate.stock}
   if(exchange(life.market,new Map([[sandboxOwner,a]]),sandboxOwner,{...cmd,seq:a.seq})){
    life.seq=a.seq;life.cr=a.cr;estate.stock=a.stock;commitTown('주문 변경 완료 · 오프라인 시험')
   }else reply='보급함 재고 또는 잔액 부족'
  }
  add('내 주문 · 예약 취소',()=>pageTown('cancel'))
  add('직접 거래 · 온라인 연결 후 사용 가능',()=>{},'실제 이용자 간 거래는 Phase 8에서 활성화')
  for(const v of products.filter(v=>(!category||(category===1?!!minerals[v.id]:!minerals[v.id]))&&v.name.includes(searchWord))){
   add(v.name+'   '+allOrders[orderKind]+'  '+amount+'개 × '+askPrice+' CR',()=>request({op:['sell','buy','stall'][orderKind],item:v.id,count:amount,price:askPrice}), '최근 체결 '+(life.market.history.filter(t=>t.item===v.id).slice(0,4).map(t=>t.price).join(' / ')||'없음')+'   수수료 '+frontier.fee+'%   세금 '+frontier.tax+'%')
  }
 }else if(town==='cancel'){
  for(const o of life.market.orders)add(productName(o.item)+'  '+allOrders[['sell','buy','stall'].indexOf(o.op)]+'  ×'+o.count+'  '+o.price+' CR',()=>{
   const a={cr:life.cr,seq:life.seq,stock:estate.stock}
   if(exchange(life.market,new Map([[sandboxOwner,a]]),sandboxOwner,{op:'cancel',id:o.id,seq:a.seq})){
    life.cr=a.cr;life.seq=a.seq;estate.stock=a.stock;commitTown('예약 반환 완료')
   }else reply='반환 공간 부족'
  })
 }
 return rows
}
function signalPhase(){return Math.cos((performance.now()-signalStart)*2*Math.PI/frontier.gameMs)}
function townKey(e){
 const k=e.code
 if(!town){
  if(miner.job||book||chart||shipPanel||flight||machinePanel||wireStart||plan.open||estate.dig||journal||zone==='field'&&combat.dead)return false
  if(k==='KeyJ'){pageTown('journal');return true}
  if(k!=='KeyE'||nearby()||!(speaker=nearestResident()))return false
  pageTown('talk');record(life,'talk'+speaker.id);persistClaim();return true
 }
 e.preventDefault()
 const rows=townRows(),d=e.shiftKey?10:1
 if(k==='Escape'||k==='KeyJ'){
  signalStart=0
  pageTown(({career:'journal',cancel:'orders',orders:'talk',bank:'talk',shop:'talk',game:'talk'})[town]??null)
 }else if(k==='Enter'||k==='KeyE')rows[rowIndex]?.fn()
 else if(k==='ArrowDown'||k==='ArrowUp'){rowIndex=(rowIndex+(k==='ArrowDown'?1:-1)+rows.length)%Math.max(1,rows.length);reply=''}
 else if(k==='ArrowRight'||k==='ArrowLeft')amount=Math.max(1,amount+(k==='ArrowRight'?d:-d))
 else if(k==='KeyS'&&town==='shop'){selling=!selling;rowIndex=0;reply=''}
 else if(town==='orders'){
  if(k==='KeyR')orderKind=(orderKind+1)%3
  if(k==='KeyP')searchWord=(prompt('품목 검색',searchWord)??searchWord).trim()
  if(k==='KeyC')category=(category+1)%3
  if(k==='Equal'||k==='Minus')askPrice=Math.max(1,askPrice+(k==='Equal'?d:-d))
  else rowIndex=0
 }
 return true
}
function townHUD(t){
 if(!saveReady||flight||transit)return
 if(!town){
  if(book||chart||shipPanel||machinePanel||plan.open||journal)return
  const npc=nearestResident(),q=frontier.quests.find(v=>v.id===life.track)
  if(npc&&!nearby())caption('E  '+npc.name+' · '+npc.role,W/2,H-89,gold)
  else if(zone==='plaza')caption('J   의뢰 · 성장',W/2,H-89,ice,12)
  if(q)caption(q.title+'   '+(readyQuest(q)?frontier.npcs[q.npc].name+'에게 보고':goalText(q)),W/2,80,gold,13)
  return
 }
 const rows=townRows(),s=Math.min(1,W/830,H/480)
 rowIndex=Math.min(rowIndex,Math.max(0,rows.length-1))
 ctx.save();ctx.translate(W/2,H/2);ctx.scale(s,s);ctx.translate(-400,-226)
 function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 function say(msg,x,y,c=white,size=15,w=742){ctx.fillStyle=c;ctx.textAlign='left';ctx.font='bold '+size+'px "Malgun Gothic", monospace';ctx.fillText(msg,x,y,w)}
 rect(-4,-4,808,460,'#121b26');rect(0,0,800,452,'#718691');rect(2,2,796,448,'#1b2935')
 rect(6,6,788,92,'#253947');rect(6,6,5,92,speaker?.color??ice)
 const titles={talk:speaker?.name+'  ·  '+speaker?.role,journal:'의뢰 기록',career:'개척자 기록',shop:speaker?.role+(selling?'  /  판매':'  /  구매'),bank:'개척 은행',game:'궤도 맞추기',orders:'거래소   '+allOrders[orderKind]+'   '+['전체','광물','산업'][category],cancel:'내 주문'}
 if(speaker)ctx.drawImage(face(speaker,0,t%480<160),20,8,58,84)
 const x=speaker?92:26
 say(titles[town],x,39,gold,19,390)
 say((life.title??'개척자')+'   Lv.'+rankOf(life)+'   '+life.xp+' XP   '+life.cr+' CR',494,38,ice,14,284)
 const dialogue=speaker&&offered(speaker).find(q=>life.active[q.id])
 say(dialogue?.line??(life.branch&&speaker?frontier.quests.find(q=>q.npc===speaker.id&&q.after&&life.done[q.id])?.after.split('|')[life.branch-1]??speaker.line:speaker?.line)??'의뢰를 선택해 추적하거나 성장 기록을 확인하세요.',x,76,white,15,774-x)
 const start=Math.floor(rowIndex/6)*6
 rows.slice(start,start+6).forEach((r,i)=>{
  const chosen=i+start===rowIndex,y=108+i*35
  rect(19,y,762,32,chosen?'#405767':'#21323f')
  if(chosen)rect(19,y,4,32,gold)
  say((chosen?'›   ':'    ')+r.label,32,y+22,chosen?gold:white,15,720)
 })
 if(!rows.length)say('목록이 비어 있습니다.',32,143,ice)
 if(town==='game'&&signalStart){
  rect(100,221,600,8,'#455666');rect(400-300*frontier.window,221,600*frontier.window,8,ice)
  rect(Math.round(397+300*signalPhase()),213,6,24,gold)
 }
 say(rows[rowIndex]?.detail??'',26,347,ice)
 say(reply,26,378,gold)
 rect(18,396,764,1,'#526978')
 const help=town==='orders'?'R 주문 종류   C 분류   P 검색   ± 단가   ← → 수량':town==='shop'?'S 구매/판매   ← → 수량   Shift ×10':town==='bank'?'← → 금액   Shift ×10':''
 say('↑ ↓ 선택   Enter 확인   Esc 뒤로    '+help,24,429,ice,14,680)
 say(rows.length?(rowIndex+1)+'/'+rows.length:'',722,429,gold,13)
 ctx.restore()
}
