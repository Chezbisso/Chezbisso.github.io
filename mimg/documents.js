/* Section « Télécharger un document » de la page d'accueil.
   Pour ajouter ou compléter un document :
   - fichier sur le site : placez le PDF dans le dossier documents/ et indiquez  file:'documents/nom.pdf'
   - fichier hébergé ailleurs : indiquez  url:'https://...'
   - sans file ni url, le document apparaît comme « bientôt disponible ». */
(function(){
var DOCS=[
 {g:'Législation et réglementation',items:[
  {id:'code-minier-2026',t:'Code minier (loi n° 1-2026 du 18 avril 2026)',
   d:'Loi portant code minier en République du Congo.',
   s:'Journal officiel, édition spéciale n° 6 du 20 avril 2026',f:'PDF · 1,1 Mo · 55 pages',
   file:'documents/code-minier-congo-jo-2026-6-10.pdf'},
  {id:'decret-2008-337',t:'Décret n° 2008-337 – Certification du Processus de Kimberley',
   d:'Modalités de la certification des diamants bruts dans le cadre du Processus de Kimberley.',
   s:'Copie mise en ligne par UNICONGO',f:'PDF',
   url:'https://www.unicongo.cg/wp-content/uploads/2023/03/Decrets-n%C2%B02008-337_2008_Mines_Modalites-Certification-Processus-Kimberley.pdf'}
 ]},
 {g:'Conventions d’exploitation minière',items:[
  {id:'convention-hinda',t:'Loi n° 48-2021 et convention d’exploitation – Phosphates de Hinda',
   d:'Loi du 27 décembre 2021 approuvant la convention d’exploitation minière relative au minerai des phosphates du gisement de Hinda, signée le 10 juillet 2018 entre la République du Congo, Cominco S.A. et Cominco Resources Ltd. Le fichier comprend la loi, la convention et ses annexes.',
   f:'PDF · 4,5 Mo · 136 pages',
   file:'documents/congo-loi-2021-48.pdf'},
  {id:'convention-mayoko',t:'Convention d’exploitation minière – Fer de Mayoko-Moussondji',
   d:'Convention relative au minerai de fer du gisement de Mayoko-Moussondji, entre la République du Congo, Ulsan Mining Congo S.A.U et la Société d’exploitation de fer Mayoko-Moussondji SA. Le fichier comprend la convention et ses annexes, dont le résumé du modèle économique (annexe H).',
   f:'PDF · 23,3 Mo · 116 pages',
   file:'documents/Convention_Exploit_Fer_Ulsan_Mining_Congo_compressed.pdf'}
 ]},
 {g:'Processus de Kimberley',items:[
  {id:'guide-kimberley',t:'Guide du Processus de Kimberley (2e édition, 2015)',
   d:'Guide d’information sur le fonctionnement du Processus de Kimberley. Ce n’est pas une publication du ministère.',
   s:'Partenariat Afrique Canada, pour la Coalition de la société civile du PK',f:'PDF',
   url:'https://impacttransform.org/wp-content/uploads/2018/03/Un-guide-du-Processus-de-Kimberley-2015.pdf'},
  {id:'formulaire-certificat',t:'Formulaire de demande de certificat'}
 ]},
 {g:'Rapports ITIE',items:[
  {id:'itie-2023',t:'Rapport ITIE 2023',d:'Dernier rapport ITIE de la République du Congo (30 décembre 2025).',
   s:'Ministère des Finances (finances.gouv.cg)',f:'PDF',
   url:'https://www.finances.gouv.cg/sites/default/files/documents/Rapport%20ITIE%20Congo%202023%20%28version%20finale%29%2030%2012%202025.pdf'},
  {id:'itie-2022',t:'Rapport ITIE 2022',d:'Rapport ITIE de la République du Congo (décembre 2024).',
   s:'Site international de l’ITIE (eiti.org)',f:'Page de téléchargement',
   url:'https://eiti.org/fr/documents/rapport-itie-2022-de-la-republique-du-congo'},
  {id:'itie-2021',t:'Rapport ITIE 2021',d:'Rapport ITIE de la République du Congo (décembre 2023).',
   s:'Ministère des Finances (finances.gouv.cg)',f:'PDF',
   url:'https://www.finances.gouv.cg/sites/default/files/documents/Rapport%20ITIE%20Congo%202021_%28Version%20Finale%2030122023%29.pdf'},
  {id:'itie-2020',t:'Rapport ITIE 2020',d:'Rapport ITIE de la République du Congo (juin 2022).',
   s:'ITIE Congo (itie.cg)',f:'PDF',
   url:'https://fichiers.itie.cg/Rapport%20ITIE%20Congo%202020%20(juin%202022)%20(1).pdf'}
 ]},
 {g:'Statistiques et publications',items:[
  {id:'rapport-annuel-2022',t:'Rapport annuel 2022'},
  {id:'stats-production-2026',t:'Statistiques de production 2026'},
  {id:'donnees-exportation',t:'Données d’exportation'},
  {id:'indicateurs-2026',t:'Indicateurs 2026'},
  {id:'guide-plateforme',t:'Guide d’utilisation de la plateforme numérique'},
  {id:'catalogue-publications',t:'Catalogue des publications'}
 ]}
];

var sel=document.getElementById('dl-select');
if(!sel)return;
var btn=document.getElementById('dl-btn'),list=[];
function el(id){return document.getElementById(id)}
function norm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim()}

DOCS.forEach(function(group){
 var og=document.createElement('optgroup');og.label=group.g;
 group.items.forEach(function(doc){
  var o=document.createElement('option');
  o.value=list.length;
  o.textContent=doc.t+(doc.file||doc.url?'':' (bientôt disponible)');
  o.disabled=!(doc.file||doc.url);
  list.push(doc);og.appendChild(o);
 });
 sel.appendChild(og);
});

function indexOfId(id){for(var i=0;i<list.length;i++){if(list[i].id===id)return i}return -1}
function pageUrl(doc){var u=new URL(location.href);u.search='?doc='+doc.id;u.hash='#telechargements';return u.href}
var shareBox=el('dl-share'),shareUrl=el('dl-share-url'),copyBtn=el('dl-copy'),nativeBtn=el('dl-native');

function show(push){
 var doc=sel.value===''?null:list[+sel.value];
 el('dl-empty').classList.toggle('hidden',!!doc);
 el('dl-info').classList.toggle('hidden',!doc);
 btn.removeAttribute('href');btn.removeAttribute('download');btn.removeAttribute('target');btn.removeAttribute('rel');
 if(!doc){
  btn.setAttribute('aria-disabled','true');
  el('dl-hint').textContent='';
  if(shareBox)shareBox.classList.add('hidden');
  return;
 }
 var link=doc.file||doc.url;
 el('dl-title').textContent=doc.t;
 el('dl-desc').textContent=doc.d||'Ce document sera bientôt disponible en téléchargement.';
 el('dl-source').textContent=doc.s||'';
 el('dl-source').parentNode.classList.toggle('hidden',!doc.s);
 el('dl-format').textContent=doc.f||'—';
 el('dl-format').parentNode.classList.toggle('hidden',!doc.f);
 if(link){
  btn.href=link;btn.setAttribute('aria-disabled','false');
  if(doc.file){
   btn.setAttribute('download','');
   el('dl-hint').textContent='Le fichier est enregistré directement sur votre appareil.';
  }else{
   btn.target='_blank';btn.rel='noopener noreferrer';
   el('dl-hint').textContent='Le document s’ouvre dans un nouvel onglet, sur le site qui le publie.';
  }
 }else{
  btn.setAttribute('aria-disabled','true');
  el('dl-hint').textContent='Ce document n’est pas encore disponible.';
 }
 if(shareBox){
  shareBox.classList.toggle('hidden',!link);
  if(shareUrl)shareUrl.value=pageUrl(doc);
 }
 if(push!==false){try{history.replaceState(null,'','?doc='+doc.id+'#telechargements')}catch(e){}}
}
sel.addEventListener('change',function(){show()});

/* Lien de partage : copier / partager */
if(copyBtn)copyBtn.addEventListener('click',function(){
 var txt=shareUrl.value,done=function(){var o=copyBtn.textContent;copyBtn.textContent='Copié ✓';setTimeout(function(){copyBtn.textContent=o},2000)};
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done,function(){shareUrl.select();document.execCommand&&document.execCommand('copy');done()})}
 else{shareUrl.select();try{document.execCommand('copy');done()}catch(e){prompt('Copiez ce lien :',txt)}}
});
if(nativeBtn&&navigator.share){
 nativeBtn.classList.remove('hidden');
 nativeBtn.addEventListener('click',function(){var doc=list[+sel.value];if(doc)navigator.share({title:doc.t,url:pageUrl(doc)}).catch(function(){})});
}
if(shareUrl)shareUrl.addEventListener('focus',function(){shareUrl.select()});

