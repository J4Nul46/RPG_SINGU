// Material fields use world coordinates. No texture coordinates reset at a strip edge.
function stoneRamp(colors){
 const stops=colors.split(' ').map(v=>packed('#'+v))
 return Array.from({length:41},(_,i)=>{
  const n=Math.min(9,i>>2),f=i/4-n
  let p=0xff000000
  for(const shift of [0,8,16]){
   const a=stops[n]>>>shift&255,b=stops[n+1]>>>shift&255
   p|=Math.round(a+(b-a)*f)<<shift
  }
  return p
 })
}
const lithology={
 field:stoneRamp('272e38 333944 45474d 575356 69615e 7c7068 908074 a18f80 b3a08c c5b299 dac6a8'),
 base:stoneRamp('252e39 343f4c 45515e 515f69 657079 777f84 888d8e 969994 a9aaa0 bbb9ad d2cbbc'),
 mine:stoneRamp('171e28 222a34 2d3540 394049 43484d 515253 625d58 746b61 888078 9c9387 b6aa99')
}
const tone=(ramp,value)=>ramp[clamp(Math.round(value*4),0,40)]
const beds=[[0,0,0],[23,-12,-16],[-26,-17,-7],[-12,-4,19],[1,23,38],[-13,-25,-15],[-4,-20,11]]
const bedRamps=beds.map((rgb,index)=>Array.from({length:33},(_,i)=>lithology.field.map(v=>{
 let out=0xff000000
 for(let k=0;k<3;k++)out|=clamp(Math.round((v>>>(8*k)&255)+(beds[Math.max(0,index-1)][k]*(32-i)+rgb[k]*i)/32),0,255)<<(8*k)
 return out
})))
const lobeColors=new WeakMap()
function lobeRamp(base,k,n){
 if(n===16)return bedRamps[k][32]
 if(!lobeColors.has(base))lobeColors.set(base,new Map())
 const cache=lobeColors.get(base),key=k*17+n
 if(!cache.has(key))cache.set(key,base.map((v,i)=>{
  const w=bedRamps[k][32][i]
  let rgb=0xff000000
  for(let j=0;j<24;j+=8)rgb|=Math.round(((v>>>j&255)*(16-n)+(w>>>j&255)*n)/16)<<j
  return rgb
 }))
 return cache.get(key)
}
function canyonColumn(x,g){
 const mine=inMine(),base=zone==='base'
 const toe=mine?mineToe(x):base?ridgeLine(x):g.lip
 const mass=mine?1:base?ease((Math.abs(Math.abs(x)-416)-33)/50):g.pass*ease((831-x)/315)
 return {g,base,mine,contact:1,region:district(x),ramp:zone==='field'?bedRamps[g.seam][Math.round(mixAt(g,x,105)*32)]:lithology[inMine()?'mine':zone],toe,mass,offset:mine?3301+mineLevel()*375:base?1649:0,
  shadow:toe+(mine?53:base?27:36)+11*(lens(x,52)-.5),
  fold:13*(lens(x,11)-.5)+4*(lens(x*3,25)-.5)}
}
// A warped fracture network. Neighbouring blocks have independent bedding angles,
// chipped bevels, broad planes, shadowed undersides and occasional deep splits.
const fractureSites=new Map()
function rockSite(i,j){
 const key=i*65536+j
 let site=fractureSites.get(key)
 if(!site){
  site={x:i+.06+.88*hash(i,j),y:j+.04+.92*hash(j+73,i),
   tilt:hash(i-23,j)*.56-.28,wear:hash(j-211,i),value:hash(i,j+61)-.5}
  fractureSites.set(key,site)
 }
 return site
}
function bedding(col,x,z,slope,face){
 const X=x+col.offset
 const h=z+col.fold
 const broad=noise(X,h,21)-.5
 const flake=noise(X,h,5)-.5
 const u=(X+.19*h+12*broad+3*flake)/(col.mine?43:53)
 const v=(h-.12*x+8*broad-2*flake)/(col.base?26:33)
 const ix=Math.floor(u),iy=Math.floor(v)
 let first=Infinity,second=Infinity,point=rockSite(ix,iy)
 for(let i=ix-1;i<=ix+1;i++)for(let j=iy-1;j<=iy+1;j++){
  const p=rockSite(i,j),a=u-p.x,b=v-p.y
  const d=a*a+b*b+.23*Math.abs(a*b)
  if(d<first){second=first;first=d;point=p}
  else if(d<second)second=d
 }
 const a=u-point.x,b=v-point.y,gap=second-first
 const seam=gap<.027?-2.8:gap<.074?-1.25:0
 const top=b>.12&&gap<.19?1.45:0
 const bevel=clamp(-a*2.4+b*2,-1.65,1.5)
 const grain=h+point.tilt*a*41+3*flake
 const layer=Math.abs(grain-(point.y*31-6))
 const split=layer<1&&point.wear>.34?-1.6:layer<2?-.36:0
 const planes=a+point.tilt*b<-.17?.6:a-.2*b>.32?-.55:0
 return tone(col.ramp,4.6+point.value+bevel+planes+seam+top+split+
  clamp(slope,-1.3,1.3)*.75+face+flake*.85+clamp(z/82)*.72)
}
function canyonSurface(col,x,y,z,dx,dy){
 const X=x+col.offset
 const warp=noise(X,y,124)-.5
 const s=X+.37*y+59*warp,t=y-.29*X+21*warp
 const basin=noise(s,t,89),patch=noise(s*.83,t*1.24,36)
 const exposed=ease((patch+.4*basin-.54)*2.8)
 const grain=exposed*(noise(s+patch*11,t,9)-.5)
 const wind=noise(s*.36,t+20*patch+3*z,13)
 const slope=(dx*.83+dy*.51)/Math.hypot(1,dx,dy)
 const d=y-col.toe
 const ao=d>=0?col.mass*(ease((col.shadow-y)/21)*1.35+1.4*ease(1-d/10)):0
 let light=(col.mine?4.55:6.52)+(basin-.5)*2.3+(patch-.5)*1.15+grain*1.21+
  (wind-.5)*.63+2.65*slope-ao
 if(exposed>.3)light+=exposed*(noise(s,t,3)-.5)*.55
 if(d<0&&dy<-.48)light+=1.35*col.mass
 if(!col.base&&!col.mine&&y>0)light-=ease((831-x)/315)*ease(1-Math.abs(y-col.g.channel)/40)*.76
 if(col.mine)light-=ease((Math.abs(x)-398)/110)*1.7
 if(!col.mine&&!col.base){
  const strength=col.contact
  if(col.region===4){
   const crevasse=Math.abs(y-213-24*Math.sin((x-hub(4))*.022)-col.g.spur*.35)
   light+=strength*(.57*Math.sin(t*.12+warp*9)-3*ease((14-crevasse)/12)*ease((Math.abs(x-hub(4)+230)-43)/37))
  }
  if(col.region===5)light+=strength*.64*Math.sin(.24*z+patch*4)
  if(col.region===2)light-=strength*.86*ease((Math.abs(dy)-.72)/.4)
  if(col.region===6)light+=strength*.64*Math.cos(.24*z+.03*y)
 }
 return tone(col.ramp,light)
}

