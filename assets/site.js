(function(){'use strict';
var D=document,R=D.documentElement,$=function(s,p){return (p||D).querySelector(s)},$$=function(s,p){return [].slice.call((p||D).querySelectorAll(s))},off=function(){return false},cl=function(v){return Math.max(0,Math.min(1,v))},ss=function(a,b,v){v=cl((v-a)/(b-a));return v*v*(3-2*v)};
var h=new Date().getHours(),NIGHT=h>=20||h<5; /* 8 PM to 5 AM opens on the night photograph */
/* header */
var top=$('.top'),bg=$('.burger');
function shut(x){$$('.has.open').forEach(function(l){if(l!==x){l.classList.remove('open');$('button',l).setAttribute('aria-expanded','false')}});top.classList.toggle('open',!!$('.has.open')||(bg&&bg.getAttribute('aria-expanded')==='true'))}
if(bg){bg.setAttribute('role','button');bg.setAttribute('aria-expanded','false');bg.addEventListener('click',function(e){e.preventDefault();var o=bg.getAttribute('aria-expanded')!=='true';bg.setAttribute('aria-expanded',o);bg.textContent=o?'Close':'Menu';D.body.style.overflow=o?'hidden':'';shut()})}
$$('.has').forEach(function(l){var b=$('button',l),t,fine=matchMedia('(hover:hover) and (min-width:901px)');
  function set(o){l.classList.toggle('open',o);b.setAttribute('aria-expanded',o);shut(l)}
  b.addEventListener('click',function(e){if(fine.matches&&e.detail&&l.classList.contains('open'))return;set(!l.classList.contains('open'))});
  l.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'&&fine.matches){clearTimeout(t);set(true)}});
  l.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'&&fine.matches)t=setTimeout(function(){set(false)},160)});
  l.addEventListener('focusout',function(e){if(fine.matches&&!l.contains(e.relatedTarget))set(false)})});
D.addEventListener('keydown',function(e){if(e.key==='Escape'){var o=$('.has.open');shut();if(o)$('button',o).focus();else if(bg&&bg.getAttribute('aria-expanded')==='true')bg.click()}});
D.addEventListener('pointerdown',function(e){if(!e.target.closest('.has'))shut()});
/* the photograph: real water movement, and day turning to night */
var FS='precision highp float;varying vec2 v;uniform sampler2D A,B;uniform vec2 S,O,P;uniform float T,M,K;'+
'uniform vec4 W;uniform float F;void main(){vec2 u=O+S*v;float w=smoothstep(.632,.668,u.y),d=max(u.y-.628,0.);float z=1./(d+.035);'+
'vec2 k=vec2(sin(z*5.2+u.x*26.+T*1.1)+.6*sin(z*9.1-u.x*41.-T*1.7),sin(z*7.3-T*1.500+u.x*13.)+.5*sin(z*14.+T*2.1+u.x*37.));'+
'vec2 q=(u-P)*vec2(1.,1.366);float r=length(q);float g=exp(-r*16.)*K*w;k+=g*7.*vec2(sin(r*150.-T*7.))*normalize(q+1e-4);'+
'u+=k*vec2(.0026,.0019)*w*(.35+d*3.2)*(1.+F*max(0.,2.2-4.6*d));'+
'vec3 a=texture2D(A,(u-W.xy)/W.zw).rgb,b=texture2D(B,(u-W.xy)/W.zw).rgb;float up=1.-smoothstep(0.,.16,u.y);a=mix(a,texture2D(A,vec2(.5,.012)).rgb,up*F);b=mix(b,texture2D(B,vec2(.5,.012)).rgb,up*F);float dn=smoothstep(.84,1.,u.y)*F;a=mix(a,texture2D(A,vec2(.5,.985)).rgb,dn);b=mix(b,texture2D(B,vec2(.5,.985)).rgb,dn);float l=dot(b,vec3(.3,.59,.11));float sat=max(b.r,max(b.g,b.b))-min(b.r,min(b.g,b.b));'+
'float sky=1.-smoothstep(.36,.58,u.y);b=mix(b,l*vec3(.42,.60,.98),(1.-smoothstep(.05,.3,sat))*(.35+.65*sky));'+
'float e=smoothstep(0.,1.,clamp(M*1.5-u.y*.5,0.,1.));gl_FragColor=vec4(mix(a,b,e),1.);}';
var BASE=D.currentScript.src.replace(/assets\/site\.js.*$/,'');function at0(u){return u.replace(/^\//,BASE)}
/* no moving photo here (old device, blocked page): two stills that still go from day to night with the scroll */
function plain(el,get){if(el.dataset.wide)return function(){};var d=$('img',el),n=new Image;n.src=pic(el,'night');n.alt='';n.style.opacity=0;d.src=pic(el,'day');d.after(n);
  return function(){var ar=el.clientWidth/el.clientHeight,ia=1476/2016,s=get(ar),y=ar>ia?cl(s.y/(1-ia/ar))*100:50;stand(el);el.style.backgroundColor=ar<=ia&&s.m>.5?'#030a15':'';n.style.opacity=s.m;d.style.objectPosition=n.style.objectPosition='36% '+y+'%'}}
var SMALL=innerWidth<=700;function pic(el,k){return at0(el.dataset[SMALL?k+'m':k])}
function idle(f){var g=function(){(window.requestIdleCallback||function(h){setTimeout(h,300)})(f,{timeout:2500})};if(D.readyState==='complete')g();else addEventListener('load',g)}
/* tall screens: the whole photo, edge to edge, standing on the bottom; pushed down only if the words would touch the towers */
function whole(el,sy,go){var l=$('.film .a .lead'),h=el.clientHeight,t=0;if(l&&el.closest('.film'))t=l._b||(l._b=l.getBoundingClientRect().bottom-el.getBoundingClientRect().top+22);var o=Math.min(1-sy,.395-sy*t/h),b;if(go&&t){b=el._t||(el._t=$('.film .b p').offsetTop+$('.film .b').offsetTop-18);o+=(Math.max(o,.63-sy*b/h)-o)*ss(.14,.48,pr)}return o}
function stand(el){var r=el.clientWidth/el.clientHeight,ia=1476/2016,sy=ia/r;if(!el.closest('.film'))return;$$('img',el).forEach(function(x){x.style.transform=r>ia?'':'translateY('+((1-sy-whole(el,sy))/sy*el.clientHeight)+'px)'})}
var TOUCH=matchMedia('(pointer:coarse)').matches;
function near(el,f){new IntersectionObserver(function(x,o){if(x.some(function(e){return e.isIntersecting})){o.disconnect();f()}},{rootMargin:'900px 0px'}).observe(el)}
function photo(el,get){var c=D.createElement('canvas'),g;try{g=c.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'})}catch(e){}if(!g)return plain(el,get);
  var sh=function(t,s){var x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);return x},p=g.createProgram();
  g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));g.attachShader(p,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))return plain(el,get);
  g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,'a');var al=g.getAttribLocation(p,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,g.FLOAT,false,0,0);
  var U={};['A','B','S','O','P','T','M','K','W','F'].forEach(function(n){U[n]=g.getUniformLocation(p,n)});g.uniform1i(U.A,0);g.uniform1i(U.B,1);var wide=el.dataset.wide&&!SMALL;if(wide)g.uniform4f(U.W,0,0.3371,1,0.3504);else g.uniform4f(U.W,0,0,1,1);
  var alt=null,n=0,vis=false,raf=0,px=[.5,.8],pk=0,tk=0,lt=0,t0=performance.now();
  [pic(el,'day'),pic(el,'night')].forEach(function(src,i){var put=function(im){g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T].forEach(function(w){g.texParameteri(g.TEXTURE_2D,w,g.CLAMP_TO_EDGE)});g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);if(++n===2){el.classList.add('on');kick()}};
    /* unpack the photo off the main thread; the plain way is the backup */
    var old=function(){var im=new Image;im.crossOrigin='anonymous';im.onload=function(){put(im)};im.onerror=function(){if(!alt){alt=plain(el,get);alt()}};im.src=src};
    if(!window.createImageBitmap||!window.fetch)return old();
    fetch(src).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(x){return createImageBitmap(x)}).then(function(x){requestAnimationFrame(function(){put(x);x.close()})},old)});
  function size(){var r=Math.min(devicePixelRatio||1,SMALL?2.5:matchMedia('(pointer:coarse)').matches?2:1.5);c.width=Math.max(1,el.clientWidth*r);c.height=Math.max(1,el.clientHeight*r);g.viewport(0,0,c.width,c.height)}
  function draw(t){raf=0;if(n<2||!vis)return;var ar=c.width/c.height,ia=wide?.75:1476/2016,s=get(ar),sx,sy;sx=1;sy=ia/ar;var ox=0,oy=ar>ia?Math.max(0,Math.min(1-sy,s.y)):whole(el,sy,1);g.uniform1f(U.F,ar>ia?0:1);
    if(TOUCH&&!off()){var z=1-.08*(.5-.5*Math.cos((t-t0)/10000*Math.PI));ox=.42*(1-z);oy=.56-(.56-oy)*z;sx=z;sy*=z;if(t-lt>3200&&pk<.12){lt=t;var uy=.68+.16*Math.random();px=[.15+.7*Math.random(),(uy-oy)/sy];tk=2.2}}
    pk+=(tk-pk)*.06;tk*=.97;g.uniform2f(U.S,sx,sy);g.uniform2f(U.O,ox,oy);g.uniform2f(U.P,ox+sx*px[0],oy+sy*px[1]);g.uniform1f(U.T,off()?0:(t-t0)/1000);g.uniform1f(U.M,s.m);g.uniform1f(U.K,off()?0:pk);g.drawArrays(g.TRIANGLE_STRIP,0,4);if(!off())kick()}
  function kick(){if(alt)return alt();if(!raf&&vis)raf=requestAnimationFrame(draw)}
  el.parentNode.addEventListener('pointermove',function(e){var b=el.getBoundingClientRect();px=[(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height];tk=1;kick()},{passive:true});
  if(TOUCH)['touchstart','touchmove'].forEach(function(k){el.parentNode.addEventListener(k,function(e){var q=e.touches[0],b=el.getBoundingClientRect();px=[(q.clientX-b.left)/b.width,(q.clientY-b.top)/b.height];tk=3;lt=performance.now();kick()},{passive:true})});
  el.appendChild(c);size();addEventListener('resize',function(){size();kick()});new IntersectionObserver(function(x){vis=x[0].isIntersecting;kick()}).observe(el);return kick}
