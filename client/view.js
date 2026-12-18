const offlineTime=now
function mouse(e){
 let x=e.clientX*W/innerWidth-X,y=(e.clientY*H/innerHeight-Y)*Math.SQRT2
 Object.assign(plan,{x:e.clientX*W/innerWidth,y:e.clientY*H/innerHeight,X,Y,shift:e.shiftKey,dir})
 const top=y
 for(let i=0;i<5;i++)y=top+height(x,y)
 const step=placing==='belt'?beltPitch:designs.get(placing)?.snap||1
 aim={x:Math.round(x/step)*step,y:Math.round(y/step)*step}
 if(placing==='rig'){const v=estate.veins.find(v=>Math.hypot(v.x-x,v.y-y)<34);if(v)aim={x:v.x,y:v.y}}
}
screenCanvas.onmousemove=e=>{if(selfPlayer)mouse(e)}
screenCanvas.onclick=e=>{
 if(!selfPlayer)return
 mouse(e)
 if(zone==='base'){
  if(placing==='belt'&&!movingId){
   const cell=beltPoint()
   if(e.detail===2){send('route',draftRoute().req);anchors=[]}
   else anchors.push(cell)
  }else if(placing==='pick'){
   const b=estate.buildings.find(b=>covers(b,aim.x,aim.y,0))
   if(b){movingId=b.id;placing=b.key;dir=b.dir}
  }
  else if(placing==='remove')send('remove',{id:estate.buildings.find(b=>covers(b,aim.x,aim.y,0))?.id})
  else if(placing){send(movingId?'relocate':'build',{key:placing,id:movingId||undefined,dir,...aim});if(movingId){movingId=0;placing='pick'}}
  else if(!screen)send('digStart',{...aim,layer:digLayer})
 }else if(inMine()){
  const v=area.veins?.find(v=>Math.hypot(v.x-aim.x,v.y-aim.y)<40)
  if(v)send('mine',{index:v.index})
 }else if(zone==='field')send('attack',{weapon})
}
function interact(){
 if(zone==='plaza'&&stallList.length&&dist({x:44,y:220})<frontier.reach){menu('market');send('orders');return}
 if(gate())return send('gate')
 if(zone==='cabin'){
  if(dist({x:0,y:-114})<balance.ship.reach){if(confirm(vessel.dock==='plaza'?'개척지로 출항합니까?':'광장으로 귀항합니까?'))send('fly');return}
  if(dist({x:balance.ship.lockerX,y:balance.ship.lockerY})<balance.ship.reach)return menu('bag')
 }
 npc=resident()
 if(npc){send('talk',{npc:npc.id});menu('npc')}
 else if(inMine())send('mine',{index:closest(area.veins||[])?.index})
}
addEventListener('blur',()=>keys.clear())
addEventListener('keyup',e=>keys.delete(e.code))
addEventListener('keydown',e=>{
 if(!selfPlayer||e.repeat)return
 const k=e.code
 if(!chat.hidden){
  if(k==='Enter'||k==='Escape'){
   const line=chat.value.trim(),whisper=line.match(/^\/w (\S+) (.*)$/)
   if(k==='Enter'&&line)send('chat',{text:whisper?.[2]||line,to:whisper?.[1]})
   chat.value='';chat.hidden=true;chat.blur()
  }
  return
 }
 if(k==='Escape'){menu('');return}
 if(k==='Enter'){
  e.preventDefault()
  if(placing==='belt'&&anchors.length){send('route',draftRoute().req);anchors=[]}
  else if(!screen){keys.clear();chat.hidden=false;chat.focus()}
  return
 }
 if(k==='KeyJ'||k==='KeyI'){const id=k==='KeyJ'?'journal':'bag';menu(screen===id?'':id);return}
 if(zone==='base'&&k==='KeyB'){menu(screen==='build'?'':'build');return}
 if(placing&&k==='KeyR'){dir=(dir+1)%4;plan.dir=dir;return}
 if(placing&&e.ctrlKey&&k==='KeyZ'){anchors.pop();return}
 if(screen)return
 if(k==='KeyE')interact()
 if(k==='KeyF'&&zone==='base'){
  const b=closest(estate.buildings)
  if(b&&dist(b)<=plant.reach){selected=b.id;menu('plant')}else notify('설비로 접근하세요')
 }
 if(k==='Space'&&zone==='field'){send('attack',{weapon});e.preventDefault()}
 if(k==='KeyQ'){weapon=1-weapon;notify(wild.weapons[weapon].name)}
 keys.add(k)
})
setInterval(()=>{
 const a=selfPlayer
 if(!a||!sessionKey)return
 const held=(x,y)=>Number(keys.has(x)||keys.has(y))
 const dx=held('KeyD','ArrowRight')-held('KeyA','ArrowLeft'),dy=held('KeyS','ArrowDown')-held('KeyW','ArrowUp')
 if(dx||dy){send('move',{dx,dy});lastMove=now()}
 const job=a.job||estate.dig
 if(job&&now()>=job.start+job.ms&&now()>refreshAt){send(a.job?'mine':'digFinish');refreshAt=now()+900}
 else if(now()>refreshAt&&zone==='base'&&estate.buildings.length){send('settle');refreshAt=now()+4000}
},100)
setInterval(()=>{if(selfPlayer)send('ping')},9000)
function label(s,x,y,col=white){
 ctx.font='bold 13px Malgun Gothic';ctx.textAlign='center';ctx.fillStyle='#101c29de'
 const w=ctx.measureText(s).width+12
 ctx.fillRect(x-w/2,y-16,w,21);ctx.fillStyle=col;ctx.fillText(s,x,y)
}
function actor(a,t){
 const x=Math.round(a.px??a.x),y=Math.round(project(x,a.py??a.y))
 if(x+X< -90||x+X>W+90||y+Y<0||y+Y>H+110)return
 const skin=skins[a.look]??=pilotFrames(fallbackPilot,tones[a.look])
 const pose=skin[a.dir]||skin[7],active=now()-a.walk<220
 const img=active?pose.walk[Math.floor(t/75)%8]:pose.idle[Math.floor(t/850)%2]
 shadow(ctx,x,y,12,img)
 ctx.drawImage(img,x-100,y-180)
 if(a.job||a.working||now()-a.action<250){
  ctx.fillStyle=gold;ctx.fillRect(x+8,y-20+Math.round(Math.sin(t/60)*5),18,3)
 }
 foreground(x,y,a.y,height(x,a.y))
 label((a.life?.title||a.title||'')+' '+a.nick,x,y-57)
}
function draw(t){
 requestAnimationFrame(draw)
 const a=selfPlayer
 ctx.drawImage(sky,0,0,W,H)
 if(!a||a.ship.arrive>now()){
  const flying=!!a
  ctx.drawImage(moon,Math.floor(W*.7-190+35*Math.sin(t/13000)),Math.floor(H*.4-160+12*Math.cos(t/18000)))
  ctx.fillStyle='#a0bdce'
  for(let i=0;i<120;i++)ctx.fillRect(W-Math.round((hash(i,1)*W+t*(flying?.38:.002)*(1+i%3))%W),Math.floor(hash(i,2)*H),flying?21:2,1)
  if(flying){ctx.drawImage(facility('ship'),W/2-100,H/2-100);label('LYRA 01   ·   항행 중',W/2,H*.75)}
  return
 }
 cx+=(a.x-cx)*.25;cy+=(project(a.x,a.y)-cy)*.25
 X=Math.round(W/2-clamp(cx,-Math.max(0,1023-W/2),Math.max(0,rightLimit()-1-W/2)))
 Y=Math.round(zone==='field'?H*.56-cy:Math.max(H-501,H*.7-cy))
 if(outdoors())mountains.forEach((img,i)=>ctx.drawImage(img,Math.round(W/2-1050-Math.sin(cx/850)*300*(.23+i*.2)),Math.round(H*.7-340+i*31-cy*(.3+i*.22))))
 ctx.save();ctx.translate(X,Y)
 ground(X,Y)
 if(zone==='base'){
  for(const b of estate.buildings){
   const y=Math.round(project(b.x,b.y))
   if(b.x+X<-100||b.x+X>W+100||y+Y<-40||y+Y>H+150)continue
   if(conveyor(b.key))drawTransport(b,y)
   if(['rig','bore','kiln','mill','assembly','gen'].includes(b.key)){
    ctx.fillStyle=b.rate?'#8ebbac':'#b78361'
    ctx.fillRect(b.x-4,y-22,8,3)
    if(b.rate&&b.status==='생산 중'){
     ctx.fillStyle=b.key==='kiln'?'#ec9c53':'#b9cdd1'
     ctx.fillRect(b.x-3,y-18+Math.floor(Math.sin(t/150)*3),6,4)
    }
   }
  }
  if(screen==='build')for(const b of estate.buildings)for(const q of portsOf(b)){
   ctx.fillStyle=q.input?'#66acdb':'#e49957';ctx.fillRect(q.x-3,Math.round(project(q.x,q.y))-6,7,7)
  }
  if(placing&&aim&&designs.has(placing)){
   ctx.globalAlpha=.65
   for(const v of placing==='belt'&&!movingId?draftRoute().tiles:[{...aim,id:movingId||undefined,key:placing,dir}]){
    const y=Math.round(project(v.x,v.y))
    if(v.invalid||siteError(estate,a,v)){ctx.fillStyle='#e55244';ctx.fillRect(v.x-10,y-9,20,14)}
    else ctx.drawImage(buildingImage(v),v.x-100,y-180)
   }
   ctx.globalAlpha=1
  }
 }
 if(zone==='plaza'&&stallList.length){
  const v=stallList[Math.floor(t/3000)%stallList.length],y=project(44,220)
  ctx.drawImage(sharedProps.get('market')??facility('market'),-56,y-180)
  label(productName(v.item)+' ×'+v.count+' · '+v.price+' CR',44,y-100,gold)
 }
 for(const v of area.veins||[]){
  const y=Math.round(project(v.x,v.y))
  ctx.drawImage(veinImage(v.left?v.id:-1),v.x-30,y-40)
  if(dist(v)<110)label(minerals[v.id].name+' '+v.left,v.x,y-43)
 }
 for(const m of area.mobs||[]){
  if(!m.hp)continue
  const y=project(m.x,m.y)
  ctx.drawImage(specimen(m.id,Math.floor(t/160)%4,false,district(m.x,m.y)),m.x-48,y-66)
  label(wild.species[m.id].name+' '+m.hp,m.x,y-62)
 }
 for(const n of frontier.npcs){
  if(n.zone!==zone||Math.abs(n.x+X-W/2)>W/2+75)continue
  const v=npcPos(n,now()),y=Math.round(project(v.x,v.y))
  ctx.drawImage(face(n,v.frame,screen==='npc'&&npc===n&&t%400<200),v.x-18,y-48)
  const qs=frontier.quests.filter(q=>q.npc===n.id&&available(a.life,q,now()))
  const done=qs.some(q=>a.life.active[q.id]&&objectives(a.life,q,estate.stock).every(o=>o.have>=o.need))
  label((done?'✓ ':qs.some(q=>!a.life.active[q.id])?'! ':'')+n.role,v.x,y-58,done?ice:gold)
 }
 for(const [id,v] of others){
  if(Date.now()-v.stamp>12500||v.zone!==zone){others.delete(id);continue}
  v.px+=(v.x-v.px)*.2;v.py+=(v.y-v.py)*.2
 }
 for(const v of [a,...others.values()].sort((x,y)=>x.y-y.y))actor(v,t)
 ctx.restore()
 const n=resident(),g=gate(),job=a.job||estate.dig
 const hint=!a.hp?'구조 대기':job?'채굴 '+Math.min(100,Math.floor((now()-job.start)*100/job.ms))+'%':g?'E  '+g[4]:n?'E  '+n.name:zone==='cabin'?'E 조종실 · 화물칸':zone==='field'?'Space 공격 · Q 무기':zone==='base'?'B 건설 · F 설비 · 클릭 굴착':inMine()?'E 채굴':'WASD 이동'
 label(hint+'　 I 가방　J 의뢰　Enter 대화',W/2,H-38)
 const q=frontier.quests[track??a.life.track]
 if(q&&a.life.active[q.id])label(q.title+'  '+goals(q),W/2,74,gold)
 if(a.life.startGame){
  ctx.fillStyle=ice;ctx.fillRect(W/2-frontier.window*150,H/2,300*frontier.window,5)
  ctx.fillStyle=gold;ctx.fillRect(W/2+150*Math.cos((now()-a.life.startGame)*2*Math.PI/frontier.gameMs),H/2-9,5,22)
 }
 if(t-fade<400){ctx.fillStyle='rgba(12,20,33,'+(1-(t-fade)/400)+')';ctx.fillRect(0,0,W,H)}
}
start();requestAnimationFrame(draw)