// Each silhouette is assembled once from tapered, jointed rock masses.
const outcropCache=new Map()
function outcrop(x,w,h){
 const eastern=x>0
 const key=[zone,x,w,h].join('/')
 if(outcropCache.has(key))return outcropCache.get(key)
 const c=surface(200,224),ramp=lithology[inMine()?'mine':zone].filter((_,i)=>i%4===0)
 const data=c.createImageData(200,224),buf=new Uint32Array(data.data.buffer)
 const layout=hash(x,w)>.51?
 [[-.62,.32,.56,-4],[.53,.46,.74,-6],[-.09,.54,1,0],[.28,.32,.59,6],[-.55,.38,.32,12],[.73,.22,.2,12]]:
 [[.43,.58,.64,-6],[-.21,.75,.88,-3],[.18,.79,.56,4],[-.63,.41,.39,9],[.55,.48,.27,13]]
 const palette=canyonColumn(x,profileAt(x))
 for(const [offset,scale,ratio,base] of layout){
  const a=Math.round(w*offset),r=Math.round(w*scale*(.81+.25*hash(x,base)))
  const high=Math.round(h*ratio*(.9+.11*Math.sin(x*.47+offset*7)))
  const lean=Math.sin(x*.14+base)*.26
  for(let i=-r;i<=r;i++){
   const f=i/r
   const cut=Math.max(0,Math.abs(f+.14)-.53)
   const crown=high*(1-cut*(eastern?.62:1.03)+lean*f-.26*f*f)+5*(noise(x+i,base,7)-.5)
   const front=base+5+Math.round((1-Math.abs(f))*r*.22+f*3)
   const roof=Math.round(base-crown)
   const plane=roof+Math.round(2+(1-Math.abs(f))*r*(eastern?.26:.44))
   for(let v=roof;v<=front;v++){
    const t=(v-roof)/Math.max(1,front-roof)
    const u=Math.round(100+a+i*(.83+.17*t)+lean*(1-t)*high*.44)
    const j=v+180
    if(u<0||u>=200||j<0||j>=224)continue
    const facet=f<-.61?1:f<-.13?.45:f<.52?-.45:-1.5
    const cap=v<plane
    let color=cap?ramp[v===roof?10:f<.3?8:7]:
     bedding(palette,x+a+i,front-v,facet,t>.91?-1.4:0)
    if(v===plane)color=ramp[f<.4?8:5]
    if(v===front)color=ramp[1]
    buf[j*200+u]=color
   }
  }
 }
 c.putImageData(data,0,0)
 outcropCache.set(key,c.canvas)
 return c.canvas
}
// Small eroded fragments follow the cliff toe and the impact rim.
const screeCache=new Map()
function screePiece(id,cool){
 const key=id+(cool?8:0)
 if(screeCache.has(key))return screeCache.get(key)
 const c=surface(28,16),colors=cool?['#343f49','#54616c','#74818a','#a9b0ac']:['#403d40','#665f5c','#88776b','#b9a58d']
 const width=[5,8,11,7,4,12,6,9][id],h=[3,5,4,7,2,6,4,3][id]
 for(let j=0;j<4;j++){
  c.fillStyle='#25303a53';c.fillRect(12-width/2+j,9+j,width+3,1)
 }
 for(let j=0;j<h;j++){
  const left=10-Math.floor(width*.5)+Math.floor((h-j)*.53)
  const w=Math.max(2,width-Math.floor((h-j)*.46))
  c.fillStyle=colors[j<2?3:1];c.fillRect(left,10-h+j,w,1)
  c.fillStyle=colors[j===0?2:0];c.fillRect(left+Math.floor(w*.65),10-h+j,Math.ceil(w*.35),1)
  if(j>1){c.fillStyle=colors[2];c.fillRect(left,10-h+j,2,1)}
 }
 screeCache.set(key,c.canvas)
 return c.canvas
}
// Sparse sediment fans and branching cracks are baked into strip coordinates.
const markSets=new Map()
function depositPlan(zoneId,left){
 const page=zoneId==='field'?Math.floor((left+1024)/2048):0
 const id=page?zoneId+page:zoneId
 if(markSets.has(id))return markSets.get(id)
 const plan=[]
 let n=id==='base'?711:id==='mine'?391:173
 n+=page*6103
 const sample=()=>hash(n++,82)
 function fissure(x,y,angle,count,branch){
  for(let j=0;j<count;j++){
   angle+=(sample()-.5)*1.28
   const length=3+sample()*12
   const u=x+Math.cos(angle)*length,v=y+Math.sin(angle)*length
   plan.push({x,y,u,v,stone:-1,strength:branch?.23:.42})
   if(!branch&&sample()<.23)fissure(x,y,angle+1.05,3,true)
   x=u;y=v
  }
 }
 for(let i=0;i<(zoneId==="field"?Math.ceil((wild.north+wild.south)*185/845):185);i++){
  const a=sample()*2048-1024+2048*page
  let b=zoneId==="field"?sample()*(wild.north+wild.south)-wild.north:sample()*845-174
  if(i<64)b=cliffToe(a)+9+sample()*21
  if(i>=64&&noise(a,b,133)<.45)continue
  if(sample()<.48)fissure(a,b,sample()*5.8,4+Math.floor(sample()*8),false)
  const count=4+Math.floor(sample()*19)
  for(let j=0;j<count;j++){
   const dx=(sample()-.5)*(15+j*4)
   const x=a+dx,y=b+(sample()-.5)*(8+j)+dx*.28
   plan.push({x,y,u:x,v:y,stone:Math.floor(sample()*8),strength:j<4?1:.5})
  }
 }
 markSets.set(id,plan)
 return plan
}
function surfaceMarks(c,left,depth,stripTop){
 c.save()
 for(const m of depositPlan(zone,left)){
  if(Math.max(m.x,m.u)<left-24||Math.min(m.x,m.u)>left+stripWidth+20)continue
  if(inMine()&&Math.abs(m.y-74)<31)continue
  if(zone==='base'&&claim.plots.some(([x,y,w,h])=>Math.abs(m.x-x)<w/2+12&&Math.abs(m.y-y)<h/2+9))continue
  const x=Math.round(m.x),y=Math.round(m.y),j=Math.round(project(x,y))
  if(Math.abs(height(x,y)-height(x,y+2))>2.5)continue
  if(m.stone>=0){
   const size=m.strength===1?1:.5
   c.drawImage(screePiece(m.stone,zone!=='field'||x>70),x-left-10*size,j-stripTop-10*size,28*size,16*size)
   continue
  }
  const dx=Math.round(m.u)-x,dy=Math.round(m.v)-y,n=Math.max(1,Math.abs(dx),Math.abs(dy))
  for(let k=0;k<n;k++){
   const u=x+Math.round(k*dx/n),v=y+Math.round(k*dy/n)
   if(u<left||u>=left+stripWidth)continue
   const row=Math.floor(project(u,v))-stripTop
   if(Math.abs(depth[row*stripWidth+u-left]-v)>2)continue
   c.fillStyle=m.strength>.3?'#24233369':'#302d3a38'
   c.fillRect(u-left,row,1,1)
   c.fillStyle='#edd8b52b';c.fillRect(u-left,row+1,1,1)
  }
 }
 c.restore()
}
function mineTrack(c,left){
 const rail=['#333c46','#45505a','#88949a']
 for(let i=0;i<stripWidth;i++){
  const x=left+i
  for(let y=48;y<=100;y++){
   const d=Math.abs(y-74)
   if((d<15||d>20)&&((x+2048)%16)>=5)continue
   const j=Math.floor(project(x,y)),end=Math.floor(project(x,y+1))
   c.fillStyle=d>=15&&d<=20?rail[d===16||d===17?2:0]:rail[1]
   c.fillRect(i,j-stripTop,1,end-j)
  }
 }
 for(const [type,x,y] of settlements[zone].decor){
  if(type==='light'&&Math.abs(left-Number(x))<180)glow(c,Number(x)-left,project(Number(x),Number(y))-stripTop,112,'#edaf6259')
 }
}

