(function(){
var PAGES=[["index.html","Beranda"],["pages/kuis-2.html","Kuis 2"],["pages/bank-soal.html","Bank Soal"],["pages/materi.html","Materi"]];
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
function buildBankSoalDiagrams(root){
if(document.body.getAttribute('data-page')!=='pages/bank-soal.html')return;
var diagrams={
45:{label:'Grafik perbandingan SNR empat ruangan: A 50 dB, B 25 dB, C 13 dB, D 12 dB.',svg:'<svg viewBox="0 0 720 250" role="img" aria-label="Grafik SNR Wi-Fi per ruangan"><text class="lbl" x="22" y="30" style="font-size:16px">SNR Wi-Fi per ruangan (dB)</text><line class="ln" x1="150" y1="58" x2="650" y2="58"/><line class="ln" x1="150" y1="58" x2="150" y2="224"/><line class="ln" x1="250" y1="58" x2="250" y2="224" opacity=".35"/><line class="ln" x1="350" y1="58" x2="350" y2="224" opacity=".35"/><line class="ln" x1="450" y1="58" x2="450" y2="224" opacity=".35"/><line class="ln" x1="550" y1="58" x2="550" y2="224" opacity=".35"/><line class="ln" x1="650" y1="58" x2="650" y2="224" opacity=".35"/><text class="lbl" x="150" y="48" text-anchor="middle" style="font-size:12px">0</text><text class="lbl" x="250" y="48" text-anchor="middle" style="font-size:12px">10</text><text class="lbl" x="350" y="48" text-anchor="middle" style="font-size:12px">20</text><text class="lbl" x="450" y="48" text-anchor="middle" style="font-size:12px">30</text><text class="lbl" x="550" y="48" text-anchor="middle" style="font-size:12px">40</text><text class="lbl" x="650" y="48" text-anchor="middle" style="font-size:12px">50</text><text class="lbl" x="125" y="88" text-anchor="end" style="font-size:14px">A</text><rect class="bank-bar" x="150" y="69" width="500" height="25" rx="5"/><text class="lbl" x="660" y="88" style="font-size:14px">50</text><text class="lbl" x="125" y="128" text-anchor="end" style="font-size:14px">B</text><rect class="bank-bar" x="150" y="109" width="250" height="25" rx="5"/><text class="lbl" x="410" y="128" style="font-size:14px">25</text><text class="lbl" x="125" y="168" text-anchor="end" style="font-size:14px">C</text><rect class="bank-bar" x="150" y="149" width="130" height="25" rx="5"/><text class="lbl" x="290" y="168" style="font-size:14px">13</text><text class="lbl" x="125" y="208" text-anchor="end" style="font-size:14px">D</text><rect class="bank-bar bank-bar-low" x="150" y="189" width="120" height="25" rx="5"/><text class="lbl" x="280" y="208" style="font-size:14px">12</text></svg>'},
46:{label:'Jalur Mobile IP: indirect routing melewati Home Agent, direct routing mengirim langsung ke visited network.',svg:'<svg viewBox="0 0 720 250" role="img" aria-label="Diagram jalur indirect dan direct routing Mobile IP"><defs><marker id="mobile-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="var(--acc)"/></marker><marker id="mobile-arrow-alt" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="var(--ok)"/></marker></defs><text class="lbl" x="20" y="27" style="font-size:15px">Indirect routing (triangle)</text><text class="lbl" x="20" y="142" style="font-size:15px">Direct routing</text><rect class="nd" x="28" y="48" width="130" height="44" rx="9"/><text x="93" y="70" text-anchor="middle" dominant-baseline="middle" style="font-size:15px">Correspondent</text><rect class="nd" x="282" y="48" width="120" height="44" rx="9"/><text x="342" y="70" text-anchor="middle" dominant-baseline="middle" style="font-size:15px">Home Agent</text><rect class="nd" x="560" y="48" width="130" height="44" rx="9"/><text x="625" y="70" text-anchor="middle" dominant-baseline="middle" style="font-size:15px">Visited + MN</text><line x1="158" y1="62" x2="282" y2="62" stroke="var(--acc)" stroke-width="3" marker-end="url(#mobile-arrow)"/><text class="lbl" x="220" y="52" text-anchor="middle" style="font-size:12px">12 ms</text><line x1="402" y1="78" x2="560" y2="78" stroke="var(--acc)" stroke-width="3" marker-end="url(#mobile-arrow)"/><text class="lbl" x="480" y="70" text-anchor="middle" style="font-size:12px">40 ms + 5 ms</text><rect class="nd" x="28" y="164" width="130" height="44" rx="9"/><text x="93" y="186" text-anchor="middle" dominant-baseline="middle" style="font-size:15px">Correspondent</text><rect class="nd" x="560" y="164" width="130" height="44" rx="9"/><text x="625" y="186" text-anchor="middle" dominant-baseline="middle" style="font-size:15px">Visited + MN</text><line x1="158" y1="186" x2="560" y2="186" stroke="var(--ok)" stroke-width="3" marker-end="url(#mobile-arrow-alt)"/><text class="lbl" x="360" y="176" text-anchor="middle" style="font-size:12px">18 ms + 5 ms</text><text class="lbl" x="360" y="232" text-anchor="middle" style="font-size:13px">Indirect: 57 ms &nbsp; · &nbsp; Direct: 23 ms</text></svg>'},
47:{label:'Diagram urutan RTS/CTS antara node A dan AP; node tersembunyi C mendengar CTS lalu menunggu NAV.',svg:'<svg viewBox="0 0 720 280" role="img" aria-label="Urutan RTS CTS DATA ACK dan NAV pada Wi-Fi"><defs><marker id="wifi-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="var(--acc)"/></marker></defs><text class="lbl" x="100" y="36" text-anchor="middle" style="font-size:16px">Node A</text><text class="lbl" x="360" y="36" text-anchor="middle" style="font-size:16px">AP (B)</text><text class="lbl" x="620" y="36" text-anchor="middle" style="font-size:16px">Node C (tersembunyi)</text><line class="ln" x1="100" y1="48" x2="100" y2="250"/><line class="ln" x1="360" y1="48" x2="360" y2="250"/><line class="ln" x1="620" y1="48" x2="620" y2="250"/><line x1="100" y1="76" x2="350" y2="76" stroke="var(--acc)" stroke-width="2.5" marker-end="url(#wifi-arrow)"/><text class="lbl" x="220" y="68" text-anchor="middle" style="font-size:13px">RTS</text><line x1="360" y1="112" x2="610" y2="112" stroke="var(--ok)" stroke-width="2.5" marker-end="url(#wifi-arrow)"/><text class="lbl" x="480" y="103" text-anchor="middle" style="font-size:13px">CTS + durasi NAV</text><line x1="620" y1="124" x2="620" y2="188" stroke="var(--ok)" stroke-width="7" opacity=".25"/><text class="lbl" x="620" y="164" text-anchor="middle" style="font-size:12px">menunda</text><line x1="100" y1="164" x2="350" y2="164" stroke="var(--acc)" stroke-width="2.5" marker-end="url(#wifi-arrow)"/><text class="lbl" x="220" y="156" text-anchor="middle" style="font-size:13px">DATA</text><line x1="360" y1="200" x2="110" y2="200" stroke="var(--acc)" stroke-width="2.5" marker-end="url(#wifi-arrow)"/><text class="lbl" x="230" y="192" text-anchor="middle" style="font-size:13px">ACK</text><text class="lbl" x="360" y="248" text-anchor="middle" style="font-size:12px">DIFS + backoff → RTS → SIFS → CTS → SIFS → DATA → SIFS → ACK</text></svg>'},
70:{label:'Perbandingan topologi AP bermasalah dengan konfigurasi bridge yang benar.',svg:'<svg viewBox="0 0 720 300" role="img" aria-label="Perbandingan AP memakai WAN dan konfigurasi bridge melalui LAN"><text class="lbl" x="180" y="28" text-anchor="middle" style="font-size:16px">Saat ini: WAN + DHCP ganda</text><text class="lbl" x="540" y="28" text-anchor="middle" style="font-size:16px">Perbaikan: bridge satu subnet</text><rect class="nd" x="24" y="60" width="150" height="56" rx="9"/><text x="99" y="80" text-anchor="middle" style="font-size:14px">Router pusat</text><text x="99" y="101" text-anchor="middle" style="font-size:12px">192.168.10.1</text><rect class="nd" x="188" y="60" width="150" height="56" rx="9"/><text x="263" y="80" text-anchor="middle" style="font-size:14px">AP (port WAN)</text><text x="263" y="101" text-anchor="middle" style="font-size:12px">LAN: 192.168.0.1 · DHCP ON</text><line class="ln" x1="174" y1="88" x2="188" y2="88"/><rect class="nd" x="105" y="168" width="150" height="46" rx="9"/><text x="180" y="191" text-anchor="middle" style="font-size:14px">Klien: subnet 0.x</text><line class="ln" x1="263" y1="116" x2="220" y2="168"/><text class="lbl" x="180" y="246" text-anchor="middle" style="font-size:12px">Double NAT · subnet terpisah</text><rect class="nd" x="386" y="60" width="150" height="56" rx="9"/><text x="461" y="80" text-anchor="middle" style="font-size:14px">Router pusat</text><text x="461" y="101" text-anchor="middle" style="font-size:12px">192.168.10.1 · DHCP ON</text><rect class="nd" x="550" y="60" width="150" height="56" rx="9"/><text x="625" y="80" text-anchor="middle" style="font-size:14px">AP (port LAN)</text><text x="625" y="101" text-anchor="middle" style="font-size:12px">192.168.10.2 · DHCP OFF</text><line x1="536" y1="88" x2="550" y2="88" stroke="var(--ok)" stroke-width="3"/><rect class="nd" x="465" y="168" width="150" height="46" rx="9"/><text x="540" y="191" text-anchor="middle" style="font-size:14px">Klien: subnet 10.x</text><line x1="625" y1="116" x2="580" y2="168" stroke="var(--ok)" stroke-width="3"/><text class="lbl" x="540" y="246" text-anchor="middle" style="font-size:12px">Satu LAN · DHCP router pusat</text></svg>'},
72:{label:'Alur handover LTE dari eNode-B-A ke eNode-B-B, sementara gateway menjaga tunnel data.',svg:'<svg viewBox="0 0 720 260" role="img" aria-label="Alur handover LTE dari eNode-B-A ke eNode-B-B"><defs><marker id="lte-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="var(--acc)"/></marker></defs><rect class="nd" x="28" y="85" width="105" height="48" rx="9"/><text x="80" y="109" text-anchor="middle" dominant-baseline="middle" style="font-size:14px">HP</text><rect class="nd" x="210" y="48" width="135" height="48" rx="9"/><text x="277" y="72" text-anchor="middle" dominant-baseline="middle" style="font-size:14px">eNode-B-A</text><rect class="nd" x="210" y="158" width="135" height="48" rx="9"/><text x="277" y="182" text-anchor="middle" dominant-baseline="middle" style="font-size:14px">eNode-B-B</text><rect class="nd" x="425" y="48" width="105" height="48" rx="9"/><text x="477" y="72" text-anchor="middle" dominant-baseline="middle" style="font-size:14px">S-GW</text><rect class="nd" x="590" y="48" width="105" height="48" rx="9"/><text x="642" y="72" text-anchor="middle" dominant-baseline="middle" style="font-size:14px">P-GW</text><line x1="133" y1="98" x2="210" y2="80" stroke="var(--acc)" stroke-width="2.5" marker-end="url(#lte-arrow)"/><line x1="345" y1="72" x2="425" y2="72" stroke="var(--acc)" stroke-width="2.5" marker-end="url(#lte-arrow)"/><line x1="530" y1="72" x2="590" y2="72" stroke="var(--acc)" stroke-width="2.5" marker-end="url(#lte-arrow)"/><line class="ln" x1="277" y1="96" x2="277" y2="158"/><text class="lbl" x="370" y="121" text-anchor="middle" style="font-size:12px">handover + forward paket</text><line x1="345" y1="182" x2="425" y2="96" stroke="var(--ok)" stroke-width="2.5" marker-end="url(#lte-arrow)"/><text class="lbl" x="490" y="146" text-anchor="middle" style="font-size:12px">GTP tunnel endpoint pindah</text><text class="lbl" x="360" y="235" text-anchor="middle" style="font-size:13px">IP HP tetap sama · MME mengatur handover, bukan meneruskan user data</text></svg>'}
};
root.querySelectorAll('article').forEach(function(article){
var heading=article.querySelector('h2 i'),spec=heading&&diagrams[heading.textContent.trim()];
if(!spec||article.querySelector('.bank-diagram'))return;
var sub=article.querySelector('.sub'),question=article.querySelector('.q');
if(!question)return;
if(sub)sub.appendChild(document.createTextNode(' · Soal bergambar'));
var figure=document.createElement('div');figure.className='bank-diagram';figure.innerHTML=spec.svg;
figure.setAttribute('aria-label',spec.label);
var first=question.querySelector('p');
if(first&&first.nextSibling)question.insertBefore(figure,first.nextSibling);else question.appendChild(figure);
});
}
function initDiagramInteractions(){
function clear(diagram){
if(!diagram)return;
var info=diagram.querySelector('.info');
if(info){info.classList.remove('on');info.innerHTML='<em>Arahkan kursor (atau ketuk) sebuah node untuk melihat detailnya.</em>'}
diagram.classList.remove('act');
diagram.querySelectorAll('.node').forEach(function(node){node.classList.remove('on')});
diagram.querySelectorAll('.ln').forEach(function(line){line.classList.remove('hi','sp')});
}
function activate(node){
var diagram=node.closest('.dg'),info=diagram&&diagram.querySelector('.info');
if(!diagram||!info)return;
clear(diagram);
diagram.classList.add('act');
node.classList.add('on');
info.classList.add('on');
info.innerHTML=node.getAttribute('data-info')||'';
var hi=(node.getAttribute('data-hi')||'').split(' '),sp=(node.getAttribute('data-sp')||'').split(' ');
diagram.querySelectorAll('.ln').forEach(function(line){
var edge=line.getAttribute('data-e');
if(sp.indexOf(edge)>-1)line.classList.add('sp');
else if(hi.indexOf(edge)>-1)line.classList.add('hi');
});
}
document.addEventListener('pointerover',function(event){
if(event.pointerType!=='mouse')return;
var node=event.target.closest&&event.target.closest('.dg .node');
if(node&&!node.contains(event.relatedTarget))activate(node);
});
document.addEventListener('pointerout',function(event){
if(event.pointerType!=='mouse')return;
var node=event.target.closest&&event.target.closest('.dg .node');
if(node&&!node.contains(event.relatedTarget))clear(node.closest('.dg'));
});
document.addEventListener('focusin',function(event){
var node=event.target.closest&&event.target.closest('.dg .node');
if(node)activate(node);
});
document.addEventListener('focusout',function(event){
var node=event.target.closest&&event.target.closest('.dg .node');
if(node&&!node.contains(event.relatedTarget))clear(node.closest('.dg'));
});
document.addEventListener('pointerdown',function(event){
var node=event.target.closest&&event.target.closest('.dg .node');
if(node)activate(node);
else document.querySelectorAll('.dg.act').forEach(clear);
});
}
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
if(rm0.matches||pg.querySelectorAll('main article').length>24)return;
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
buildBankSoalDiagrams(pg);
document.querySelectorAll('#nav a').forEach(function(a){if(key(a.href)===k)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
if(push)history.pushState({k:k},'',pageUrl(k).href);
scrollTo(0,0);up2()}
function up2(){window.dispatchEvent(new Event('scroll'))}
function go(u,push){
var k=key(u),id=++busy;
get(k).then(function(html){
if(id!==busy)return;
if(k==='pages/bank-soal.html'){
swap(html,k,push);
pg.classList.remove('out');
return
}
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

initDetails();buildPines();buildBankSoalDiagrams(pg);initDiagramInteractions();animateIn();
})();
