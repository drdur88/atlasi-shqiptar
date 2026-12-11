// Both collections identify the joint Plav–Gusinje area.
const montenegrinSayings={
  plav:{
    original:'Fjala e butë then gurin.',
    versions:['Et mildt ord kan knække en sten.','Ett milt ord kan knäcka en sten.','A gentle word can break a stone.','Fjala e butë e then gurin.','Fjala e butë e thyen gurin.'],
    source:['Buzuku 26 (2008), f. 21 · Fjalë të urta të Plavë-Gucisë','https://www.buzuku.info/Arkivi/Pdf%20formatet/BUZUKU%2026.pdf#page=21']
  },
  gusinje:{
    original:'E din luga çka ka vegshi.',
    versions:['Skeen ved, hvad der er i gryden.','Skeden vet vad som finns i grytan.','The spoon knows what is in the pot.','Luga e din çka ka në vegsh.','Luga e di çfarë ka në tenxhere.'],
    source:['Buzuku 37 (2012), f. 21 · Fjalë të urta e fraza të Plavë-Gucisë','https://pdf.arkiva.me/Publikime/Buzuku/2012-PDF-P-NR-37-Gjon-Buzuku.pdf#page=21']
  }
};

// Copy shared by the map index, chapter navigation and biographical profiles.
const atlasTerms = {
  da: {
    montenegro:'Montenegro', map:'Montenegros kulturlandskaber', chapter:'Fra Adriaterhavet til Prokletije',
    intro:'Følg kysten til den gamle by i Ulqin, kig ind i landsbyerne ved Shkodërsøen, og rejs videre til Plav og Gusinje. Her mødes albanske, montenegrinske og bosniakiske fortællinger.',
    jump:'Udforsk Montenegro', jumpKosovo:'Udforsk Kosovo', compare:'Sammenlign stederne', search:'Søg i listen efter sted eller person', empty:'Ingen steder passer til din søgning.',
    people:'Mennesker fra egnen', source:'Læs om personen', places:'Byer og regioner', other:'Andre steder', all:'Hele atlasset',
    method:'Et punkt på kortet kan være en by, en landsby eller indgangen til et større kulturlandskab. Under Historie og Traditioner finder du kilder til de enkelte fortællinger. Værdierne er vores læsning af stedets kulturhistorie. Hvert motto er skrevet til atlasset. Under Ordsprog står der, hvor udtrykket er belagt. De gegiske og toskiske tekster er redaktionelle sprogversioner.'
  },
  sv: {
    montenegro:'Montenegro', map:'Montenegros kulturlandskap', chapter:'Från Adriatiska havet till Prokletije',
    intro:'Följ kusten till gamla stan i Ulqin, besök byarna vid Shkodrasjön och fortsätt till Plav och Gusinje. Här möts albanska, montenegrinska och bosniakiska berättelser.',
    jump:'Utforska Montenegro', jumpKosovo:'Utforska Kosovo', compare:'Jämför platserna', search:'Sök i listan efter plats eller person', empty:'Inga platser matchar din sökning.',
    people:'Människor från trakten', source:'Läs om personen', places:'Städer och regioner', other:'Andra platser', all:'Hela atlasen',
    method:'En punkt på kartan kan vara en stad, en by eller en ingång till ett större kulturlandskap. Under Historia och Traditioner finns källor till berättelserna. Värdena uttrycker vår tolkning av platsens kulturhistoria. Varje motto har skrivits för atlasen. Under Ordspråk framgår var uttrycket är belagt. De gegiska och toskiska texterna är redaktionella språkversioner.'
  },
  en: {
    montenegro:'Montenegro', map:'The cultural landscapes of Montenegro', chapter:'From the Adriatic to the Prokletije mountains',
    intro:'Follow the coast to the old town of Ulqin, explore the villages by Lake Shkodra, then head inland to Plav and Gusinje. Albanian, Montenegrin and Bosniak stories meet along the way.',
    jump:'Explore Montenegro', jumpKosovo:'Explore Kosovo', compare:'Compare places', search:'Search the list by place or person', empty:'No places match your search.',
    people:'People from this area', source:'Read the biography', places:'Cities and regions', other:'Other places', all:'The whole atlas',
    method:'A point on the map can mark a town, a village or a starting place for a wider cultural landscape. History and Traditions link to the sources for each account. The values express our reading of local cultural history. Each motto was written for the atlas. Proverbs identifies where each saying was recorded. The Gheg and Tosk texts are editorial adaptations.'
  },
  geg: {
    montenegro:'Mali i Zi', map:'Peizazhet kulturore të Malit të Zi', chapter:'Prej Adriatikut te Bjeshkët e Nemuna',
    intro:'Ndiqe bregun deri te Kalaja e Ulqinit, kalo nëpër katundet buzë Liqenit të Shkodrës e vazhdo për Plavë e Guci. Rrugës ndërthuren rrëfime shqiptare, malazeze e boshnjake.',
    jump:'Zbulo Malin e Zi', jumpKosovo:'Zbulo Kosovën', compare:'Krahasoji vendet', search:'Kërko në listë nji vend a nji person', empty:'S’u gjet asnji vend për këtë kërkim.',
    people:'Njerëz prej kësaj ane', source:'Lexo për jetën e tij a të saj', places:'Qytete e krahina', other:'Vende të tjera', all:'Krejt atlasi',
    method:'Nji pikë në hartë mundet me shënue nji qytet, nji katund a nji vend prej kah mundesh me njoftë nji krahinë ma të gjanë. Te Historia e Traditat i gjen burimet për secilin rrëfim. Vlerat tregojnë si e lexojmë historinë kulturore të vendit. Çdo moto asht shkrue për atlasin. Te Fjalët e urta tregohet ku asht dëshmue shprehja. Tekstet në gegnisht e toskënisht janë përshtatje redaksionale.'
  },
  tosk: {
    montenegro:'Mali i Zi', map:'Peizazhet kulturore të Malit të Zi', chapter:'Nga Adriatiku te Bjeshkët e Nemuna',
    intro:'Ndiq bregdetin deri te Kalaja e Ulqinit, përshko fshatrat buzë liqenit të Shkodrës dhe vazhdo drejt Plavës e Gucisë. Gjatë rrugës ndërthuren rrëfime shqiptare, malazeze dhe boshnjake.',
    jump:'Zbulo Malin e Zi', jumpKosovo:'Zbulo Kosovën', compare:'Krahaso vendet', search:'Kërko në listë një vend ose një person', empty:'Nuk u gjet asnjë vend për këtë kërkim.',
    people:'Njerëz nga kjo trevë', source:'Lexo biografinë', places:'Qytete dhe krahina', other:'Vende të tjera', all:'I gjithë atlasi',
    method:'Një pikë në hartë mund të shënojë një qytet, një fshat ose një pikënisje për të njohur një krahinë më të gjerë. Te Historia dhe Traditat gjenden burimet për çdo rrëfim. Vlerat shprehin leximin tonë të historisë kulturore të vendit. Çdo moto është shkruar për atlasin. Te Fjalët e urta tregohet se ku është dëshmuar shprehja. Tekstet në gegërisht dhe toskërisht janë përshtatje redaksionale.'
  }
};

function renderPeople(region,lang) {
  const host = find('people');
  const people = region.people || peopleByRegion[region.id] || [];
  host.hidden = !people.length;
  const grid = artElement('div',null,'peopleGrid');
  for (const person of people) {
    const card = artElement('section',null,'personCard');
    const bio = artLink(person.source[0],person.source[1]);
    bio.setAttribute('aria-label',atlasTerms[lang].source+' · '+person.name+' · '+person.source[0]);
    card.append(artElement('h4',person.name));
    if(person.dates)card.append(artElement('span',person.dates,'personDates'));
    card.append(artElement('p',person.relation[lang]),bio);
    grid.append(card);
  }
  host.replaceChildren(artElement('h3',atlasTerms[lang].people),grid);
}