// Small signed-light sprites are baked once and composited into the material,
// so the original bed colour and the depth buffer remain intact.
const edgeAtlas=new Map()
function rimSprite(kind,variant){
 const key=kind*8+variant
 if(edgeAtlas.has(key))return edgeAtlas.get(key)
 const top=new Int8Array(25*22),toe=new Int8Array(25*22)
 function mark(buf,x,y,value){
  if(x>=-12&&x<=12&&y>=-10&&y<=11)buf[(y+10)*25+x+12]=value
 }
 const inside=kind<0,outside=kind>0
 for(let x=-12;x<=12;x++){
  const span=1-Math.abs(x)/13
  const chip=Math.floor(2*hash(Math.floor((x+12)/3),variant))
  const cut=Math.floor(span*(inside?3:outside?5:2))
  for(let j=0;j<cut;j++){
   mark(top,x,-j-1,j===0?17:7)
   mark(top,x,j,inside?-20:-9)
  }
  for(let j=-4;j<=9;j++){
   const reach=j<0?1+j/5:1-j/(inside?11:8)
   if(reach>0)mark(toe,x,j,-Math.round(reach*span*(inside?32:18)))
  }
  if(outside&&cut>1){
   mark(top,x,-cut-chip,12)
   mark(top,x,cut+chip,-14)
  }
 }
 // Branching notch extending from the fracture into the upper slab.
 const dir=variant%2?1:-1
 for(let i=0;i<7+variant;i++){
  const x=dir*(Math.floor(i*.62)+Number(i===4||i===5))-2
  mark(top,x,-i,-26+i)
  mark(top,x+dir,-i,8)
  if(i>3&&i<8)mark(top,x-dir*(i-3),-i+1,-15)
 }
 for(let n=0;n<(inside?7:4);n++){
  const a=Math.round(hash(n,variant+18)*18-9)
  const b=Math.floor(hash(variant+1,n+9)*7)+1
  const r=1+Math.floor(hash(n+31,variant)*3)
  for(let i=-r;i<=r;i++){
   mark(toe,a+i,b+1,-24)
   mark(toe,a+i,b,i<0?7:-11)
   if(Math.abs(i)<r)mark(toe,a+i,b-1,19)
   if(n<2){
    mark(top,a+i,-b,-13)
    if(Math.abs(i)<r)mark(top,a+i,-b-1,16)
   }
  }
 }
 const result={top,toe}
 edgeAtlas.set(key,result)
 return result
}
const cornerPlans=new Map()
function cornerAt(x,south){
 const page=zone==="field"?Math.floor((x+1024)/2048)*2048:0
 const key=zone+page+(south?'-south':'-north')
 if(!cornerPlans.has(key)){
  const plan=new Map()
  // Keep local extrema in world space. A stamp may straddle any chunk seam.
  for(let a=page-1040;a<=page+1040;a++){
   const mid=cliffToe(a,south)
   const l=mid-cliffToe(a-9,south),r=mid-cliffToe(a+9,south)
   const kind=Math.min(l,r)>1?1:Math.max(l,r)<-1?-1:0
   if(!kind&&hash(a,92)>.15)continue
   const weight=kind?Math.min(Math.abs(l),Math.abs(r))+1:.9
   const sprite=rimSprite(kind,Math.floor(hash(a,63)*5))
   for(let d=-12;d<=12;d++){
    const strength=weight*(1-Math.abs(d)/13)
    if((plan.get(a+d)?.strength??0)<strength)
     plan.set(a+d,{sprite,index:d+12,strength,kind})
   }
  }
  cornerPlans.set(key,plan)
 }
 return cornerPlans.get(key).get(x)
}
function finishCliff(pixels,i,x,y,crest,foot,stripHeight){
 const corner=cornerAt(x,zone==='field'&&y>110)
 if(!corner)return
 const {sprite,index,kind}=corner
 const width=Math.min(10,Math.floor((foot-crest)/2))
 function shade(row,delta){
  if(!delta||row<0||row>=stripHeight)return
  const idx=row*stripWidth+i,p=pixels[idx]
  if(!p)return
  pixels[idx]=0xff000000|clamp((p&255)+delta,0,255)|
   (clamp((p>>8&255)+delta,0,255)<<8)|(clamp((p>>16&255)+delta,0,255)<<16)
 }
 for(let j=-10;j<=11;j++){
  const k=(j+10)*25+index
  if(j<width)shade(crest+j,sprite.top[k])
  if(j>=-width)shade(foot+j,sprite.toe[k])
 }
 if(kind<0){
  const amount=Math.round((1-Math.abs(index-12)/13)*11)
  for(let row=crest+width;row<foot-width;row++)shade(row,-amount)
 }
}


