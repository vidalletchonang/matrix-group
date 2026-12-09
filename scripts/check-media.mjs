// Controllo: ogni foto/video deve comparire in UNA sola pagina del sito (per lingua) e una sola volta in quella pagina.
// Uso: npx next build && node scripts/check-media.mjs
import fs from 'fs';import path from 'path'
const root='.next/server/app/it',files=[]
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).forEach(e=>{const p=path.join(d,e.name);if(e.isDirectory())walk(p);else if(p.endsWith('.html'))files.push(p)})
walk(root);files.push('.next/server/app/it.html')
const seen=new Map();let bad=0
for(const f of files){const h=fs.readFileSync(f,'utf8').replace(/<link[^>]*>/g,'') // i preload non contano
  const ids=[...h.matchAll(/(?:images\.pexels\.com\/(?:photos|videos)\/|video-files\/)(\d+)\/|src="\/([a-z0-9-]+)(?:-(?:720|1600))?\.(?:webp|avif|mp4)/g)].map(m=>m[1]||m[2])
  // una stessa immagine può comparire più volte nello stesso tag (src + srcset): conta i tag
  const tags=[...h.matchAll(/<(?:img|video)\b[^>]*>/g)].map(m=>m[0])
  const perTag=tags.map(t=>[...new Set([...t.matchAll(/(?:images\.pexels\.com\/(?:photos|videos)\/|video-files\/)(\d+)\/|(?:src|poster)="\/([a-z0-9-]+?)(?:-(?:720|1600))?\.(?:webp|avif|mp4)/g)].map(m=>m[1]||m[2]))]).flat()
  const page=f.replace(root,'')||'/'
  perTag.forEach(id=>{if(id.startsWith('logo')||id==='fgas'||id==='tesla')return;const w=seen.get(id);if(w){bad++;console.log('DOPPIO',id,'in',w,'e',page)}else seen.set(id,page)})}
console.log(seen.size,'immagini/video, doppioni:',bad);process.exit(bad?1:0)
