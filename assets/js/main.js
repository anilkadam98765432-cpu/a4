(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function all(s){return [].slice.call(document.querySelectorAll(s));}
var G=[['Tech pouch','#DCE8F1',['phone','charger','earbuds'],'Padded, zipped, about 20 x 12 cm'],['Card case','#F3E1C9',['cards','cash'],'Slim leather card holder or wristlet'],['Beauty pouch','#F2D3D0',['lip','mirror','hand'],'Wipe-clean lining, about 18 x 10 cm'],['Everyday essentials','#E2E8D2',['meds','sanit','snack'],'Soft pouch with a flat base'],['Key pouch','#E8DDF0',['keys'],'Key ring clip or small zip pouch'],['Desk pouch','#F6E7B8',['glasses','pens'],'Firm case or structured pouch']];
var NM={};all('#pk-i input').forEach(function(i){NM[i.dataset.k]=i.parentNode.querySelector('span').innerHTML;});
function pk(){var on=all('#pk-i input').filter(function(i){return i.checked;}).map(function(i){return i.dataset.k;}),n=0,h='';
 G.forEach(function(g){var it=g[2].filter(function(k){return on.indexOf(k)>=0;});if(!it.length)return;h+='<div class="px-pouch" style="background:'+g[1]+';animation-delay:'+(n*.08)+'s"><b>'+g[0]+'</b><small>'+g[3]+'</small><ul>'+it.map(function(k){return '<li>'+NM[k]+'</li>';}).join('')+'</ul></div>';n++;});
 $('pk-o').innerHTML=h||'<div class="px-pouch" style="background:#fff"><b>Nothing to pack</b><small>Tick a few items to start.</small></div>';
 $('pk-n').textContent=n?(n+(n===1?' pouch':' pouches')+' for '+on.length+' items. '+(n>4?'That is a lot of pouches: combine the smallest groups into one essentials pouch.':'Move these between bags and you are packed in seconds.')):'Tick the things you carry every day.';}
if($('pk-i')){all('#pk-i input').forEach(function(i){i.addEventListener('change',pk);});pk();}
var B={clutch:['Structured clutch','A crisp, framed or flap clutch carried in the hand. Polished and formal.',['Holds a phone, cards, a key and a lipstick','Choose metallic or satin for evening','Leave room so the closure shuts flat'],'<rect x="60" y="70" width="180" height="100" rx="10" fill="#4A2E22"/><path d="M60 80l90 50 90-50" fill="none" stroke="#C59A5C" stroke-width="3"/><circle cx="150" cy="128" r="7" fill="#C59A5C"/>'],
env:['Envelope clutch','A soft, slim clutch with a triangular flap. Relaxed and elegant with tailoring.',['Tucks neatly under the arm','Easy to pair with day and evening outfits','Soft leather or suede looks best'],'<rect x="50" y="80" width="200" height="90" rx="6" fill="#6B4535"/><path d="M50 82l100 60 100-60" fill="#4A2E22"/><circle cx="150" cy="140" r="5" fill="#C59A5C"/>'],
wrist:['Wristlet','A small zipped pouch with a wrist loop, keeping both hands free.',['Perfect for drinks, dancing and receptions','Doubles as a wallet inside a bigger bag','Check the loop attachment is sturdy'],'<rect x="80" y="90" width="150" height="90" rx="12" fill="#A9C4DA" stroke="#4A2E22" stroke-width="3"/><path d="M80 100h150" stroke="#4A2E22" stroke-width="3" stroke-dasharray="6 4"/><path d="M90 100c-40-10-50-60-10-70s50 30 30 50" fill="none" stroke="#4A2E22" stroke-width="5"/><rect x="214" y="94" width="8" height="18" rx="4" fill="#C59A5C"/>'],
mina:['Minaudière','A small, hard-cased evening bag, often metallic or jewelled.',['A statement piece for black tie','Holds the bare essentials only','Usually comes with a slim, removable chain'],'<path d="M90 90h120c10 0 16 8 16 18v40c0 22-30 32-76 32s-76-10-76-32v-40c0-10 6-18 16-18z" fill="#C59A5C"/><path d="M80 110h140" stroke="#FFF9F0" stroke-width="2"/><circle cx="150" cy="100" r="8" fill="#FFF9F0"/><g fill="#FFF9F0"><circle cx="110" cy="140" r="3"/><circle cx="150" cy="150" r="3"/><circle cx="190" cy="140" r="3"/></g>'],
chain:['Pouch on a chain','A soft pouch on a slim chain, worn on the shoulder or tucked in to carry as a clutch.',['Comfortable for long evenings','Two looks in one bag','Choose a chain length that sits at the hip'],'<path d="M90 90C90 20 210 20 210 90" fill="none" stroke="#C59A5C" stroke-width="4" stroke-dasharray="6 3"/><rect x="70" y="90" width="160" height="90" rx="18" fill="#4A2E22"/><path d="M70 104h160" stroke="#C59A5C" stroke-width="2" stroke-dasharray="5 4"/>'],
cross:['Crossbody pouch','A compact pouch on an adjustable strap, worn across the body.',['Hands-free and secure in crowds','Great for city breaks and sightseeing','Pick a zip closure for safety'],'<path d="M70 20L120 100M230 20L180 100" stroke="#6B4535" stroke-width="5"/><rect x="90" y="96" width="120" height="96" rx="14" fill="#A9C4DA" stroke="#4A2E22" stroke-width="3"/><path d="M96 112h108" stroke="#4A2E22" stroke-width="3" stroke-dasharray="5 4"/>']};
var ev={o:'wedding',f:'dress',c:'hand'};function pick(){var c=ev.c,o=ev.o,f=ev.f;if(o==='travel')return 'cross';if(c==='wrist')return 'wrist';if(c==='shoulder')return o==='gala'?'mina':'chain';if(o==='gala')return f==='dress'?'mina':'clutch';if(f==='suit'||f==='casual')return 'env';if(o==='party')return 'wrist';return 'clutch';}
function evf(){var k=pick(),b=B[k];$('ev-svg').innerHTML=b[3];$('ev-t').textContent=b[0];$('ev-d').textContent=b[1];$('ev-l').innerHTML=b[2].map(function(t){return '<li>'+t+'</li>';}).join('');}
if($('ev-o')){[['ev-o','o'],['ev-f','f'],['ev-c','c']].forEach(function(q){all('#'+q[0]+' button').forEach(function(b){b.addEventListener('click',function(){ev[q[1]]=b.dataset[q[1]];all('#'+q[0]+' button').forEach(function(x){x.classList.toggle('on',x===b);});evf();});});});evf();}
})();
