import*as f from'fs'
let e=s=>s.match(/[A-Z]+/g).map(x=>x.replace(/(.)\1*/g,m=>m.length+m[0])).join`\n`
try{let a=f.readdirSync('/input');if(!a[0])throw 0;try{f.mkdirSync('/output')}catch{}for(let n of a)f.writeFileSync('/output/'+n.slice(0,-3)+'.out',e(f.readFileSync('/input/'+n)+'')+'\n')}catch{console.log(e(f.readFileSync(0)+''))}