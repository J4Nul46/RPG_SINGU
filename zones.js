"use strict"
const settlements={
 plaza:{name:'중앙 경제 광장',code:'ORBIT  01',color:'#d6a371',at:[0,127],
  exits:[['cabin',-297,42,'hatch','탑승구'],['port',297,42,'hatch','연결문']],
  decor:[['goods',-303,-175],['market',309,-175],['market',-178,-109],['goods',186,-109],['clock',0,-83],['bench',-136,106],['bench',136,106],['light',-410,-120],['light',410,-120],['freight',-388,224],['goods',369,265],['market',-180,295],['market',180,152],['light',-74,244],['light',74,244]]},
 base:{name:'개인 개척지',code:'ASTER  04',color:'#b7c8ad',at:[-41,102],
  exits:[['cabin',...claim.pad,'ship','탑승']],
  decor:[...baseDecor]},
 cabin:{name:'개인 우주선',code:'LYRA  01',color:'#9fc8cc',at:[-112,160],
  exits:[['plaza',-112,85,'hatch','하선']],
  decor:[['helm',0,-114],['locker',balance.ship.lockerX,balance.ship.lockerY],['freight',-269,68],['freight',-241,143],['bunk',236,-60],['bench',222,94],['light',-107,-128],['light',107,-128]]},
 port:{name:'우주항',code:'DOCK  07',color:'#9abdd0',at:[-310,107],
  exits:[['plaza',-310,42,'hatch','연결문'],['field',232,20,'ship','셔틀']],
  decor:[['light',101,26],['light',362,26],['goods',-212,-106],['freight',-411,-107],['freight',-187,176],['tank',406,238],['bench',-31,255],['light',105,260],['light',359,260]]},
 field:{name:'공용 사냥터 · 개척 평원',code:'KEPLER  07',color:'#deba90',at:[-256,80],
  exits:[['port',-256,4,'ship','셔틀'],['mine',mineFace.x,mineFace.y,'adit','광산 입구']],decor:[['winch',375,-5],['rock',201,-11]]},
 mine:{name:'공용 광산 · 제1갱도',code:'SHAFT  B1',color:'#dbad73',at:[0,-64],
  exits:[['field',0,-131,'lift','승강기']],
  decor:[['light',-98,-110],['light',98,-110],['cart',-259,74],['cart',291,74],['freight',-366,-116],['light',-230,189],['light',230,189],['rock',-408,36],['rock',398,-113],['rock',425,247],['rock',-350,290],['rock',-194,-136],['rock',181,-122],['rock',111,277],['tank',-92,267]]}
}
// Bidirectional passages share one fixture type on both landings.
const passageNames={stairs:'계단',tunnel:'연결 터널',lift:'산업 승강기'}
for(const [i,floor] of shafts.entries()){
 const next=shafts[i+1],prev=shafts[i-1]
 const exits=prev?[[prev.key,0,-131,prev.link,passageNames[prev.link]]]:settlements.mine.exits.slice()
 if(next)exits.push([next.key,...floor.down,floor.link,passageNames[floor.link]])
 const decor=prev?[
  ['light',-96,-130],['light',96,-130],['light',-225,110],['light',224,110],
  ['cart',i%2?-258:263,74],['freight',i%2?300:-300,-120],
  ...floor.rocks.map(([x,y])=>['rock',x,y])
 ]:settlements.mine.decor
 settlements[floor.key]={name:'제'+floor.floor+'갱도 · '+floor.name,code:'SHAFT  B'+floor.floor,
 color:'#dbad73',at:[0,-56],exits,decor}
}
const fieldProps=props
// Individual geological assemblages. Reserve the transverse trail and landing pads.
for(let i=1;i<wild.regions.length;i++){
 const mid=hub(i),width=spanAt(i)
 const put=(type,d,y,w,h)=>{
  const x=Math.round(mid+d),b=Math.round(w*.54)
  if(crossing(x).dist<w+30||Math.abs(y-109)<b+18||Math.abs(d+230)<115&&i===4)return
  if(fieldProps.some(([,u,v,r])=>Math.hypot(x-u,y-v)<(w+r)*.81))return
  fieldProps.push([type,x,Math.round(y),w,b,h])
 }
 const count=[0,21,32,17,13,24,11][i]
 for(let j=0;j<count;j++){
  const f=hash(j,77+i),g=hash(j,29*i),side=j%2?1:-1
  const d=width*((j+f)/count-.5)*.91
  if(i===1)put('mesa',d,109+side*(74+g*53)+27*Math.sin(.009*d),29+Math.floor(32*f),Math.floor(65+76*g))
  if(i===2)put('basalt',d,109+side*(68+g*159),24+Math.floor(27*f),Math.floor(45+81*f))
  if(i===3)put('quartz',d,109+side*(62+g*181),23+Math.floor(40*g),Math.floor(60+105*f))
  if(i===4)put('glacier',d,side<0?-22+g*56:275+g*62,39+Math.floor(23*f),Math.floor(65+80*g))
  if(i===5){
   const theta=j*2.4,r=188+156*g
   put('ejecta',r*Math.cos(theta),109+r*Math.sin(theta),17+Math.floor(f*29),Math.floor(34+54*g))
  }
  if(i===6)put('inversion',d,109+side*(71+170*g),24+Math.floor(f*27),Math.floor(86+76*g))
 }
 if(i===4)for(const y of [166,208,250]){
  for(const side of [-1,1])fieldProps.push(['glacier',Math.round(mid)-230+side*66,y,39,26,99])
  fieldProps.push(['arch',Math.round(mid)-230,y+1,0,0,105])
 }
}
for(let i=0;i<wild.regions.length;i++)for(const side of [-1,1]){
 const site=basinSite(i,side)
 for(let j=0;j<28;j++){
  const x=Math.round(hub(i)+spanAt(i)*(hash(j+i*77,side)-.5))
  const y=Math.round(side<0?-280-hash(x,j)*(wild.north-330):449+hash(x,j)*(wild.south-500))
  const k=district(x,y),w=21+Math.floor(hash(x,y)*31)
  if(crossing(x).dist<w+32||Math.abs(y-outerTrail(x,side))<64||
    Math.abs(x-site.x)<125||fieldProps.some(([,a,b,r])=>Math.hypot(x-a,y-b)<r+w))continue
  fieldProps.push([['rock','mesa','basalt','quartz','glacier','ejecta','inversion'][k],x,y,w,Math.round(w*.55),Math.round(w*(k===3?3:2))])
 }
}

