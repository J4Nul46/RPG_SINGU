let journal='',entry=0
const landing=i=>i?{x:hub(i),y:105}:{x:-256,y:80}
function createHunt(hero){
 function clear(u,v){return canTraverse(u.x,u.y,v.x,v.y)}
 function safe(q){
  const gate=landing(district(q.x,q.y))
  return Math.hypot(q.x-gate.x,q.y-gate.y)<wild.refuge
 }
 function free(x,y,fallback){
  return valid(x,y)&&!safe({x,y})&&clear({x:x-2,y},{x:x+2,y})&&clear({x,y:y-2},{x,y:y+2})?{x,y}:fallback
 }
 function home(i,n,total,rng){
  const x=hub(i)+spanAt(i)*((n-.5)/total-.5)*.71
  if(n%3===0){
   const side=n%2?1:-1
   for(const offset of [rng()*120-60,0,36,-36]){
    const y=outerTrail(x,side)+offset
    const point=free(x,y,null)
    if(point&&district(x,y)===i)return point
   }
  }
  for(const y of [i===1?88+rng()*40:75+rng()*230,109,246,329,98]){
   const point=free(x,y,null)
   if(point&&district(x,y)===i)return point
  }
  for(let d=wild.refuge+16;d<spanAt(i)*.4;d+=16){
   const q=free(hub(i)+d,109,null)
   if(q)return q
  }
  return {x:hub(i)+wild.refuge+16,y:109}
 }
 function jump(i){
  Object.assign(hero,landing(i));cx=hero.x;cy=project(hero.x,hero.y)
  keys.clear();stride=0;facing=7;last=null
 }
 return expedition(balance,{hero,perks:()=>life,air:atmosphere,region:district,clear,home,free,safe,jump})
}
function regionLabel(){
 const r=wild.regions[district(p.x,p.y)]
 return r.area+'   /   '+r.climate+'   위험 '+r.danger
}
function huntBlocked(){return zone==='field'&&!!(journal||combat.dead)}
function huntInput(code){
 if(combat.dead)return true
 if(book||chart)return false
 if(code==='KeyB'||code==='KeyF'||journal){
  if(code==='Escape'||journal===code)journal=''
  else if(code==='KeyB'||code==='KeyF')journal=code
  else if(journal==='KeyF'&&/^Digit[1-7]$/.test(code)&&hunt.travel(Number(code.slice(-1))-1))journal=''
  else if(journal==='KeyB'){
   const size=wild.species.length
   entry=(entry+size+Number(code==='ArrowRight')-Number(code==='ArrowLeft'))%size
  }
  keys.clear();return true
 }
 if(code==='KeyQ'){combat.weapon=1-combat.weapon;return true}
 return false
}
function huntStep(dt,moving){
 hunt.tick(dt,moving)
 if(combat.dead){journal=book='';chart=false;keys.clear();return}
 if(!journal&&!book&&!chart&&keys.has('Space'))hunt.strike(facing%3-1,Math.floor(facing/3)-1)
}
function caveRoof(){
 if(sharedProps.has('arch'))return sharedProps.get('arch')
 const c=surface(200,224)
 c.drawImage(formationSprite('glacier',270,76,108),0,0)
 c.globalCompositeOperation='destination-out'
 for(let i=-70;i<=70;i++){
  const y=135+Math.floor(i*i/124+chipLine(i))
  c.fillRect(100+i,y,1,224-y)
 }
 c.globalCompositeOperation='source-atop';c.fillStyle='#121c2a8a';c.fillRect(0,122,200,58)
 return c.canvas
}
const faunaAtlas=new Map()
const shells=['a28361','90a18e','ae6850','b69568','697d86','b5cdd0','799cb2','9c94ba','796b83','b39d66','648ea2','766b62','935972','8275a8']
// Layer scanline ellipsoids, jointed appendages, plates and luminous organs.
function specimen(id,phase,attack,habitat=0){
 const key=habitat*1000+id*16+phase+(attack?8:0)
 if(faunaAtlas.has(key))return faunaAtlas.get(key)
 const c=surface(96,80),base='#'+shells[id],dark='#26303b',light='#ecdbab'
 const t=phase*Math.PI/4,s=Math.sin(t),lift=Math.round(s*2)
 function line(x,y,u,v,color,w=2){
  const n=Math.max(1,Math.ceil(Math.hypot(u-x,v-y)))
  c.fillStyle=color
  for(let i=0;i<=n;i++)c.fillRect(Math.round(x+(u-x)*i/n),Math.round(y+(v-y)*i/n),w,w)
 }
 function shell(x,y,w,h,tint=base){
  x=Math.round(x);y=Math.round(y)
  for(let j=-h;j<=h;j++){
   const r=Math.round(w*Math.sqrt(1-(j/h)**2))
   c.fillStyle=dark;c.fillRect(x-r-1,y+j,2*r+3,1)
   c.fillStyle=tint;c.fillRect(x-r,y+j,2*r+1,1)
   c.fillStyle=j>h*.34?'#16243388':j< -h*.4?'#fff0ce42':'#23304a36'
   c.fillRect(x-r+(j>0?0:Math.floor(r*.6)),y+j,Math.max(1,Math.floor(r*1.35)),1)
  }
 }
 const lunge=attack?6:0
 if(attack)c.translate(3+lift,1)
 if([7,9,12,13].includes(id)){
  const y=34+lift
  for(let i=-3;i<=3;i++){
   const x=46+i*4,u=x+Math.sin(t+i)*7
   line(x,y,u,50,base,3);line(u,50,x+Math.cos(t+i)*9,63-lunge,dark)
   line(u,50,x+Math.cos(t+i)*9,60-lunge,base,1)
   if(id===9||id===12)shell(u,49,3,4)
  }
  shell(47,y,id===12?9:17,id===7?10:17)
  if(id===9)for(let j=0;j<7;j++)shell(47+15*Math.cos(j),y+14*Math.sin(j),5,5,'#b28b64')
  if(id===13)shell(47,y,12,13,dark)
  shell(50,y,6,6,attack?'#ff8553':'#9dceca')
 }else if(id===10){
  for(const side of [-1,1])for(let j=0;j<22;j++)line(56,39+j/2,26,39+side*j+lift,j%5?base:dark)
  line(40,40,6,42+lift*3,light);shell(52,40,16,6)
 }else if(id===1||id===4){
  for(let j=0;j<8;j++)shell(23+j*6,57-Math.sin(t+j)*3-j,6,5+j,id===4&&j%2?dark:base)
  for(const side of [-1,1])line(65,49,75+lunge,48+side*8,light)
 }else{
  const heavy=[6,11].includes(id),runner=[2,3,8].includes(id),y=(heavy?41:runner?46:53)+lift
  if(runner){
   line(36,y,14,y+7+lift,base,4);line(14,y+7+lift,6,y+lift*3,base)
  }
  for(let j=0;j<6;j++){
   const x=32+j*6,d=j%2?1:-1,u=x+d*(runner?4:8)
   line(x,y,u,y+7,dark,heavy?7:4)
   line(u,y+7,u+4*d*s,64-Math.max(0,d*Math.cos(t)*6),base,heavy?6:2)
  }
  if(id===5)for(const side of [-1,1])line(61,y,72,y+side*12,light)
  if(id===11)for(const u of [30,42,54])shell(u,y-16,6,12,'#524946')
  shell(46,y,heavy?22:17,heavy?16:8)
  for(let j=0;j<4;j++)shell(33+j*8,y-5-Math.sin(j)*3,5,heavy?11:id===8?9:5)
  const x=63+lunge
  shell(x,y-2,runner?10:7,7)
  if(id===3||heavy)line(x,y-6,x-8,y-18,light,3)
  line(x+4,y-4,x+6,y-4,attack?'#ff7456':light)
  if(attack)line(x,y+3,x+10,y+7,light)
 }
 // Habitat-specific anatomy follows each pose.
 const back=([7,9,12,13].includes(id)?23:id===10?34:[6,11].includes(id)?24:39)+lift
 if(habitat===1){
  for(let j=0;j<4;j++)line(36+6*j,back+4,30+6*j,back-7+j,'#bd8866',3)
  line(65,50,78,55,'#d1ad81',2)
 }else if(habitat===2){
  for(let j=0;j<4;j++)shell(32+j*7,back,5,5+j%2*3,'#515462')
 }else if(habitat===3){
  for(let j=-2;j<=2;j++){
   line(46+j*4,back+6,46+j*8,back-10+Math.abs(j)*4,'#827ba0',4)
   line(46+j*4,back+6,46+j*8,back-10+Math.abs(j)*4,'#ded6db',1)
  }
 }else if(habitat===4){
  for(let j=0;j<7;j++)line(32+4*j,back+3,30+j*4,back+10+j%3*3,'#b5ced8',3)
  for(const x of [30,53])line(x,60,x+7,64,'#cce4e4')
 }else if(habitat===5){
  for(const side of [-1,1]){
   line(45,back+6,45+side*17,back-8+lift,'#895e58')
   shell(45+side*17,back-8+lift,4,4,'#da985f')
  }
 }else if(habitat===6){
  for(let j=0;j<6;j++)shell(46+26*Math.cos(t+j),back+6+9*Math.sin(t+j),3,2,'#b5a7c9')
 }
 faunaAtlas.set(key,c.canvas);return c.canvas
}
function drawWild(X,Y,behind){
 const time=combat.time
 const visible=hunt.nearby(W/2-X,W/2+90).filter(m=>(m.y<=p.y)===behind).sort((a,b)=>a.y-b.y)
 for(const m of visible){
  const x=Math.round(m.x),y=Math.round(project(m.x,m.y))
  if(y+Y< -20||y+Y>H+110)continue
  const range=Math.hypot(m.x-p.x,m.y-p.y)
  if(range>combat.air.sight&&m.mode!=='공격')continue
  const dead=m.hp?0:clamp((time-m.down)/.65)
  if(dead===1)continue
  const attack=m.mode==='공격',moving=!['휴식','대기'].includes(m.mode)
  const phase=Math.floor(time*(moving?10:2)+m.home.x)&7
  const rank=wild.ranks.indexOf(m.rank),scale=m.rank.scale
  if(attack){
   const targeted=['투사','돌진'].includes(m.s.style)
   const a=targeted?m.aim:m,r=targeted?wild.evadeRadius:m.s.reach
   ctx.save();ctx.strokeStyle='#f7a584ad';ctx.lineWidth=2
   ctx.beginPath();ctx.ellipse(a.x,project(a.x,a.y),r,r*.707,0,0,Math.PI*2);ctx.stroke();ctx.restore()
  }
  ctx.save();ctx.translate(x,y)
  ctx.fillStyle='#18253565';ctx.beginPath();ctx.ellipse(0,0,18*scale,5*scale,0,0,Math.PI*2);ctx.fill()
  ctx.globalAlpha=(1-dead)*(attack?1:ease((combat.air.sight-range)/30))
  ctx.scale((m.dir||1)*scale,scale*(1-dead*.94))
  const hit=m.hit>0&&time-m.hit<.14
  if(hit)ctx.translate(-4,-3)
  ctx.drawImage(specimen(m.s.id,phase,attack,m.i),-48,-66)
  if(rank){
   ctx.fillStyle=['','#eddd94','#dfa2df','#ff9974'][rank]
   for(let i=0;i<rank;i++)ctx.fillRect(i*6-rank*3,-61,4,4)
  }
  ctx.restore()
  foreground(x,y,m.y,height(x,m.y),Math.ceil(scale*48),Math.ceil(scale*68))
  if(!dead&&(attack||m.hp<m.max||m.mode==='추적')){
   const top=y-Math.round(67*scale)
   ctx.fillStyle=ink;ctx.fillRect(x-24,top,48,5)
   ctx.fillStyle='#cf846e';ctx.fillRect(x-23,top+1,46*m.hp/m.max,3)
   if(attack||rank)caption(m.rank.name+(attack?' · '+m.s.style+' !':''),x,top-9,'#ffaa78',12)
  }
 }
 if(behind)return
 for(const e of combat.events){
  const age=time-e.t,x=e.x,y=project(x,e.y)
  ctx.save();ctx.globalAlpha=1-age;ctx.strokeStyle=e.color
  if(age<.13){
   ctx.beginPath();ctx.moveTo(e.fromX,project(e.fromX,e.fromY)-21);ctx.lineTo(x,y-20);ctx.stroke()
  }
  caption(e.label,x,y-(e.x===e.fromX?81:47)-age*35,e.color)
  ctx.restore()
 }
}
function drawHunter(img,x,y){
 if(combat.dead){ctx.save();ctx.translate(x,y);ctx.scale(1,.31);ctx.drawImage(img,-100,-180);ctx.restore();return}
 const swing=combat.swing,progress=swing?(combat.time-swing.t)/swing.w.delay:1
 if(progress>.62){ctx.drawImage(img,x-100,y-180);return}
 const angle=Math.atan2(swing.dy*.707,swing.dx),melee=swing.w===wild.weapons[0]
 const theta=angle+(melee?(progress-.26)*3.8:0)
 const u=x+Math.cos(angle)*Math.sin(progress*5)*(melee?6:-3),v=y+Math.sin(angle)*5
 ctx.drawImage(img,Math.round(u)-100,Math.round(v)-180)
 ctx.save();ctx.translate(u,v-21);ctx.rotate(theta)
 ctx.fillStyle='#697780';ctx.fillRect(1,-3,15,6)
 ctx.fillStyle='#263340';ctx.fillRect(11,-4,18,8)
 ctx.fillStyle='#bde1de';ctx.fillRect(16,-2,melee?29:15,3)
 if(!melee&&progress<.21)ctx.fillRect(31,-4,9,7)
 if(melee){ctx.strokeStyle='#cceae48a';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,44,-.9,0);ctx.stroke()}
 ctx.restore()
}
function huntUI(){
 ctx.save()
 if(combat.dead)caption('생체 신호 소실   ·   셔틀 복귀 '+Math.ceil(combat.dead-combat.time),W/2,H/2,'#ffb093',18)
 else if(!book&&!chart&&!journal){
  const air=combat.air
  caption(Math.round(air.temp)+'°C   '+air.gravity.toFixed(2)+' g   EN '+Math.floor(combat.energy)+'    출력 '+Math.round(air.output*100)+'%',W-160,70,ice,13)
  caption('HP '+combat.hp+'/'+combat.max+'    XP '+combat.xp+'    '+wild.weapons[combat.weapon].name,W-160,39)
  const pad=landing(district(p.x,p.y))
  if(Math.hypot(p.x-pad.x,p.y-pad.y)<wild.refuge)caption('보호 구역   ·   공격 불가',W/2,76,ice)
  caption('Space 공격   Q 무기   B 생물 도감   F 탐사 지도   → 동쪽',W/2,H-70)
 }else if(journal){
  ctx.translate(W/2,H/2)
  const scale=Math.min(1,W/760,H/430)
  ctx.scale(scale,scale);ctx.fillStyle='#0e1b27f5';ctx.fillRect(-365,-202,730,404)
  const text=(s,x,y,color='#dae0db',size=15)=>{ctx.font='bold '+size+'px Malgun Gothic';ctx.textAlign='center';ctx.fillStyle=color;ctx.fillText(s,x,y)}
  if(journal==='KeyF'){
   text('탐사 기록     /     서쪽 → 동쪽     ·     '+combat.regions.size+' 구역 발견',0,-159,ice,19)
   wild.regions.forEach((r,i)=>{
    const known=combat.regions.has(i)
    text((district(p.x,p.y)===i?'◆   ':'')+(i+1)+'      '+r.area,-177,-110+36*i,known?white:steel)
    text(r.climate+'    위험 '+r.danger+'     '+(known?'이동 가능':'미방문'),136,-110+36*i,known?gold:steel)
   })
   text(combat.locked>combat.time?'전투 중 이동 불가':'숫자 키로 발견한 지역 이동    ·    Esc 닫기',0,172)
  }else{
   const s=wild.species[entry],record=combat.seen.get(s.id)
   text('생물 도감    '+(entry+1)+' / '+wild.species.length+'     ·     발견 '+combat.seen.size,0,-160,ice,19)
   if(record){
    ctx.drawImage(specimen(s.id,0,false),-96,-154,192,160)
    text(s.name+'    처치 '+record.kills,0,7,gold,18)
    if(record.kills){
     text(s.temper+'   기본 HP '+s.hp+'   공격 '+s.attack+'   방어 '+s.armor+'   XP '+s.xp,0,43)
     text(wild.spawns.filter(v=>v.id===s.id).map(v=>v.area).join('  ·  '),0,78)
     text(wild.loot.filter(v=>v.id===s.id).map(v=>v.item+' '+v.percent+'% (보유 '+(combat.samples.get(v.item)||0)+')').join('     '),0,114)
    }else text('처치 후 상세 정보 공개',0,65)
   }else text('미발견 생명체',0,0)
   text('←  →    기록 선택      Esc    닫기',0,170)
  }
 }
 ctx.restore()
}
