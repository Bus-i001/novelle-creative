(function(){
  var nav=document.getElementById('nav');
  var mb=document.getElementById('menu');
  var hd=document.getElementById('hd');
  var topb=document.getElementById('top');

  // Phone menu
  if(mb&&nav){mb.onclick=function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)}}

  // Header shadow + back to top button
  window.addEventListener('scroll',function(){
    if(hd)hd.classList.toggle('sc',window.scrollY>10);
    if(topb)topb.classList.toggle('show',window.scrollY>600);
  },{passive:true});
  if(topb){topb.onclick=function(){window.scrollTo({top:0,behavior:'smooth'})}}

  // Portfolio filters
  var fb=document.querySelectorAll('.filters button');
  fb.forEach(function(b){
    b.onclick=function(){
      fb.forEach(function(x){x.classList.remove('on')});
      b.classList.add('on');
      document.querySelectorAll('#pgrid .pc').forEach(function(c){
        var show=b.dataset.f==='All'||c.dataset.c.split('|').indexOf(b.dataset.f)>-1;
        c.style.display=show?'':'none';
      });
    };
  });

  // Scroll animation
  var calm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(!calm&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting){
          var t=e.target;t.classList.add('in');io.unobserve(t);
          setTimeout(function(){t.style.transitionDelay='0ms'},1300);
        }
      });
    },{threshold:.1,rootMargin:'0px 0px -5% 0px'});
    document.querySelectorAll('main .card,main .pc,main h2,main .eyebrow,main .lead,main details,main .note,main tr,main .meta div,main .shots>figure,main .quote').forEach(function(el){
      var i=[].indexOf.call(el.parentNode.children,el);
      el.style.transitionDelay=Math.min(i,5)*90+'ms';
      el.classList.add('rv');
      io.observe(el);
    });
  }
})();