var film=$('.film'),kicks=[],pr=0;
function filmStep(){if(!film)return;var b=film.getBoundingClientRect(),len=b.height-innerHeight;pr=cl(-b.top/len);
  var a=$('.film .a'),o=1-ss(.06,.26,pr);a.style.opacity=o;a.style.transform='translateY('+(-pr*260)+'px)';a.style.visibility=o<.02?'hidden':'';$('.film .cue').style.opacity=1-ss(0,.1,pr);
  $('.film .shade').style.opacity=1-.55*ss(.2,.5,pr);$('.film .shade2').style.opacity=ss(.3,.46,pr);
  $$('.film .b p').forEach(function(p,i){var s=.44+i*.155;p.classList.toggle('on',pr>=s);p.classList.toggle('now',pr>=s&&(i===2||pr<s+.155))})}
var tall=$('.film .shot');function restand(){if(scrollY>4)return;$('.film .a .lead')._b=tall._t=0;stand(tall)}
if(tall){restand();addEventListener('resize',restand);if(D.fonts&&D.fonts.ready)D.fonts.ready.then(restand)}
if(film)idle(function(){var k1=photo($('.shot',film),function(ar){var m=ss(.12,.52,pr),y0=Math.max(.19,.615-.7321/ar),y=ar>.7321?y0+(.415-y0)*ss(.04,.56,pr):.0+.16*ss(.04,.56,pr);return {y:y,m:NIGHT?1-m:m}});if(k1)kicks.push(k1);scroll()});if(film&&NIGHT)film.classList.add('nt');
$$('.city .shot').forEach(function(s){near(s,function(){var k=photo(s,function(ar){return {y:SMALL?.24:.6865-.75/ar,m:0}});if(k){kicks.push(k);k()}})});
var tc=$('meta[name="theme-color"]');
function scroll(){if(tc&&film)tc.content=film.getBoundingClientRect().bottom<90?'#ffffff':'#1c2c47';if(top.classList.contains('over'))top.classList.toggle('solid',film?film.getBoundingClientRect().bottom<90:scrollY>40);filmStep();kicks.forEach(function(k){k()});words()}
/* words that light up as they are read */
var W=$$('.wd').map(function(q){q.innerHTML=q.textContent.trim().split(/\s+/).map(function(w){var s=D.createElement('span');s.textContent=w;return s.outerHTML}).join(' ');return q});
function words(){W.forEach(function(q){var b=q.getBoundingClientRect(),p=cl((innerHeight*.86-b.top)/(innerHeight*.5)),s=$$('span',q),n=Math.ceil(p*s.length);s.forEach(function(x,i){x.classList.toggle('on',i<n)})})}
var tick=0;addEventListener('scroll',function(){if(!tick){tick=1;requestAnimationFrame(function(){tick=0;scroll()})}},{passive:true});addEventListener('resize',scroll);
/* arrive once, then stay */
var seen=function(els,f,m){var io=new IntersectionObserver(function(l){l.forEach(function(x){if(x.isIntersecting){io.unobserve(x.target);f(x.target)}})},{rootMargin:m||'0px 0px -10% 0px'});els.forEach(function(x){io.observe(x)})};
seen($$('[data-r]'),function(x){x.classList.add('in')});
seen($$('.nums [data-n]'),function(x){var to=+x.dataset.n,t0=0;if(off())return;x.textContent=0;requestAnimationFrame(function f(t){t0=t0||t;var p=cl((t-t0)/1300);x.textContent=Math.round(to*(1-Math.pow(1-p,4)));if(p<1)requestAnimationFrame(f)})});
/* services: four groups, one scene each */
$$('.svc').forEach(function(v){var L=$$('.acc>li',v),S=$$('.scn',v),acc=$('.acc',v),i=0,t=0,auto=!off(),ty=0;
  function type(){var r=$('.scn.on .r',v);clearInterval(ty);if(!r)return;var s=r.dataset.t;if(off()){r.textContent=s;return}var n=0;r.textContent='';ty=setInterval(function(){r.textContent=s.slice(0,++n);if(n>=s.length)clearInterval(ty)},26)}
  function show(n,user){i=n;if(user){auto=false;acc.classList.remove('auto')}L.forEach(function(l,k){var o=k===n;l.classList.toggle('on',o);$('button',l).setAttribute('aria-expanded',o)});S.forEach(function(s,k){s.classList.toggle('on',k===n)});type();clearTimeout(t);if(auto)t=setTimeout(function(){show((n+1)%L.length)},7000)}
  L.forEach(function(l,k){$('button',l).addEventListener('click',function(){show(k,true)})});v.addEventListener('pointerdown',function(){auto=false;clearTimeout(t);acc.classList.remove('auto')});v.addEventListener('focusin',function(){auto=false;clearTimeout(t);acc.classList.remove('auto')});
  S.forEach(function(s){s.classList.remove('on')});seen([v],function(){if(auto)acc.classList.add('auto');show(i)},'0px 0px -30% 0px')});
