const copy = {
  da: ['Kulturatlas','Om atlasset','Et interaktivt kulturatlas','Albanske','kulturlandskaber','Fra Rugovas heltesange til påskedansen i Calabrien. Udforsk de steder, hvor fortællinger, håndværk og skikke lever videre.','Udforsk kortet','Regionskort','Find en region','Kosovo','Uden for Kosovo','Alle','Regioner','Regionalt portræt','Tradition','Værdi · vores fortolkning','Motto · skrevet til atlasset','Kilder','Om kortet og teksterne','Hvert punkt viser et sted med tilknytning til den beskrevne tradition. Kulturregioner kan overlappe og gå på tværs af landegrænser. Kilderne under hvert portræt dokumenterer traditionen. Vi har fortolket en værdi og skrevet et motto med udgangspunkt i den. De albanske tekster er redaktionelle versioner på gegisk og toskisk.','Til toppen','Foto','Rugova, Kosovo'],
  sv: ['Kulturatlas','Om atlasen','En interaktiv kulturatlas','Albanska','kulturlandskap','Från Rugovas hjältesånger till påskdansen i Kalabrien. Utforska platserna där berättelser, hantverk och seder lever vidare.','Utforska kartan','Regionkarta','Hitta en region','Kosovo','Utanför Kosovo','Alla','Regioner','Regionporträtt','Tradition','Värde · vår tolkning','Motto · skrivet för atlasen','Källor','Om kartan och texterna','Varje punkt visar en plats med anknytning till traditionen. Kulturregioner kan överlappa och sträcka sig över landsgränser. Källorna under varje porträtt dokumenterar traditionen. Utifrån den har vi tolkat ett värde och skrivit ett motto. De albanska texterna är redaktionella versioner på gegiska och toskiska.','Till toppen','Foto','Rugova, Kosovo'],
  en: ['Cultural atlas','About the atlas','An interactive cultural atlas','Albanian','cultural landscapes','From the heroic songs of Rugova to the Easter dances of Calabria. Explore the places where stories, crafts and customs are passed on.','Explore the map','Regional map','Find a region','Kosovo','Beyond Kosovo','All','Regions','Regional portrait','Tradition','Value · our interpretation','Motto · written for this atlas','Sources','About the map and texts','Each point marks a place associated with the featured practice. Cultural regions can overlap and extend across national borders. The sources under each portrait document the tradition. We interpret a value and write an original motto inspired by it. The Albanian texts are editorial versions in Gheg and Tosk.','Back to top','Photo','Rugova, Kosovo'],
  geg: ['Atlasi kulturor','Për atlasin','Nji atlas kulturor ndërveprues','Peizazhe','kulturore shqiptare','Prej kangëve të kreshnikëve të Rugovës deri te vallet e Pashkëve në Kalabri. Zbulo vendet ku ruhen rrëfimet, zejet e zakonet.','Shfleto hartën','Harta e krahinave','Gjej nji krahinë','Kosova','Jashtë Kosovës','Krejt','Krahinat','Portret krahine','Tradita','Vlera · leximi ynë','Moto · e shkrueme për atlasin','Burimet','Për hartën e tekstet','Çdo pikë shënon nji vend që lidhet me traditën e përshkrueme. Krahinat kulturore munden me u mbivendosë e me i kalue kufijtë shtetnorë. Burimet nën secilin portret dokumentojnë traditën. Prej saj kemi nxjerrë nji vlerë e kemi shkrue nji moto. Tekstet shqip i kemi përshtatë në gegnisht e toskërisht.','Në krye','Fotografia','Rugovë, Kosovë'],
  tosk: ['Atlasi kulturor','Rreth atlasit','Një atlas kulturor ndërveprues','Peizazhe','kulturore shqiptare','Nga këngët e kreshnikëve të Rugovës te vallet e Pashkëve në Kalabri. Zbulo vendet ku përcillen rrëfimet, zejet dhe zakonet.','Shfleto hartën','Harta e krahinave','Gjej një krahinë','Kosova','Jashtë Kosovës','Të gjitha','Krahinat','Portret krahine','Tradita','Vlera · interpretimi ynë','Moto · e shkruar për atlasin','Burimet','Rreth hartës dhe teksteve','Çdo pikë shënon një vend që lidhet me traditën e përshkruar. Krahinat kulturore mund të mbivendosen dhe të shtrihen përtej kufijve shtetërorë. Burimet nën çdo portret dokumentojnë traditën. Prej saj kemi interpretuar një vlerë dhe kemi shkruar një moto. Tekstet shqip janë përshtatur në gegërisht dhe toskërisht.','Në krye','Fotografia','Rugovë, Kosovë']
};
const find=id=>document.getElementById(id);
const all=[...kosovoRegions,...albaniaRegions,...montenegroRegions,...outsideRegions];
const groups=[kosovoRegions,albaniaRegions,montenegroRegions,outsideRegions,all];
const groupKeys=['kosovo','albania','montenegro','other','all'];
const params=new URLSearchParams(location.search);
let lang=Object.hasOwn(copy,params.get('lang'))?params.get('lang'):'da';
const requestedRegion=all.find(r=>r.id===params.get('region'));
let group=groupKeys.indexOf(params.get('country'));
if(group<0 || (requestedRegion&&!groups[group].includes(requestedRegion))){
  group=requestedRegion?groups.findIndex(items=>items.includes(requestedRegion)):0;
}
let region=requestedRegion||groups[group][0];
const pin='<svg aria-hidden="true" width="17" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.4"/></svg>';
function updateURL(){
  if(location.protocol==='file:')return;
  const url=new URL(location.href);
  url.searchParams.set('lang',lang);url.searchParams.set('region',region.id);
  url.searchParams.set('country',groupKeys[group]);history.replaceState(null,'',url);
}
function groupNames(){
  return [copy[lang][9],albaniaUI[lang][0],atlasTerms[lang].montenegro,atlasTerms[lang].other,atlasTerms[lang].all];
}
function selectRegion(id,read){
  region=all.find(r=>r.id===id)||region;
  showRegions();updateURL();
  if(read){find('story').focus({preventScroll:true});find('story').scrollIntoView({block:'start'});}
}
function setGroup(i){
  group=i;find('regionSearch').value='';
  if(!groups[i].includes(region))region=groups[i][0];
  showRegions();updateURL();
}
const fold=text=>text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/đ/g,'d').trim();
const localNames={
  ulqin:'Ulcinj Ulqini',kraja:'Krajina Krajë Ostros Kështenjë',anaemalit:'Anamali Ana e Malit Katërkollë Vladimir Krythë',
  tuz:'Tuzi Tuz Malësia e Madhe',plav:'Plav Plava Plavë',gusinje:'Gusinje Guci Gucia Vusanje Vuthaj'
};
function renderList(){
  const places=groups[group],query=fold(find('regionSearch').value);
  const matches=places.filter(r=>{
    const people=r.people||peopleByRegion[r.id]||[];
    const names=[r.name,localNames[r.id]||'',...Object.values(r.text).map(t=>t[0]),...people.map(p=>p.name)];
    return names.some(name=>fold(name).includes(query));
  });
  find('regionList').replaceChildren(...matches.map(r=>{
    const b=artElement('button',null,'region');b.type='button';
    b.setAttribute('aria-pressed',String(r.id===region.id));
    b.innerHTML='<span class="pin">'+pin+'</span><span></span><span class="go" aria-hidden="true">›</span>';
    b.children[1].textContent=r.text[lang][0];b.onclick=()=>selectRegion(r.id,true);return b;
  }));
  find('count').textContent=query?matches.length+' / '+places.length:String(places.length);
  find('noRegions').hidden=matches.length>0;
}
function chapterLinks(){
  const ui=atlasTerms[lang];
  const names=[ui.jumpKosovo,albaniaUI[lang][10],ui.jump];
  ['jumpKosovo','jumpAlbania','jumpMontenegro'].forEach((id,i)=>{
    const a=find(id);a.hidden=group===i;a.textContent=names[i];
    a.href='?lang='+lang+'&country='+groupKeys[i]+'#atlas';
    a.onclick=e=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      e.preventDefault();setGroup(i);find('atlas').scrollIntoView({block:'start'});
    };
  });
}
const coastalPhoto={
  url:'https://upload.wikimedia.org/wikipedia/commons/e/e2/Ulcinj_stare_miasto.JPG',
  page:'https://commons.wikimedia.org/wiki/File:Ulcinj_stare_miasto.JPG',
  captions:{da:'Den gamle by i Ulqin, Montenegro',sv:'Gamla stan i Ulqin, Montenegro',en:'Ulqin old town, Montenegro',geg:'Kalaja e Ulqinit, Mali i Zi',tosk:'Kalaja e Ulqinit, Mali i Zi'}
};
let coastImage;
function renderCover(){
  const coastal=groupKeys[group]==='montenegro';
  if(coastal&&!coastImage){
    coastImage=new Image();
    coastImage.referrerPolicy='no-referrer';
    coastImage.onload=renderCover;
    coastImage.src=coastalPhoto.url;
  }
  const showCoast=coastal&&coastImage.complete&&coastImage.naturalWidth>0;
  const style=document.querySelector('.hero').style;
  if(showCoast)style.setProperty('--cover','url("'+coastalPhoto.url+'")');
  else style.removeProperty('--cover');
  find('photoPlace').textContent=showCoast?coastalPhoto.captions[lang]:copy[lang][22];
  const credit=showCoast?artLink('Klimasp · Ulcinj stare miasto',coastalPhoto.page):artLink('YllkaFetahaj · Rugova mountains','https://commons.wikimedia.org/wiki/File:Rugova_mountains.jpg');
  const license=showCoast?artLink('CC0 1.0','https://creativecommons.org/publicdomain/zero/1.0/'):artLink('CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/');
  const crop={da:'beskåret',sv:'beskuret',en:'cropped',geg:'e preme',tosk:'e prerë'};
  find('credits').replaceChildren(copy[lang][21]+' ('+crop[lang]+') · ',credit,' · ',license);
}
function showRegions(){
  const labels=copy[lang],albania=albaniaUI[lang],ui=atlasTerms[lang];
  const chapter=groupKeys[group],isAlbania=chapter==='albania',isMontenegro=chapter==='montenegro';
  document.body.dataset.country=chapter;
  find('overline').textContent=isMontenegro?ui.chapter:isAlbania?albania[3]:labels[2];
  find('intro').textContent=isMontenegro?ui.intro:isAlbania?albania[9]:labels[5];
  find('atlasTitle').textContent=isMontenegro?ui.map:isAlbania?albania[2]:labels[8];
  find('compareJump').textContent=ui.compare;
  renderCover();chapterLinks();renderList();renderComparison(lang,chapter);
  [...find('filters').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===group)));
  const data=region.text[lang];
  ['storyName','trad','value','motto'].forEach((id,i)=>find(id).textContent=data[i]);
  const country=groupNames()[groups.findIndex(items=>items.includes(region))];
  find('storyKicker').textContent=labels[13]+' / '+country;
  find('sourceLinks').replaceChildren(...region.source.map(([title,url])=>artLink(title,url)));
  drawAtlasMap(find('map'),groups[group],region.id,id=>{
    find('regionSearch').value='';selectRegion(id,true);
  },lang);
  renderPortrait(region,lang);renderPeople(region,lang);renderArts(region.id,lang);
}
function render(){
  const t=copy[lang],ui=atlasTerms[lang];
  document.documentElement.lang=({geg:'aln',tosk:'als'})[lang]||lang;
  const isAlbanian=['geg','tosk'].includes(lang);
  find('language').value=isAlbanian?'sq':lang;find('dialect').hidden=!isAlbanian;
  const selectorNames={da:['Sprog','Albansk dialekt'],sv:['Språk','Albansk dialekt'],en:['Language','Albanian dialect'],geg:['Gjuha','Dialekti i shqipes'],tosk:['Gjuha','Dialekti i shqipes']};
  find('language').setAttribute('aria-label',selectorNames[lang][0]);
  find('dialect').setAttribute('aria-label',selectorNames[lang][1]);
  if(isAlbanian)find('dialect').value=lang;
  const ids=['navAtlas','navMethod','overline',null,null,'intro','cta','atlasLabel','atlasTitle',null,null,null,'indexTitle',null,'tradLabel','valueLabel','mottoLabel','sourceLabel','methodTitle',null,'back',null,'photoPlace'];
  ids.forEach((id,i)=>{if(id)find(id).textContent=t[i]});
  const em=artElement('em',t[4]);find('headline').replaceChildren(t[3],em);
  const mapLabel={da:'Vis på kortet',sv:'Visa på kartan',en:'Show on map',geg:'Shihe në hartë',tosk:'Shikoje në hartë'};
  const shortcuts=[[mapLabel[lang],'#atlas'],[ui.people,'#people'],[artsLabels[lang][0],'#arts']];
  let storyLinks=find('storyLinks');
  if(!storyLinks){
    storyLinks=artElement('div');storyLinks.id='storyLinks';
    find('storyName').after(storyLinks);
  }
  storyLinks.replaceChildren(...shortcuts.map(([name,anchor])=>{
    const a=artElement('a',name);a.href=anchor;return a;
  }));
  find('indexTitle').textContent=ui.places;find('searchLabel').textContent=ui.search;
  find('count').setAttribute('role','status');
  find('count').setAttribute('aria-atomic','true');
  find('noRegions').textContent=ui.empty;
  find('filters').replaceChildren(...groupNames().map((name,i)=>{
    const b=artElement('button',name);b.type='button';b.onclick=()=>setGroup(i);return b;
  }));
  renderValues(find('glossary'),lang);find('methodBody').textContent=ui.method;showRegions();
}
find('language').onchange=e=>{lang=e.target.value==='sq'?find('dialect').value:e.target.value;render();updateURL()};
find('dialect').onchange=e=>{lang=e.target.value;render();updateURL()};
find('regionSearch').oninput=renderList;
find('navMethod').onclick=()=>find('method').open=true;
find('compareJump').onclick=()=>find('comparison').open=true;
render();
