(function(){
var A=window.ARTICLES||[],list=document.getElementById('pr-list'),fl=document.getElementById('pr-filters');if(!list)return;
var ic={'Institution':'award','International':'globe','Terrain':'map-pin','Investissement':'briefcase'};
function card(a){var e=a.ext?' target="_blank" rel="noopener"':'';
 var th=a.img?'<img src="'+a.img+'" alt="" loading="lazy" style="object-position:'+(a.pos||'center')+'">':'<span class="pc-ic"><i data-feather="'+(a.ic||'file-text')+'"></i></span>';
 return '<article class="pc" data-cat="'+a.cat+'"><a class="pc-thumb" href="'+a.u+'"'+e+' tabindex="-1" aria-hidden="true">'+th+'</a><div class="pc-body"><div class="pc-meta"><time>'+a.d+'</time><span class="pc-cat">'+a.cat+'</span></div><h3><a href="'+a.u+'"'+e+'>'+a.t+'</a></h3><p>'+a.x+'</p><a class="pc-more" href="'+a.u+'"'+e+'>'+(a.ext?'Lire la source ↗':'Lire l’article →')+'</a></div></article>'}
function show(c){list.innerHTML=A.filter(function(a){return c==='*'||a.cat===c}).map(card).join('');if(window.feather)feather.replace();
 [].forEach.call(fl.children,function(b){b.classList.toggle('on',b.dataset.c===c);b.setAttribute('aria-pressed',b.dataset.c===c)})}
var cats=['*'];A.forEach(function(a){if(cats.indexOf(a.cat)<0)cats.push(a.cat)});
fl.innerHTML=cats.map(function(c){return '<button type="button" data-c="'+c+'"'+(c==='*'?' data-i18n="p_all"':'')+'>'+(c==='*'?'Tous':c)+'</button>'}).join('');
fl.onclick=function(e){var b=e.target.closest('button');if(b)show(b.dataset.c)};show('*');
})();
