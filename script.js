/* Image paths. Everything else in this file works with relative paths. */
function P(n){return 'images/'+n+'.jpg'}
function F(n){return 'faces/'+n+'.jpg'}

/* Page-load reveal for the name */
requestAnimationFrame(function(){requestAnimationFrame(function(){document.body.classList.add('ready')})});

/* Lightbox for gallery images */
var lb=document.getElementById('lb'),lbi=lb.querySelector('img'),lbp=lb.querySelector('p');
[].forEach.call(document.querySelectorAll('.gal button'),function(b){b.onclick=function(){
 var im=b.querySelector('img'),c=b.parentNode.querySelector('figcaption');
 lbi.src=im.src;lbi.alt=im.alt;lbp.textContent=c?c.textContent:'';lb.showModal()}});
document.getElementById('lbx').onclick=function(){lb.close()};
lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});

/* Hover preview on the project index */
var peek=document.getElementById('peek'),pimg=peek.querySelector('img');
if(matchMedia('(hover:hover)').matches){
 [].forEach.call(document.querySelectorAll('.row'),function(r){
  r.addEventListener('mouseenter',function(){pimg.src=P(r.dataset.peek);peek.classList.add('on')});
  r.addEventListener('mouseleave',function(){peek.classList.remove('on')});
  r.addEventListener('mousemove',function(e){peek.style.transform='translate('+(e.clientX+28)+'px,'+(e.clientY-90)+'px)'})})}

/* Live website previews */
[].forEach.call(document.querySelectorAll('.winbody'),function(w){
 w.querySelector('.load').onclick=function(){
  w.innerHTML='<iframe loading="lazy" title="'+w.dataset.t+' live preview" src="'+w.dataset.src+'"></iframe>'}});

/* 3D packaging viewer: each box is six flat faces cut from the artwork */
var DIM={seeds:[523,700,3],cream:[208,474,177]};
var VIEWS={seeds:[['Front',0,0],['Back',0,180]],cream:[['Front',0,0],['Right',0,-90],['Back',0,180],['Left',0,90]]};
var PR=[];
[['carrot','Carrot','A little surprise grows beneath the surface. These sweet, colorful roots are a lovely addition to your apartment garden.'],
 ['asparagus','Asparagus','A rewarding addition for gardeners with a little extra space and patience.'],
 ['mint','Mint','Fresh, fragrant and wonderfully easy to grow, mint brings a breath of fresh air to your apartment garden.'],
 ['rosemary','Rosemary','Bring a little evergreen into your apartment with this fragrant Mediterranean herb.']].forEach(function(a){
  PR.push({base:a[0],label:a[1]+' seeds',name:a[1]+' seeds',desc:a[2]+' 50 pcs (0.25 g).',kind:'seeds'})});
[['forget-me-not','Forget-me-not'],['clover','Clover'],['strawberry','Strawberry']].forEach(function(a){
 PR.push({base:'hc-'+a[0],label:a[1]+' cream',name:'Gardener’s hand cream, '+a[1],desc:'Moisturizes and softens dry hands after a day spent tending to your plants. Net wt. 2 oz / 57 g.',kind:'cream'})});
var st=document.getElementById('st'),cb=document.getElementById('cb'),vw=document.getElementById('views'),pk=document.getElementById('picker');
var cur=PR[0],rx=-8,ry=-30,drag=null;
function size(){var d=DIM[cur.kind],W=d[0],H=d[1],Z=d[2],hh=Math.min(st.clientHeight*.78,580),k=Math.min(hh/H,(st.clientWidth*.7)/Math.max(W,Z*1.2));
 cb.style.setProperty('--w',W*k+'px');cb.style.setProperty('--h',H*k+'px');cb.style.setProperty('--d',Z*k+'px')}
function ap(){cb.style.transform='rotateX('+rx+'deg) rotateY('+ry+'deg)'}
function bg(k){return 'style="background-image:url('+F(cur.base+'-'+k)+')"'}
function mark(g,i){[].forEach.call(g.children,function(b,j){b.setAttribute('aria-pressed',j===i)})}
function go(i){var v=VIEWS[cur.kind][i];mark(vw,i);rx=v[1];ry=v[2]+Math.round((ry-v[2])/360)*360;ap()}
function show(i){cur=PR[i];var s=cur.kind==='seeds';
 cb.innerHTML='<div class="face f" '+bg('front')+'></div><div class="face b" '+bg('back')+'></div><div class="face r" '+(s?'':bg('right'))+'></div><div class="face l" '+(s?'':bg('left'))+'></div><div class="face t" '+bg('top')+'></div><div class="face o" '+bg('bottom')+'></div>';
 document.getElementById('pname').textContent=cur.name;document.getElementById('pdesc').textContent=cur.desc;
 vw.innerHTML='';VIEWS[cur.kind].forEach(function(v,j){var b=document.createElement('button');b.type='button';b.textContent=v[0];b.onclick=function(){go(j)};vw.appendChild(b)});
 mark(pk,i);rx=-8;ry=-30;size();ap();mark(vw,-1)}
PR.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.textContent=p.label;b.onclick=function(){show(i)};pk.appendChild(b)});
st.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY};st.classList.add('drag');st.setPointerCapture(e.pointerId)});
st.addEventListener('pointermove',function(e){if(!drag)return;ry+=(e.clientX-drag.x)*.45;rx=Math.max(-90,Math.min(90,rx-(e.clientY-drag.y)*.45));drag={x:e.clientX,y:e.clientY};mark(vw,-1);ap()});
function end(){drag=null;st.classList.remove('drag')}
st.addEventListener('pointerup',end);st.addEventListener('pointercancel',end);
st.addEventListener('keydown',function(e){var d={ArrowLeft:[0,-20],ArrowRight:[0,20],ArrowUp:[-15,0],ArrowDown:[15,0]}[e.key];if(!d)return;e.preventDefault();rx=Math.max(-90,Math.min(90,rx+d[0]));ry+=d[1];mark(vw,-1);ap()});
addEventListener('resize',size);show(0);

/* Filter the gallery by project */
var fb=[].slice.call(document.querySelectorAll('.filters button')),pj=[].slice.call(document.querySelectorAll('.project'));
function filt(f){fb.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.f===f)});pj.forEach(function(p){p.hidden=!(f==='all'||p.dataset.p===f)});requestAnimationFrame(size)}
fb.forEach(function(b){b.onclick=function(){filt(b.dataset.f)}});
[].forEach.call(document.querySelectorAll('.row'),function(r){r.addEventListener('click',function(){filt('all')})});
