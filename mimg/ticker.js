(function(){
var A=window.ARTICLES||[];if(!A.length)return;
function items(){return A.map(function(a){return '<a href="'+a.u+'"'+(a.ext?' target="_blank" rel="noopener"':'')+'>'+a.t+'</a>'}).join('')}
var nav=document.querySelector('nav.fixed,header.fixed');if(!nav)return;
var bar=document.createElement('div');bar.className='tk';bar.setAttribute('role','region');bar.setAttribute('aria-label','Informations');
bar.innerHTML='<span class="tk-label">Info</span><div class="tk-view"><div class="tk-track"><div class="tk-set">'+items()+'</div><div class="tk-set" aria-hidden="true">'+items()+'</div></div></div>';
var chars=A.reduce(function(n,a){return n+a.t.length},0);bar.style.setProperty('--tk-dur',Math.max(30,Math.round(chars*.22))+'s');
/* La barre vit DANS le menu fixe : elle en suit donc toujours la position et la taille. */
var mm=nav.querySelector('#mobile-menu');
if(mm)nav.insertBefore(bar,mm);else nav.appendChild(bar);
var main=document.querySelector('main'),sp=null;
if(main){sp=document.createElement('div');sp.setAttribute('aria-hidden','true');main.insertBefore(sp,main.firstChild)}
function place(){
 if(sp)sp.style.height=bar.offsetHeight+'px';
 document.documentElement.style.setProperty('--hdr',nav.offsetHeight+'px');
}
place();addEventListener('resize',place);addEventListener('load',place);
if(window.ResizeObserver){var ro=new ResizeObserver(place);ro.observe(nav);ro.observe(bar)}
})();
