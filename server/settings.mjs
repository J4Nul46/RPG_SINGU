import profile from './production.json' with {type:'json'}
import {resolveProfile} from '../balance/rules.mjs'
export const production=profile
export const balance=resolveProfile(profile)
// Preserve object references held by the simulation tables.
export function applyLive(next){
 function update(a,b){
  if(Array.isArray(a))a.length=b.length
  for(const k in b){
   if(b[k]&&typeof b[k]==='object'&&a[k])update(a[k],b[k])
   else a[k]=structuredClone(b[k])
  }
 }
 update(balance,next)
}
