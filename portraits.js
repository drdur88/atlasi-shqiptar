// Place-specific themes and original Albanian mottos.
const themes = {
  drenica: ['Liria mbi të gjitha','Modstandskamp og national identitet','Motstånd och nationell identitet','Resistance and national identity','Qëndresa dhe identiteti kombëtar','Qëndresa dhe identiteti kombëtar'],
  dukagjin: ['Besa dhe nderi','Oda, kanun og mundtlig fortælling','Oda, kanun och muntligt berättande','The oda, customary law and oral storytelling','Oda, kanuni dhe rrëfimi gojor','Oda, kanuni dhe rrëfimi gojor'],
  decan: ['Forca e faljes','Forsoning mellem familier i 1990','Försoning mellan familjer 1990','Reconciliation between families in 1990','Pajtimi mes familjeve më 1990','Pajtimi mes familjeve më 1990'],
  gjakova: ['Mençuri dhe mjeshtëri','Basaren, håndværket og bylivet','Basaren, hantverket och stadslivet','The bazaar, its crafts and urban life','Çarshia, zejet e jeta e qytetit','Çarshia, zejet dhe jeta qytetare'],
  peja: ['Krenari dhe pavarësi','Håndværk og kulturarv','Hantverk och kulturarv','Crafts and cultural heritage','Zejet e trashëgimia kulturore','Zejet dhe trashëgimia kulturore'],
  rugova: ['Rrënjë të forta','Bjergliv, folkedragter og lahuta','Bergsliv, folkdräkter och lahuta','Mountain life, traditional dress and the lahuta','Jeta në bjeshkë, veshjet e lahuta','Jeta malore, veshjet dhe lahuta'],
  llapi: ['Fjala dhe puna','Mundtlig overlevering og landbrug','Muntlig tradition och jordbruk','Oral tradition and farming','Trashëgimia gojore e bujqësia','Trashëgimia gojore dhe bujqësia'],
  prishtina: ['Dija është fuqi','Studenterbevægelser og intellektuelt liv','Studentrörelser och intellektuellt liv','Student movements and intellectual life','Lëvizjet studentore e jeta intelektuale','Lëvizjet studentore dhe jeta intelektuale'],
  prizren: ['Unitet në diversitet','Flersprogethed og historisk bykultur','Flerspråkighet och historisk stadskultur','Multilingualism and historic urban culture','Shumëgjuhësia e kultura qytetare','Shumëgjuhësia dhe kultura qytetare'],
  mitrovica: ['Forca në bashkim','Minearbejde og arbejderfællesskab','Gruvarbete och arbetargemenskap','Mining and workers’ communities','Puna në minierë e bashkësia e punëtorëve','Puna në minierë dhe bashkësia e punëtorëve'],
  shala: ['Besnikëri ndaj rrënjëve','Bjergliv og bryllupsskikke','Bergsliv och bröllopsseder','Mountain life and wedding customs','Jeta në bjeshkë e doket e dasmës','Jeta malore dhe zakonet e dasmës'],
  gjilan: ['Respekt dhe harmoni','Lokale og religiøse traditioner','Lokala och religiösa traditioner','Local and religious traditions','Zakonet vendore e fetare','Zakonet vendore dhe fetare'],
  ferizaj: ['Puna sjell përparim','Handel og byudvikling','Handel och stadsutveckling','Trade and urban growth','Tregtia e zhvillimi i qytetit','Tregtia dhe zhvillimi i qytetit'],
  karadak: ['Qëndresë dhe krenari','Bjergkultur og historisk modstand','Bergskultur och historiskt motstånd','Mountain culture and historical resistance','Kultura e maleve dhe qëndresa në histori','Kultura malore dhe qëndresa historike'],
  gora: ['Tradita na bashkon','Goranske bryllupper og familiebånd på tværs af grænser','Goranska bröllop och familjeband över gränser','Gorani weddings and cross-border family ties','Dasmat gorane e lidhjet familjare përtej kufijve','Dasmat gorane dhe lidhjet familjare përtej kufijve']
};
const portraitUI = {
  "da": [
    "Værdier",
    "Traditioner",
    "Ordsprog",
    "Historie",
    "Dialekt",
    "Kulturel identitet",
    "Foreslået motto på albansk",
    "Kulturhistoriske temaer",
    "Værdierne er en redaktionel læsning af stedets kulturhistorie.",
    "Kulturhistorisk tema",
    "Kildebelagt kulturhistorie",
    "Et ordsprog om albansk gæstfrihed",
    "Forbindelsen til stedet",
    "Kilder",
    "Sammenlign de 15 steder",
    "Sted",
    "Albanske værdibegreber",
    "Mottoerne er skrevet til atlasset. Hver række forbinder et sted med et tema i dets kulturhistorie.",
    "Det albanske motto er skrevet til kortet. Goras goranske sprog og identitet beskrives under Dialekt og Kulturel identitet.",
    "Gora har sin egen goranske fortælletradition.",
    "Gå til regionsportrættet",
    "Praksis og overlevering",
    "Et andet blik på traditionen",
    "Værdier · atlassets fortolkning"
  ],
  "sv": [
    "Värden",
    "Traditioner",
    "Ordspråk",
    "Historia",
    "Dialekt",
    "Kulturell identitet",
    "Föreslaget motto på albanska",
    "Kulturhistoriska teman",
    "Värdena uttrycker en redaktionell tolkning av platsens kulturhistoria.",
    "Kulturhistoriskt tema",
    "Källbelagd kulturhistoria",
    "Ett ordspråk om albansk gästfrihet",
    "Anknytningen till platsen",
    "Källor",
    "Jämför de 15 platserna",
    "Plats",
    "Albanska värdebegrepp",
    "Mottona skrevs för atlasen. Varje rad knyter en plats till ett tema i dess kulturhistoria.",
    "Det albanska mottot skrevs för kartan. Goras goranska språk och identitet beskrivs under Dialekt och Kulturell identitet.",
    "Gora har sin egen goranska berättartradition.",
    "Öppna platsporträttet",
    "Bruk och tradition",
    "Ett annat perspektiv på traditionen",
    "Värden · atlasens tolkning"
  ],
  "en": [
    "Values",
    "Traditions",
    "Proverbs",
    "History",
    "Dialect",
    "Cultural identity",
    "Proposed motto in Albanian",
    "Themes in cultural history",
    "These values express an editorial reading of the cultural history of the place.",
    "Theme in cultural history",
    "Documented cultural history",
    "A proverb about Albanian hospitality",
    "Connection to place",
    "Sources",
    "Compare the 15 places",
    "Place",
    "Albanian value terms",
    "The mottos were written for the atlas. Each row connects a place with a theme in its cultural history.",
    "The Albanian motto was written for this map. The Dialect and Cultural identity sections describe the Gorani language and identity in Gora.",
    "Gora has its own Gorani storytelling tradition.",
    "Open the place portrait",
    "Practice and transmission",
    "Another reading of the tradition",
    "Values · the atlas’s interpretation"
  ],
  "geg": [
    "Vlerat",
    "Traditat",
    "Fjalët e urta",
    "Historia",
    "Dialekti",
    "Identiteti kulturor",
    "Moto e propozueme në shqip",
    "Tema prej historisë kulturore",
    "Këto vlera tregojnë si e lexon redaksia historinë kulturore të vendit.",
    "Temë prej historisë kulturore",
    "Histori kulturore e dokumentueme",
    "Nji fjalë e urtë për mikpritjen shqiptare",
    "Lidhja me vendin",
    "Burimet",
    "Krahasoji 15 vendet",
    "Vendi",
    "Vlerat në shqip",
    "Motot janë shkrue për atlasin. Çdo rresht e lidh nji vend me nji temë prej historisë së tij kulturore.",
    "Motoja shqip asht shkrue për hartën. Te Dialekti e Identiteti kulturor përshkruhen e folmja dhe identiteti goran në Gorë.",
    "Gora ka traditën e vet të rrëfimit goran.",
    "Hape portretin e vendit",
    "Zakonet dhe trashëgimia",
    "Nji lexim tjetër i traditës",
    "Vlerat · leximi i atlasit"
  ],
  "tosk": [
    "Vlerat",
    "Traditat",
    "Fjalët e urta",
    "Historia",
    "Dialekti",
    "Identiteti kulturor",
    "Moto e propozuar në shqip",
    "Tema nga historia kulturore",
    "Këto vlera shprehin leximin e redaksisë për historinë kulturore të vendit.",
    "Temë nga historia kulturore",
    "Histori kulturore e dokumentuar",
    "Një fjalë e urtë për mikpritjen shqiptare",
    "Lidhja me vendin",
    "Burimet",
    "Krahaso 15 vendet",
    "Vendi",
    "Konceptet e vlerave në shqip",
    "Motot janë shkruar për atlasin. Çdo rresht lidh një vend me një temë nga historia e tij kulturore.",
    "Motoja shqip u shkrua për hartën. Te Dialekti dhe Identiteti kulturor përshkruhen e folmja dhe identiteti goran në Gorë.",
    "Gora ka traditën e saj të rrëfimit goran.",
    "Hap portretin e vendit",
    "Zakonet dhe trashëgimia",
    "Një lexim tjetër i traditës",
    "Vlerat · interpretimi i atlasit"
  ]
};
const langColumn={da:1,sv:2,en:3,geg:4,tosk:5};
let facet=3;
function sectionSources(items, label) {
  const box=artElement('div',null,'sources');
  if(!items?.length)return box;
  box.append(artElement('strong',label),...items.map(([name,url])=>artLink(name,url)));
  return box;
}
function mottoLine(region,lang){
  const block=artElement('div',null,'proposal');
  const original=region.originalMotto || themes[region.id][0];
  const translation=region.text[lang][3];
  block.append(artElement('span',portraitUI[lang][6],'sectionLabel'));
  const quote=artElement('blockquote',original);quote.lang='sq';block.append(quote);
  if(translation.toLocaleLowerCase()!==original.toLocaleLowerCase())block.append(artElement('p',translation));
  return block;
}
function renderPortrait(region,lang){
  const chapterProfile=!!region.originalMotto;
  const host=find('facets'), meta=chapterProfile?region:placeNotes[region.id], ui=portraitUI[lang];
  host.hidden=!meta;
  find('legacyStory').hidden=!!meta;
  find('legacySources').hidden=!!meta;
  if(!meta){host.replaceChildren();return;}
  const data=region.text[lang];
  const intro=artElement('div',null,'portraitLead');
  const reading=artElement('div');
  reading.append(artElement('span',chapterProfile?albaniaUI[lang][4]:ui[23],'sectionLabel'),artElement('p',data[2],'reputation'));
  if(region.id==='gora')reading.append(artElement('small',ui[18]));
  intro.append(reading,mottoLine(region,lang));
  const nav=artElement('div',null,'facetNav'), panel=artElement('section',null,'facetPanel');
  const paint=()=>{
    [...nav.children].forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===facet)));
    panel.replaceChildren();
    const para=(text)=>panel.append(artElement('p',text));
    const label=(text)=>panel.append(artElement('h3',text));
    if(facet===0){
      label(data[2]);para(ui[8]);
      if(meta.earlier)para(ui[22]+' · '+meta.earlier[lang]);
    }else if(facet===1){
      label(chapterProfile?ui[21]:themes[region.id][langColumn[lang]]);para(meta.traditions[lang]);
      panel.append(sectionSources(meta.traditionSources,ui[13]));
    }else if(facet===2){
      if(region.id==='gora'){label(ui[2]);para(ui[19]);return;}
      const local=region.proverb||montenegrinSayings[region.id]||albanianSayings[region.id];
      const quote=local?{original:local.original,translation:local.versions[langColumn[lang]-1],sources:[local.source]}:proverbContent(lang);
      const generalLabel={da:'Et udbredt albansk ordsprog',sv:'Ett allmänt albanskt ordspråk',en:'A wider Albanian proverb',geg:'Nji fjalë e urtë e përhapun në shqip',tosk:'Një fjalë e urtë e përhapur në shqip'};
      label(local?.scope==='general'?generalLabel[lang]:local?albaniaUI[lang][7]:chapterProfile?albaniaUI[lang][8]:ui[11]);
      const block=artElement('blockquote',quote.original);block.lang='sq';panel.append(block);
      if(quote.translation!==quote.original)para(quote.translation);
      if(local?.scope?.[lang])para(local.scope[lang]);
      if(quote.note)para(quote.note);
      panel.append(sectionSources(quote.sources,ui[13]));
    }else if(facet===3){
      label(ui[10]);para(data[1]);panel.append(sectionSources(region.source,ui[13]));
    }else{
      label(ui[facet]);para((facet===4?meta.dialect:meta.identity)[lang]);
      panel.append(sectionSources(meta.contextSources,ui[13]));
      if(facet===4&&region.interview){
        const speech=region.interview, titles={da:'Lokale stemmer på albansk',sv:'Lokala röster på albanska',en:'Local voices in Albanian',geg:'Zana vendore në shqip',tosk:'Zëra vendas në shqip'};
        label(titles[lang]);para(speech.description[lang]);
        panel.append(sectionSources([[speech.title,speech.url],speech.source],ui[13]));
      }
      if(facet===4&&region.dialectAudio){
        const recording=region.dialectAudio, mediaLabels=artsLabels[lang];
        const titles={da:'Makedonsk tale fra Čelopek',sv:'Makedonskt tal från Čelopek',en:'Macedonian speech from Čelopek',geg:'E folmja maqedonase e Çelopekut',tosk:'E folmja maqedonase e Çelopekut'};
        const row=artElement('div',null,'archiveTrack'),info=artElement('div');
        info.append(artElement('h4',titles[lang]+' · 3:14'),artElement('p',recording.credit),
          artLink(mediaLabels[9],recording.source),' · ',artLink(recording.license,recording.licenseUrl));
        row.append(info,audioPlayer(recording.src,titles[lang],mediaLabels),downloadArchive(recording,lang));
        panel.append(row);
      }
    }
  };
  ui.slice(0,6).forEach((name,i)=>{
    const b=artElement('button',name);b.type='button';b.onclick=()=>{facet=i;paint()};nav.append(b);
  });
  paint();host.replaceChildren(intro,nav,panel);
}
function renderComparison(lang, chapter) {
  const tableHost=find('comparisonTable');
  const stamp=lang+'/'+chapter;
  if(tableHost.dataset.view===stamp)return;
  tableHost.dataset.view=stamp;
  const ui=portraitUI[lang];
  const isKosovo=chapter==='kosovo';
  const items=isKosovo ? Object.keys(themes).map(id=>all.find(r=>r.id===id)) : groups[group];
  const table=artElement('table');
  const head=table.createTHead().insertRow();
  const columns=[ui[15],ui[0],...(isKosovo?[ui[9]]:[]),ui[6]];
  for(const name of columns){
    const th=artElement('th',name);th.scope='col';head.append(th);
  }
  const body=table.createTBody();
  for(const place of items){
    const data=place.text[lang], row=body.insertRow(), cell=row.insertCell();
    const link=artElement('a',data[0]);
    link.href='?lang='+lang+'&country='+chapter+'&region='+place.id+'#story';
    link.onclick=e=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      e.preventDefault();find('regionSearch').value='';selectRegion(place.id,true);
    };
    cell.append(link);row.insertCell().textContent=data[2];
    if(isKosovo)row.insertCell().textContent=themes[place.id][langColumn[lang]];
    const original=place.originalMotto || themes[place.id]?.[0] || place.text.tosk[3];
    const motto=row.insertCell(), quote=artElement('span',original);
    quote.lang='sq';motto.append(quote);
    if(data[3].toLocaleLowerCase()!==original.toLocaleLowerCase())motto.append(artElement('small',data[3]));
  }
  const name=groupNames()[group];
  find('comparisonSource').textContent=ui[7];
  find('comparisonSummary').textContent=name+' · '+(isKosovo?ui[14]:atlasTerms[lang].compare);
  find('comparisonNote').textContent=ui[17];
  tableHost.replaceChildren(table);
  find('navValues').textContent=ui[16];
}
