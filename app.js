const copy = {
  da: ['Kulturatlas','Om atlasset','Et interaktivt kulturatlas','Albanske','kulturlandskaber','Fra Rugovas heltesange til påskedansen i Calabrien. Udforsk de steder, hvor fortællinger, håndværk og skikke lever videre.','Udforsk kortet','Regionskort','Find en region','Kosovo','Uden for Kosovo','Alle','Regioner','Regionalt portræt','Tradition','Værdi · vores fortolkning','Motto · skrevet til atlasset','Kilder','Om kortet og teksterne','Hvert punkt viser et sted med tilknytning til den beskrevne tradition. Kulturregioner kan overlappe og gå på tværs af landegrænser. Kilderne under hvert portræt dokumenterer traditionen. Vi har fortolket en værdi og skrevet et motto med udgangspunkt i den. De albanske tekster er redaktionelle versioner på gegisk og toskisk.','Til toppen','Foto','Rugova, Kosovo'],
  sv: ['Kulturatlas','Om atlasen','En interaktiv kulturatlas','Albanska','kulturlandskap','Från Rugovas hjältesånger till påskdansen i Kalabrien. Utforska platserna där berättelser, hantverk och seder lever vidare.','Utforska kartan','Regionkarta','Hitta en region','Kosovo','Utanför Kosovo','Alla','Regioner','Regionporträtt','Tradition','Värde · vår tolkning','Motto · skrivet för atlasen','Källor','Om kartan och texterna','Varje punkt visar en plats med anknytning till traditionen. Kulturregioner kan överlappa och sträcka sig över landsgränser. Källorna under varje porträtt dokumenterar traditionen. Utifrån den har vi tolkat ett värde och skrivit ett motto. De albanska texterna är redaktionella versioner på gegiska och toskiska.','Till toppen','Foto','Rugova, Kosovo'],
  en: ['Cultural atlas','About the atlas','An interactive cultural atlas','Albanian','cultural landscapes','From the heroic songs of Rugova to the Easter dances of Calabria. Explore the places where stories, crafts and customs are passed on.','Explore the map','Regional map','Find a region','Kosovo','Beyond Kosovo','All','Regions','Regional portrait','Tradition','Value · our interpretation','Motto · written for this atlas','Sources','About the map and texts','Each point marks a place associated with the featured practice. Cultural regions can overlap and extend across national borders. The sources under each portrait document the tradition. We interpret a value and write an original motto inspired by it. The Albanian texts are editorial versions in Gheg and Tosk.','Back to top','Photo','Rugova, Kosovo'],
  geg: ['Atlasi kulturor','Për atlasin','Nji atlas kulturor ndërveprues','Peizazhe','kulturore shqiptare','Prej kangëve të kreshnikëve të Rugovës deri te vallet e Pashkëve në Kalabri. Zbulo vendet ku ruhen rrëfimet, zejet e zakonet.','Shfleto hartën','Harta e krahinave','Gjej nji krahinë','Kosova','Jashtë Kosovës','Krejt','Krahinat','Portret krahine','Tradita','Vlera · leximi ynë','Moto · e shkrueme për atlasin','Burimet','Për hartën e tekstet','Çdo pikë shënon nji vend që lidhet me traditën e përshkrueme. Krahinat kulturore munden me u mbivendosë e me i kalue kufijtë shtetnorë. Burimet nën secilin portret dokumentojnë traditën. Prej saj kemi nxjerrë nji vlerë e kemi shkrue nji moto. Tekstet shqip i kemi përshtatë në gegnisht e toskërisht.','Në krye','Fotografia','Rugovë, Kosovë'],
  tosk: ['Atlasi kulturor','Rreth atlasit','Një atlas kulturor ndërveprues','Peizazhe','kulturore shqiptare','Nga këngët e kreshnikëve të Rugovës te vallet e Pashkëve në Kalabri. Zbulo vendet ku përcillen rrëfimet, zejet dhe zakonet.','Shfleto hartën','Harta e krahinave','Gjej një krahinë','Kosova','Jashtë Kosovës','Të gjitha','Krahinat','Portret krahine','Tradita','Vlera · interpretimi ynë','Moto · e shkruar për atlasin','Burimet','Rreth hartës dhe teksteve','Çdo pikë shënon një vend që lidhet me traditën e përshkruar. Krahinat kulturore mund të mbivendosen dhe të shtrihen përtej kufijve shtetërorë. Burimet nën çdo portret dokumentojnë traditën. Prej saj kemi interpretuar një vlerë dhe kemi shkruar një moto. Tekstet shqip janë përshtatur në gegërisht dhe toskërisht.','Në krye','Fotografia','Rugovë, Kosovë']
};
const find = id => document.getElementById(id);
const all = [...kosovoRegions,...outsideRegions];
const groups = [kosovoRegions,outsideRegions,all];
const params = new URLSearchParams(location.search);
let lang = Object.hasOwn(copy,params.get('lang')) ? params.get('lang') : 'da';
let region = all.find(r=>r.id===params.get('region')) || all[0];
let group = outsideRegions.includes(region) ? 1 : 0;
const pin = '<svg aria-hidden="true" width="17" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.4"/></svg>';
function updateURL(){
  if(location.protocol==='file:')return;
  const url = new URL(location.href);
  url.searchParams.set('lang',lang);url.searchParams.set('region',region.id);
  history.replaceState(null,'',url);
}
function selectRegion(id,read){
  region=all.find(r=>r.id===id)||region;
  showRegions();updateURL();
  if(read){find('story').focus({preventScroll:true});find('story').scrollIntoView({block:'nearest'});}
}
function showRegions(){
  const data=region.text[lang], regions=groups[group], labels=copy[lang];
  find('regionList').replaceChildren(...regions.map(r=>{
    const b=document.createElement('button');b.className='region';b.setAttribute('aria-pressed',String(r.id===region.id));
    b.innerHTML='<span class="pin">'+pin+'</span><span></span><span class="go" aria-hidden="true">›</span>';
    b.children[1].textContent=r.text[lang][0];b.onclick=()=>selectRegion(r.id,true);return b;
  }));
  find('count').textContent=regions.length;
  [...find('filters').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===group)));
  ['storyName','trad','value','motto'].forEach((key,i)=>find(key).textContent=data[i]);
  find('storyKicker').textContent=labels[13]+' / '+labels[kosovoRegions.includes(region)?9:10];
  find('sourceLinks').replaceChildren(...region.source.map(([title,url])=>{
    const a=document.createElement('a');a.textContent=title;a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
  }));
  drawAtlasMap(find('map'),regions,region.id,id=>selectRegion(id,true),lang);
  renderArts(region.id,lang);
}
function render(){
  const t=copy[lang];
  document.documentElement.lang=({geg:'aln',tosk:'als'})[lang]||lang;
  find('language').value=['geg','tosk'].includes(lang)?'sq':lang;find('dialect').hidden=find('language').value!=='sq';
  if(!find('dialect').hidden)find('dialect').value=lang;
  const ids=['navAtlas','navMethod','overline',null,null,'intro','cta','atlasLabel','atlasTitle',null,null,null,'indexTitle',null,'tradLabel','valueLabel','mottoLabel','sourceLabel','methodTitle','methodBody','back',null,'photoPlace'];
  ids.forEach((id,i)=>{if(id)find(id).textContent=t[i]});
  const em=document.createElement('em');em.textContent=t[4];find('headline').replaceChildren(t[3],em);
  find('filters').replaceChildren(...[9,10,11].map((index,i)=>{
    const b=document.createElement('button');b.textContent=t[index];b.onclick=()=>{
      group=i;if(!groups[i].includes(region))region=groups[i][0];showRegions();updateURL();
    };return b;
  }));
  const credit=document.createElement('a');credit.href='https://commons.wikimedia.org/wiki/File:Rugova_mountains.jpg';credit.textContent='YllkaFetahaj · Rugova mountains';
  const lic=document.createElement('a');lic.href='https://creativecommons.org/licenses/by-sa/4.0/';lic.textContent='CC BY-SA 4.0';
  find('credits').replaceChildren(t[21]+' ('+({da:'beskåret',sv:'beskuret',en:'cropped',geg:'e preme',tosk:'e prerë'})[lang]+')'+' · ',credit,' · ',lic);
  showRegions();
}
find('language').onchange=e=>{lang=e.target.value==='sq'?find('dialect').value:e.target.value;render();updateURL()};
find('dialect').onchange=e=>{lang=e.target.value;render();updateURL()};
find('navMethod').onclick=()=>find('method').open=true;
render();
