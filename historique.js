(function(){
var D=[["urbain-fiacre-opo", "Urbain Fiacre OPO", "Ministre des Industries minières et de la Géologie", "Depuis avril 2026", "32% 10%"], ["pierre-oba", "Pierre OBA", "Ministre des Mines et des Industries minières, puis des Mines et de la Géologie, puis ministre d’État des Industries minières et de la Géologie", "2005 – 2026", "66% 10%"], ["philippe-mvouo", "Philippe MVOUO", "Ministre des Mines et des Industries minières", "2002 – 2005", ""], ["michel-mampouya", "Michel MAMPOUYA", "Ministre des Mines et des Industries minières", "1998 – 2002", ""], ["felix-makosso", "Félix MAKOSSO", "Ministre des Mines et des Hydrocarbures", "1997", ""], ["benoit-koukebene", "Benoît KOUKEBENE", "Ministre des Mines et des Hydrocarbures", "1993 – 1997", "50% 12%"], ["jean-pierre-thystere-tchicaya", "Jean-Pierre THYSTÈRE TCHICAYA", "Ministre des Mines et des Hydrocarbures", "1993", "50% 12%"], ["jean-itadi", "Jean ITADI", "Ministre des Mines et de l’Énergie", "1992 – 1993", "50% 12%"], ["delphin-loembe", "Delphin LOEMBE", "Ministre des Mines et de l’Énergie", "1992", "50% 12%"], ["camille-dhello", "Camille DHELLO", "Ministre délégué aux Mines et à l’Énergie", "1991 – 1992", "50% 12%"], ["aime-emmanuel-yoka", "Aimé Emmanuel YOKA", "Ministre des Mines, de l’Énergie, des Postes et Télécommunications", "1988 – 1989", "50% 12%"], ["rodolphe-adada", "Rodolphe ADADA", "Ministre des Mines et de l’Énergie", "1987 – 1988", "50% 12%"]];
var root=document.getElementById('hs');if(!root)return;
var vp=root.querySelector('.hs-viewport'),dots=root.querySelector('.hs-dots'),cnt=root.querySelector('.hs-count');
function ini(n){var w=n.split(' ');return w[0][0]+w[w.length-1][0]}
D.forEach(function(d,i){
 var s=document.createElement('article');s.className='hs-slide';s.setAttribute('aria-roledescription','slide');s.setAttribute('aria-label',(i+1)+' / '+D.length);
 s.innerHTML='<div class="hs-photo"><span aria-hidden="true">'+ini(d[1])+'</span></div><div class="hs-txt"><p class="hs-per">'+d[3]+'</p><h2>'+d[1]+'</h2><p class="hs-role">'+d[2]+'</p></div>';
 var img=new Image();img.alt='Photo de '+d[1];if(d[4])img.style.objectPosition=d[4];
 img.onload=function(){var p=s.querySelector('.hs-photo');p.innerHTML='';p.appendChild(img)};img.src='images/ministres/'+d[0]+'.jpg';
 vp.appendChild(s);
 var b=document.createElement('button');b.type='button';b.setAttribute('aria-label',d[1]);b.onclick=function(){go(i,true)};dots.appendChild(b);
});
var sl=vp.children,db=dots.children,cur=0,t=null,paused=false,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function go(i,user){cur=(i+sl.length)%sl.length;for(var k=0;k<sl.length;k++){sl[k].classList.toggle('is-active',k===cur);db[k].classList.toggle('on',k===cur)}cnt.textContent=(cur+1)+' / '+sl.length;if(user)restart()}
function restart(){clearInterval(t);if(!rm&&!paused)t=setInterval(function(){go(cur+1)},4500)}
root.querySelector('.hs-prev').onclick=function(){go(cur-1,true)};root.querySelector('.hs-next').onclick=function(){go(cur+1,true)};
['mouseenter','focusin'].forEach(function(e){root.addEventListener(e,function(){paused=true;clearInterval(t)})});
['mouseleave','focusout'].forEach(function(e){root.addEventListener(e,function(){paused=false;restart()})});
document.addEventListener('visibilitychange',function(){document.hidden?clearInterval(t):restart()});
var x0=null;root.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
root.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)go(cur+(dx<0?1:-1),true);x0=null});
go(0);restart();
})();
