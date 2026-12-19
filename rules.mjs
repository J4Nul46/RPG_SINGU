import {baseline} from './base.mjs'
function check(ok,path){if(!ok)throw Error('잘못된 밸런스 설정 · '+path)}
const num=(x,min=0,max=Number.MAX_SAFE_INTEGER)=>Number.isFinite(x)&&x>=min&&x<=max
const int=(x,min=0,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(x)&&num(x,min,max)
const positive=x=>num(x)&&x>0
const text=x=>typeof x==='string'&&x.trim().length>0
const optional=(v,test)=>v===null||test(v)
function unique(rows,key){check(new Set(rows.map(r=>r[key])).size===rows.length,key)}
function probability(rows,group){
 const sums=new Map()
 for(const r of rows){
  const k=group(r),bp=Math.round(r.percent*100)
  check(num(r.percent,0,100)&&Math.abs(r.percent*100-bp)<1e-8,'확률 소수 둘째 자리')
  sums.set(k,(sums.get(k)||0)+bp)
 }
 for(const [k,sum] of sums)check(sum===10000,k+' 확률 합계 '+sum/100+'%')
}
function shape(value,base,path){
 if(Array.isArray(base)){
  check(Array.isArray(value),path)
  if(base.length&&typeof base[0]==='object'&&!Array.isArray(base[0]))
   value.forEach((v,i)=>shape(v,base[0],path+'.'+i))
 }else if(base!==null&&typeof base==='object'){
  check(value&&Object.keys(value).sort().join('|')===Object.keys(base).sort().join('|'),path)
  for(const k of Object.keys(base))shape(value[k],base[k],path+'.'+k)
 }else if(typeof base==='string')check(text(value)||path.startsWith('설정.frontier.quests.')&&value==='',path)
 else if(base!==null)check(num(value,Number.MIN_SAFE_INTEGER),path)
}
export function validate(b){
 shape(b,baseline,'설정')
 const {minerals,shafts,mining:m,equipment:tools,supplies,character:c,ship,creatures:a,factory:f,economy:e}=b
 check(minerals.length&&shafts.length&&tools.length,'빈 표')
 const mineral=id=>int(id)&&!!minerals[id]
 function recipe(rows,ref){
  check(Array.isArray(rows)&&rows.every(r=>Array.isArray(r)&&r.length===2&&ref(r[0])&&int(r[1],1)),'재료')
  unique(rows,0)
 }
 minerals.forEach((v,i)=>check(v.id===i&&int(v.grade,0,4)&&positive(v.weight)&&int(v.units,1)&&positive(v.hardness)&&int(v.regen,1)&&/^#[a-f0-9]{6}$/i.test(v.color),'광물 '+i))
 check(int(m.baseMs,1)&&positive(m.range)&&int(m.wear,1)&&m.districts.every(text)&&int(m.normalYield,1)&&int(m.bonusYield,m.normalYield),'채굴')
 check(int(m.purityMin,0,100)&&int(m.purityMax,m.purityMin,100)&&int(m.bonusAt,m.purityMin,m.purityMax),'순도')
 check(int(c.statMin)&&int(c.statMax,c.statMin)&&int(c.statBase,0,c.statMin)&&int(c.stack,1)&&int(c.slots,1,36)&&int(c.initialTool,0,tools.length-1)&&positive(c.speed)&&positive(c.maxSlope),'캐릭터')
 unique(c.stats,'code')
 check(['TEC','LAB'].every(k=>c.stats.some(r=>r.code===k))&&c.stats.every(r=>int(r.initial,c.statMin,c.statMax)&&optional(r.efficiency,num)),'능력치')
 tools.forEach((t,i)=>{
  check(t.id===i&&positive(t.rating)&&positive(t.power)&&num(t.tech)&&num(t.labor)&&int(t.period,1)&&int(t.life,m.wear)&&int(t.charge)&&int(t.cost,0,t.charge)&&optional(t.price,num),'장비 '+i)
  recipe(t.recipe,mineral)
  check(i===c.initialTool?!t.recipe.length:t.recipe.length>0,'장비 재료 '+i)
 })
 for(const [k,v] of Object.entries(supplies)){
  check(v.recipe.length&&v.restore===(k==='battery'?'charge':'life'),'정비 '+k)
  recipe(v.recipe,mineral)
 }
 shafts.forEach((floor,i)=>{
  check(floor.floor===i+1&&floor.key===(i?'mine-'+(i+1):'mine')&&['lift','tunnel','stairs'].includes(floor.link),'갱도 '+i)
  const coords=(r,n)=>Array.isArray(r)&&r.length===n&&r.every(x=>num(x,-10000,10000))
  check(coords(floor.down,2)&&floor.rocks.every(r=>coords(r,2))&&floor.relief.every(r=>coords(r,5)&&r[2]>0&&r[3]>0),'지형 '+i)
  check(floor.sites.length&&floor.sites.every(r=>coords(r,3)&&int(r[2],0,m.districts.length-1)),'광맥 '+i)
  check(floor.deposits.length&&floor.deposits.every(r=>mineral(r.id)&&int(r.units,1)&&positive(r.strength)&&positive(r.difficulty)&&tools.some(t=>t.rating>=r.strength)),'매장량·강도 '+i)
  unique(floor.deposits,'id');probability(floor.deposits,()=>floor.key)
 })
 check(positive(ship.flightSec)&&int(ship.skipAfter)&&positive(ship.reach)&&positive(ship.gateReach)&&[ship.fuel,ship.fuelPerTrip,ship.payloadLimit].every(v=>optional(v,num)),'선박')
 function table(rows,fields){
  for(const r of rows)check(r&&Object.keys(r).length===Object.keys(fields).length&&Object.entries(fields).every(([k,test])=>test(r[k])),'후속 콘텐츠 '+Object.keys(fields))
 }
 const count=n=>int(n,1),id=n=>int(n),price=n=>num(n),percent=n=>num(n,0,100)
 table(c.growth,{level:count,xp:id,points:id});unique(c.growth,'level')
 for(const [key,v] of Object.entries(a))if(!Array.isArray(v))check(positive(v),key)
 check(a.width>=1600&&a.width<=5000&&a.regions.length>=7&&a.chunk>=64&&a.step<=.08&&a.aiRadius>=a.sight&&percent(a.retreat),'탐험 범위')
 check(int(a.north,940,2400)&&int(a.south,1024,2400)&&num(a.walkSample,.5,1.4)&&num(a.stepRun,9,20)&&num(a.stepRise,2,6)&&a.stepRise/a.stepRun<.6,'지형·계단')
 table(a.regions,{area:text,danger:count,population:n=>int(n,1,60),climate:text,span:n=>num(n,.75,1.3),tempC:n=>num(n,-273,300),mobility:positive,visibility:n=>num(n,.5,1),gravity:positive,drain:price,recovery:positive,output:positive,flux:price,nativePace:positive,nativeSense:positive});unique(a.regions,'area')
 check(a.regions.every(r=>r.gravity-r.flux>=.25)&&a.capacity>=a.shotCost&&a.exhaustedPace<=1,'중력·에너지')
 table(a.ranks,{name:text,percent,factor:positive,scale:positive});probability(a.ranks,()=> '등급')
 table(a.weapons,{name:text,attack:positive,stat:k=>c.stats.some(r=>r.code===k),gain:positive,reach:positive,arc:n=>positive(n)&&n<=360,delay:positive})
 check(a.weapons.length===2&&a.ranks.length===4,'장비·등급')
 table(a.species,{id,hp:count,attack:id,speed:positive,name:text,armor:id,temper:k=>['온순','선공','방어'].includes(k),style:k=>['물기','타격','돌진','충격파','투사'].includes(k),pack:count,reach:positive,sense:positive,delay:positive,wind:positive,xp:count,respawn:positive});unique(a.species,'id')
 const species=n=>a.species.some(r=>r.id===n)
 table(a.spawns,{id:species,area:k=>a.regions.some(r=>r.area===k),percent});probability(a.spawns,r=>r.area)
 table(a.loot,{id:species,group:text,item:text,count:id,percent});probability(a.loot,r=>r.id+'/'+r.group)
 for(const r of a.regions)check(a.spawns.some(v=>v.area===r.area),r.area)
 for(const s of a.species)check(a.spawns.some(v=>v.id===s.id)&&a.loot.some(v=>v.id===s.id)&&s.sense<a.aiRadius&&s.reach<=a.sight&&s.wind<s.delay,s.name)
 const build=b.construction,ore=n=>int(n,0,minerals.length-1)
 check(num(build.refund,0,1)&&num(build.relief,0,12)&&int(build.limit,1,2000)&&int(build.storage,1,36),'건설 범위')
 check(build.reserves.length===2&&count(build.reserves[0])&&int(build.reserves[1],build.reserves[0])&&build.ore.length===3&&build.ore.every(n=>[0,1,3].includes(n))&&new Set(build.ore).size===3,'광종')
 check(build.nodes.length>=3&&build.nodes.every(p=>p.length===2&&int(p[0],-840,840)&&int(p[1],-170,430)),'광맥 위치')
 check(int(build.scatter,0,16)&&count(build.requestBurst)&&positive(build.requestRate)&&build.offlineKit.reduce((n,row)=>n+Math.ceil(row[1]/c.stack),0)<=build.storage,'광맥·요청·보급함 용량')
 recipe(build.offlineKit,ore)
 unique(build.buildings,'key')
 check(build.buildings.length===baseline.construction.buildings.length,'시설 목록')
 for(const spec of build.buildings){
  check(baseline.construction.buildings.some(v=>v.key===spec.key)&&int(spec.group,0,4)&&int(spec.w,8,150)&&int(spec.d,8,120)&&int(spec.snap,1,32)&&spec.cost.length&&int(spec.slots,0,36)&&num(spec.energy)&&spec.ports.every(k=>['in','out','leftIn','rightIn','leftOut','rightOut'].includes(k))&&spec.recipes.every(k=>f.recipes.some(v=>v.id===k)),spec.key)
  recipe(spec.cost,ore)
 }
 const soil=b.subsoil,flag=n=>n===0||n===1
 check(int(soil.cell,16,64)&&positive(soil.range)&&positive(soil.slope)&&num(soil.craterMargin)&&count(soil.veinMs)&&count(soil.veinYield)&&soil.profiles.length===2&&soil.loose.length===2,'개척지 굴착')
 check(soil.springs.length===build.nodes.length&&soil.springs.every((r,i)=>r.id===i&&count(r.max)&&id(r.waitSec)&&positive(r.perMinute)&&flag(r.renew)),'고정 광맥 재생')
 check(soil.strata.length===2&&soil.strata.every((r,i)=>r.profile===i&&count(r.capacity)&&count(r.resetSec)&&flag(r.renew)),'지하 매장량')
 check(soil.limits.length===tools.length&&soil.limits.every((v,i)=>positive(v)&&(!i||v>soil.limits[i-1])),'장비 깊이')
 check(soil.layers.length&&soil.layers.every((r,i)=>count(r.ms)&&positive(r.meters)&&id(r.table)&&(!i||r.meters>soil.layers[i-1].meters)&&r.meters<=soil.limits.at(-1))&&soil.layers[0].meters<=soil.limits[0],'굴착 깊이')
 for(const row of soil.drops)check(int(row.profile,0,1)&&soil.layers.some(l=>l.table===row.table)&&(mineral(row.item)||int(row.item,-3,-1))&&flag(row.special)&&(!row.special||mineral(row.item)&&minerals[row.item].grade>=2)&&(row.item===-3?row.count===0:count(row.count)),'굴착 보상')
 probability(soil.drops,r=>r.profile+'/'+r.table)
 for(const r of soil.strata)for(const l of soil.layers)check(soil.drops.some(v=>v.profile===r.profile&&v.table===l.table),'지층 확률표 누락')
 const item=n=>mineral(n)||f.goods.some(v=>v.id===n)
 unique(f.goods,'id')
 check(f.goods.every(v=>count(v.id)&&!mineral(v.id))&&f.plans.length&&f.tiers.length&&int(f.tickMs,100,1000)&&int(f.offlineSec,1,86400)&&mineral(f.fuel)&&num(f.minSun,0,1)&&count(f.rigUnits),'공장 설정')
 for(const k of ['saveSec','wire','reach','fuelSec','solarSec','chargeKW','rigSec','boreSec'])check(positive(f[k]),k)
 recipe(f.upgrade,mineral)
 for(const t of f.tiers)check(positive(t.speed)&&count(t.yield)&&positive(t.watts)&&t.beltSec*1000>=f.tickMs&&count(t.batch)&&int(t.layer,0,soil.layers.length-1),'산업 등급')
 for(const p of f.plans){
  check(build.buildings.some(v=>v.key===p.machine)&&item(p.product)&&count(p.amount)&&positive(p.seconds)&&positive(p.kw)&&p.materials.length,'공정')
  recipe(p.materials,item)
 }
 table(f.recipes,{id,output:text,count,seconds:positive,power:price,inputs:r=>Array.isArray(r)&&r.length>0});unique(f.recipes,'id')
 for(const r of f.recipes)recipe(r.inputs,text)
 const u=b.frontier
 check(count(u.threshold)&&count(u.history)&&count(u.repeatSec)&&id(u.start)&&count(u.gameMs)&&count(u.gameCost)&&id(u.gamePrize)&&positive(u.reach)&&num(u.window,0,1)&&percent(u.tax)&&percent(u.fee)&&u.fee+u.tax<100,'경제')
 check(u.npcs.every((n,i)=>n.id===i&&positive(n.pace)&&id(n.roam)&&int(n.x,-50000)&&int(n.y,-50000)),'주민')
 check(u.quests.every((q,i)=>q.id===i&&id(q.cr)&&id(q.xp)&&!!u.npcs[q.npc]&&q.goals.split(' ').every(v=>/^[a-z0-9-]+:[1-9][0-9]*$/i.test(v))&&(!q.pre||q.pre.split('|').every(k=>+k<i&&!!u.quests[k]))&&(q.tool===-1||!!tools[q.tool])&&(q.ore===-1||mineral(q.ore))),'의뢰')
 const saleItem=k=>/^\d+$/.test(k)&&(mineral(+k)||f.goods.some(g=>g.id===+k))
 check(u.quests.every(q=>int(q.branch)&&(!q.choices||q.choices.split('|').length===q.after.split('|').length)&&q.goals.split(' ').every(pair=>{
  const [k,n]=pair.split(':')
  return count(+n)&&(!k.startsWith('deliver')||saleItem(k.slice(7)))&&(!k.startsWith('talk')||!!u.npcs[k.slice(4)])
 })),'분기·목표')
 check(u.goods.every(v=>id(v.tier)&&(saleItem(v.item)||['attack','armor','hull'].includes(v.item)&&!v.sell||v.item.startsWith('loot')&&!v.buy||v.item.startsWith('tool')&&!!tools[v.item.slice(4)]&&!v.sell)&&u.npcs[v.shop]&&id(v.buy)&&id(v.sell)&&id(v.stock)&&num(v.effect))&&u.jobs.every(j=>count(j.target)&&id(j.gain)),'상점·직업')
 table(e.prices,{item:text,buy:price,sell:price});unique(e.prices,'item')
 table(e.rewards,{id:text,credits:price,xp:id});unique(e.rewards,'id')
 check(optional(e.feePercent,percent)&&optional(e.taxPercent,percent),'세금·수수료')
 return b
}
export function resolveProfile(profile){
 check(profile?.version===1&&Array.isArray(profile.changes),'버전')
 const data=structuredClone(baseline),seen=new Set()
 for(const {path,value} of profile.changes){
  check(text(path)&&!seen.has(path),path)
  seen.add(path)
  const parts=path.split('.')
  let dest=data
  for(const [i,key] of parts.entries()){
   check(/^[A-Za-z0-9]+$/.test(key)&&Object.hasOwn(dest,key)&&(!Array.isArray(dest)||/^(0|[1-9][0-9]*)$/.test(key)),path)
   if(i===parts.length-1)dest[key]=structuredClone(value)
   else dest=dest[key]
  }
 }
 return validate(data)
}
export function diff(a,b,path=''){
 if(Object.is(a,b))return []
 if(a&&b&&typeof a==='object'&&typeof b==='object'&&(!Array.isArray(a)||a.length===b.length))
  return [...new Set([...Object.keys(a),...Object.keys(b)])].flatMap(k=>diff(a[k],b[k],path?path+'.'+k:k))
 return [{path,before:a,value:b}]
}

