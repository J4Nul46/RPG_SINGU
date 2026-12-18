"use strict";
function surface(w,h){
 const canvas=document.createElement('canvas')
 canvas.width=w;canvas.height=h
 const c=canvas.getContext('2d')
 c.imageSmoothingEnabled=false
 return c
}
let seed=485
function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
function hash(x,y){
 let n=Math.imul(x,374761393)+Math.imul(y,668265263)
 n=Math.imul(n^(n>>>13),1274126177)
 return ((n^(n>>>16))>>>0)/4294967296
}
function noise(x,y,s){
 const a=Math.floor(x/s),b=Math.floor(y/s),u=x/s-a,v=y/s-b
 return (hash(a,b)*(1-u)+hash(a+1,b)*u)*(1-v)+(hash(a,b+1)*(1-u)+hash(a+1,b+1)*u)*v
}
const shale='303943 404b56 505b65 606970 717679 838584 97958e aca599 c4b9a9'.split(' ').map(v=>'#'+v)
const stripWidth=64, stripTop=-320, stripHeight=896
function packed(hex){
 const v=parseInt(hex.slice(1),16)
 return 0xff000000|((v&255)<<16)|(v&65280)|(v>>>16)
}
function terrainStrip(left,depth,stripTop=-320,stripHeight=896){
 const colony=zone==='base',mine=inMine(),field=zone==='field'
 const c=surface(stripWidth,stripHeight),data=c.createImageData(stripWidth,stripHeight)
 const pixels=new Uint32Array(data.data.buffer)
 const start=field?Math.floor(stripTop*Math.SQRT2)-213:-288
 const stop=field?Math.ceil((stripTop+stripHeight)*Math.SQRT2)+235:736
 const east=new Float64Array(stop-start+1)
 for(let i=stripWidth;i>=0;i--){
 const x=left+i,top=field?-wild.north-55+rim(x)+238:mine?-288:rim(x)
 const col=canyonColumn(x,profileAt(x))
 const edges=[]
 let crest=-1,foot=-1
 let next=height(x,start)
 for(let y=start;y<stop;y++){
 const z=next
 next=field?escarpment(x,y+1,col.g):height(x,y+1)
 const dx=east[y-start]-z,dy=next-z
 east[y-start]=z
 if(i===stripWidth||y<top)continue
 const j=Math.max(0,Math.floor((y-z)*Math.SQRT1_2)-stripTop)
 const end=Math.min(stripHeight,Math.floor((y+1-next)*Math.SQRT1_2)-stripTop)
 if(end<=j)continue
 // The nearest surface along this pixel ray owns the depth sample.
 for(let k=j;k<end;k++)depth[k*stripWidth+i]=y
 if(field){
  const ax=geologicalX(x,y),seam=contact(ax)
  const f=mixAt({seam},ax,y)
  col.ramp=bedRamps[seam][Math.round(f*32)]
  col.region=seam-Number(f<.5)
  col.contact=Math.abs(2*f-1)
  const cover=lobe(x,y)
  if(cover){
   const k=y<0?2:5
   col.ramp=lobeRamp(col.ramp,k,Math.round(cover*16))
   if(cover>.5)col.region=k
  }
 }
 if(dy< -balance.character.maxSlope){
   if(crest<0)crest=j
   foot=end
   const slope=clamp(dx/Math.abs(dy),-1.6,1.6)
   for(let k=j;k<end;k++){
    const altitude=y-(k+stripTop)*Math.SQRT2
    pixels[k*stripWidth+i]=bedding(col,x,altitude,slope,dy< -5?-.55:.2)
   }
  }else{
   if(crest>=0){
    if(foot-crest>=7)edges.push([y,crest,foot])
    crest=-1
   }
   let color=canyonSurface(col,x,y,z,dx,dy)
   if(field&&col.region===4&&Math.abs(x-hub(4)+230)<73&&Math.abs(y-208)<96){
    const shade=1-.63*ease((73-Math.abs(x-hub(4)+230))/28)*ease((96-Math.abs(y-208))/42)
    color=0xff000000|((color&255)*shade)|(((color>>>8&255)*shade)<<8)|(((color>>>16&255)*shade)<<16)
   }
   for(let k=j;k<end;k++)pixels[k*stripWidth+i]=color
  }
 }
 for(const [y,upper,lower] of edges)finishCliff(pixels,i,x,y,upper,lower,stripHeight)
 }
 c.putImageData(data,0,0)
 surfaceMarks(c,left,depth,stripTop)
 if(mine)mineTrack(c,left)
 if(colony){
  c.save();c.translate(-left,-stripTop)
  const [a,b]=claim.pad
  c.translate(a,Math.round(project(a,b)))
  for(let y=-61;y<=61;y++){
   const w=95-Math.max(0,Math.abs(y)-34)
   c.fillStyle=y%14===0?'#414a52':'#59626a'
   c.fillRect(-w,y,2*w,1)
   for(const side of [-1,1]){
    c.fillStyle='#b6ab8d';c.fillRect(side*(w-5),y,2,1)
    if(Math.abs(y)<30&&y%8<4)c.fillRect(side*75,y,5,1)
   }
  }
  c.restore()
  for(const [x,y,w,h] of claim.plots){
   for(const sx of [-1,1])for(const sy of [-1,1]){
    const u=x+sx*Math.floor(w/2)-left,v=Math.round(project(x,y+sy*h/2))-stripTop
    c.fillStyle='#d3b78f';c.fillRect(u,v,-10*sx,2);c.fillRect(u,v,2,-7*sy)
   }
  }
 }
 return c
}
function glow(c,x,y,r,color){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
 c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
function background(){
 const c=surface(1800,1100)
 const sky=c.createLinearGradient(0,120,0,550)
 ;['#101b28','#253748','#506273','#928d89','#d8c5aa'].forEach((v,i)=>sky.addColorStop(i/4,v))
 c.fillStyle=sky;c.fillRect(0,0,1800,1100)
 for(let i=0;i<3300;i++){
 const x=rand()*1800,y=rand()*500
 c.fillStyle=rand()>.7?'#dfdcd4':'#b6c5d366';c.fillRect(x|0,y|0,1,1)
 if(i%97===0){c.fillRect(x-2,y,5,1);c.fillRect(x,y-2,1,5)}
 }
 return c.canvas
}
function planet(){
 const c=surface(500,360)
 
 for(let front=0;front<2;front++){
 if(front)for(let y=-110;y<=110;y++)for(let x=-110;x<=110;x++){
 const r=Math.hypot(x,y)/110
 if(r>1)continue
 const z=Math.sqrt(1-r*r),v=y+x*.24+z*22+noise(x,y,16)*5
 const l=clamp((z*.46-x*.005-y*.006)+noise(v,0,7)*.32+Math.sin(v*.84)*.055-.15)
 c.fillStyle=['#25323f','#354553','#475966','#5c6d78','#758590','#97a3aa','#bdc3bf','#dddace'][r>.988?6:Math.floor(l*7)]
 c.fillRect(x+250,y+180,1,1)
 }
 for(let x=-244;x<=244;x++)for(let y=-42;y<=42;y++){
 if((y>0)!==!!front)continue
 const d=Math.hypot(x,y*6)
 if(d>137&&d<240&&!(d>199&&d<209)){
 c.fillStyle=['#b4aa9977','#dad4c384','#c0b7ad50','#aeb6ba33'][Math.floor(hash(Math.floor(d),9)*4)]
 c.fillRect(x+250,180+y-Math.round(x*.33),1,1)
 }
 }
 }
 return c.canvas
}
function ridge(n){
 const c=surface(2100,700)
 for(let i=0;i<2100;i++){
 const h=100*noise(i,n*291,107)+40*noise(i,n,23)+12*noise(i,n,4)
 c.fillStyle=['#797d80','#586470','#404d59'][n];c.fillRect(i,h|0,1,700)
 c.fillStyle='#d1c3ac38';c.fillRect(i,h|0,1,noise(i,n,9)*10)
 }
 return c.canvas
}

