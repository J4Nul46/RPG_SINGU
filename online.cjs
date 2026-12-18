const fs=require('node:fs'),vm=require('node:vm')
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r','')
function part(file,start='',end=''){
 const s=read(file),i=s.indexOf(start),j=end?s.indexOf(end,i+1):s.length
 if(i<0||j<0)throw Error(file+' fragment')
 return s.slice(i,j)
}
const core=['minerals.mjs','career.mjs','land.mjs','construction.mjs','subsoil.mjs','factory.mjs','world.js','art.js'].map(read).join('\n;\n').replace(/^import .*$/gm,'').replace(/^export /gm,'')
const zones=part('zones.js','','function deckStrip')
fs.writeFileSync('server/map.mjs',"import {balance} from './settings.mjs'\n"+core.slice(0,core.lastIndexOf("function surface("))+part("art.js","function hash","const shale")+"\n;"+zones+`
let estate
const maps=new Map()
export function terrain(a){
 zone=a.zone;estate=a.estate
 if(zone==='base'||!maps.has(zone)){
  props=fixtures(zone);maps.set(zone,props)
  if(zone==='field')indexRocks()
 }else props=maps.get(zone)
 return {valid,advance,district,canTraverse,settlements,hub,atmosphere}
}`)
const client=['const balance='+JSON.stringify(require('./server/settings.mjs').balance,(k,v)=>k==='offlineKit'?undefined:v),core,read('canyon.js'),read('sprites.js').replace('frame=-1){','frame=-1,tone=suitWhite){').replace('[suitInk,suitWhite,suitGold,suitIce]:','[suitInk,tone,suitGold,suitIce]:').replace('pilotFrames(fallback)','pilotFrames(fallback,tone=suitWhite)').replace('Math.floor(id/3)-1,frame)','Math.floor(id/3)-1,frame,tone)'),read('zones.js'),part('vessel.js','','function consoleAt'),part('builder.js','function baseScene','const plan='),part('hunt.js','function caveRoof','function drawWild'),part('travel.js','function visitorFrame','function crowd'),part('town.js','function face','const offered'),part('engine.js','','const p={'),part('engine.js','const masks','const motes'),part('mining.js','const oreArt','function notifyMiner'),part('mining.js','const veinArt','function drawVeins'),part('digging.js','const holes','function clearPitCache'),part('belts.js','function beltPoint','function routeError').replace('siteError(estate,p,b)','siteError(estate,selfPlayer,b)'),part('belts.js','const parcelArt'),part('town.js','const goalLabels','for(const n of frontier.npcs)'),read('client/game.js'),read('client/view.js')].join('\n;')
new vm.Script(client)
if(/ADMIN_PASSWORD|PEPPER|LOCAL_TEST|ADMIN_TOTP|devMode|sandboxOwner|testFuel|indexedDB|localStorage|offlineBuild/.test(client))throw Error('offline code')
fs.mkdirSync('public/assets',{recursive:true})
fs.writeFileSync('public/assets/game.js','(()=>{\n'+client+'\n})()')

