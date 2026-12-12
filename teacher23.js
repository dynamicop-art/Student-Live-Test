// Keep existing form and list nodes (and their event handlers) intact.
function split(id,listId,labels=['Create','Manage']){
 const root=document.getElementById(id),start=document.getElementById(listId);if(!root||!start||start.parentElement!==root)return;
 const nodes=[...root.children],at=nodes.indexOf(start),a=document.createElement('div'),b=document.createElement('div'),nav=document.createElement('div');nav.className='teacher23-switch';
 for(const n of nodes.slice(0,at))a.append(n);for(const n of nodes.slice(at))b.append(n);
 const buttons=labels.map((label,i)=>{const x=document.createElement('button');x.type='button';x.textContent=label;x.onclick=()=>show(i);nav.append(x);return x;});
 function show(i){a.hidden=i!==0;b.hidden=i!==1;buttons.forEach((x,j)=>x.setAttribute('aria-pressed',String(i===j)));}root.append(nav,a,b);show(0);
}
for(const [id,list] of [['students','inviteList'],['subjects','subjectList'],['notes','noteList'],['announcements','annList'],['assignments','asgList']])split(id,list);
const catalog=document.querySelector('#tests .test-catalog-title');if(catalog){catalog.id='teacher23TestCatalog';split('tests',catalog.id,['Create test','Test library']);}
const dash=document.getElementById('dashboard');if(dash){const cards=[...dash.children].filter(x=>x.classList.contains('card'));if(cards.length===2){const nav=document.createElement('div');nav.className='teacher23-switch';['Overview','Revision priority'].forEach((label,i)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>{cards.forEach((c,j)=>c.hidden=i!==j);dash.querySelector('.statgrid').hidden=i!==0;[...nav.children].forEach((x,j)=>x.setAttribute('aria-pressed',String(i===j)));};nav.append(b);});dash.prepend(nav);nav.firstChild.click();}}
