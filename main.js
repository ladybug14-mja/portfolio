(function(){
  var doc=document.documentElement;
  doc.classList.add('js');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Guests named in Burnouts episode titles (source: channel analytics sheet + @theburnouts)
  var guests=["Kris Jenner","Paris Hilton","Alex Cooper","Karlie Kloss","Tommy Hilfiger","Barbara Corcoran","Bobbi Brown","Rachel Zoe","Sara Blakely","Eileen Gu","Bryan Johnson","Gary Vee","Chelsea Handler","Rainn Wilson","Kara Swisher","Lilly Singh","Anine Bing","Chriselle Lim","Ava Max","Michael Rubin","Luis von Ahn","Sophia Amoruso","Rebecca Minkoff","Codie Sanchez","Sahil Bloom","Haley Baylee","Grace Beverley","Emily Oberg","Alli Webb","Harry Stebbings","Alyson Stoner","Simon Squibb","Danielle Guizio","Toni Breidinger","Chloe Shih","Iván Pol"];
  var ul=document.getElementById('names');
  ul.innerHTML=guests.map(function(g){return '<li>'+g+'</li>'}).join('');

  // Most watched long-form episodes (YouTube views, Aug 2026 analytics sheet)
  var eps=[
    ["kris","Kris Jenner","From flight attendant to billionaire","eSGd9ZR6CQ0","1.21M"],
    ["eileen","Eileen Gu","Confidence, identity and growing up biracial","5sPAyKrk0-s","1.05M"],
    ["bobbi","Bobbi Brown","The makeup mistakes to stop making","jGxiJAsyp2w","558K"],
    ["barbara","Barbara Corcoran","Why she doesn't believe in saving money","8GWTRXggJQ0","511K"],
    ["alex","Alex Cooper","Call Her Daddy and a $100M+ media company","oq7-p1NjMQE","453K"],
    ["bryan","Bryan Johnson","The billionaire trying to be the healthiest human alive","TvhJn_U4WR8","416K"]
  ];
  document.getElementById('eps').innerHTML=eps.map(function(e,i){
    return '<li><a href="https://www.youtube.com/watch?v='+e[3]+'" target="_blank" rel="noopener"><span class="ep-n">0'+(i+1)+'</span><img src="img/'+e[0]+'.jpg" alt="" loading="lazy"><span><span class="ep-guest">'+e[1]+'</span><span class="ep-t">'+e[2]+'</span></span><span class="ep-v">'+e[4]+' views</span></a></li>';
  }).join('');

  // Hero intro
  requestAnimationFrame(function(){setTimeout(function(){doc.classList.add('loaded')},60)});

  // Nav turns solid after the hero
  var nav=document.getElementById('nav'),hero=document.querySelector('.hero');
  function navState(){nav.classList.toggle('solid',window.scrollY>hero.offsetHeight-70)}

  // Credits roll tied to scroll
  var credits=document.getElementById('guests'),roll=document.getElementById('roll');
  if(reduce){doc.classList.add('no-roll')}
  function rollState(){
    if(reduce)return;
    var r=credits.getBoundingClientRect(),vh=window.innerHeight;
    var total=credits.offsetHeight-vh;
    var p=Math.min(1,Math.max(0,-r.top/total));
    var start=vh*0.42,end=vh*0.62-roll.offsetHeight; // finish with the producer credit in view
    roll.style.transform='translate3d(0,'+(start+p*(end-start))+'px,0)';
  }
  var ticking=false;
  function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(function(){navState();rollState();ticking=false})}}
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);
  navState();rollState();

  // Reveal on scroll
  var rv=document.querySelectorAll('.statement,.nums div,.case-head,.case-body>*,.duo figure,.tile,.ep-list li,.cover,.about-img,.about-body,.contact>*');
  if('IntersectionObserver' in window && !reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    rv.forEach(function(el){el.classList.add('rv');io.observe(el)});
  }

  // Phone videos play only while on screen
  var vids=document.querySelectorAll('video[data-src]');
  if('IntersectionObserver' in window){
    var vo=new IntersectionObserver(function(es){es.forEach(function(e){
      var v=e.target;
      if(e.isIntersecting){
        if(!v.src){v.src=v.dataset.src}
        if(!reduce){var p=v.play();if(p&&p.catch)p.catch(function(){})}
      }else{v.pause()}
    })},{threshold:.35});
    vids.forEach(function(v){vo.observe(v)});
  }
  if(reduce){document.querySelectorAll('video[autoplay]').forEach(function(v){v.removeAttribute('autoplay');v.pause()})}
})();

;(function(){document.querySelectorAll("a.mail[data-u]").forEach(function(a){var e=a.dataset.u+String.fromCharCode(64)+a.dataset.d;a.href="mai"+"lto:"+e;a.textContent=e;});})();
