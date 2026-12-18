export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))

export function chipLine(x){
 const facet=(v,k)=>{
  const i=Math.floor(v),f=v-i
  const a=Math.sin(i*31.47+k)*5432.21,b=Math.sin((i+1)*31.47+k)*5432.21
  return (a-Math.floor(a))*(1-f)+(b-Math.floor(b))*f-.5
 }
 return 9*facet(x/21,5)+4*facet(x/8,3)+1.45*facet(x/3,1)
}

export const rim=x=>-238+18*Math.cos(x*.02)+8*Math.sin(x*.06)
// Surface coordinates are local to a claim, independent of the station.
export const claim={
 body:'Aster-04',sector:[0,0],extent:880,south:465,
 pad:[-41,27],craters:[[-498,156,105,30],[382,296,119,39],[704,44,74,24],[-748,-147,51,14]],
 plots:[[343,95,235,120],[-223,239,221,133],[184,363,112,109]]
}
export function ridgeLine(x){return -73+17*Math.sin(x*.021)+7*Math.sin(x*.051)+chipLine(x-117)}

export function claimHeight(x,y){
 const d=ridgeLine(x)-y
 const pass=clamp((83-Math.abs(Math.abs(x)-416))/51)
 const shelf=clamp(d/10)*.53+clamp((d-8-6*Math.sin(x*.037))/9)*.28+clamp((d-22-5*Math.sin(x*.071))/6)*.19
 const terrace=78*(shelf*(1-pass)+pass*clamp((d+60)/127))
 let plain=clamp((Math.abs(x)-530)/120)
 if(plain&&y>240)plain*=clamp((Math.hypot(x<0?x+718:x-662,x<0?y-322:y-349)-38)/40)
 let z=terrace+plain*6*Math.sin(x*.019)*Math.cos(y*.033)
 for(const [a,b,r,h] of claim.craters){
  if(Math.abs(x-a)>r+20||Math.abs(y-b)>r+20)continue
  const radius=Math.hypot(x-a,y-b)
  z+=8*clamp(1-Math.abs(radius-r)/18)-h*clamp((r-radius)/(r*.65))
 }
 return z
}

export const baseDecor=[['light',-142,53],['light',60,53],['freight',-172,-17],
   ['rock',-835,42],['rock',-611,-133],['rock',-593,313],['rock',-781,188],
   ['rock',-278,-145],['rock',-499,425],['rock',-33,-157],['rock',306,-148],
   ['rock',584,72],['rock',810,-133],['rock',780,215],['rock',537,405],
   ['rock',-20,256],['mast',-512,-51],['mast',508,-47]]
export const sizes={stairs:[51,32,68],tunnel:[60,28,89],helm:[68,30,79],locker:[62,26,91],bunk:[64,30,65],mast:[10,8,90],iron:[40,18,24],copper:[40,18,24],silica:[40,18,24],adit:[67,18,83],winch:[22,13,34],portal:[50,24,111],hatch:[60,26,100],ship:[79,41,105],lift:[61,26,123],market:[68,32,93],goods:[68,32,93],clock:[33,24,135],light:[9,8,80],bench:[40,13,25],freight:[40,24,51],array:[64,27,70],tank:[32,22,89],cart:[34,17,39],rock:[56,32,95],relay:[56,36,140]}
