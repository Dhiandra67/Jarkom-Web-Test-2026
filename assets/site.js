var PAGES=[["index.html","Beranda"],["kuis-2.html","Kuis 2"],["prediksi-uas.html","Prediksi UAS"]];
/* Menambah halaman: tambahkan satu baris ke PAGES di atas. Nama file harus sama dengan atribut data-page pada <body> halaman itu. */
(function(){var n=document.getElementById('nav'),cur=document.body.getAttribute('data-page');
n.setAttribute('aria-label','Navigasi utama');
n.innerHTML='<div class="in"><ul>'+PAGES.map(function(p){return'<li><a href="'+p[0]+'"'+(p[0]===cur?' aria-current="page"':'')+'>'+p[1]+'</a></li>'}).join('')+'</ul></div>'})();
/* animasi buka-tutup untuk semua <details> */
document.querySelectorAll('details').forEach(function(d){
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

var g=document.getElementById('pines'),p="";
for(var x=-10;x<910;x+=26){var y=222+Math.sin(x/90)*8,k=14+(x*7%11);p+='<path d="M'+x+' '+y+' l'+(-9)+' 0 l9 '+(-k-12)+' l9 '+(k+12)+'z"/>'}
g.innerHTML=p;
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
