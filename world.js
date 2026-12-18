"use strict";
const wild=balance.creatures,westEdge=-558,eastEdge=westEdge+wild.width*wild.regions.length
const widths=wild.regions.reduce((n,r)=>n+r.span,0)
const borders=[westEdge]
for(const r of wild.regions)borders.push(borders.at(-1)+(eastEdge-westEdge)*r.span/widths)
const spanAt=i=>borders[i+1]-borders[i],hub=i=>borders[i]+spanAt(i)*.5
const fieldArea=(eastEdge-westEdge)*(wild.north+wild.south)
const outerMix=y=>ease((Math.abs(y-90)-300)/280)
// Broad lateral lobes beyond the original valley share the same geological coordinate.
function geologicalX(x,y){
 const f=outerMix(y)
 if(!f)return x
 return x+f*(y<0?1:-1)*wild.width*(.57+.31*Math.sin(x*.0018+y*.005))
}
const trailX=i=>i===0?[63,660]:[hub(i)-spanAt(i)*.26,hub(i)+spanAt(i)*.26,...(i===1?[hub(i)]:[])]
const tracks=wild.regions.map((_,i)=>trailX(i))
function crossing(x){
 const i=district(x,109)
 const lane=tracks[i].reduce((a,b)=>Math.abs(x-a)<Math.abs(x-b)?a:b)
 return {i,lane,dist:Math.abs(x-lane)}
}
function outerTrail(x,side){
 return side<0?-.57*wild.north+45*Math.sin(x*.007):.67*wild.south+43*Math.cos(x*.009)
}
function basinSite(i,side){
 return {x:Math.round(hub(i)),y:Math.round(side<0?-.84*wild.north:.88*wild.south)}
}
// A warped contact surface shared by rock, collision, climate and discovery.
function fault(i,y){
 return borders[i]+92*Math.sin(y*.011+i*4)+34*Math.sin(y*.027-i)+12*Math.cos(y*.045+i)
}
function contact(x){
 for(let i=1;i<wild.regions.length;i++)if(x<borders[i]+320)return i
 return wild.regions.length-1
}
// The upper basalt shelf and lower impact basin cut across several valley provinces.
function lobe(x,y){
 const north=y<0
 const radius=north?wild.north:wild.south
 if(Math.abs(y)<radius*.39)return 0
 const center=hub(north?1:5),reach=wild.width*(north?1.36:1.64)
 const distance=Math.abs(x-center+125*Math.cos(y*.011))
 if(distance>reach)return 0
 return ease((Math.abs(y)-radius*.41-45*Math.sin(x*.009))/175)*ease((reach-distance)/390)
}
function district(x,y=105){
 if(lobe(x,y)>.5)return y<0?2:5
 x=geologicalX(x,y)
 const i=contact(x)
 return x<fault(i,y)?i-1:i
}
function atmosphere(x,y,time){
 const cover=lobe(x,y),province=wild.regions[y<0?2:5]
 x=geologicalX(x,y)
 const i=contact(x),u=ease((x-fault(i,y)+164)/328)
 const left=wild.regions[i-1],right=wild.regions[i]
 const mix=k=>(left[k]+(right[k]-left[k])*u)*(1-cover)+province[k]*cover
 const gravity=mix('gravity')+mix('flux')*Math.sin(time*2*Math.PI/wild.pulseSec+x*.016+y*.009)
 const temp=mix('tempC')
 return {temp,gravity,pace:mix('mobility')/Math.sqrt(gravity),sight:wild.sight*mix('visibility'),
  drain:mix('drain')*gravity*(1+Math.max(0,Math.abs(temp)-wild.thermalLimit)*wild.thermalLoss),
  regen:wild.regenRate*mix('recovery'),output:mix('output')}
}
const mineFace={x:288,y:-30}
// Eroded western beds break into shorter, steeper columns east of the pass.
const formations=[
 {crest:20,bench:29,fault:16,spur:12,tilt:.19},
 {crest:36,bench:16,fault:27,spur:7,tilt:-.08}
]
function ease(v){const u=clamp(v);return u*u*(3-2*u)}
// Offset overlapping lenses in world units, independent of chunk boundaries.
function lens(x,seed){
 const n=Math.floor(x/61),t=x/61-n
 const point=i=>{
  let v=Math.imul(i+seed,0x45d9f3b)
  v=Math.imul(v^(v>>>16),0x45d9f3b)
  return ((v^(v>>>16))>>>0)/4294967296
 }
 return point(n)*(1-ease(t))+point(n+1)*ease(t)
}
// Piecewise planar chips affect the height field itself, including subpixel motion.
function geology(x){
 const transition=ease((x+26)/202)
 const [west,east]=formations
 const mix=k=>west[k]+(east[k]-west[k])*transition
 const flutes=Math.sin(x*.084)+.48*Math.cos(x*.173)+.23*Math.sin(x*.391)
 const strata=3*Math.sin(x*.035)+1.4*Math.sin(x*.123)
 const protect=ease((Math.abs(x-mineFace.x)-58)/58)
 const ridge=23*(lens(x,17)-.5)+7*(lens(2.6*x,43)-.5)
 const chips=chipLine(x)
 const lip=-52+protect*(ridge+flutes*4.8+chips)+(1-protect)*(mineFace.y+17)
 const crown=mix('crest'),step=mix('bench'),split=mix('fault')
 const high=lip-8+protect*chipLine(x+31)*.56-protect*(step*(.57+.89*lens(x,41))+flutes*mix('spur')*.35)
 const mid=lip-4-protect*(step*(.2+.46*lens(x,8))+strata*.63)
 const cap=106+protect*(ridge*.8+flutes*5+strata)
 const seam=contact(x)
 const bank=protect*ease((Math.abs(x-63)-35)/68)
 const cross=crossing(x)
 return {cross,northSite:basinSite(cross.i,-1),southSite:basinSite(cross.i,1),seam,lip,high,mid,cap,bank,transition,tilt:mix('tilt'),
  upper:bank*crown*(.36+.92*lens(1.7*x,30)),lower:bank*split*(.31+1.15*lens(x,89)),
  pass:ease((Math.abs(x-63)-32)/49),spur:Math.sin(x*.022)*16+chips,
  buttress:ease((Math.abs(x)-174)/118)*ease((590-Math.abs(x))/105)*(42+12*Math.cos(x*.04)+3*flutes),
  roll:4*Math.sin(x*.025),channel:64+24*Math.sin(x*.015)+12*Math.cos(x*.029)}
}
const profiles=new Map()
function profileAt(x){
 if(!Number.isInteger(x)||x>eastEdge+1100||x< -1025)return geology(x)
 let profile=profiles.get(x)
 if(!profile){profile=geology(x);profiles.set(x,profile)}
 return profile
}
function originalPass(x,y,g){
 const below=g.lip-y
 const apron=clamp(below/9)
 const middle=clamp((g.mid-y)/6)
 const upper=clamp((g.high-y)/8)
 const cliff=apron*(g.cap-g.upper-g.lower)+middle*g.lower+upper*g.upper
 const ramp=106*ease((46-y)/157)
 const plateau=ease((-105-y)/68)
 let z=ramp+(cliff-ramp)*g.pass
 z+=(106-g.cap)*g.pass*plateau
 z+=g.roll*Math.cos(y*.031)
 if(y>g.lip-1){
  const margin=ease((y-g.lip)/25)*ease((297-y)/114)
  const bed=Math.abs(y-g.channel)
  if(g.buttress&&y>75){
   const front=218+g.spur+g.roll
   z+=g.buttress*ease((y-front+119)/107)*ease((front-y)/14)
  }
  z+=margin*(7*ease((bed-29)/56)-10*ease((38-bed)/38)+
   5*Math.sin(x*.014+y*.024)*Math.sin(y*.017))
 }
 if(Math.abs(x+205)<90&&Math.abs(y-135)<90){
  const r=Math.hypot(x+205,y-135)
  z+=-18*ease((70-r)/40)+6*ease(1-Math.abs(r-70)/16)
 }
 return z
}
function valley(x,y,g){
 if(x<=516)return originalPass(x,y,g)
 const i=g.seam,u=mixAt(g,x,y)
 const h=u===1?landform(i,x,y,g):u===0?landform(i-1,x,y,g):
  (1-u)*landform(i-1,x,y,g)+u*landform(i,x,y,g)
 return x>=831?h:h+(originalPass(x,y,g)-h)*ease((831-x)/315)
}
function hillside(x,y,g){
 const side=y<0?-1:1,ax=geologicalX(x,y),i=contact(ax)
 const f=mixAt({seam:i},ax,y),w=outerTrail(x,side),d=y-w
 const undulate=11*Math.sin(x*.009+y*.013)+6*Math.cos(y*.028-x*.004)
 function relief(k){
  const u=ax-hub(k)
  switch(k){
   case 0:return undulate
   case 1:return 94*ease((Math.abs(d+30*Math.sin(x*.013))-81+g.roll)/22)
   case 2:{
    const t=clamp((d+420+g.spur)/86,0,10)
    return 27*(Math.floor(t)+ease((t%1-.8)/.2))-120
   }
   case 3:return 23*Math.sin(.023*u+.017*y)+undulate
   case 4:return 64*ease((Math.sin(.018*u+.013*y)+.1)/.28)-25
   case 5:{const r=Math.sqrt(u*u+d*d);return 31*ease((r-118)/12)+43*ease((r-210)/18)-45}
   default:return 37*Math.cos(.019*Math.sqrt(u*u+d*d))+26*Math.sin(.024*u-.017*y)
  }
 }
 const land=f===0?relief(i-1):f===1?relief(i):relief(i-1)*(1-f)+relief(i)*f
 const cover=lobe(x,y)
 const substrate=cover?land+(relief(side<0?2:5)-land)*cover:land
 let z=undulate+(substrate-undulate)*ease((Math.abs(d)-35)/102)
 const site=side<0?g.northSite:g.southSite,dx=x-site.x,dy=(y-site.y)*side
 z+=(undulate-z)*(1-ease((Math.abs(dx)-34)/123))
 if(Math.abs(dx)<154&&Math.abs(dy)<154){
  const r=Math.hypot(dx,dy),opening=ease((Math.abs(dx)-28)/33)
  z+=-29*ease((110-r)/89)+56*ease(1-Math.abs(r-96)/26)*(dy<0?opening:1)
 }
 return z
}
function stairFlight(y){
 const t=clamp((y-145)/wild.stepRun,0,Math.floor(90/wild.stepRise))
 return (Math.floor(t)+ease((t%1-.23)/.61))*wild.stepRise
}
function escarpment(x,y,g){
 const outer=outerMix(y)
 let z=outer===1?hillside(x,y,g):valley(x,y,g)
 if(outer>0&&outer<1)z+=(hillside(x,y,g)-z)*outer
 const {i,lane,dist}=g.cross
 if(dist>=153||i===0&&lane===63&&y>=-205&&y<=375)return z
 const v=y-109
 const join=ease((Math.abs(v)-16)/75)
 const gate=1-ease((dist-32)/121)
 let grade
 if(i===1){
  // The two rim elevations are connected to the floor by long, reversible grades.
  grade=-30+184*ease((-v-17)/263)+98*ease((v-17)/158)
 }else if(i===0)grade=106*ease((45-y)/164)
 else if(i===2)grade=y>109?stairFlight(y):88*ease((-v-18)/155)
 else if(i===4)grade=137*ease((-v-18)/208)
 else if(i===5)grade=28
 else grade=12*Math.sin(x*.012+y*.009)
 const side=y<0?-1:1
 const fade=ease((Math.abs(y-outerTrail(x,side))-25)/228)
 const weight=i===0&&lane===63?outer:i<=2?1:join
 const path=grade*fade+8*Math.sin(x*.009+y*.013)*(1-fade)
 return z+(path-z)*weight*gate
}
function mixAt(g,x,y){
 const i=g.seam,d=x-borders[i]
 return Math.abs(d)>310?Number(d>0):ease((x-fault(i,y)+164)/328)
}
function landform(i,x,y,g){
 const a=x-hub(i),w=y-109,roll=g.roll,chip=g.spur*.35
 const wave=Math.sin(a*.009),rough=roll*.5+chip*.25
 const pass=ease((Math.abs(w)-24)/112)
 switch(i){
 case 0:return 13*Math.sin(a*.006+y*.009)+9*Math.cos(a*.011-y*.019)+rough
 case 1:{
  const d=77+wave*28+chip+rough-w
  const wall=-68-wave*29-chip-w
  const breach=ease((Math.abs(Math.sin(.006*a))-.14)/.35)
  return -30+rough+152*ease(wall/19)+32*ease((wall-49+chip)/12)
    +breach*(68*ease(-d/15)+30*ease((-d-47)/23))
 }
 case 2:{
  const t=Math.max(0,Math.abs(w+wave*16)+chip+roll)/71
  const steps=Math.floor(t)+ease((t%1-.68)/.22)
  const ramp=ease((Math.abs(Math.sin(a*.008))-.1)/.28)
  return rough+(19+7*ease(-w/34))*(t+(steps-t)*ramp)
 }
 case 3:return rough+18*Math.cos(a*.016+y*.013)+pass*(13*Math.sin(.027*a-.031*y)+31*ease((-y+chip)/64))
 case 4:{
  const crack=Math.abs(w-104-24*Math.sin(a*.022)-chip)
  return rough+11*wave+111*ease((-y+chip+27*wave)/21)+34*ease((-y-91+chip)/36)
    -pass*36*ease((13-crack)/10)*ease((Math.abs(a+230)-43)/37)+pass*9*Math.sin(.04*y+wave)
 }
 case 5:{
  const r=Math.sqrt(a*a+w*w)+rough
  const rim=35*ease((r-104)/15)+41*ease((r-192)/19)+46*ease((r-284)/23)
  const trail=122*ease((r-53)/307)
  return rough-92+trail+(rim-trail)*pass+23*ease(1-Math.abs(r-342)/58)
 }
 default:{
  const r=Math.sqrt(a*a+w*w)
  return 22*Math.sin(.013*a+.011*y)+rough+pass*(44*Math.cos(r*.022)+52*ease((Math.sin(.023*a+.015*y)+.3)/.17))
 }
 }
}
const edge=x=>profileAt(x).lip
function mineToe(x){const n=mineLevel();return -204+4*Math.sin(x*.043+n)+.75*chipLine(x+71+n*19)}
function cliffToe(x,south=false){
 if(inMine())return mineToe(x)
 if(zone==='base')return ridgeLine(x)
 const g=profileAt(x)
 return south?218+g.spur+g.roll:g.lip
}
let zone='field'
function inMine(){return zone==='mine'||zone.startsWith('mine-')}
function mineLevel(){return zone==='mine'?0:Number(zone.slice(5))-1}
function floorRelief(x,y){
 if(zone==='mine')return 0
 let value=0
 for(const [a,b,w,h,z] of shafts[mineLevel()].relief){
  const d=((x-a)/w)**2+((y-b)/h)**2
  if(d<1)value+=z*ease(1-d)
 }
 return value*ease((Math.abs(y-74)-21)/45)
}
function outdoors(){return zone==='field'||zone==='base'}
function height(x,y){
 if(zone==='cabin')return 0
 if(zone==='base')return claimHeight(x,y)
 if(zone!=='field'){
  if(inMine()){
   const d=mineToe(x)-y
   const back=clamp(d/17)
   return floorRelief(x,y)+3*Math.sin(x/45)*Math.cos(y/42)-24*clamp((y-105)/90)+
    back*(124+17*Math.sin(x*.038))+61*clamp((d-17+7*Math.cos(x*.05))/16)
  }
  return 24*clamp((-y-35)/74)
 }
 return escarpment(x,y,profileAt(x))
}
const project=(x,y)=>(y-height(x,y))*Math.SQRT1_2
/** @type {[string,number,number,number,number,number][]} */ let props=[
 ['relay',-131,42,56,36,140],['rock',192,60,38,24,69],['rock',-314,-130,48,27,87],
 ['mast',-22,-163,10,8,90],['mast',119,-153,10,8,90],['mast',13,36,10,8,90],
 ['rock',301,-135,59,35,112],['rock',-389,101,65,40,122],['rock',355,230,52,30,94],
 ['rock',-74,293,37,21,70],['mast',-275,240,10,8,90],['relay',410,64,56,36,140],
 ['rock',-494,-18,39,24,74],['rock',-506,294,47,28,90],['mast',230,282,10,8,90]
]
const rockCells=new Map()
function indexRocks(){
 rockCells.clear()
 for(const item of props){
  const [,x,,w]=item
  for(let k=Math.floor((x-w-7)/wild.chunk);k<=Math.floor((x+w+7)/wild.chunk);k++){
   if(!rockCells.has(k))rockCells.set(k,[])
   rockCells.get(k).push(item)
  }
 }
}
function valid(x,y){
 const inside=inMine()?Math.abs(x)<470+40*Math.cos(y*.03)&&y>mineToe(x)+3&&y<350:zone==="cabin"?y> -176&&y<224&&Math.abs(x)<Math.min(334,454+y*1.5,513-y):zone==="base"?Math.abs(x)<claim.extent&&y>rim(x)+10&&y<claim.south:zone==="field"?x>westEdge&&x<eastEdge&&y> -wild.north&&y<wild.south:Math.abs(x)<510&&y> -192&&y<350
 if(zone==="base"&&estate.buildings.some(b=>!walkable(b.key)&&covers(b,x,y,5)))return false
 return inside&&!(zone==='field'&&rockCells.size?rockCells.get(Math.floor(x/wild.chunk))??[]:props).some(([kind,a,b,w,h])=>kind!=="arch"&&((x-a)/(w+6))**2+((y-b)/(h+5))**2<1)
}
function groundRule(x,y,grade){
 if(grade>balance.character.maxSlope)return 'cliff'
 if(y>=145&&y<145+wild.stepRun*Math.floor(90/wild.stepRise)&&Math.abs(x-hub(2))<spanAt(2)*.45&&crossing(x).dist<=32)return 'stair'
 return grade<.12?'level':'ramp'
}
function canTraverse(x,y,u,v){
 const length=Math.hypot(u-x,v-y)
 if(!length)return valid(u,v)
 const n=Math.ceil(length/wild.walkSample),run=length/n
 let z=height(x,y)
 for(let k=1;k<=n;k++){
  const a=x+(u-x)*k/n,b=y+(v-y)*k/n,h=height(a,b)
  if(!valid(a,b))return false
  const rise=Math.abs(h-z),kind=groundRule(a,b,rise/run)
  if(kind==='cliff'||kind==='stair'&&rise>wild.stepRise)return false
  z=h
 }
 return true
}
function advance(p,dx,dy,dt,multiplier=1){
 const len=Math.hypot(dx,dy)
 if(!len)return 0
 const distance=balance.character.speed*multiplier*dt,n=Math.ceil(distance/wild.walkSample),step=distance/n/len
 let moved=0
 for(let i=0;i<n;i++){
  for(const [a,b] of [[dx*step,0],[0,dy*step]]){
   const x=p.x+a,y=p.y+b
   if(zone==="field"?canTraverse(p.x,p.y,x,y):valid(x,y)&&Math.abs(height(x,y)-height(p.x,p.y))<=balance.character.maxSlope*Math.hypot(a,b)){
    p.x=x;p.y=y;moved+=Math.hypot(a,b)
   }
  }
 }
 return moved
}