/* Présélection par l'adresse : ?doc=identifiant */
var q=new URLSearchParams(location.search).get('doc'),qi=q?indexOfId(q):-1;
if(qi>-1){
 sel.value=String(qi);
 window.addEventListener('load',function(){setTimeout(function(){var s=el('telechargements');if(s)s.scrollIntoView()},300)});
}
show(false);

/* Boutons « Télécharger » déjà présents ailleurs sur la page : ils ouvrent ce document dans la liste */
var RULES=[['guide du processus de kimberley','guide-kimberley'],['formulaire','formulaire-certificat'],['reglementation','decret-2008-337'],['rapport annuel','rapport-annuel-2022'],['itie','itie-2023'],['initiative pour la transparence','itie-2023'],['conciliation','itie-2023'],['donnees et analyses','itie-2023'],['mise en oeuvre','itie-2023']];
window.DocCenter={openByTitle:function(title){
 var n=norm(title),id=null;
 for(var i=0;i<RULES.length;i++){if(n.indexOf(RULES[i][0])>-1){id=RULES[i][1];break}}
 var k=id?indexOfId(id):-1;
 if(k>-1){sel.value=String(k);show(false)}
 var s=el('telechargements');if(s)s.scrollIntoView({behavior:'smooth'});
}};
})();
