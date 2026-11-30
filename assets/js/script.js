document.getElementById('yr').textContent=new Date().getFullYear();
(function(){
  var root=document.documentElement, btn=document.getElementById('theme-toggle');
  function label(){btn.setAttribute('aria-label',root.getAttribute('data-theme')==='light'?'Switch to dark theme':'Switch to light theme');}
  label();
  btn.addEventListener('click',function(){
    var next=root.getAttribute('data-theme')==='light'?'dark':'light';
    root.setAttribute('data-theme',next);
    label();
    try{localStorage.setItem('theme',next);}catch(e){}
  });
})();
(function(){
  var links=[].slice.call(document.querySelectorAll('nav a'));
  if(!('IntersectionObserver' in window)) return;
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id);});
      }
    });
  },{rootMargin:'-45% 0px -50% 0px'});
  ['about','skills','projects','contact'].forEach(function(id){io.observe(document.getElementById(id));});
})();
(function(){
  /* scroll reveal with a small stagger between siblings */
  var items=[].slice.call(document.querySelectorAll('section h2,.about > *,.skill,.proj,.contact p,.links'));
  if('IntersectionObserver' in window){
    document.documentElement.classList.add('js');
    var count=new Map();
    items.forEach(function(el){
      var n=count.get(el.parentNode)||0;
      count.set(el.parentNode,n+1);
      el.classList.add('reveal');
      el.style.setProperty('--d',(Math.min(n,6)*0.08)+'s');
    });
    var rio=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target);}
      });
    },{threshold:.15,rootMargin:'0px 0px -6% 0px'});
    items.forEach(function(el){rio.observe(el);});
  }
  /* cursor-following spotlight on glass cards */
  [].forEach.call(document.querySelectorAll('.skill,.proj,.contact'),function(el){
    el.addEventListener('pointermove',function(e){
      var r=el.getBoundingClientRect();
      el.style.setProperty('--mx',(e.clientX-r.left)+'px');
      el.style.setProperty('--my',(e.clientY-r.top)+'px');
    });
  });
})();