// Bake geologic structures into the same alpha/depth cache as rock outcrops.
const strataColors={
 mesa:'382f34 513d3b 765047 966754 b17c62 d6ab88',
 basalt:'222834 303640 424955 565d65 777f85 9da29f',
 quartz:'37364c 554d67 746a89 968ca3 beb6c8 e1ddd8',
 glacier:'233e55 385870 587991 82a1b4 afc8d2 dce9e6',
 ejecta:'2c2632 44343b 60494a 806057 a07e68 c9a688',
 inversion:'27273a 433c51 59536c 7a7189 a097a8 c8c8c5'
}
function formationSprite(type,x,w,h){
 const c=surface(200,224),colors=strataColors[type].split(' ').map(s=>'#'+s)
 const crystal=type==='quartz',ice=type==='glacier',pillar=type==='basalt'
 const count=pillar?11:crystal?7:ice?6:type==='mesa'?5:type==='inversion'?3:8
 for(let j=0;j<count;j++){
  const f=hash(x,j),k=hash(j,x),s=j===0?0:(j%2?1:-1)*(.25+.55*f)
  const r=Math.round(w*(pillar?.245:crystal?.22:.38)*(1.25-.45*k))
  const H=Math.round(h*(j===0?1:(1-.66*Math.abs(s))*(.52+.47*k)))
  const base=180+Math.round(j/count*w*.27),lean=crystal?s*35:ice?s*19:pillar?0:s*7
  for(let y=0;y<=H;y++){
   const v=y/H
   let b=r,tilt=0
   if(crystal)b*=Math.min(1,v*4.4)
   if(ice)b*=Math.min(1,.45+v*2.7)
   if(type==='mesa'||type==='ejecta'){
    const cut=chipLine(y+x+j*41)
    b*=.72+.41*v+.09*Math.sin(y*.13)+cut*.03
    tilt=cut*.71
    if(type==='ejecta')b*=Math.sqrt(1-(1-v)**2)
   }
   if(type==='inversion'){
    if(v>.57&&v<.72)continue
    b*=v<.57?1.16-v:2*(v-.6)
    tilt=10*(1-v)
   }
   const mid=Math.round(100+w*s+lean*(1-v)+tilt)
   for(let i=-Math.ceil(b);i<=b;i++){
    const a=i/Math.max(1,b),u=mid+i
    const bevel=pillar?Math.abs(a)*r*.47:ice?a*7:crystal?0:chipLine(u)*.8
    const row=base-H+y+Math.round(bevel*(1-v))
    let light=a<-.64?4:a<.06?3:a<.58?2:1
    if(y<r*.55&&!crystal)light=4+Number(a<0)
    if(crystal&&v<.23)light++
    if(Math.abs(a+.62)<.065||Math.abs(a+.04)<.04)light++
    if(!crystal&&Math.floor(y+i*.15+3*Math.sin(i*.15+j))%(pillar?37:19)<2)light--
    if(ice&&Math.abs(i-4*Math.sin(y*.061+j))<1)light--
    if(v>.78+f*.15)light--
    if((hash(u>>2,row>>2)>.86)&&!crystal)light--
    c.fillStyle=colors[clamp(light,0,5)];c.fillRect(u,row,1,1)
   }
  }
 }
 return c.canvas
}