D.addEventListener('click',function(e){var b=e.target.closest('button.sw');if(b){var o=b.getAttribute('aria-checked')!=='true';b.setAttribute('aria-checked',o);$('.say',b.closest('.card')).textContent=o?b.dataset.on:b.dataset.no;return}
  b=e.target.closest('[data-act]');if(b){var a=b.closest('.act');$('.res',a).textContent=b.dataset.act;$$('[data-act]',a).forEach(function(x){x.setAttribute('aria-pressed',x===b)})}});
/* the buyer's question: pick an assistant in the running line and the card asks that one */
var ask=$('.ask'),biz=$('#biz'),AI=['ChatGPT','Claude','Gemini','Grok','Perplexity'],askNow=null;
if(ask){var Q=JSON.parse(ask.dataset.q),qi=0,ai=0,qe=$('.q',ask),me=$('.me',ask),t1=0,t2=0;
  var go=function(){clearInterval(t1);clearTimeout(t2);var s=Q[qi++%Q.length],n=0;$('.who b',ask).textContent=AI[ai%5];ask.classList.add('wait');qe.textContent='';t1=setInterval(function(){qe.textContent=s.slice(0,++n);if(n>=s.length){clearInterval(t1);setTimeout(function(){ask.classList.remove('wait')},350);t2=setTimeout(function(){ai++;go()},5600)}},34)};
  askNow=function(n){ai=AI.indexOf(n);go()};seen([ask],go)}
