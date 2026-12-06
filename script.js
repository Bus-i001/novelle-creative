var m=document.getElementById('m'),nav=document.getElementById('nav'),mb=document.getElementById('menu'),md=document.querySelector('meta[name=description]'),topb=document.getElementById('top');
var calm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches;

function reveal(){
 if(calm||!('IntersectionObserver' in window))return;
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add('in');io.unobserve(t);setTimeout(function(){t.style.transitionDelay='0ms'},1300)}})},{threshold:.1,rootMargin:'0px 0px -5% 0px'});
 document.querySelectorAll('#m .card,#m .pc,#m h2,#m .eyebrow,#m .lead,#m details,#m .note,#m tr,#m .meta div,#m .shots>figure,#m .quote').forEach(function(el){
  var i=[].indexOf.call(el.parentNode.children,el);el.style.transitionDelay=Math.min(i,5)*90+'ms';el.classList.add('rv');io.observe(el)})}

function wire(){
 document.querySelectorAll('.filters button').forEach(function(b){b.onclick=function(){
  document.querySelectorAll('.filters button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
  document.querySelectorAll('#pgrid .pc').forEach(function(c){c.style.display=(b.dataset.f==='All'||c.dataset.c.split('|').indexOf(b.dataset.f)>-1)?'':'none'})}})}

function route(){
 try{
  var h=(location.hash||'#home').slice(1),k=h,html;
  if(h.indexOf('project-')===0){
   var id=h.split('-')[1],p=PROJ.filter(function(x){return x.id==id})[0];
   html=project(id);k='portfolio';
   document.title=(p?p.t:'Project')+' — Novelle Creative portfolio';
   if(md)md.content=p?p.d:PAGES.portfolio[1];
  }else{
   if(!V[h]){h='home';k='home'}
   html=V[h]();document.title=PAGES[h][0];if(md)md.content=PAGES[h][1];
  }
  m.innerHTML='<div class="page">'+html+'</div>';
  document.querySelectorAll('nav a').forEach(function(a){var on=a.getAttribute('href')==='#'+k;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  nav.classList.remove('open');mb.setAttribute('aria-expanded','false');
  window.scrollTo(0,0);wire();reveal();
 }catch(err){
  m.innerHTML='<div style="padding:60px 24px;max-width:700px;margin:0 auto"><h2>Something went wrong</h2><p>Please send this message to Claude: '+err.message+'</p></div>';
 }}

mb.onclick=function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)};
topb.onclick=function(){window.scrollTo({top:0,behavior:'smooth'})};
window.addEventListener('scroll',function(){document.getElementById('hd').classList.toggle('sc',window.scrollY>10);topb.classList.toggle('show',window.scrollY>600)},{passive:true});
window.addEventListener('hashchange',route);
route();
