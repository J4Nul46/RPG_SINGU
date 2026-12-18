"use strict";
const ink='#171a31',steel='#48526a',white='#ffedcc',gold='#f58938',ice='#65ffff'
const [suitInk,suitWhite,suitGold,suitIce]=[ink,white,gold,ice]
function sprite(type,w,h,dx=0,dy=1,frame=-1){
 const c=surface(200,224)
 const [ink,white,gold,ice]=type==='pilot'?[suitInk,suitWhite,suitGold,suitIce]:['#27333e','#d3cfc1','#b48052','#97b8bd']
 c.translate(100,180)
 function box(x,y,a,b,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),a,b)}
 function oval(x,y,a,b,col){
 for(let j=-b;j<=b;j++){
 const d=Math.round(a*Math.sqrt(1-(j/b)**2))
 box(x-d,y+j,2*d+1,1,col)
 }
 }
 function line(x,y,u,v,col,size=1){
 const n=Math.max(Math.abs(x-u),Math.abs(y-v))
 for(let i=0;i<=n;i++)box(x+(u-x)*i/n,y+(v-y)*i/n,size,size,col)
 }
 function beacon(x,y){
 if(type==='relay')glow(c,x,y,14,'#a6d9de62')
 box(x-2,y-3,5,6,'#b3d1d3');box(x-1,y-2,2,4,'white')
 }
 if(type==='rock'){
 for(const [a,b,s] of [[-.55,1,.48],[.46,3,.71],[-.1,8,1],[.54,12,.32],[-.68,12,.34]]){
 const slope=rand()*.45-.3
 for(let j=0;j<h*s;j++){
 const t=j/(h*s),radius=w*.67*s*Math.min(1,.46+t*1.4,1.8-t)
 for(let i=-radius;i<radius;i++){
 const f=i/radius,q=f+t*.26+noise(i,j,8)*.15
 let l=t<.18-.11*f?7:q<-.56?5:q<.12?4:q<.44?2:1
 l+=noise(i,j,5)*1.4+rand()*.8-1
 if((j+Math.round(i*.26))%13===0)l--
 box(w*a+i+slope*j,b+j-h*s+Math.abs(f)*(-6)+i*.16,2,2,shale[clamp(Math.round(l),0,8)])
 }
 }
 }
 }else if(type==='mast'){
 for(const s of [-1,1])line(0,-25,10*s,3,ink,3)
 box(-4,-78,8,80,ink);box(-3,-72,3,69,white)
 for(let i=0;i<4;i++)box(-4,-21-i*12,8,5,gold)
 box(-7,-75,14,15,steel);box(-6,-74,12,8,ice);box(-1,-91,2,18,ink);beacon(0,-88)
 }else if(type==='relay'){
 function drum(y,r,b,h,colors){
 for(let j=0;j<=h;j++)oval(0,y-j,r,b,ink)
 for(let i=1-r;i<r;i++){
 const j=Math.round(b*Math.sqrt(1-(i/r)**2))
 box(i,y+j-h,1,h,colors[Math.floor((i+r)*colors.length/(2*r))])
 if(i%17===0)box(i,y+j-h,1,h,'#10162899')
 }
 oval(0,y-h,r,b,ink);oval(-1,y-h-1,r-2,b-2,colors[1])
 }
 const panels=['#a9957c',white,'#b7b2a8','#9a9b98','#737e86',steel,'#36414a']
 drum(0,61,29,12,[steel,ink,steel,ink])
 drum(-11,56,27,55,panels)
 drum(-40,57,28,15,[ink,'#526f79','#445f6b','#374c59',ink])
 for(let x=-50;x<54;x+=9)box(x,-52+Math.round(28*Math.sqrt(1-(x/57)**2)),6,3,ice)
 drum(-56,60,30,6,[gold,white,gold,'#795b47'])
 drum(-65,42,19,7,panels)
 for(let i=-4;i<=4;i++)box(-34,-73+i*2,14,1,steel)
 for(const x of [-45,32]){
 box(x,-20,12,34,ink);box(x+1,-19,7,31,steel);box(x+1,-17,3,27,white);box(x,-8,10,6,gold)
 }
 box(-22,-28,38,53,ink);box(-19,-25,32,47,steel);box(-16,-21,26,42,ink)
 for(let j=0;j<9;j++)box(-15,-18+j*4,24,3,'#34364a')
 box(-13,-25,20,2,ice)
 for(let i=0;i<5;i++){box(-20-i,20+i*4,35+i*2,4,ink);box(-20-i,20+i*4,35+i*2,1,'#b7978d')}
 for(const x of [24,29]){box(x,-147,2,66,ink);box(x,-118,2,14,white)}
 beacon(25,-148)
 box(-9,-113,13,40,ink);box(-7,-110,5,34,steel)
 c.save();c.translate(-8,-116);c.rotate(.53)
 oval(0,3,32,15,ink);oval(0,1,31,15,'#928474');oval(0,-4,35,12,white);oval(0,-5,31,9,steel)
 for(const x of [-25,0,25])line(x,-3,0,-32,ink,2)
 box(-4,-36,9,7,gold);c.restore()
 beacon(-25,-15)
 }else{
 // Draw the far limbs first. Positive local X faces right.
 if(dx<0)c.scale(-1,1)
 const side=dy===0, diagonal=dx!==0&&!side, back=dy<0
 const downhill=diagonal&&!back, near=downhill?-1:1
 const walking=frame>=0, phase=frame*Math.PI/4
 const swing=walking?Math.sin(phase):0
 const rise=walking?Math.round(2*Math.cos(phase)**2):Number(frame===-2)
 const forward=side?1:diagonal?Math.SQRT1_2:0
 // Heel strike, compression, passing and toe-off in profile.
 const stepX=[9,5,0,-5,-9,-6,1,7]
 const stepLift=[0,0,0,0,1,5,6,3]
 const depth=dy*(diagonal?.5:Math.SQRT1_2)
 const seam='#46515d',boot='#4c5962',slate='#778693',fold='#a5afb0',cloth='#d4d6ce',sun='#f4ecda',trim='#bd8668'
 function sleeve(x,y,u,v,r,far){
  const steps=Math.max(1,Math.abs(u-x),Math.abs(v-y))
  for(let j=0;j<=steps;j++){
   const a=Math.round(x+(u-x)*j/steps),b=Math.round(y+(v-y)*j/steps)
   oval(a,b,r,r,seam)
  }
  for(let j=0;j<=steps;j++){
   const a=Math.round(x+(u-x)*j/steps),b=Math.round(y+(v-y)*j/steps)
   oval(a,b,r-1,r-1,far?slate:fold)
   oval(a-1,b-1,r-2,r-2,far?fold:cloth)
  }
 }
 function leg(s){
  const a=s*swing, lift=walking?Math.max(0,s*Math.cos(phase)):0
  const x=s*(side?1:diagonal?4:5)
  const beat=(frame+6+(s<0?4:0))%8
  const foot=side&&walking?stepX[beat]:x+Math.round(8*a*forward)
  const ground=side&&walking?s-stepLift[beat]:Math.round(8*a*depth-4*lift+(dx?near*s*2:0))
  const knee=side&&walking?[6,5,2,-1,-3,1,6,8][beat]:x+Math.round(forward*(4*a+3*lift))
  const ky=-9+Math.round(ground*.45)
  const far=!!dx&&s!==near
  sleeve(x,-16-rise,knee,ky,4,far)
  sleeve(knee,ky,foot,ground-4,3,far)
  oval(knee,ky,3,2,far?slate:fold)
  box(knee-2,ky-2,4,1,far?fold:cloth)
  oval(foot+(dx?1:0),ground-3,4,3,boot)
  box(foot-3,ground-1,dx?9:7,2,seam)
  oval(foot+(dx?2:0),ground-3,3,1,slate)
  box(foot-2,ground-5,4,1,fold)
 }
 function arm(s){
  const x=s*(side?2:diagonal?8:9),y=-26-rise+(dx?near*s:0)
  const a=-s*swing
  const hand=x+Math.round(forward*((side?11:8)*a+1))
  const hy=y+10+Math.round(5*a*depth-(side?4:2)*Math.abs(a))
  const elbow=x+Math.round(forward*(4*a-1))
  const far=!!dx&&s!==near
  sleeve(x,y,elbow,y+5,4,far)
  sleeve(elbow,y+5,hand,hy,3,far)
  oval(x,y-1,3,3,far?fold:cloth)
  box(x-2,y-3,4,1,far?fold:sun)
  box(x-3,y,6,2,trim)
  oval(hand,hy+1,3,3,boot)
  oval(hand-1,hy,2,1,slate)
 }
 leg(-near);leg(near)
 if(dx)arm(-near)
 c.save();c.translate(0,-rise)
 const chest=side?6:9
 if(dx){
  oval(-8,-23,5,8,boot)
  oval(-9,-24,3,6,slate)
  box(-11,-27,4,2,fold)
 }
 oval(0,-21,chest,9,seam)
 oval(0,-22,chest-1,8,fold)
 oval(-1,-23,chest-2,7,cloth)
 oval(0,-16,chest-2,2,boot)
 box(-chest+3,-18,chest+3,1,slate)
 if(back){
  const pack=diagonal?-3:0
  oval(pack,-22,6,7,slate)
  oval(pack-1,-23,5,5,fold)
  box(pack-4,-23,8,2,boot);box(pack-3,-23,3,1,'#bbd4cf')
 }else{
  const mid=side?4:diagonal?3:0
  box(mid,-24,1,7,slate)
  if(!side){box(mid-5,-23,4,2,trim);box(mid-5,-24,3,1,sun)}
 }
 oval(0,-29,9,3,boot)
 oval(0,-30,9,3,trim)
 if(!dx)arm(-1)
 arm(near)
 // Rounded shell with a shaded lower rim and a wraparound smoked visor.
 const hx=walking&&dx?1:0
 c.translate(hx,0)
 oval(0,-38,12,11,seam)
 oval(0,-38,11,10,fold)
 oval(-1,-40,10,8,cloth)
 oval(-3,-43,7,4,sun)
 if(!back||diagonal){
  const vx=side?8:back?10:diagonal?4:0
  const vy=back?-39:side?-38:-36
  const rx=side?6:back?3:diagonal?9:10
  oval(vx,vy,rx,7,'#526775')
  oval(vx,vy,rx-1,6,'#263f50')
  oval(vx,vy-2,rx-1,4,'#425e6c')
  oval(vx,vy-3,rx-2,2,'#6d9299')
  if(!back){
   box(vx-rx+4,vy-5,rx-3,1,'#c2d8d2')
   box(vx-rx+3,vy-4,2,2,'#e5ede0')
   box(vx+rx-4,vy+2,2,1,'#799ba0')
  }
 }
 if(back){
  const mid=diagonal?-3:0
  box(mid-4,-37,9,2,slate)
  box(mid-2,-37,5,1,fold)
 }
 if(dx){
  const ear=back?5:side?-4:-7
  oval(ear,-36,4,4,slate)
  oval(ear-1,-37,3,3,cloth)
  oval(ear-1,-37,2,2,fold)
  box(ear-2,-38,2,1,sun)
 }
 c.restore()
 }
 return c.canvas
}
const suitPalette={'#':ink,w:white,s:steel,o:gold,b:'#baa998',c:ice,v:'#11405c',t:'#18889c',h:'#ffffff'}
function defaultPilot(){
 try{
  const idle=sprite('pilot',0,0,0,1,-1)
  if(idle?.width&&idle.height)return idle
 }catch{}
 const c=surface(200,224)
 for(const [y,row] of [
  '   #####   ','  #wwwww#  ',' #wooooow# ',' #vcccctv# ',' #vvvvvvv# ',
  '  #bbbbb#  ',' #wwwwwww# ',' #ow###wo# ',' #bw#c#wb# ',' ##sssss## ',
  '  #ww#ww#  ','  #ss#ss#  ','  ### ###  '
 ].entries()){
  for(let x=0;x<row.length;x++)if(row[x]!==' '){
   c.fillStyle=suitPalette[row[x]]
   c.fillRect(84+x*3,128+y*4,3,4)
  }
 }
 return c.canvas
}
function pilotFrames(fallback){
 return Array.from({length:9},(_,id)=>{
  if(id===4)return null
  const pose=frame=>{
   try{return sprite('pilot',0,0,id%3-1,Math.floor(id/3)-1,frame)??fallback}
   catch{return fallback}
  }
  return {idle:[pose(-1),pose(-2)],walk:Array.from({length:8},(_,i)=>pose(i))}
 })
}

