// Reuse server-backed menu actions with the original canvas panel dimensions and palette.
let onlineRows=[],onlineChoice=0,onlinePage=0,onlineHits=[],panelToken=''
function panelRows(){
 return [...panel.children].filter(n=>n.tagName!=='CANVAS'&&n.textContent!=='× 닫기').map(node=>({node,text:node.textContent||node.getAttribute('placeholder')||'',action:node.tagName==='BUTTON'||node.tagName==='INPUT'}))
}
function activateOnlineRow(row){
 if(!row?.action)return
 if(row.node.tagName==='INPUT'){ask(row.text,{value:row.node.value}).then(value=>{if(value!==null){row.node.value=value;row.node.dispatchEvent(new Event('input'))}})}
 else row.node.click()
}
function drawOnlinePanels(t){
 if(!screen||screen==='build')return
 const rows=onlineRows=panelRows(),build=false
 const token=screen+':'+rows.length
 if(token!==panelToken){panelToken=token;onlineChoice=Math.min(onlineChoice,Math.max(0,rows.length-1))}
 const s=build?Math.min(1,W/960,H/510):Math.min(1,W/850,H/490)
 const w=build?246:800,h=build?482:452,x=build?10:(W-w*s)/2,y=build?10:(H-h*s)/2
 const count=build?8:6,start=Math.floor(onlineChoice/count)*count
 onlinePage=start;onlineHits=[]
 ctx.save();ctx.translate(x,y);ctx.scale(s,s)
 const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 const text=(str,x,y,col=white,size=14,width=w-50)=>{ctx.fillStyle=col;ctx.font='bold '+size+'px "Malgun Gothic",monospace';ctx.textAlign='left';ctx.fillText(str,x,y,width)}
 rect(-4,-4,w+8,h+8,'#121b26');rect(0,0,w,h,'#718691');rect(2,2,w-4,h-4,'#1b2935');rect(6,6,w-12,92,'#253947');rect(6,6,5,92,npc?.color??ice)
 const titles={npc:npc?.name+' · '+npc?.role,journal:'의뢰 · 도감',bag:'장비 · 가방 · 화물',build:'ASTER / 건설',plant:'설비 관리',market:'거래소 · 개인 노점'}
 let titleX=24
 if(screen==='npc'&&npc){ctx.drawImage(face(npc,0,t%480<160),20,8,58,84);titleX=92}
 text(titles[screen]||'개척 기록',titleX,37,gold,build?16:19)
 text(build?'R 회전 · 클릭 배치':selfPlayer.nick+'   레벨 '+rankOf(selfPlayer.life)+'   '+selfPlayer.life.cr+' 크레딧',titleX,66,ice,12)
 if(!build)text(screen==='npc'?npc?.line||'':'↑ ↓ 선택 · Enter 확인 · 마우스 클릭 · Esc 닫기',titleX,86,white,12)
 rows.slice(start,start+count).forEach((row,i)=>{
  const ry=108+i*(build?40:35),chosen=start+i===onlineChoice
  rect(build?12:19,ry,w-(build?24:38),build?37:32,chosen?'#405767':'#21323f')
  if(chosen)rect(build?12:19,ry,4,build?37:32,gold)
  const item=build?[...designs.values()].find(d=>row.text.startsWith(d.name+' · ')):null
  if(item){ctx.drawImage(buildingImage({key:item.key,dir}),12,ry-7,48,54);text(row.text,60,ry+21,chosen?gold:white,12,w-75)}
  else text(row.text,build?21:32,ry+22,chosen?gold:row.action?white:ice,build?12:14)
  onlineHits.push({x:x+(build?12:19)*s,y:y+ry*s,w:(w-(build?24:38))*s,h:(build?37:32)*s,index:start+i})
 })
 if(!build){text(rows[onlineChoice]?.text||'목록이 비어 있습니다.',26,352,ice,13);text('↑ ↓ 선택   Enter 확인   Esc 닫기',24,429,ice,14)}
 else text(placing?designs.get(placing)?.name||'대상 선택':'건축물을 선택하세요',17,h-18,gold,12)
 text(rows.length?(onlineChoice+1)+'/'+rows.length:'',w-65,h-23,gold,12,60)
 onlineHits.push({x:x+(w-35)*s,y:y+9*s,w:28*s,h:28*s,index:-1});text('×',w-30,31,ice,18,24)
 ctx.restore()
}
addEventListener('keydown',e=>{
 if(!screen||screen==='build'||dialogOpen||!selfPlayer||!['ArrowUp','ArrowDown','PageUp','PageDown','Enter','Escape'].includes(e.code))return
 e.preventDefault();e.stopImmediatePropagation();keys.clear()
 if(e.code==='Escape'){menu('');return}
 if(e.code==='Enter'){activateOnlineRow(onlineRows[onlineChoice]);return}
 onlineChoice=clamp(onlineChoice+(e.code==='ArrowUp'?-1:e.code==='ArrowDown'?1:e.code==='PageUp'?-6:6),0,Math.max(0,onlineRows.length-1))
},true)
screenCanvas.addEventListener('click',e=>{
 if(!screen||screen==='build'||dialogOpen)return
 const x=e.clientX*W/innerWidth,y=e.clientY*H/innerHeight,hit=onlineHits.find(r=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h)
 if(!hit){if(screen!=='build'){e.stopImmediatePropagation();e.preventDefault()}return}
 e.stopImmediatePropagation();e.preventDefault()
 if(hit.index===-1){menu('');return}
 onlineChoice=hit.index;activateOnlineRow(onlineRows[onlineChoice])
},true)
screenCanvas.addEventListener('wheel',e=>{
 if(!screen||screen==='build')return
 e.preventDefault();e.stopImmediatePropagation();onlineChoice=clamp(onlineChoice+Math.sign(e.deltaY),0,Math.max(0,onlineRows.length-1))
},{capture:true,passive:false})
