const html=require('fs').readFileSync('index.html','utf8')
const assert=require('assert')
const nodes={},document={getElementById(id){return nodes[id]??={scrollIntoView(){}}},addEventListener(){},querySelectorAll(){return []}}, window={scrollTo(){}},localStorage={setItem(){},getItem(){}}
eval(html.split('<script>')[1].split('</script>')[0]+`
assert.equal(qs.length,75)
for(let i=0;i<19;i++){
intro(i);start(i)
while(pos<queue.length){
let t=qs[queue[pos]];assert(t.ref&&t.why&&new Set(options).size===3)
answer(options.indexOf(t.b));pos++;ask()
}}
assert.equal(miss().length,75)
retry()
while(pos<queue.length){answer(options.indexOf(qs[queue[pos]].a));pos++;ask()}
assert.equal(score,75)
for(let i=0;i<8;i++)oral(i)
notes();home();labs();trace(1);trace(2)
$('v').value=120;[1,0,0].forEach((n,i)=>$('r'+i).value=n);labs(1);assert($('out').innerHTML.includes('0.125')&&$('out').innerHTML.includes('0.375'));balance();assert($('out').innerHTML.includes('Balanced.'))
;[1500,18000,7200].forEach((n,i)=>$('d'+i).valueAsNumber=n);labs(2);assert($('out').innerHTML.includes('100.00 A'));assert.equal(steps.length,11);assert.equal(new Set(steps.flatMap(s=>s.ids)).size,75)
state.scores={};plan()
for(let i=0;i<11;i++){
lesson(i); study(i); assert.equal(queue.length,steps[i].ids.length)
while(pos<queue.length){let t=qs[queue[pos]];answer(options.indexOf(pos===0?t.c:t.a));pos++;ask()}
assert.equal(todo(i).length,1);study(i);answer(options.indexOf(qs[queue[0]].a));pos++;ask();assert.equal(todo(i).length,0)
}
plan(); assert.equal(passed(all),75); console.log('PASS',passed(all))
`)

