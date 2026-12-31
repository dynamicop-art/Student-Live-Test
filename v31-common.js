import {initializeApp} from 'https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js';
import {getAuth,onAuthStateChanged,signOut} from 'https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js';
import {getFirestore,collection,doc,getDoc,getDocs,query,where,addDoc,setDoc,updateDoc,deleteDoc,writeBatch,runTransaction,serverTimestamp,onSnapshot} from 'https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js';
import {firebaseConfig,TEACHER_EMAIL} from './config.js';
export {doc,collection,getDoc,getDocs,query,where,addDoc,setDoc,updateDoc,deleteDoc,writeBatch,runTransaction,serverTimestamp,onSnapshot,onAuthStateChanged,signOut,TEACHER_EMAIL};
export const app=initializeApp(firebaseConfig),db=getFirestore(app),auth=getAuth(app),root=document.getElementById('studio'),nav=document.getElementById('nav31');
export const C={sessions:'v31Sessions',calendar:'v31Calendar',diary:'v31Diary',syllabus:'v31Syllabus',reports:'v31Reports',marks:'v31Marks',homework:'v31Homework',bank:'v31Bank',archive:'v31Archive',fees:'v31Fees',observations:'v31Observations'};
export const E=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined&&text!==null)n.textContent=String(text);if(cls)n.className=cls;return n};
export const panel=(title,...children)=>{const n=E('section',null,'panel');if(title)n.append(E('h2',title));n.append(...children);return n};
export const item=(title,sub,...children)=>{const n=E('article',null,'item31');if(title)n.append(E('h3',title));if(sub)n.append(E('p',sub,'muted'));n.append(...children);return n};
export const group=(...children)=>{const n=E('div',null,'actions');n.append(...children);return n};
export const fields=(...children)=>{const n=E('div',null,'fields');n.append(...children);return n};
export const label=(text,input,wide=false)=>{const n=E('label',text,wide?'wide':'');input.setAttribute('aria-label',text);n.append(input);return n};
export function field(type,value='',placeholder=''){const n=E('input');n.type=type;n.value=value;n.placeholder=placeholder;return n}
export function area(value='',placeholder=''){const n=E('textarea');n.value=value;n.placeholder=placeholder;return n}
export function select(options,value=''){const n=E('select');for(const [v,l] of options)n.add(new Option(l,v));if(options.some(x=>x[0]===value))n.value=value;return n}
export const button=(title,fn,cls='secondary')=>{const n=E('button',title,cls);n.type='button';n.onclick=fn;return n};
export const link=(title,url,cls='secondary')=>{const n=E('a',title,'btn31 '+cls);n.href=url;return n};
export function status(){const s=E('p','','status31');s.setAttribute('role','status');return s}
export function action(title,s,fn,cls=''){const b=button(title,async()=>{if(b.disabled)return;b.disabled=true;s.classList.remove('problem');s.textContent='Working…';try{const msg=await fn();s.textContent=msg||'Saved.';}catch(e){s.textContent=e?.message||String(e);s.classList.add('problem');}finally{b.disabled=false;}},cls);return b}
export const day=(d=new Date())=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(d);
export const month=()=>day().slice(0,7);
export const safeId=(...parts)=>parts.map(v=>encodeURIComponent(String(v))).join('__');
export const stampDate=v=>{if(!v)return '';let d=v.toDate?v.toDate():typeof v.seconds==='number'?new Date(v.seconds*1000):new Date(v);return Number.isNaN(d.getTime())?'':day(d)};
export const getRows=async (name,...filters)=>(await getDocs(filters.length?query(collection(db,name),...filters):collection(db,name))).docs.map(d=>({...d.data(),id:d.id}));
export const put=(name,id,value,merge=false)=>setDoc(doc(db,name,id),value,{merge});
export const make=(name,value)=>addDoc(collection(db,name),value);
export const remove=(name,id)=>deleteDoc(doc(db,name,id));
export function dl(name,content,type='text/plain'){const u=URL.createObjectURL(new Blob([content],{type}));const a=E('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),500);}
export function printText(title,body){const w=window.open('','_blank');if(!w)throw Error('Allow pop-ups to print.');w.document.title=title;const css=w.document.createElement('style');css.textContent='body{font:15px/1.65 system-ui;padding:32px;max-width:800px;margin:auto;color:#222}h1{font-size:24px}pre{white-space:pre-wrap;font:inherit}@media print{button{display:none}}';w.document.head.append(css);const h=w.document.createElement('h1');h.textContent=title;const p=w.document.createElement('pre');p.textContent=body;const b=w.document.createElement('button');b.textContent='Print / Save as PDF';b.onclick=()=>w.print();w.document.body.append(h,p,b);}
export function wa(phone,text){phone=String(phone||'').replace(/[+\s()-]/g,'');if(phone&&!/^\d{8,15}$/.test(phone))throw Error('Invalid phone number. Use country code.');window.open('https://wa.me/'+phone+'?text='+encodeURIComponent(text),'_blank','noopener,noreferrer');}
export function menu(tabs,current,fn){nav.replaceChildren();for(const [id,title,icon] of tabs){const b=button('',()=>fn(id));b.append(E('span',icon),E('b',title));b.setAttribute('aria-current',current===id?'page':'false');nav.append(b)}nav.hidden=false;}
export const requireText=(v,label,max=500)=>{v=String(v||'').trim();if(!v||v.length>max)throw Error(label+' is required (max '+max+' characters).');return v};
export const validDay=v=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(v))throw Error('Choose a valid date.');return v};
export const validMonth=v=>{if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(v))throw Error('Choose a valid month.');return v};
export const numeric=(v,min,max,label)=>{const n=Number(v);if(v===''||!Number.isFinite(n)||n<min||n>max)throw Error(label+' must be '+min+'–'+max);return n};
export const tabs=(choices,current,fn)=>{const div=E('div',null,'actions');for(const [v,l] of choices)div.append(button(l,()=>fn(v),current===v?'':'secondary'));return div};
export const empty=(msg='No records yet.')=>E('p',msg,'muted');
export async function applyAppearance(uid=''){
 const rootStyle=document.documentElement.style,presets={violet:'#6d28d9',ocean:'#2563eb',emerald:'#08796b',rose:'#be185d',sunset:'#b94a09',indigo:'#4338ca',cocoa:'#795436'},hex=x=>typeof x==='string'&&/^#[0-9a-f]{6}$/i.test(x);
 function apply(p){
  const base=presets[p?.preset]||presets[localStorage.getItem('studentColorTheme')]||presets.violet,colors=p?.colors||{},c=hex(colors.all)?colors.all:base;
  const dark=p?.dark===true;document.documentElement.classList.toggle('c31-dark',dark);rootStyle.setProperty('--accent',dark?'#c4aff7':'color-mix(in srgb,'+c+' 68%,#27203d)');for(const k of ['background','profile','cards','navigation','buttons']){const v=hex(colors[k])?colors[k]:c;rootStyle.setProperty('--c31-'+k,v);}
  rootStyle.setProperty('--c31-tint',Math.max(10,Math.min(85,Number(p?.tint)||35))+'%');rootStyle.setProperty('--c31-radius',Math.max(4,Math.min(28,Number(p?.radius)||16))+'px');rootStyle.setProperty('font-size',Math.max(90,Math.min(120,Number(p?.font)||100))+'%');document.documentElement.classList.toggle('c31-calm',p?.motion==='reduced'||p?.motion==='compact');
 }
 try{let p=uid?JSON.parse(localStorage.getItem('v30:preferences:'+uid)||'null'):null;apply(p||{});if(uid){const d=await getDoc(doc(db,'studentPreferences',uid));if(d.exists())apply(d.data().settings||p||{});}}catch{}
}
