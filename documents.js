/* Section « Télécharger un document » de la page d'accueil.
   Pour ajouter ou compléter un document :
   - fichier sur le site : placez le PDF dans le dossier documents/ et indiquez  file:'documents/nom.pdf'
   - fichier hébergé ailleurs : indiquez  url:'https://...'
   - sans file ni url, le document apparaît comme « bientôt disponible ». */
(function(){
var DOCS=[
 {g:'Législation et réglementation',items:[
  {t:'Code minier (loi n° 1-2026 du 18 avril 2026)',
   d:'Loi portant code minier en République du Congo.',
   s:'Journal officiel, édition spéciale n° 6 du 20 avril 2026',f:'PDF · 1,1 Mo · 55 pages',
   file:'documents/code-minier-congo-jo-2026-6-10.pdf'},
  {t:'Décret n° 2008-337 – Certification du Processus de Kimberley',
   d:'Modalités de la certification des diamants bruts dans le cadre du Processus de Kimberley.',
   s:'Copie mise en ligne par UNICONGO',f:'PDF',
   url:'https://www.unicongo.cg/wp-content/uploads/2023/03/Decrets-n%C2%B02008-337_2008_Mines_Modalites-Certification-Processus-Kimberley.pdf'}
 ]},
 {g:'Conventions d’exploitation minière',items:[
  {t:'Convention d’exploitation minière – Phosphates de Hinda',
   d:'Convention relative au minerai des phosphates du gisement de Hinda, entre la République du Congo, Cominco S.A. et Cominco Resources Ltd.',
   f:'PDF · 4,5 Mo · 136 pages',
   file:'documents/congo-loi-2021-48.pdf'},
  {t:'Convention d’exploitation minière – Fer de Mayoko-Moussondji',
   d:'Convention relative au minerai de fer du gisement de Mayoko-Moussondji, entre la République du Congo, Ulsan Mining Congo S.A.U et la Société d’exploitation de fer Mayoko-Moussondji SA.',
   f:'PDF · 23,3 Mo · 116 pages',
   file:'documents/Convention_Exploit_Fer_Ulsan_Mining_Congo_compressed.pdf'}
 ]},
 {g:'Processus de Kimberley',items:[
  {t:'Guide du Processus de Kimberley (2e édition, 2015)',
   d:'Guide d’information sur le fonctionnement du Processus de Kimberley. Ce n’est pas une publication du ministère.',
   s:'Partenariat Afrique Canada, pour la Coalition de la société civile du PK',f:'PDF',
   url:'https://impacttransform.org/wp-content/uploads/2018/03/Un-guide-du-Processus-de-Kimberley-2015.pdf'},
  {t:'Formulaire de demande de certificat'}
 ]},
 {g:'Rapports ITIE',items:[
  {t:'Rapport ITIE 2023',d:'Dernier rapport ITIE de la République du Congo (30 décembre 2025).',
   s:'Ministère des Finances (finances.gouv.cg)',f:'PDF',
   url:'https://www.finances.gouv.cg/sites/default/files/documents/Rapport%20ITIE%20Congo%202023%20%28version%20finale%29%2030%2012%202025.pdf'},
  {t:'Rapport ITIE 2022',d:'Rapport ITIE de la République du Congo (décembre 2024).',
   s:'Site international de l’ITIE (eiti.org)',f:'Page de téléchargement',
   url:'https://eiti.org/fr/documents/rapport-itie-2022-de-la-republique-du-congo'},
  {t:'Rapport ITIE 2021',d:'Rapport ITIE de la République du Congo (décembre 2023).',
   s:'Ministère des Finances (finances.gouv.cg)',f:'PDF',
   url:'https://www.finances.gouv.cg/sites/default/files/documents/Rapport%20ITIE%20Congo%202021_%28Version%20Finale%2030122023%29.pdf'},
  {t:'Rapport ITIE 2020',d:'Rapport ITIE de la République du Congo (juin 2022).',
   s:'ITIE Congo (itie.cg)',f:'PDF',
   url:'https://fichiers.itie.cg/Rapport%20ITIE%20Congo%202020%20(juin%202022)%20(1).pdf'}
 ]},
 {g:'Statistiques et publications',items:[
  {t:'Rapport annuel 2022'},
  {t:'Statistiques de production 2026'},
  {t:'Données d’exportation'},
  {t:'Indicateurs 2026'},
  {t:'Guide d’utilisation de la plateforme numérique'},
  {t:'Catalogue des publications'}
 ]}
];

var sel=document.getElementById('dl-select');
if(!sel)return;
var btn=document.getElementById('dl-btn'),list=[];
function el(id){return document.getElementById(id)}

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

function show(){
 var doc=sel.value===''?null:list[+sel.value];
 el('dl-empty').classList.toggle('hidden',!!doc);
 el('dl-info').classList.toggle('hidden',!doc);
 if(!doc){
  btn.removeAttribute('href');btn.removeAttribute('download');btn.removeAttribute('target');
  btn.setAttribute('aria-disabled','true');
  el('dl-hint').textContent='';
  return;
 }
 el('dl-title').textContent=doc.t;
 el('dl-desc').textContent=doc.d;
 el('dl-source').textContent=doc.s||'';
 el('dl-source').parentNode.classList.toggle('hidden',!doc.s);
 el('dl-format').textContent=doc.f;
 btn.href=doc.file||doc.url;
 btn.setAttribute('aria-disabled','false');
 if(doc.file){
  btn.setAttribute('download','');btn.removeAttribute('target');
  el('dl-hint').textContent='Le fichier est enregistré directement sur votre appareil.';
 }else{
  btn.removeAttribute('download');btn.target='_blank';btn.rel='noopener noreferrer';
  el('dl-hint').textContent='Le document s’ouvre dans un nouvel onglet, sur le site qui le publie.';
 }
}
sel.addEventListener('change',show);
show();
})();
