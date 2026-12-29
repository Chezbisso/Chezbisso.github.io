(function(){
var T={
fr:{dl:'Téléchargements',dg_wordof:'Mot du Directeur général',idp:'Inspections Départementales',t_idp:'Inspections Départementales',ig_eye:'Inspection générale',ig_dir:'Inspecteur général',ig_units:'Inspections centrales',ig_other:'Autres structures',dg_h:'Les Directions Générales',dg_hsub:'Découvrez les directions générales du ministère, leurs missions et leurs services en ligne.',dg_dir:'Directeur général',dg_more:'Découvrir la direction',dg_eye:'Direction générale',dg_word:'Mot de bienvenue',dg_missions:'Missions',dg_units:'Directions centrales',mz_eye:'Cartographie',mz_h:'Régions minières du Congo-Brazzaville',mz_sub:'Projets, titres miniers et actualités par département, d’après le Journal officiel, les Conseils des ministres et la presse.',mz_upd:'Données arrêtées au',press:'Presse',p_h:'Actualités du ministère',p_sub:'Activités du ministre, déplacements, partenariats et grands dossiers du secteur minier congolais.',p_all:'Tous',a_geo:'Conseiller à la géologie et au Cadastre minier',a_eco:'Conseiller à l’économie minière',a_min:'Conseiller aux Mines et aux industries minières',a_jur:'Conseiller administratif et juridique',a_rli:'Conseiller RLI',history:'Historique',h_hs:'Ceux qui ont dirigé le ministère',h_list:'Les ministres successifs',bio_h:'Biographie',c_since:'En fonction depuis le 27 avril 2026',s_intro:'Présentation',s_path:'Parcours',s_act:'Activités en 2026',s_sci:'Travaux scientifiques',s_sheet:'Fiche',s_src:'Sources',f_role:'Fonction',f_appt:'Nomination',f_start:'Prise de fonctions',f_pred:'Prédécesseur',v_role:'Ministre des Industries minières et de la Géologie',v_appt:'Décret n° 2026-176 du 24 avril 2026',v_start:'27 avril 2026, Brazzaville',v_pred:'Pierre OBA, ministre d’État à la Présidence (affaires politiques)',cta_m:'Découvrir le ministère',cta_h:'Retour à l’accueil',d_cab:'Directeur de Cabinet',adviser:'Conseiller',d_dsic:'Directeur des systèmes d\'information et de la communication',d_beec:'Directrice du BEEC',d_coop:'Directeur de la Coopération',d_dep:'Directeur des Études et de la Planification',d_dad:'Directeur des Archives et de la Documentation',home:'Accueil',ministry:'Le ministère',minister:'Le ministre',cabinet:'Cabinet',dg:'Directions Générales',dd:'Directions Départementales',partners:'Partenaires',contact:'Contact',back:'Retour au site',
t_minister:'Le ministre',t_cabinet:'Cabinet du ministre',t_dg:'Directions Générales',t_dd:'Directions Départementales',advisers:'Conseillers',attached:'Directeurs rattachés',tbc:'À renseigner',rights:'Tous droits réservés',mapback:'Retour à l’accueil'},
en:{dl:'Downloads',dg_wordof:'Message from the Director General',idp:'Departmental Inspectorates',t_idp:'Departmental Inspectorates',ig_eye:'General Inspectorate',ig_dir:'Inspector General',ig_units:'Central inspections',ig_other:'Other bodies',dg_h:'The General Directorates',dg_hsub:'Discover the ministry’s general directorates, their missions and their online services.',dg_dir:'Director General',dg_more:'Discover the directorate',dg_eye:'General Directorate',dg_word:'Welcome message',dg_missions:'Missions',dg_units:'Central directorates',mz_eye:'Mapping',mz_h:'Mining regions of Congo-Brazzaville',mz_sub:'Projects, mining titles and news by department, based on the Official Gazette, Council of Ministers meetings and the press.',mz_upd:'Data as of',press:'Press',p_h:'Ministry news',p_sub:'The minister’s activities, trips, partnerships and key issues in the Congolese mining sector.',p_all:'All',a_geo:'Adviser for Geology and the Mining Cadastre',a_eco:'Adviser for Mining Economics',a_min:'Adviser for Mines and Mining Industries',a_jur:'Administrative and Legal Adviser',a_rli:'RLI Adviser',history:'History',h_hs:'Those who led the ministry',h_list:'Successive ministers',bio_h:'Biography',c_since:'In office since 27 April 2026',s_intro:'Overview',s_path:'Career',s_act:'Activities in 2026',s_sci:'Scientific work',s_sheet:'Fact sheet',s_src:'Sources',f_role:'Position',f_appt:'Appointment',f_start:'Took office',f_pred:'Predecessor',v_role:'Minister of Mining Industries and Geology',v_appt:'Decree No. 2026-176 of 24 April 2026',v_start:'27 April 2026, Brazzaville',v_pred:'Pierre OBA, Minister of State at the Presidency (political affairs)',cta_m:'Discover the Ministry',cta_h:'Back to home',d_cab:'Head of Cabinet',adviser:'Adviser',d_dsic:'Director of Information Systems and Communication',d_beec:'Director of BEEC',d_coop:'Director of Cooperation',d_dep:'Director of Studies and Planning',d_dad:'Director of Archives and Documentation',home:'Home',ministry:'The Ministry',minister:'The Minister',cabinet:'Cabinet',dg:'General Directorates',dd:'Departmental Directorates',partners:'Partners',contact:'Contact',back:'Back to site',
t_minister:'The Minister',t_cabinet:'Minister’s Cabinet',t_dg:'General Directorates',t_dd:'Departmental Directorates',advisers:'Advisers',attached:'Attached directors',tbc:'To be completed',rights:'All rights reserved',mapback:'Back to home'},
zh:{dl:'下载',dg_wordof:'局长致辞',idp:'省级监察处',t_idp:'省级监察处',ig_eye:'总监察署',ig_dir:'总监察长',ig_units:'中央监察司',ig_other:'其他机构',dg_h:'总局',dg_hsub:'了解部委各总局及其职责和在线服务。',dg_dir:'局长',dg_more:'了解该总局',dg_eye:'总局',dg_word:'欢迎辞',dg_missions:'职责',dg_units:'中央司局',mz_eye:'地图',mz_h:'刚果（布）矿区',mz_sub:'按省份划分的项目、矿权和动态，来源于官方公报、部长会议和媒体报道。',mz_upd:'数据截至',press:'新闻',p_h:'部委动态',p_sub:'部长活动、出访、合作伙伴关系以及刚果矿业部门的重要议题。',p_all:'全部',a_geo:'地质与矿业地籍顾问',a_eco:'矿业经济顾问',a_min:'矿山与矿业工业顾问',a_jur:'行政与法律顾问',a_rli:'RLI顾问',history:'历史沿革',h_hs:'历任部长',h_list:'历任部长名单',bio_h:'简历',c_since:'自2026年4月27日起任职',s_intro:'简介',s_path:'职业经历',s_act:'2026年活动',s_sci:'科研成果',s_sheet:'基本信息',s_src:'资料来源',f_role:'职务',f_appt:'任命',f_start:'就任',f_pred:'前任',v_role:'矿业与地质部部长',v_appt:'2026年4月24日第2026-176号法令',v_start:'2026年4月27日，布拉柴维尔',v_pred:'皮埃尔·奥巴，总统府国务部长（政治事务）',cta_m:'了解部委',cta_h:'返回首页',d_cab:'办公室主任',adviser:'顾问',d_dsic:'信息系统与通信主任',d_beec:'BEEC主任',d_coop:'合作司司长',d_dep:'研究与规划司司长',d_dad:'档案与文献司司长',home:'首页',ministry:'部委',minister:'部长',cabinet:'内阁办公室',dg:'总局',dd:'省级局',partners:'合作伙伴',contact:'联系我们',back:'返回网站',
t_minister:'部长',t_cabinet:'部长办公室',t_dg:'总局',t_dd:'省级局',advisers:'顾问',attached:'直属主任',tbc:'待补充',rights:'版权所有',mapback:'返回首页'}};
function lang(){try{return localStorage.getItem('lang')||'fr'}catch(e){return 'fr'}}
function apply(l){
 document.documentElement.lang=l==='zh'?'zh-CN':l;
 document.querySelectorAll('[data-i18n]').forEach(function(e){var v=(T[l]||T.fr)[e.dataset.i18n];if(v)e.textContent=v});
 document.querySelectorAll('[data-lang]').forEach(function(b){b.classList.toggle('lang-on',b.dataset.lang===l)});
 var cur=document.getElementById('lang-current');if(cur)cur.textContent=l==='zh'?'中文':l.toUpperCase();
}
var AUTO={en:'en',zh:'zh-CN'};
function ckDomain(){var h=location.hostname;return(h.indexOf('.')>0&&!/^[\d.]+$/.test(h))?'.'+h:null}
function setCk(v){document.cookie='googtrans='+v+';path=/';var d=ckDomain();if(d)document.cookie='googtrans='+v+';path=/;domain='+d}
function clrCk(){var e='googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';document.cookie=e;var d=ckDomain();if(d)document.cookie=e+';domain='+d}
function translated(){return /translated-(ltr|rtl)/.test(document.documentElement.className)}
function loadGT(){
 if(window.__gt)return;window.__gt=1;
 var d=document.createElement('div');d.id='google_translate_element';d.style.display='none';document.body.appendChild(d);
 window.googleTranslateElementInit=function(){new google.translate.TranslateElement({pageLanguage:'fr',includedLanguages:'fr,en,zh-CN',autoDisplay:false},'google_translate_element')};
 var s=document.createElement('script');s.async=true;s.src='https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';document.head.appendChild(s);
}
function triggerCombo(code,n){
 n=n||0;var s=document.querySelector('select.goog-te-combo');
 if(s){if(s.value!==code){s.value=code;s.dispatchEvent(new Event('change'))}return}
 if(n<50)setTimeout(function(){triggerCombo(code,n+1)},300)
}
function markNames(){
 document.querySelectorAll('.dg-name,.hm-name,.hs-txt h2,.bio-hero h1,[data-lang],#lang-current').forEach(function(e){e.setAttribute('translate','no');e.classList.add('notranslate')})
}
function autoTranslate(l){
 setCk('/fr/'+AUTO[l]);
 document.querySelectorAll('[data-i18n]').forEach(function(e){e.setAttribute('translate','no')});
 var f=document.querySelector('footer');
 if(f){var p=document.createElement('p');p.className='tr-note';p.textContent='Traduction automatique fournie par Google Translate. En cas de divergence, la version française fait foi.';f.appendChild(p)}
 loadGT();markNames();
 setTimeout(function(){if(!translated())triggerCombo(AUTO[l])},2500);
}
document.addEventListener('click',function(ev){
 var b=ev.target.closest('[data-lang]');
 if(b){ev.preventDefault();var nl=b.dataset.lang,was=lang();
  if(nl===was&&(!AUTO[nl]||translated()))return;
  try{localStorage.setItem('lang',nl)}catch(e){}
  if(AUTO[nl]){setCk('/fr/'+AUTO[nl]);location.reload()}
  else{clrCk();if(AUTO[was]||translated())location.reload();else apply(nl)}
 }
});
document.addEventListener('DOMContentLoaded',function(){
 var y=new Date().getFullYear();
 document.querySelectorAll('.cur-year').forEach(function(e){e.textContent=y});
 apply(lang());
 if(AUTO[lang()])autoTranslate(lang());else clrCk();
 var L=T[lang()]||T.fr;
 var cab=document.getElementById('cabinet-data');
 if(cab){
  var card=function(t,i){return '<article class="dg-card"><div class="dg-photo"><i data-feather="user" class="w-10 h-10"></i></div><h4 class="dg-name mn-muted" data-i18n="tbc">'+L.tbc+'</h4><p class="dg-role"><span data-i18n="adviser">'+L.adviser+'</span> '+i+'</p></article>'};
  
 }
});
})();
