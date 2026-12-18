import {balance} from './server/settings.mjs'
import {take,frontier} from './career.mjs'
import {addStack} from './minerals.mjs'
// Trade inventory is the settlement supply locker. Listings escrow the offered asset.
export function exchange(book,accounts,owner,c){
 const a=accounts.get(owner)
 if(!a||!c||c.seq!==a.seq||!Number.isSafeInteger(c.seq))return false
 const {op,item,count,price}=c
 if(['buy','sell','stall','direct'].includes(op)){
  if(!Number.isSafeInteger(item)||!(balance.minerals[item]||balance.factory.goods.some(g=>g.id===item))||
   !Number.isSafeInteger(count)||count<=0||!Number.isSafeInteger(price)||price<=0||!Number.isSafeInteger(price*count))return false
  if(op==='direct'&&(!c.peer||owner===c.peer||!accounts.has(c.peer)))return false
  if(op==='buy'){
   if(a.cr<price*count)return false
   a.cr-=price*count
  }else if(!take(a.stock,item,count))return false
  book.orders.push({owner,id:book.next++,op,item,count,price,peer:op==='direct'?c.peer:null})
 }else{
  const i=book.orders.findIndex(r=>r.id===c.id),o=book.orders[i]
  if(!o)return false
  const total=o.price*o.count
  if(op==='cancel'&&owner===o.owner){
   if(o.op==='buy'){
    if(!Number.isSafeInteger(a.cr+total))return false
    a.cr+=total
   }else{
    const next=addStack(a.stock,o.item,o.count)
    if(!next)return false
    a.stock=next
   }
  }else if(op==='fill'&&o.owner!==owner&&(!o.peer||o.peer===owner)){
   const other=accounts.get(o.owner)
   if(!other)return false
   const buying=o.op==='buy',buyer=buying?other:a,seller=buying?a:other
   const next=addStack(buyer.stock,o.item,o.count),paid=total-Math.floor(total*(frontier.tax+frontier.fee)/100)
   if(!next||!Number.isSafeInteger(seller.cr+paid))return false
   if(buying){if(!take(seller.stock,o.item,o.count))return false}
   else if(buyer.cr<total)return false
   else buyer.cr-=total
   buyer.stock=next;seller.cr+=paid
   book.history.unshift({item:o.item,price:o.price,count:o.count})
   book.history.length=Math.min(book.history.length,frontier.history)
  }else return false
  book.orders.splice(i,1)
 }
 a.seq++;return true
}
