const fs=require('node:fs'),assert=require('node:assert/strict')
const labs=require('node:vm').runInNewContext(fs.readFileSync('data.js','utf8')+fs.readFileSync('activities.js','utf8')+';labs')
function count(side){
 const result={}
 for(let term of side.split(' + ')){
 term=term.trim().replace(/\((aq|s|l|g)\)$/,'').normalize('NFKC').replace(/\(([A-Za-z0-9]+)\)(\d+)/g,(_,g,n)=>g.repeat(+n))
 const multiplier=Number(term.match(/^\d+/)?.[0]||1)
 term=term.replace(/^\d+/,'')
 assert.match(term,/^(?:[A-Z][a-z]?\d*)+$/)
 for(const [,symbol,n] of term.matchAll(/([A-Z][a-z]?)(\d*)/g))result[symbol]=(result[symbol]||0)+multiplier*Number(n||1)
 }
 return result
}
for(const l of labs){
 if(l.activity&&!l.activity.equation)continue
 const [left,right]=l[7].split(' → ')
 assert.deepEqual(count(left),count(right))
 console.log(l[7])
}
