"use strict"
// Isolated, disposable sandbox. No import, persistence or network adapter.
const offlineFloors=new Map(shafts.map((floor,i)=>[floor.key,createMine(Math.random,i)]))
let localMine=offlineFloors.get('mine')
const miner=newMiner()
vessel.cargo.slots=miner.cargo
const grades=['일반','고급','희귀','극희귀','미확인']
const rankColors=['#c6d0d0','#90c9a1','#92b8e9','#d2ace3','#edbd78']
let book='',selectedOre=0,notice='',until=0,viewX=0,viewY=0,impact=0,serial=-1
const oreArt=new Map(),chips=[]
function oreImage(id){
 if(oreArt.has(id))return oreArt.get(id)
 const c=surface(32,32),m=minerals[id]
 const fill=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 const stems=2+(id%4)
 for(let k=0;k<stems;k++){
  const x=Math.round(6+19*k/(stems-1))
  const h=10+Math.floor(14*hash(id+42,k))
  for(let j=0;j<h;j++){
   const w=Math.min(3+id%3,1+Math.floor(j*(.4+id%5*.21)))
   const u=Math.round(x+(1-j/h)*(k-(stems-1)/2)*2)
   fill(u-w,27-h+j,2*w+1,1,'#25323b')
   fill(u-w+1,27-h+j,2*w-1,1,m.color)
   fill(u,27-h+j,w,1,'#1b243b61')
   if(j<4)fill(u-w+1,27-h+j,w,1,'#fff4d587')
   if(j>5&&j===h-5)fill(u-w,27-h+j,w,1,'#41445994')
  }
 }
 for(let i=0;i<6;i++){
  const h=2+Math.round(6*hash(i,id))
  fill(3+i*4,29-h,5,h,'#394452');fill(3+i*4,29-h,4,2,m.color)
 }
 oreArt.set(id,c.canvas)
 return c.canvas
}
function notifyMiner(text){notice=text;until=performance.now()+1800}
function nearbyVein(){
 let best=null,limit=miningRules.range+.01
 for(const v of localMine.veins){
  const d=Math.hypot(p.x-v.x,p.y-v.y)
  if(d<limit){best=v;limit=d}
 }
 return best
}
function mineHere(v){
 if(!v||Math.hypot(p.x-v.x,p.y-v.y)>miningRules.range){notifyMiner('광맥에 더 가까이 이동하세요');return}
 if(!v.left){notifyMiner('재생 중인 광맥입니다');return}
 if(miner.job)return
 if(!readyTool(miner)){notifyMiner('T 정비 · 내구도 또는 충전량 부족');return}
 if(equipment[miner.tool].rating<v.strength){notifyMiner(requiredTool(v));return}
 if(localMine.begin(miner,{...p,zone},v.index,performance.now())){
  const angle=Math.round(Math.atan2(v.y-p.y,v.x-p.x)*4/Math.PI)
  facing=[5,8,7,6,3,0,1,2][(angle+8)%8]
  serial=-1
 }
}
function strike(v,t){
 impact=t
 for(let i=0;i<7&&chips.length<36;i++)chips.push({t,x:v.x,y:project(v.x,v.y)-12,
  vx:(Math.random()-.5)*94,vy:30+Math.random()*51,color:i<2?white:minerals[v.id].color})
}
function miningTick(moving){
 const now=performance.now()
 if(moving||!inMine()||transit||book||chart){miner.job=null;chips.length=0;return}
 localMine.refresh(now)
 const job=miner.job
 if(!job)return
 const v=localMine.veins[job.index]
 const beat=Math.floor((now-job.start)/equipment[miner.tool].period)
 if(beat!==serial){serial=beat;strike(v,now)}
 const reward=localMine.tick(miner,{...p,zone},now)
 if(!reward)return
 if(reward.error){notifyMiner(reward.error==='full'?'가방에 빈 공간이 없습니다':'채굴 중단');return}
 record(life,"mine",reward.amount,0)
 persistClaim()
 selectedOre=reward.id;strike(v,now)
 notifyMiner(minerals[reward.id].name+'  +'+reward.amount+(v.left?'':'   ·   광맥 고갈'))
}
const veinArt=new Map()
function veinImage(id){
 if(veinArt.has(id))return veinArt.get(id)
 const c=surface(64,56)
 c.translate(30,40)
 c.fillStyle='#20253385';c.beginPath();c.ellipse(4,3,24,8,0,0,Math.PI*2);c.fill()
 if(id>=0){
  const img=oreImage(id)
  c.drawImage(img,-23,-37,46,42)
  c.drawImage(img,-26,-16,22,20)
  c.drawImage(img,7,-14,19,18)
 }else{
  c.fillStyle='#524e49';c.fillRect(-13,-3,28,5)
  c.fillStyle='#918578';c.fillRect(-8,-5,8,3)
 }
 veinArt.set(id,c.canvas)
 return c.canvas
}
function drawVeins(front,X,Y){
 viewX=X;viewY=Y
 for(const v of localMine.veins){
  if((v.y>p.y)!==front||v.x+X< -32||v.x+X>W+32)continue
  const y=Math.round(project(v.x,v.y))
  if(y+Y< -18||y+Y>H+47)continue
  ctx.drawImage(veinImage(v.left?v.id:-1),v.x-30,y-40)
 }
}
function miningMotion(px,py){
 const digging=zone==='base'?estate.dig:null
 if(!miner.job&&!digging&&!chips.length)return
 const now=performance.now()
 const line=(a,b,x,y,w,color)=>{
  const n=Math.max(1,Math.ceil(Math.hypot(x-a,y-b)))
  ctx.fillStyle=color
  for(let i=0;i<=n;i++)ctx.fillRect(Math.round(a+(x-a)*i/n-w/2),Math.round(b+(y-b)*i/n-w/2),w,w)
 }
 if(miner.job||digging){
  const v=digging??localMine.veins[miner.job.index]
  const phase=(digging?Date.now()-digging.start:now-miner.job.start)/equipment[miner.tool].period
  const swing=Math.sin(Math.PI*(phase%1))
  const side=v.x<px?-1:1
  const a=px+side*7,b=py-23
  const reach=Math.max(1,Math.hypot(px-v.x,py-project(v.x,v.y)))
  const tx=v.x+(px-v.x)*Math.min(.35,12/reach),ty=project(v.x,v.y)-(digging?1:13)
  const x=tx+(a-tx)*swing*(miner.tool>=2?.13:.54),y=ty-swing*(miner.tool>=2?2:33)
  const length=Math.max(1,Math.hypot(x-a,y-b)),reachArm=Math.min(.59,13/length)
  const grip=a+(x-a)*reachArm,gy=b+(y-b)*reachArm
  line(a,b,grip,gy,7,'#485563');line(a,b-1,grip,gy-1,4,'#ccc8b7')
  line(grip,gy,x,y,miner.tool>=2?5:3,'#384353')
  if(miner.tool>=2){
   line(grip,gy,(x+grip)/2,(y+gy)/2,9,'#bc8561')
   line(grip,gy-2,(x+grip)/2,(y+gy)/2-2,3,'#e3ca99')
  }else{
   const angle=Math.atan2(y-gy,x-grip),u=Math.sin(angle)*9,w=-Math.cos(angle)*9
   line(x-u,y-w,x+u,y+w,5,'#394353');line(x-u,y-w-1,x+u,y+w-1,2,'#c8d2cd')
  }
  if(now-impact<62){line(tx-6,ty,tx+6,ty,2,white);line(tx,ty-6,tx,ty+6,2,white)}
 }
 for(let i=chips.length-1;i>=0;i--){
  const q=chips[i],s=(now-q.t)/1000
  if(s>.38){chips.splice(i,1);continue}
  ctx.fillStyle=q.color;ctx.fillRect(Math.round(q.x+q.vx*s),Math.round(q.y-q.vy*s+215*s*s),2,2)
 }
}
let chosen=0
function requiredTool(v){
 return '강도 '+v.strength+' · '+equipment.find(t=>t.rating>=v.strength).name+' 이상'
}
function serviceKey(code){
 if(/^Digit[1-6]$/.test(code)){chosen=Number(code.slice(-1))-1;return}
 if(code==='ArrowUp'||code==='ArrowDown'){chosen=(chosen+(code==='ArrowUp'?5:1))%6;return}
 const action=code==='KeyR'?'parts':code==='KeyC'?'battery':code==='Enter'?(miner.gear[chosen]?'equip':'craft'):''
 if(!action)return
 const ok=workshop(miner,chosen,action)
 if(ok)persistClaim()
 notifyMiner(ok?({equip:'장착 완료',craft:'제작 및 장착 완료',parts:'수리 완료',battery:'충전 완료'})[action]:'재료 부족 또는 정비가 필요하지 않습니다')
}
function supplyLabel(supply){
 return supply.name+' 제작·사용 ('+supply.recipe.map(([id,n])=>minerals[id].name+' '+n).join(', ')+')'
}
function showTools(){
 const now=performance.now()
 caption('장비 제작 · 정비     /     1–6 선택    Enter 제작 또는 장착',0,-180)
 equipment.forEach((tool,i)=>{
  const state=miner.gear[i],y=-136+i*36
  const info=devMode?'내구 ∞   전력 ∞':state?'내구 '+state.life+'/'+tool.life+(tool.cost?'   전력 '+state.charge+'/'+tool.charge:''):'미보유'
  const color=i===chosen?'#efc480':'#b6c6cc'
  caption((i+1)+'   '+tool.name+(miner.tool===i?'  ✓':''),-285,y,color)
  caption('강도 '+tool.rating+'    성능 ×'+tool.power+'    소모 '+tool.cost,-25,y,color)
  caption(info,255,y,color)
 })
 const spec=equipment[chosen]
 const ingredients=spec.recipe.map(([id,n])=>{
  const have=miner.bag.reduce((sum,it)=>sum+(it?.id===id?it.count:0),0)
  return minerals[id].name+' '+have+'/'+n
 })
 caption(!miner.gear[chosen]?'제작   '+ingredients.join('    '):chosen===playerRules.initialTool?'R   무료 수리':'R   '+supplyLabel(supplies.parts)+(spec.cost?'     C   '+supplyLabel(supplies.battery):''),0,91)
 caption('내구도 '+spec.life+'    배터리 '+spec.charge+'    /    성공한 채굴 1회당 내구도 '+miningRules.wear+' 소모',0,121,'#99bfc6')
 if(now<until)caption(notice,0,155,'#e5c394')
 caption('T 또는 Esc 닫기',0,191)
}
function minePanel(){return book||shipPanel==='locker'}
function minerKey(code){
 if(shipPanel||flight||transit||chart)return false
 if(devMode&&code==='KeyK'){book=book==='supply'?'':'supply';keys.clear();miner.job=null;return true}
 if(code==='KeyT'){
  book=book==='tools'?'':'tools';chosen=miner.tool;miner.job=null;keys.clear();return true
 }
 if(book==='tools'&&code!=='Escape'){serviceKey(code);return true}
 if(code==='KeyI'||code==='KeyG'){
  const target=code==='KeyI'?'bag':'guide'
  book=book===target?'':target
  miner.job=null;keys.clear();return true
 }
 if(book){
  if(code==='Escape')book=''
  if(code==='ArrowLeft'||code==='ArrowRight')selectedOre=(selectedOre+(code==='ArrowRight'?1:17))%18
  return true
 }
 if(!inMine())return false
 if(/^Digit[1-6]$/.test(code)){
  const id=Number(code.slice(-1))-1
  if(!miner.owned.includes(id)){notifyMiner('미보유 장비 · T 제작');return true}
  miner.job=null;workshop(miner,id,'equip');return true
 }
 if(code==='Space'){mineHere(nearbyVein());return true}
 if(code==='Escape'){miner.job=null;return true}
 return false
}
function panelSize(){return Math.min(1,W/900,H/482)}
function oreClick(e){
 if(town||machinePanel||wireStart||!saveReady||plan.open||flight||transit||chart||book==='tools')return
 const mx=e.clientX/innerWidth*W,my=e.clientY/innerHeight*H
 if(minePanel()){
  const x=(mx-W/2)/panelSize(),y=(my-H/2)/panelSize()
  if(book==='supply'){supplyClick(x,y,e.shiftKey);return}
  if(book==='guide'){
   const idx=Math.floor((x+360)/80)+Math.floor((y+123)/62)*9
   if(x>=-360&&x<360&&y>=-123&&y<1)selectedOre=idx
   return
  }
  const locker=shipPanel==='locker'||zone==='base'&&book==='bag'
  const from=locker&&x>=0?'cargo':'bag'
  const u=x-(locker?(x<0?-413:17):-198),v=y+112
  if(u<0||v<0||u>=396||v>=176)return
  const slot=Math.floor(u/44)+9*Math.floor(v/44),item=(zone==='base'&&from==='cargo'?estate.stock:miner[from])[slot]
  if(!item)return
  if(!minerals[item.id]){notifyMiner(productName(item.id)+' · 설비 관리에서 이송');return}
  selectedOre=item.id
  if(locker){
   if(zone==='base'){
    const error=changeEstate({op:'transfer',from:from==='cargo'?'stock':'bag',slot,single:e.shiftKey})
    notifyMiner(error||'보급함 이송 완료');return
   }
   const ok=transferStack(miner,{...p,zone},from,slot,e.shiftKey)
   if(ok)persistClaim()
   notifyMiner(ok?minerals[item.id].name+'  '+(e.shiftKey?1:item.count)+'개 '+(from==='bag'?'입고':'출고'):'이동 불가 · 빈 공간을 확인하세요')
  }
 }else if(zone==='base'){startDig(mx,my)}else if(inMine()){
  const v=localMine.veins.find(a=>Math.abs(a.x+viewX-mx)<27&&Math.abs(project(a.x,a.y)+viewY-14-my)<25)
  if(v)mineHere(v)
 }
}
addEventListener('click',oreClick)
function oreUI(){
 const now=performance.now()
 ctx.save()
 if(minePanel()){
  ctx.fillStyle='#101825bd';ctx.fillRect(0,0,W,H)
  ctx.translate(W/2,H/2);ctx.scale(panelSize(),panelSize())
  ctx.fillStyle='#172330';ctx.fillRect(-435,-213,870,426)
  if(book==='supply'){supplyPanel();ctx.restore();return}
  if(book==='tools'){showTools();ctx.restore();return}
  const guide=book==='guide',locker=shipPanel==='locker'||zone==='base'&&book==='bag'
  caption(guide?'광물 도감    '+miner.found.size+' / 18':locker?zone==='base'?'ASTER 04    /    개척지 보급함':'LYRA  01    /    화물 이송':'개인 가방    /    '+playerRules.slots+'칸',0,-174,white,18)
  if(guide){
   minerals.forEach((m,i)=>{
    const x=-320+i%9*80,y=-98+Math.floor(i/9)*62
    ctx.fillStyle=selectedOre===i?'#566169':'#2d3b4a';ctx.fillRect(x-36,y-24,72,56)
    ctx.drawImage(oreImage(i),x-16,y-21)
    caption(m.name,x,y+24,rankColors[m.grade],11)
   })
  }else{
   const grid=(slots,x,title)=>{
    caption(title,x+198,-128,'#acced0')
    slots.forEach((item,i)=>{
     const u=x+i%9*44,v=-112+Math.floor(i/9)*44
     ctx.fillStyle=item?.id===selectedOre?'#566169':'#31404e';ctx.fillRect(u,v,41,41)
     if(!item)return
     if(minerals[item.id])ctx.drawImage(oreImage(item.id),u+4,v+1)
     else caption(productName(item.id),u+20,v+19,ice,10)
     ctx.fillStyle=white;ctx.textAlign='right';ctx.fillText(String(item.count),u+39,v+39)
    })
   }
   grid(miner.bag,locker?-413:-198,'가방')
   if(locker)grid(zone==='base'?estate.stock:miner.cargo,17,zone==='base'?'개척지 보급함':'선박 창고')
  }
  const m=minerals[selectedOre]
  if(guide||miner.found.has(m.id)){
   caption(m.name+'  ·  '+grades[m.grade]+'    '+m.description,0,guide?108:97,rankColors[m.grade])
   if(guide){
    const rows=shafts.flatMap((floor,i)=>floor.deposits.filter(d=>d.id===m.id).map(d=>
     'B'+(i+1)+'  '+d.percent+'%  ·  '+d.units+'개  ·  강도 '+d.strength+'  ·  난이도 ×'+d.difficulty+'  ·  재생 '+d.regen+'초'))
    rows.forEach((row,i)=>caption(row,0,28+i*26,'#bacdd3',13))
    caption(miner.found.has(m.id)?'발견 완료':'미발견',0,135)
   }
  }else caption('광산에서 채굴한 광물이 여기에 쌓입니다.',0,102)
  caption(locker?'클릭   묶음 이동     Shift + 클릭   1개 이동     Esc   닫기':guide?'클릭 또는 ← →   선택     I   가방     Esc   닫기':'I   닫기     G   광물 도감',0,184)
  if(now<until)caption(notice,0,148,'#efcc92')
 }else if(inMine()&&!chart){
  const v=miner.job?localMine.veins[miner.job.index]:nearbyVein()
  const gear=miner.gear[miner.tool],tool=equipment[miner.tool]
  caption('1–6  '+tool.name+(devMode?'   내구 ∞   전력 ∞':'   내구 '+gear.life+'/'+tool.life+(tool.cost?'   전력 '+gear.charge+'/'+tool.charge:''))+'     T 제작·정비   I 가방   G 도감',W/2,H-71,'#b3d5d3')
  if(v){
   const m=minerals[v.id]
   const label=v.left&&equipment[miner.tool].rating<v.strength?requiredTool(v):v.left&&!readyTool(miner)?'T 수리·충전':v.left?('강도 '+v.strength+'  순도 '+v.purity+'%   '+v.left+'/'+v.total+'   '+(miner.job?'채굴 중':'클릭 / Space')):'재생 '+Math.ceil((v.ready-now)/1000)+'초'
   caption('B'+(mineLevel()+1)+'  ·  '+m.name+'   '+label,W/2,H-106,rankColors[m.grade])
   if(miner.job){
    ctx.fillStyle=ink;ctx.fillRect(W/2-120,H-96,240,6)
    ctx.fillStyle=rankColors[m.grade];ctx.fillRect(W/2-120,H-96,Math.floor(240*clamp((now-miner.job.start)/miner.job.ms)),6)
   }
  }else caption('광맥에 접근한 뒤 클릭 또는 Space',W/2,H-106)
  if(now<until)caption(notice,W/2,H-143,'#efcc92')
 }
 ctx.restore()
}

