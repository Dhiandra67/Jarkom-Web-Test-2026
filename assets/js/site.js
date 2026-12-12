(function(){
var PAGES=[["index.html","Beranda"],["pages/kuis-2.html","Kuis 2"],["pages/prediksi-uas.html","Prediksi UAS"],["pages/materi.html","Materi"]];
/* Menambah halaman: tambahkan satu baris ke PAGES di atas. Nama file harus sama dengan atribut data-page pada <body> halaman itu. */
var rm0=matchMedia('(prefers-reduced-motion: reduce)');
var rootPath=location.pathname.replace(/pages\/[^/]*$/,'');
if(rootPath===location.pathname)rootPath=location.pathname.replace(/[^/]*$/,'');
if(rootPath.charAt(rootPath.length-1)!=='/')rootPath+='/';
var rootUrl=new URL(rootPath,location.origin);
function pageUrl(k){return new URL(k,rootUrl)}
function key(u){var path=new URL(u,rootUrl).pathname;return path.indexOf(rootUrl.pathname)===0?path.slice(rootUrl.pathname.length)||'index.html':path.split('/').pop()||'index.html'}
function buildNav(){var n=document.getElementById('nav'),cur=document.body.getAttribute('data-page');
n.setAttribute('aria-label','Navigasi utama');
n.classList.toggle('home-hidden',cur==='index.html');
n.innerHTML='<div class="in"><a class="home-link" href="'+pageUrl('index.html').href+'" aria-label="Kembali ke beranda" title="Beranda"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9"/><path d="M9 20v-6h6v6"/></svg></a><ul>'+PAGES.filter(function(p){return p[0]!=='index.html'}).map(function(p){return'<li><a href="'+pageUrl(p[0]).href+'"'+(p[0]===cur?' aria-current="page"':'')+'>'+p[1]+'</a></li>'}).join('')+'</ul></div>'}
buildNav();
/* animasi buka-tutup untuk semua <details> */
function initDetails(){
document.querySelectorAll('#page details').forEach(function(d){
var sm=d.querySelector('summary'),w=d.querySelector('.dw'),an=null,closing=false,rm=matchMedia('(prefers-reduced-motion: reduce)');
function go(f,t,o1,o2,fn){an=w.animate([{height:f+'px',opacity:o1,transform:'translateY('+(o1<o2?-6:0)+'px)'},{height:t+'px',opacity:o2,transform:'translateY('+(o1<o2?0:-6)+'px)'}],{duration:o1<o2?460:320,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'});
var a=an;a.onfinish=function(){fn();a.cancel();if(an===a)an=null}}
sm.addEventListener('click',function(e){
if(rm.matches)return;
e.preventDefault();
var cur=null,op=1;
if(an){cur=w.offsetHeight;op=parseFloat(getComputedStyle(w).opacity);an.onfinish=null;an.cancel();an=null}
var opening=!d.open||closing;closing=false;
if(opening){d.open=true;d.classList.add('x');go(cur==null?0:cur,w.scrollHeight,cur==null?0:op,1,function(){})}
else{closing=true;d.classList.remove('x');go(cur==null?w.offsetHeight:cur,0,cur==null?1:op,0,function(){d.open=false;closing=false})}
});
d.addEventListener('toggle',function(){if(!an&&!closing)d.classList.toggle('x',d.open)});
});
}
function buildPines(){var g=document.getElementById('pines'),p="";if(!g)return;
for(var x=-10;x<910;x+=26){var y=222+Math.sin(x/90)*8,k=14+(x*7%11);p+='<path d="M'+x+' '+y+' l'+(-9)+' 0 l9 '+(-k-12)+' l9 '+(k+12)+'z"/>'}
g.innerHTML=p}
var c=document.getElementById('rain'),x=c.getContext('2d'),W,H,dr=[],rp=[],col='170,215,255',f=0,mq=matchMedia('(prefers-reduced-motion: reduce)');
function rs(){W=c.width=innerWidth;H=c.height=innerHeight;dr=[];var n=Math.min(260,Math.floor(W*H/6500));for(var i=0;i<n;i++)dr.push(nd(true))}
function nd(r){var z=Math.random();return{x:Math.random()*(W+200)-100,y:r?Math.random()*H:-30,l:10+z*22,v:9+z*14,a:.18+z*.4,g:H*(.8+Math.random()*.2)}}
function tick(){
if(f++%30===0){try{col=getComputedStyle(document.documentElement).getPropertyValue('--rain').trim()||col}catch(e){}}
x.clearRect(0,0,W,H);x.lineCap='round';
for(var i=0;i<dr.length;i++){var d=dr[i];x.strokeStyle='rgba('+col+','+d.a+')';x.lineWidth=d.a>.4?1.4:.9;x.beginPath();x.moveTo(d.x,d.y);x.lineTo(d.x-d.l*.18,d.y-d.l);x.stroke();d.y+=d.v;d.x-=d.v*.18;
if(d.y>d.g){if(d.a>.3&&rp.length<40)rp.push({x:d.x,y:d.g,r:1,a:.5});dr[i]=nd(false)}}
for(var j=rp.length-1;j>=0;j--){var q=rp[j];x.strokeStyle='rgba('+col+','+q.a+')';x.lineWidth=1;x.beginPath();x.ellipse(q.x,q.y,q.r*2.2,q.r*.6,0,0,6.283);x.stroke();q.r+=.5;q.a-=.015;if(q.a<=0)rp.splice(j,1)}
if(!mq.matches)requestAnimationFrame(tick)}
addEventListener('resize',rs);rs();
if(mq.matches){dr.forEach(function(d){d.y=Math.random()*H});tick()}else requestAnimationFrame(tick);
(function(){var nv=document.getElementById('nav'),hov=false,foc=false;
function up(){nv.classList.toggle('hide',scrollY>8&&!hov&&!foc)}
addEventListener('scroll',up,{passive:true});
document.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var z=nv.firstElementChild.getBoundingClientRect().bottom+14;var h=e.clientY<=Math.max(z,72);if(h!==hov){hov=h;up()}});
document.documentElement.addEventListener('mouseleave',function(e){hov=e.clientY<=0;up()});
nv.addEventListener('focusin',function(){foc=true;up()});
nv.addEventListener('focusout',function(){foc=false;up()});
up()})();

/* ===== perpindahan halaman tanpa reload (soft navigation) ===== */
var pg=document.getElementById('page'),cache={},busy=0;
function animateIn(){
pg.classList.remove('enter');
var old=pg.querySelectorAll('.enter-item');for(var i=0;i<old.length;i++){old[i].classList.remove('enter-item');old[i].style.removeProperty('--enter-delay')}
if(rm0.matches)return;
var selectors=['.hero .t > *','main > .tip','main > article','main > #list > article','main > .mt > li','footer'];
var index=0;
selectors.forEach(function(selector){
pg.querySelectorAll(selector).forEach(function(el,i){
el.style.setProperty('--enter-delay',Math.min(i,8)*35+'ms');
el.classList.add('enter-item');index++
})
});
pg.querySelectorAll('main article > h2,main article > .sub,main article > .q,main article > .ans,main article > ul.mc,main article > details').forEach(function(el,i){
el.style.setProperty('--enter-delay',Math.min(i,5)*28+'ms');
el.classList.add('enter-item')
});
if(index)requestAnimationFrame(function(){pg.classList.add('enter')})
}
pg.addEventListener('animationend',function(e){
if(!e.target.classList.contains('enter-item'))return;
e.target.classList.remove('enter-item');e.target.style.removeProperty('--enter-delay');
if(!pg.querySelector('.enter-item'))pg.classList.remove('enter')
});
function get(u){var k=key(u);if(!cache[k])cache[k]=fetch(pageUrl(k).href,{credentials:'same-origin'}).then(function(r){if(!r.ok)throw 0;return r.text()}).catch(function(e){delete cache[k];throw e});return cache[k]}
function runScripts(root){root.querySelectorAll('script').forEach(function(o){var n=document.createElement('script');n.textContent=o.textContent;o.replaceWith(n)})}
function swap(html,k,push){
var d=new DOMParser().parseFromString(html,'text/html'),np=d.getElementById('page');if(!np)throw 0;
document.title=d.title;document.body.setAttribute('data-page',d.body.getAttribute('data-page')||k);
document.getElementById('nav').classList.toggle('home-hidden',document.body.getAttribute('data-page')==='index.html');
var m=document.querySelector('meta[name="claude:search"]'),nm=d.querySelector('meta[name="claude:search"]');if(m&&nm)m.setAttribute('content',nm.getAttribute('content'));
pg.innerHTML=np.innerHTML;runScripts(pg);buildPines();initDetails();
document.querySelectorAll('#nav a').forEach(function(a){if(key(a.href)===k)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
if(push)history.pushState({k:k},'',pageUrl(k).href);
scrollTo(0,0);up2()}
function up2(){window.dispatchEvent(new Event('scroll'))}
function go(u,push){
var k=key(u),id=++busy;
get(k).then(function(html){
if(id!==busy)return;
var t=rm0.matches?0:180;
pg.classList.add('out');
return new Promise(function(r){setTimeout(r,t)}).then(function(){
if(id!==busy)return;
swap(html,k,push);
pg.classList.remove('out');
animateIn()
})
}).catch(function(){if(id===busy)location.href=k})}
document.addEventListener('click',function(e){
if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.target||a.hasAttribute('download'))return;
var u=new URL(a.href,location.href);if(u.origin!==location.origin||u.protocol==='file:')return;
var k=key(u);if(!PAGES.some(function(p){return p[0]===k}))return;
e.preventDefault();
if(k===key(location.href)){scrollTo({top:0,behavior:rm0.matches?'auto':'smooth'});return}
go(k,true)});
addEventListener('popstate',function(){go(location.href,false)});
document.addEventListener('pointerover',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a&&location.protocol!=='file:'){var k=key(a.href);if(PAGES.some(function(p){return p[0]===k}))get(k).catch(function(){})}});
if(location.protocol!=='file:')setTimeout(function(){PAGES.forEach(function(p){get(p[0]).catch(function(){})})},800);

initDetails();buildPines();animateIn();
})();
