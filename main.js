(function(){
var root=document.documentElement,btn=document.getElementById('theme');
var saved=null;try{saved=localStorage.getItem('theme')}catch(e){}
var t=saved||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
function set(v){root.setAttribute('data-theme',v);btn.textContent=v==='dark'?'☀ Light mode':'☾ Night mode';btn.setAttribute('aria-label','Switch to '+(v==='dark'?'light':'night')+' mode');try{localStorage.setItem('theme',v)}catch(e){}}
set(t);btn.onclick=function(){set(root.getAttribute('data-theme')==='dark'?'light':'dark')};
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('.bar span').forEach(function(s){s.style.width=s.dataset.w+'%'});io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
var el=document.getElementById('typed');
if(el){var txt='Introduce yourself as an IT student who builds with AI.';var i=0;
var out=document.getElementById('answer');
(function type(){if(i<=txt.length){el.textContent=txt.slice(0,i++);setTimeout(type,45)}else{out.textContent='Hi, I am Amir Ali. I design prompts and explore artificial intelligence at the University of Sindh, Jamshoro.'}})()}
var f=document.getElementById('cf');
if(f)f.onsubmit=function(e){e.preventDefault();var d=new FormData(f);
location.href='mailto:amirlakhan0009@gmail.com?subject='+encodeURIComponent('Portfolio message from '+d.get('name'))+'&body='+encodeURIComponent(d.get('msg')+'\n\n'+d.get('email'));
document.getElementById('ok').textContent='Opening your email app…'}
})();