if(biz){var sf=biz.form,sm=$('#scan-m');biz.addEventListener('input',function(){biz.removeAttribute('aria-invalid');var v=biz.value.trim().replace(/^https?:\/\//i,'').replace(/^www\./i,'').split(/[\/?#]/)[0];me.textContent=v||'Your company'});
  sf.addEventListener('submit',function(e){var v=biz.value.trim();if(!v)return e.preventDefault(),biz.focus(),sm.textContent='Type your website first, such as yourcompany.com.';
    if(!/^(https?:\/\/)?[^\s\/.]+(\.[^\s\/.]+)+(\/\S*)?$/i.test(v)){e.preventDefault();biz.setAttribute('aria-invalid','true');sm.textContent='That does not look like a website. Try yourcompany.com.';return}
    e.preventDefault();var sl=D.createElement('a');sl.href='https://foundusingai.premierconnectai.com/scan/new?url='+encodeURIComponent(v);sl.target='_blank';sl.rel='noopener';sl.hidden=true;D.body.appendChild(sl);sl.click();sl.remove();sm.textContent='Your scan is open in a new tab.'})}
/* INS: drag the line across an ordinary screen and the same screen shows AI at work */
var wins=$$('.win'),tb=$$('.tabs button'),rest=function(){return innerWidth<=900?0:38};
wins.forEach(function(w){var rg=$('.rg',w),p=100,to=100,on=0,used=0,put=function(){w.style.setProperty('--p',p.toFixed(2));rg.value=p},st=function(){p+=(to-p)*(used?.24:.055);if(Math.abs(to-p)<.1){p=to;on=0;put();return}put();on=requestAnimationFrame(st)},mv=function(v){to=Math.max(0,Math.min(100,v));if(!on)on=requestAnimationFrame(st)};
  w._sweep=function(){used=0;cancelAnimationFrame(on);on=0;p=100;put();mv(rest())};
  var at=function(e){used=1;var b=w.getBoundingClientRect();mv((e.clientX-b.left)/b.width*100)};
  w.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'||e.buttons)at(e)});w.addEventListener('pointerdown',at);
  rg.addEventListener('input',function(){used=1;cancelAnimationFrame(on);on=0;p=to=+rg.value;put()})});
tb.forEach(function(b,i){b.addEventListener('click',function(){tb.forEach(function(x,n){x.setAttribute('aria-pressed',n===i);wins[n].classList.toggle('on',n===i)});wins[i]._sweep()})});
if(wins[0])seen([wins[0]],function(){wins[0]._sweep()});
if(TOUCH&&wins[0]){var wv=false,wt=false;var box=wins[0].parentNode;box.addEventListener('pointerdown',function(){wt=true});new IntersectionObserver(function(x){x.forEach(function(e){wv=e.isIntersecting})},{threshold:.4}).observe(wins[0]);
  setInterval(function(){if(wv&&!wt)wins[0]._sweep()},8000)}
D.addEventListener('touchstart',function(){},{passive:true});
/* the running line: it moves by itself, faster when you scroll, and slows under the cursor */
var MQ=$$('.mq').map(function(m){return {m:m,t:m.firstChild,x:0,s:+m.dataset.s,k:1,w:0}}),ly=scrollY,vy=0;
if(MQ.length){MQ.forEach(function(q){q.m.addEventListener('pointerenter',function(){q.slow=1});q.m.addEventListener('pointerleave',function(){q.slow=0});q.m.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;q.m.classList.add('pick');$$('button',q.m).forEach(function(x){x.classList.toggle('on',x.dataset.ai===b.dataset.ai)});if(askNow){askNow(b.dataset.ai);ask.scrollIntoView({block:'center',behavior:'smooth'})}})});
  var vis2=false,lt=0,rl=function(t){if(!vis2)return;var dt=Math.min(50,t-(lt||t));lt=t;vy+=((scrollY-ly)-vy)*.12;ly=scrollY;MQ.forEach(function(q){q.w=q.t.firstChild.offsetWidth;q.k+=((q.slow?.18:1)-q.k)*.06;q.x+=q.s*(dt*.075*q.k+Math.abs(vy)*.55);if(q.x<=-q.w)q.x+=q.w;if(q.x>0)q.x-=q.w;q.t.style.transform='translate3d('+q.x+'px,0,0)'});requestAnimationFrame(rl)};
  new IntersectionObserver(function(x){var v=x[x.length-1].isIntersecting;if(v&&!vis2){vis2=true;lt=0;ly=scrollY;requestAnimationFrame(rl)}else vis2=v}).observe($('.run'))}
/* the cursor: a ring that follows, takes the shape of a button, and pulls the button toward it */
if(matchMedia('(hover:hover) and (pointer:fine)').matches){var cu=D.createElement('div');cu.className='cur';D.body.appendChild(cu);var cx=0,cy=0,mx=0,my=0,cw=38,ch=38,hot=null,run2=0,MG='.btn,.go,.nav>li>a:not(.btn),.nav>li>button,.sw,.chip';
  var pk=D.createElement('div');pk.className='peek';D.body.appendChild(pk);var PD=$('#peek')?JSON.parse($('#peek').textContent):{},pc=null,qx=0,qy=0;
  var lp=function(){var tx=mx,ty=my,tw=38,th=38;if(hot){var b=hot.getBoundingClientRect(),ox=hot._x||0,oy=hot._y||0;hot._x=ox+((mx-(b.left-ox+b.width/2))*.28-ox)*.2;hot._y=oy+((my-(b.top-oy+b.height/2))*.34-oy)*.2;hot.style.transform='translate('+hot._x+'px,'+hot._y+'px)';tx=b.left+b.width/2;ty=b.top+b.height/2;tw=b.width+16;th=b.height+(hot.classList.contains('btn')?16:0)}
    cx+=(tx-cx)*.22;cy+=(ty-cy)*.22;cw+=(tw-cw)*.22;ch+=(th-ch)*.22;cu.style.width=cw+'px';cu.style.height=ch+'px';cu.style.margin=-ch/2+'px 0 0 '+-cw/2+'px';cu.style.borderRadius=(hot?10:19)+'px';cu.style.transform='translate3d('+cx+'px,'+cy+'px,0)';
    if(pc){var W=290,H=pk.offsetHeight,px=Math.min(innerWidth-W-16,mx+34),py=Math.max(90,Math.min(innerHeight-H-16,my-H/2));qx+=(px-qx)*.16;qy+=(py-qy)*.16;pk.style.transform='translate3d('+qx+'px,'+qy+'px,0) rotate('+Math.max(-5,Math.min(5,(px-qx)*.05))+'deg)'}
    run2=requestAnimationFrame(lp)};
  var drop=function(){if(!hot)return;var h=hot;hot=null;h.style.transition='transform .5s cubic-bezier(.2,.9,.2,1.300)';h.style.transform='';h._x=h._y=0;setTimeout(function(){if(h!==hot)h.style.transition=''},520)};
  D.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;mx=e.clientX;my=e.clientY;if(!run2){cx=qx=mx;cy=qy=my;run2=requestAnimationFrame(lp)}cu.classList.add('v');
    var h=e.target.closest(MG);if(h!==hot){drop();hot=h;if(h){h.style.transition='background .2s,color .2s';h._x=h._y=0}cu.classList.toggle('hit',!!h)}
    var a=e.target.closest('a[data-k]');if(a!==pc){pc=a;var d=a&&PD[a.dataset.k];pk.classList.toggle('v',!!d);if(d){pk.innerHTML=d[0]+'<ul></ul>';d[1].forEach(function(t){var l=D.createElement('li');l.textContent=t;pk.lastChild.appendChild(l)});if(!pk.style.transform){qx=mx;qy=my}}}},{passive:true});
  addEventListener('scroll',function(){drop();pc=null;pk.classList.remove('v')},{passive:true});D.documentElement.addEventListener('pointerleave',function(){drop();pc=null;pk.classList.remove('v');cu.classList.remove('v');cancelAnimationFrame(run2);run2=0})}