/** @returns {[string,number,number,number,number,number][]} */
function fixtures(id){
 const room=settlements[id]
 const all=id==='field'?fieldProps.slice():[]
 for(const [kind,x,y] of [...room.decor,...room.exits.map(([to,x,y,k])=>[k,x,y])]){
  const [w,b,h]=sizes[kind]
  all.push([kind,x,y,w,b,h])
 }
 if(id==='base')for(const v of estate.veins){
  if(!estate.buildings.some(b=>b.key==='rig'&&b.x===v.x&&b.y===v.y)){
   const type=depositType(v.ore),[w,d,h]=sizes[type]
   all.push([type,v.x,v.y,w,d,h])
  }
 }
 return all
}
function deckStrip(left,depth){
 if(zone==='cabin')return cabinStrip(left,depth)
 const c=surface(stripWidth,stripHeight)
 c.save();c.translate(-left,-stripTop)
 const accent=settlements[zone].color
 const fill=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 {
  fill(left,-200,64,50,'#243342')
  for(let y=-200;y< -150;y+=8)fill(left,y,64,2,'#394956')
  fill(left,-202,64,3,'#92a2a7');fill(left,-181,64,3,accent)
  if(left%192===0){
   fill(left,-320,21,167,'#1a2734');fill(left+2,-320,4,158,'#65737c')
   fill(left+12,-320,4,159,'#435365');fill(left+6,-220,5,16,accent)
  }
 }
 const data=c.createImageData(64,stripHeight),pixels=new Uint32Array(data.data.buffer)
 const metal=['#323e4b','#414e5b','#515f69','#5b6871','#65727a','#717e84','#899498'].map(packed)
 const paint=packed(accent)
 for(let i=0;i<64;i++){
  const x=left+i
  for(let y=-220;y<825;y++){
   const j=Math.floor(project(x,y)),end=Math.floor(project(x,y+1))
   if(end<=j)continue
   const u=(x+2048)%64,v=(y+2048)%64
   const n=hash(x,y)
   let color
   {
    const panel=hash(x>>6,y>>6)
    let l=2+Math.floor(panel*1.5+n*.64)
    if(!u||!v)l=0
    else if(u===1||v===1)l=5
    else if((u===4||u===60)&&(v===4||v===60))l=1
    if(y< -35&&y> -109&&v%8<2)l=1
    color=metal[l]
    const lane=Math.abs(x-(zone==='port'?232:0))
    if(Math.abs(lane-70)<2||Math.abs(y-206)<2&&u<43)color=paint
    if(zone==='port'&&Math.abs(Math.hypot(x-232,y-22)-121)<3)color=paint
    if(zone==='plaza'&&Math.abs(Math.hypot(x,y-66)-104)<3)color=paint
    if(Math.abs(x)>530||y>370)color=metal[u%9<3?0:1]
   }
   for(let v=j;v<end;v++){
    const idx=(v-stripTop)*64+i
    pixels[idx]=color;depth[idx]=y
   }
  }
 }
 const floor=surface(64,stripHeight)
 floor.putImageData(data,0,0);c.drawImage(floor.canvas,left,stripTop)
 for(const [type,x,y] of settlements[zone].decor){
  if(type==='light'&&Math.abs(left-x)<180)glow(c,x,project(x,y),112,'#9fc4ca35')
 }
 c.restore()
 return c
}
function facility(kind){
 if(['helm','locker','bunk'].includes(kind))return interiorFixture(kind)
 const c=surface(200,224)
 c.translate(100,180)
 const dark='#202c39',shade='#354554',grey='#647481',rimLight='#b9c5c1',cream='#e0d7bb',rust='#ba7551',amber='#ebbb72',blue='#9ed6da'
 const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
 function ellipse(x,y,w,h,col){
  for(let j=-h;j<=h;j++){
   const a=Math.round(w*Math.sqrt(1-(j/h)**2))
   box(x-a,y+j,a*2+1,1,col)
  }
 }
 function beam(x,y,u,v,col,w=1){
  const n=Math.max(Math.abs(u-x),Math.abs(v-y))
  for(let i=0;i<=n;i++)box(x+(u-x)*i/n,y+(v-y)*i/n,w,w,col)
 }
 function panel(x,y,w,h,col){
  box(x,y,w,h,dark);box(x+2,y+2,w-4,h-5,col)
  box(x+2,y+2,w-4,2,rimLight);box(x+2,y+4,2,h-7,grey)
  for(const a of [x+4,x+w-6])for(const b of [y+5,y+h-7])box(a,b,2,2,shade)
 }
 function label(str,y,col){
  c.fillStyle=col;c.textAlign='center';c.font='bold 13px monospace';c.fillText(str,0,y)
 }
 function slats(x,y,count){
  for(let i=0;i<count;i++){box(x+i*5,y,3,9,dark);box(x+i*5,y,1,9,grey)}
 }
 if(kind==='stairs'||kind==='tunnel'){
  const stair=kind==='stairs'
  if(!stair){
   for(let j=0;j<74;j++){
    const w=Math.min(60,30+j)
    box(-w,-82+j,w*2,2,shade)
    box(7-w,-82+j,w*2-14,1,grey)
    if(j>8)box(14-w,-82+j,w*2-28,1,'#172333')
   }
   for(const side of [-1,1]){
    panel(side*50-7,-56,14,62,shade)
    box(side*50-2,-42,4,21,amber)
    beam(side*14,-26,side*31,12,rimLight,2)
   }
   panel(-29,-84,58,19,dark);label('TUNNEL',-70,cream)
  }else{
   for(let j=0;j<10;j++){
    const w=28+j*2
    box(-w,-47+j*7,w*2,8,shade)
    box(-w,-47+j*7,w*2,3,grey)
    box(-w,-44+j*7,w*2,1,rimLight)
    if(j%3===0)for(const side of [-1,1])box(side*w-2,-67+j*7,4,24,dark)
   }
   for(const side of [-1,1]){
    beam(side*28,-67,side*46,-4,dark,4)
    beam(side*28,-67,side*46,-4,amber,2)
   }
  }
 }else if(['iron','copper','silica'].includes(kind)){
  const tones={
   iron:['#563e3a','#865747','#b67d5c','#dfa682'],
   copper:['#304949','#466d68','#669a8c','#99c3ac'],
   silica:['#485467','#697f91','#9faeb7','#d7d9ce']
  }[kind]
  for(let i=0;i<24;i++){
   const x=Math.round(hash(i,4)*78-39),y=Math.round(hash(i,5)*20-9)
   ellipse(x,y,4+i%6,2+i%4,shale[1+i%4])
  }
  for(let i=0;i<13;i++){
   const x=Math.round(i*5-31+hash(i,6)*6),y=Math.round(4*Math.sin(i*1.2))
   const h=6+Math.floor(hash(i,7)*15)
   for(let j=0;j<h;j++){
    const w=Math.min(6,1+Math.floor(j*.8)),u=x+Math.round((h-j)*.22)
    box(u-w,y+j-h,w*2,1,tones[j<3?3:1])
    box(u,y+j-h,w,1,tones[j<4?2:0])
    if(j<h-3)box(u-w+1,y+j-h,2,1,tones[2])
   }
  }
 }else if(kind==='market'||kind==='goods'){
  const warm=kind==='market',tone=warm?rust:'#527c83'
  panel(-61,-65,122,75,shade)
  for(let i=-52;i<48;i+=18){
   box(i,-53,16,31,dark)
   for(let j=0;j<3;j++){
    box(i,-32-j*9,16,1,grey)
    for(let k=0;k<3;k++)box(i+2+k*5,-38-j*9,3,5,[cream,tone,grey,amber][Math.floor(hash(i+k,j)*4)])
   }
  }
  for(let j=0;j<22;j++)box(-50-j,-90+j,100+2*j,1,j%6===0?grey:tone)
  for(let i=-70;i<70;i+=10){
   box(i,-68,10,10,i%20?tone:cream);box(i,-58,10,2,shade)
  }
  panel(-35,-89,70,21,dark);label(warm?'CARGO':'SUPPLY',-74,cream)
  panel(-64,-21,128,35,tone);box(-65,-22,130,5,cream)
  slats(-51,-10,6);slats(23,-10,6)
  panel(-16,-31,32,19,shade);box(-11,-26,20,6,blue)
  for(const x of [-57,52])box(x,-56,4,29,amber)
  // Attendant behind the sales counter.
  ellipse(-26,-36,9,7,dark);ellipse(-26,-35,8,7,warm?'#8f6253':'#bf9072')
  ellipse(-26,-40,9,5,warm?'#3f3940':'#53453e')
  box(-31,-35,2,2,dark);box(-24,-35,2,2,dark)
  ellipse(-26,-24,11,6,shade);box(-32,-28,11,4,tone)
  box(-40,-24,28,3,cream);box(-37,-26,6,3,'#b0886b')
 }else if(kind==='portal'||kind==='clock'){
  const gate=kind==='portal',r=gate?45:25
  ellipse(0,1,r+6,15,dark);ellipse(0,-4,r+4,13,grey);ellipse(0,-5,r,10,shade)
  if(!gate){panel(-12,-105,24,104,grey);slats(-7,-24,3)}
  const y=gate?-53:-103
  for(const [d,col] of [[0,dark],[3,rimLight],[6,grey],[10,dark],[12,blue],[14,shade]]){
   ellipse(0,y,r-Number(d),r-Number(d)+5,col)
  }
  if(gate){
   for(let j=-32;j<=32;j+=3){
    const w=Math.floor(Math.sqrt(1024-j*j)*.87)
    box(-w,y+j,2*w,1,'#71979e')
   }
   for(const s of [-1,1])panel(36*s-8,-36,16,40,shade)
  }else{
   beam(0,y,0,y-12,cream,2);beam(0,y,9,y+5,amber,2)
   for(let a=0;a<12;a++)box(Math.cos(a*.524)*16,y+Math.sin(a*.524)*17,2,2,cream)
  }
 }else if(kind==='adit'){
  // Recessed cut, with ragged shale returns on both sides of the steel lining.
  for(let i=-95;i<=95;i++){
   const u=Math.abs(i),cap=-80+Math.floor(noise(i,7,9)*7)
   const end=8+Math.floor(noise(i,5,8)*9)
   for(let v=cap;v<end;v++){
    if(u>60+(v-cap)*.24+noise(i,v,10)*14)continue
    const band=Math.floor((v+100+noise(i,v,18)*6)%13)
    const l=Math.floor(1+noise(i,v*.28,6)*3+hash(i,v)+(band<2?-1:0))
    box(i,v,1,1,v<cap+2?shale[6]:shale[l])
   }
  }
  for(let j=0;j<76;j++){
   const r=Math.min(56,39+j)
   box(-r,j-72,2*r,1,dark)
   if(j>4)box(-r+6,j-72,2*r-12,1,shade)
   if(j>8)box(-r+11,j-72,2*r-22,1,'#121f29')
  }
  for(const side of [-1,1]){
   const x=side*47
   panel(x-7,-57,14,63,grey)
   beam(x-2,-57,side*34-2,-70,rimLight,4)
   panel(side*19-19,-54,38,58,shade)
   box(side*19-12,-46,24,9,dark)
   for(let j=0;j<5;j++)box(side*19-12,-31+j*6,24,2,grey)
   for(let j=0;j<4;j++)beam(x-4,-19+j*6,x+3,-15+j*6,rust,2)
   for(let k=0;k<2;k++){
    const pipe=side*(64+9*k)
    beam(pipe,-45,pipe,4,dark,6)
    beam(pipe+1,-45,pipe+1,3,k?grey:rust,3)
    beam(pipe,-44,side*51,-44,shade,5)
    for(let j=0;j<3;j++)box(pipe-1,-35+j*15,8,3,grey)
   }
   box(x-3,-51,6,14,amber);box(x-2,-49,3,10,cream)
   glow(c,x,-44,20,'#efb0646b')
  }
  panel(-36,-74,72,18,dark);label('LIFT  B1',-60,amber)
  for(let j=0;j<5;j++){
   box(-38-j*2,3+j*4,76+j*4,4,shade)
   box(-38-j*2,3+j*4,76+j*4,1,grey)
   for(const s of [-1,1])box(s*21,3+j*4,3,4,rimLight)
  }
 }else if(kind==='winch'){
  panel(-22,-12,44,18,shade)
  for(let i=-14;i<15;i++)ellipse(i,-19,5,11,i%4===0?grey:dark)
  for(const x of [-16,16]){
   ellipse(x,-18,8,13,rust);ellipse(x,-18,5,9,shade);ellipse(x,-18,3,4,grey)
  }
  for(let i=0;i<29;i++)box(i-15,Math.floor(hash(i,2)*10)-6,2,1,rust)
  beam(-14,-16,-37,0,dark,2)
 }else if(kind==='lift'||kind==='hatch'){
  const lift=kind==='lift'
  panel(-60,-92,120,103,grey);panel(-42,-84,84,93,dark)
  for(const s of [-1,1]){
   panel(s*18-17,-74,34,76,shade)
   box(s*18-11,-65,22,15,dark);box(s*18-10,-63,20,9,'#52737b')
   for(let j=0;j<5;j++)box(s*18-12,-38+j*6,24,2,grey)
   panel(s*53-9,-96,18,107,shade)
   box(s*53-3,-80,6,37,lift?amber:blue)
   if(lift)for(let j=0;j<8;j++)beam(s*53-6,-41+j*6,s*53+4,-36+j*6,rust,2)
  }
  if(lift)for(let i=-50;i<55;i+=20)beam(i,-95,i+10,-120,grey,4)
  panel(-55,-111,110,23,dark);label(lift?'LIFT  B1':'AIRLOCK',-95,lift?amber:blue)
  for(let j=0;j<4;j++){box(-43-j*3,4+j*5,86+j*6,5,shade);box(-43-j*3,4+j*5,86+j*6,1,rimLight)}
 }else if(kind==='ship'){
  for(const s of [-1,1]){
   beam(15*s,-46,66*s,5,dark,7)
   panel(58*s-13,3,26,9,grey)
   for(let j=0;j<43;j++){
    const w=32+j*1.25
    box(s===1?0:-w,-66+j,w,2,j<4?dark:j%11===0?shade:j>35?rust:grey)
   }
   const x=54*s
   panel(x-14,-85,28,69,shade);ellipse(x,-82,13,8,rimLight)
   for(let j=-12;j<=12;j++)box(x+j,-82,1,51,j< -8?rimLight:j<2?grey:shade)
   box(x-12,-55,25,6,rust);ellipse(x,-28,14,12,dark);ellipse(x,-28,10,8,grey);ellipse(x,-28,7,5,'#507786')
  }
  for(let j=0;j<114;j++){
   const w=Math.round(32*Math.sqrt(1-((j-59)/60)**2))
   box(-w-2,-103+j,2*w+4,2,dark)
   box(-w,-103+j,w*2,1,j>96?grey:rimLight)
   box(0,-103+j,w,1,'#87969e')
   if(j%16===0)box(-w,-103+j,w*2,1,grey)
  }
  ellipse(0,-59,26,22,shade);ellipse(0,-60,23,19,'#315066')
  ellipse(-5,-65,16,9,'#648c99');box(-13,-71,16,2,blue)
  beam(0,-80,0,-40,shade,3)
  panel(-14,-25,28,30,shade);slats(-9,-15,4)
  for(let j=0;j<6;j++)box(-14-j,6+j*4,28+j*2,3,grey)
 }else if(kind==='light'){
  ellipse(0,1,11,5,dark);box(-4,-73,8,75,shade);box(-3,-69,2,67,rimLight)
  panel(-10,-81,20,23,shade);box(-6,-76,12,13,amber);box(-4,-75,6,11,cream)
  glow(c,0,-68,30,'#ffca7977')
 }else if(kind==='array'){
  panel(-8,-51,16,53,grey)
  for(let i=-3;i<3;i++)for(let j=0;j<4;j++){
   box(i*22,-78+j*13,22,13,rimLight);box(i*22+1,-77+j*13,20,11,'#314968')
   for(let k=1;k<5;k++)box(i*22+k*4,-77+j*13,1,11,'#4a6483')
  }
 }else if(kind==='tank'){
  for(let j=0;j<76;j++)ellipse(0,-j,31,13,j%27<5?shade:grey)
  ellipse(0,-76,31,13,rimLight);ellipse(0,-78,19,8,shade);ellipse(0,-80,13,6,grey)
  box(-22,-66,6,63,'#95a2a5');box(-28,-40,56,8,rust);slats(-9,-24,4)
 }else if(kind==='bench'){
  for(const x of [-31,25])box(x,-13,7,24,dark)
  for(let j=0;j<5;j++)box(-39,-27+j*5,78,4,j<3?'#976e57':'#b0886b')
  box(-40,-2,80,4,shade)
 }else if(kind==='cart'){
  for(const x of [-24,24]){ellipse(x,1,9,9,dark);ellipse(x,1,5,5,grey)}
  panel(-36,-33,72,33,rust);ellipse(0,-32,35,8,shade)
  for(let i=0;i<22;i++)ellipse(Math.round(hash(i,8)*50-25),-34-Math.round(hash(i,3)*6),6,4,shale[i%5])
  slats(-13,-19,6)
 }else{
  for(const [x,y] of [[-38,-28],[1,-28],[-17,-58]]){
   panel(x,y,39,34,rust);box(x+7,y+8,25,17,shade);slats(x+10,y+13,4)
  }
 }
 return c.canvas
}


