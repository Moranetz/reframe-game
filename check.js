// node check.js index.html : fails if length or a question mark gives the best answer away
const s=require('fs').readFileSync(process.argv[2],'utf8'),i=s.indexOf('const DEALS = ['),j=s.indexOf('\n];',i)+3;
const D=new Function(s.slice(i,j)+'return DEALS')(),c={longest:0,middle:0,shortest:0},p=[];let onlyQ=0;
for(const d of D)for(const o of d.objections){const r=[...o.opts].sort((a,b)=>b.line.length-a.line.length).findIndex(x=>x.power=='strong');c[['longest','middle','shortest'][r]]++;
 if(o.opts.filter(x=>x.line.includes('?')).length==1&&o.opts.find(x=>x.power=='strong').line.includes('?'))onlyQ++;
 const q=[...o.opts].sort((a,b)=>a.line<b.line?-1:1);p.push(o.frame+'\n'+q.map((x,k)=>'  '+'ABC'[k]+') '+x.line).join('\n')+'\u0000'+'ABC'[q.findIndex(x=>x.power=='strong')])}
console.log(c,'best answer is the only question:',onlyQ);
if(process.argv[3]){require('fs').writeFileSync(process.argv[3],p.map((x,n)=>(n+1)+'. Buyer: '+x.split('\0')[0]).join('\n\n'));console.log('key',p.map(x=>x.split('\0')[1]).join(''))}
if(Math.max(...Object.values(c))>6)process.exit(1);