/* footer picture: the real photograph under the pointer */
/* step through a job */
$$('.jb').forEach(function(j){var L=$$('.js-st>li',j);function step(){var n=0;L.forEach(function(l,k){var on=l.getBoundingClientRect().top<innerHeight*.62;l.classList.toggle('on',on)})}addEventListener('scroll',step,{passive:true});step()});
/* resources filter */
var rf=$('#rf');if(rf)rf.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;$$('button',rf).forEach(function(x){x.setAttribute('aria-pressed',x===b)});$$('.kind').forEach(function(k){k.hidden=b.dataset.g!=='all'&&k.dataset.g!==b.dataset.g})});
/* where you are on a long page */
var toc=$$('.toc a');if(toc.length){if(innerWidth<900)$('.toc').open=false;var ts=toc.map(function(a){return $(a.getAttribute('href'))}),tf=function(){var n=0;ts.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<innerHeight*.35)n=i});toc.forEach(function(a,i){a.classList.toggle('on',i===n)})};addEventListener('scroll',tf,{passive:true});tf()}
/*OLD*/
/* service examples */
$$('.dm').forEach(function(d){var k=d.dataset.dm,m=$('.dm-m',d),say=function(t,bad){m.textContent=t;d.classList.toggle('bad',!!bad)},press=function(l,b){l.forEach(function(x){x.setAttribute('aria-pressed',x===b)})},on=function(sel,f){d.addEventListener('click',function(e){var b=e.target.closest(sel);if(b&&d.contains(b))f(b)})};
  if(k==='rank')on('.chip',function(b){press($$('.chip',d),b);var o=$('.rk',d),l=$$('li',o),y=l.map(function(x){return x.offsetTop}),r=b.dataset.r,v=function(x){var h=+x.dataset.h,w=+x.dataset.k;return r==='h'?-h:r==='k'?-w:(w>4?100:0)-h/w};
    l.slice().sort(function(a,c){return v(a)-v(c)}).forEach(function(x){o.appendChild(x)});if(!off())l.forEach(function(x,i){var g=y[i]-x.offsetTop;if(!g)return;x.style.transition='none';x.style.transform='translateY('+g+'px)';x.offsetHeight;x.style.transition='';x.style.transform=''});
    say({h:'By hours alone, the biggest job wins, even when a mistake would hurt.',k:'By harm alone, you see what to keep with people. Clinical notes stay off the list.',b:'Supply orders come first: they repeat, they are easy to check, and a mistake does little harm.'}[r])});
  if(k==='mask')on('.w',function(b){if(b.dataset.x)b.classList.add('out');else b.classList.add('fine');var n=$$('.out',d).length;say(b.dataset.m+' '+(n===3?'All three found. Now it is safe to paste.':n+' of 3 found.'))});
  if(k==='batch'){on('.rc',function(b){press($$('.rc',d),b);say(b.dataset.m)});on('.go',function(b){var v=!$('.paid',d);$$('.rc.ok',d).forEach(function(r){r.classList.toggle('paid',v);$('span',r).textContent=v?'Approved':'Matched'});b.textContent=v?'Undo':'Approve the 4 matched';say(v?'Four go to billing with the receipt attached. Two still wait for a person.':'Four matched, two set aside. Nothing is billed until the clerk approves.')})}
  if(k==='doc'||k==='note')on('.fact',function(b){press($$('.fact',d),b);$$('mark',d).forEach(function(x){x.classList.toggle('on',x.dataset.is===b.dataset.for)});say(b.dataset.m)});
  if(k==='grid')on('.gd button',function(b){var c=b.dataset.c,n=b.dataset.n,set=function(v,t){b.dataset.c=v;b.textContent=t;b.setAttribute('aria-label',n+': '+(v==='me'?'held by you':'open'))};if(c==='.'){set('me','You');say(n+' is yours. Both yards see it now.')}else if(c==='me'){set('.','Open');say(n+' is open again.')}else if(c==='x')say('Past its service hours. Nobody can promise it until the shop foreman clears it.',1);else say('Already held by the '+(c==='n'?'north':'south')+' yard. The board will not let two people promise it.',1)});
  if(k==='deal'){var at=1,st=$$('.sg li',d),ck=$('input',d),go=$('.go',d),W=['','In title.','The offer is out. Your buyer set the number.','The PSA is signed. A reminder is set for the deed.','Deed recorded. The whole history stays on one page.'],mv=function(){st.forEach(function(x,i){x.className=i===at?'on':i<at?'was':''});go.textContent=at===4?'Start again':'Move it forward'};
    ck.addEventListener('change',function(){if(!ck.checked&&at>1){at=1;mv()}say(ck.checked?'Nothing is missing. The buyer can make an offer.':'In title. One thing is missing before an offer can go out.')});go.addEventListener('click',function(){if(at===4){at=1;ck.checked=false;mv();return say('In title. One thing is missing before an offer can go out.')}if(at===1&&!ck.checked)return say('Not yet. There is a second name on the deed, and nobody has settled it.',1);at++;mv();say(W[at])})}
  if(k==='wire'){var q=$('[type=number]',d),h=$('[type=checkbox]',d),sp=$$('.sys span',d),up=function(){var n=Math.floor(+q.value),bad=!(n>0),hold=h.checked;$('.sys',d).classList.toggle('stop',bad||hold);var t=bad?['Waiting for a number','Nothing to pick','No label']:hold?[n+' feet, held at the doorway','Nothing to pick','No label']:[n+' feet, waiting for a rep','Pick '+n+' feet on release','Label ready for '+n+' feet'];sp.forEach(function(x,i){x.textContent=t[i]});say(bad?'An order with no number stops here and goes on the list.':hold?'Stopped before it reached the warehouse. The credit manager clears the hold.':'Entered one time. Nobody retyped it.',bad||hold)};q.addEventListener('input',up);h.addEventListener('change',up)}
  if(k==='pile')on('.pl button',function(b){b.setAttribute('aria-pressed','true');b.className=b.dataset.c;$('span',b).textContent=b.dataset.s;var n=$$('.pl [aria-pressed=false]',d).length;say(b.dataset.m+(n?'':' Two are staged, two need a person.'))});
  if(k==='call')on('.chip',function(b){press($$('.chip',d),b);var r=$('.re',d),i=+b.dataset.c;r.hidden=false;r.textContent=['"Is the water still running, and do you know where the shutoff is? I am ringing the on-call plumber now."','"I can book that. I have Thursday at 9 or Friday at 1. Which one works?"','"Of course. I am putting you through now. If nobody picks up, I will take your number."'][i];say(['Running water is urgent by the owner\'s own rule. The plumber gets the address and a callback number.','Only the openings the office allows are offered. The note is in the inbox before the call ends.','Transferred. Nobody has to argue with a machine to reach a person.'][i])});
  if(k==='ask')on('.chip',function(b){press($$('.chip',d),b);var A=[['Three other communities. Not yours.','A directory with your old service list.','Your pet policy moves out of a PDF and onto a page AI can read.'],['Two chains and one community across town.','Pages that answer the question about couples in the first line.','A plain page on couples: who can share, and what care each person gets.'],['Yours, with the wrong phone number.','A listing you have not updated in two years.','One name, address and phone, the same everywhere you control.']][+b.dataset.c];$$('dd',d).forEach(function(x,i){x.textContent=A[i]})});
  if(k==='fence')d.addEventListener('change',function(){var a=$$('.sw input',d).map(function(x){return x.checked});if(a[2]&&(a[0]||a[1]))say(a[1]?'It could work, and it could send any file on the drive. This is why sending stays off.':'It could work, and that file could leave. This is why sending stays off.',1);else if(a[3])say('It cannot send, but a fooled agent could delete. Turn that off too.',1);else if(a[1])say('It cannot send. It can still read far more than the job needs. We would cut it back to one folder.');else say('Nothing happens. The agent '+(a[0]?'can read one folder and ':'')+'has no way to send anything.')});
  if(k==='hold'){var rg2=$('input',d),o2=$('output',d);rg2.addEventListener('input',function(){var v=+rg2.value;o2.textContent=v;say(v>120?'Held. That is far above what this store orders. The order desk gets the original email and a question.':'Looks normal. It goes on the production sheet.',v>120)})}
});
if(location.hostname==='premierconnectai.com'){var cf=D.createElement('script');cf.defer=true;cf.src='https://static.cloudflareinsights.com/beacon.min.js';
cf.setAttribute('data-cf-beacon','{"token": "cec071c6436443d7b0f8a0587fd5286a"}'); /* supersuit:allow-secret: public Cloudflare visitor-count tag, already in the live site's pages */
D.body.appendChild(cf)}
scroll();})();

// Phones: a booking button in the top bar, hidden while another booking button is on screen.
(()=>{const burger=document.querySelector('.top .burger'),src=document.querySelector('.top .nav a.btn');
if(!burger||!src||!('IntersectionObserver' in window))return;
const all=[...document.querySelectorAll('a.btn')].filter(a=>a.href===src.href&&!a.closest('.top'));
const bar=src.cloneNode(true),seen=new Set;bar.className='btn sm barbook';bar.textContent='Free audit';burger.before(bar);
const io=new IntersectionObserver(es=>{es.forEach(x=>x.intersectionRatio>=.75?seen.add(x.target):seen.delete(x.target));bar.hidden=seen.size>0},{threshold:.75});all.forEach(a=>io.observe(a));})();
