(function(){
  var body=document.body,bar=document.getElementById('ldbar'),loader=document.getElementById('loader');
  if(!bar||!loader)return;
  var start=Date.now(),p=0,loaded=document.readyState==='complete';
  var tick=setInterval(function(){
    p=Math.min(p+(loaded?18:Math.random()*7),loaded?100:90);
    bar.style.width=p+'%';
    if(p>=100&&Date.now()-start>1400){clearInterval(tick);loader.classList.add('done');body.classList.remove('loading');setTimeout(function(){loader.remove()},700)}
  },120);
  window.addEventListener('load',function(){loaded=true});
  setTimeout(function(){loaded=true},5000);
})();

(function(){
  var root=document.documentElement,btn=document.getElementById('theme');
  var saved=null;try{saved=localStorage.getItem('jt-theme')}catch(e){}
  var dark=saved?saved==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
  function setTheme(d){root.dataset.theme=d?'dark':'light';btn.textContent=d?'☀':'☾';try{localStorage.setItem('jt-theme',d?'dark':'light')}catch(e){}}
  setTheme(dark);btn.onclick=function(){setTheme(root.dataset.theme!=='dark')};
  if(!document.getElementById('picker'))return;

  var data=[
    ['Time and attendance','Face and fingerprint devices record every shift and feed payroll.'],
    ['POS systems','Cashier terminals with sales entry, receipts and end-of-day reports.'],
    ['Parking systems','Ticketing, barrier gates and cashier workflow for controlled lots.'],
    ['Warehouse and inventory','Barcode stock tracking with reports you can act on.']
  ];
  var slabs=[].slice.call(document.querySelectorAll('.slab')),picker=document.getElementById('picker'),
      rt=document.getElementById('rt'),rp=document.getElementById('rp'),cur=0,timer;
  var short=['Attendance','POS','Parking','Warehouse'];
  short.forEach(function(t,i){var b=document.createElement('button');b.textContent=t;b.onclick=function(){pick(i,true)};picker.appendChild(b)});
  function pick(i,user){
    cur=i;if(user)clearInterval(timer);
    slabs.forEach(function(s,k){s.setAttribute('aria-selected',k===i)});
    [].forEach.call(picker.children,function(b,k){b.setAttribute('aria-pressed',k===i)});
    rt.textContent=data[i][0];rp.textContent=data[i][1];
  }
  slabs.forEach(function(s,i){
    s.onclick=function(){pick(i,true)};
    s.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(i,true)}};
  });
  pick(0);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    timer=setInterval(function(){pick((cur+1)%4)},4200);
    var stage=document.getElementById('stage'),iso=document.getElementById('iso');
    stage.addEventListener('pointermove',function(e){
      var r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      iso.style.transform='rotateX('+(60-y*14)+'deg) rotateZ('+(-36+x*22)+'deg)';
    });
    stage.addEventListener('pointerleave',function(){iso.style.transform=''});
    [].forEach.call(document.querySelectorAll('.card'),function(c){
      c.addEventListener('pointermove',function(e){
        var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        c.style.transform='rotateY('+x*10+'deg) rotateX('+(-y*10)+'deg) translateY(-4px)';
      });
      c.addEventListener('pointerleave',function(){c.style.transform=''});
    });
  }

  var io=new IntersectionObserver(function(es){es.forEach(function(en){
    if(!en.isIntersecting)return;io.unobserve(en.target);
    var el=en.target,n=+el.dataset.n,t0=performance.now(),suffix=n>=1000?'K+':'+',target=n>=1000?n/1000:n;
    (function f(t){var p=Math.min((t-t0)/1200,1);el.textContent=Math.round(target*p)+(p<1?'':suffix);if(p<1)requestAnimationFrame(f)})(t0);
  })},{threshold:.6});
  [].forEach.call(document.querySelectorAll('[data-n]'),function(el){io.observe(el)});

  document.getElementById('form').onsubmit=function(e){
    e.preventDefault();var f=e.target;
    location.href='mailto:YOUR_EMAIL@jitech.example?subject='+encodeURIComponent('Inquiry: '+f.s.value)+'&body='+encodeURIComponent('Name: '+f.n.value+'\n\n'+f.m.value);
  };
})();