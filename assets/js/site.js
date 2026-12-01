(()=>{'use strict';
const root=document.documentElement,template=document.getElementById('mfs-english');
const contentNodes=()=>[...document.body.children].filter(node=>!['mfs-data','mfs-english'].includes(node.id));
const ru=contentNodes().map(n=>n.cloneNode(true));
const metaKeys=['meta[name="description"]','meta[property="og:description"]'];
const ruTitle=document.title,ruDescriptions=metaKeys.map(k=>document.querySelector(k)?.getAttribute('content')||'');
let lang='ru',active='all',query='';
function init(){
 const input=document.querySelector('#project-search'),buttons=[...document.querySelectorAll('.filter')],cards=[...document.querySelectorAll('.project')],empty=document.querySelector('#no-results'),count=document.querySelector('#results-count');
 function filter(){const q=query.trim().toLocaleLowerCase(lang);let n=0;for(const card of cards){const visible=(active==='all'||card.dataset.category===active)&&card.textContent.toLocaleLowerCase(lang).includes(q);card.hidden=!visible;if(visible)n++}if(empty)empty.hidden=n!==0;if(count)count.textContent=`${lang==='en'?'Found':'Найдено'}: ${n} / ${cards.length}`;}
 if(input)input.value=query;
 buttons.forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.filter===active));b.addEventListener('click',()=>{active=b.dataset.filter;buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filter()})});
 input?.addEventListener('input',()=>{query=input.value;filter()});filter();
 const menu=document.querySelector('.menu'),nav=document.querySelector('.navlinks');
 menu?.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(opened))});
 nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
 document.querySelectorAll('[data-language]').forEach(a=>a.addEventListener('click',ev=>{if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;ev.preventDefault();setLanguage(a.dataset.language,true);document.querySelector(`[data-language="${lang}"]`)?.focus({preventScroll:true})}));
}
function setLanguage(next,updateURL=false){
 next=next==='en'&&template?'en':'ru';
 if(next!==lang){
   contentNodes().forEach(n=>n.remove());
   const fragment=document.createDocumentFragment();
   if(next==='en')fragment.append(template.content.cloneNode(true));else for(const n of ru)fragment.append(n.cloneNode(true));
   document.body.prepend(fragment);lang=next;root.lang=lang;
   document.title=lang==='en'?template.dataset.title:ruTitle;
   metaKeys.forEach((k,i)=>document.querySelector(k)?.setAttribute('content',lang==='en'?template.dataset.description:ruDescriptions[i]));
   init();
 }
 try{localStorage.setItem('mfs-language',lang)}catch{}
 if(updateURL){try{const u=new URL(location.href);if(['https:','http:','file:'].includes(u.protocol)){u.searchParams.set('lang',lang);history.replaceState(null,'',u.href)}}catch{}}
}
root.classList.add('js');init();let requested=new URLSearchParams(location.search).get('lang');if(!['ru','en'].includes(requested)){try{requested=localStorage.getItem('mfs-language')}catch{}}setLanguage(requested);
if(location.hash&&lang==='en')requestAnimationFrame(()=>{let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}document.getElementById(id)?.scrollIntoView()});
})();
