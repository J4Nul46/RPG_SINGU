import {balance} from './server/settings.mjs'
import {addStack} from './minerals.mjs'
export const frontier=balance.frontier
export function pioneer(){
 return {cr:frontier.start,bank:0,xp:0,seq:0,log:[],scores:frontier.jobs.map(()=>0),events:{},active:{},done:{},track:null,branch:0,tools:[],plans:[],attack:0,armor:0,hull:0,title:null,stocks:frontier.goods.map(v=>v.stock),market:{orders:[],history:[],next:1}}
}
export function xpAt(level){
 let xp=(level-1)*frontier.threshold
 for(const v of balance.character.growth)if(v.level<level)xp+=v.xp-frontier.threshold
 return xp
}
export function rankOf(h){
 if(!balance.character.growth.length)return 1+Math.floor(h.xp/frontier.threshold)
 let lo=1,hi=Math.floor(h.xp/frontier.threshold)+balance.character.growth.length+2
 while(hi-lo>1){const mid=Math.floor((lo+hi)/2);if(xpAt(mid)<=h.xp)lo=mid;else hi=mid}
 return lo
}
export function record(h,event,n=1,job=-1){
 h.events[event]=(h.events[event]??0)+n
 if(job>=0){h.scores[job]+=n;h.xp+=frontier.jobs[job].gain*n}
}
export function journalEntry(h,msg){
 h.log.unshift(msg);h.log.length=Math.min(h.log.length,frontier.history)
}
export function available(h,q,now){
 return (!q.secret||h.events[q.secret])&&(!q.branch||h.branch===q.branch)&&(!q.pre||q.pre.split('|').some(i=>h.done[i]))&&(!h.done[q.id]||q.type==='반복'&&now-h.done[q.id]>=frontier.repeatSec*1000)
}
export const units=(slots,id)=>slots.reduce((n,v)=>n+(v?.id===id?v.count:0),0)
export function take(slots,id,n){
 if(!Number.isSafeInteger(n)||n<=0||units(slots,id)<n)return false
 for(let i=0;i<slots.length&&n;i++)if(slots[i]?.id===id){
  const k=Math.min(n,slots[i].count)
  slots[i]=k===slots[i].count?null:{id,count:slots[i].count-k};n-=k
 }
 return true
}
export function objectives(h,q,stock){
 return q.goals.split(' ').map(g=>{
  const [key,num]=g.split(':'),item=key.startsWith('deliver')?Number(key.slice(7)):null
  const have=item!=null?units(stock,item):(h.events[key]??0)-(h.active[q.id]?.[key]??0)
  return {key,item,have,need:+num}
 })
}
export function claimQuest(h,q,stock,now,choice){
 if(frontier.quests[q?.id]!==q||!Number.isSafeInteger(now)||now<1||!available(h,q,now))return false
 if(!h.active[q.id]){
  h.active[q.id]={...h.events};h.track=q.id;return 'accepted'
 }
 const next=stock.slice()
 for(const o of objectives(h,q,stock))if(o.have<o.need||o.item!=null&&!take(next,o.item,o.need))return false
 if(q.choices&&(!Number.isInteger(choice)||!q.choices.split('|')[choice-1]))return false
 const out=q.ore<0?next:addStack(next,q.ore,1)
 if(!out||!Number.isSafeInteger(h.cr+q.cr))return false
 stock.splice(0,stock.length,...out)
 if(q.choices)h.branch=choice
 if(q.tool>=0&&!h.tools.includes(q.tool))h.tools.push(q.tool)
 if(q.plan)h.plans.push(q.plan)
 h.cr+=q.cr;h.xp+=q.xp;h.done[q.id]=now;delete h.active[q.id]
 if(h.track===q.id)h.track=null
 journalEntry(h,q.title+' +'+q.cr+' CR')
 return 'paid'
}
export function tradeNPC(h,player,s,loot,shop,index,n,sell){
 const g=frontier.goods[index]
 if(!Number.isSafeInteger(index)||!g||g.shop!==shop||!Number.isSafeInteger(n)||n<1||typeof sell!=='boolean')return false
 const cost=n*(sell?g.sell:g.buy)
 if(!Number.isSafeInteger(h.stocks[index]+n)||!Number.isSafeInteger(cost)||!cost||!Number.isSafeInteger(h.cr+cost)||!sell&&(h.cr<cost||h.stocks[index]<n))return false
 const key=g.item
 if(key.startsWith('loot')){
  const name=key.slice(4)
  if(!sell||(loot.get(name)??0)<n)return false
  loot.set(name,loot.get(name)-n)
 }else if(key.startsWith('tool')){
  const id=Number(key.slice(4))
  if(n!==1||sell||player.owned.includes(id)||h.tools.includes(id))return false
  h.tools.push(id)
 }else if(['attack','armor','hull'].includes(key)){
  if(n!==1||sell||g.effect<=h[key])return false
  h[key]=g.effect
 }else{
  const id=Number(key),slots=balance.minerals[id]?player.bag:s.stock
  if(sell){if(!take(slots,id,n))return false}
  else{
   const next=addStack(slots,id,n)
   if(!next)return false
   slots.splice(0,slots.length,...next)
  }
 }
 h.cr+=sell?cost:-cost;h.stocks[index]+=sell?n:-n
 if(sell)record(h,'sell',1,4)
 journalEntry(h,g.name+' ×'+n+(sell?' +':' −')+cost+' CR')
 return true
}
export function bankMove(h,n,deposit){
 if(!Number.isSafeInteger(n)||n<=0||typeof deposit!=='boolean'||(deposit?h.cr:h.bank)<n||!Number.isSafeInteger((deposit?h.bank:h.cr)+n))return false
 h.cr+=deposit?-n:n;h.bank+=deposit?n:-n
 if(deposit)record(h,'deposit')
 journalEntry(h,(deposit?'입금 ':'출금 ')+n+' CR');return true
}

export function npcPos(n,t){
 const u=t*n.pace*.0005,c=Math.max(-1,Math.min(1,Math.sin(u)*1.4))
 return {x:n.x+Math.round(c*n.roam),y:n.y,frame:Math.abs(c)===1?0:Math.floor(t*n.pace/140)%8}
}
