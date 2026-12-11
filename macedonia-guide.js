const macedoniaGuide = {
  da: {
    name:'Nordmakedonien', jump:'Udforsk Nordmakedonien', map:'Kort over Nordmakedonien',
    eyebrow:'Fra Vardar til Ohridsøen', title:['Nordmakedoniens','kulturlandskaber'],
    intro:'Begynd i Skopjes basar, lyt til sangene fra Polog, og følg poeterne til Struga ved Ohridsøen. I Manastir samledes folk fra begge albanske dialektområder om et fælles alfabet.',
    alpha:'Det albanske alfabet', instruction:'Ni af alfabetets 36 bogstaver skrives med to tegn. Vælg et bogstav og se det i et ord.',
    story:'Alfabetkongressen i Manastir', source:'Kilder til alfabetet'
  },
  sv: {
    name:'Nordmakedonien', jump:'Utforska Nordmakedonien', map:'Karta över Nordmakedonien',
    eyebrow:'Från Vardar till Ohridsjön', title:['Nordmakedoniens','kulturlandskap'],
    intro:'Börja i Skopjes basar, lyssna på sångerna från Polog och följ poeterna till Struga vid Ohridsjön. I Manastir samlades människor från båda de albanska dialektområdena kring ett gemensamt alfabet.',
    alpha:'Det albanska alfabetet', instruction:'Nio av alfabetets 36 bokstäver skrivs med två tecken. Välj en bokstav och se den i ett ord.',
    story:'Alfabetkongressen i Manastir', source:'Källor till alfabetet'
  },
  en: {
    name:'North Macedonia', jump:'Explore North Macedonia', map:'Map of North Macedonia',
    eyebrow:'From the Vardar to Lake Ohrid', title:['North Macedonia’s','cultural landscapes'],
    intro:'Start in Skopje’s bazaar, listen to songs from Polog, then follow the poets to Struga on Lake Ohrid. In Manastir, people from both Albanian dialect regions met to agree on a common alphabet.',
    alpha:'The Albanian alphabet', instruction:'Nine of the alphabet’s 36 letters are written with two characters. Choose a letter to see it in a word.',
    story:'The alphabet congress in Manastir', source:'Alphabet sources'
  },
  geg: {
    name:'Maqedonia e Veriut', jump:'Zbulo Maqedoninë e Veriut', map:'Harta e Maqedonisë së Veriut',
    eyebrow:'Prej Vardarit te Liqeni i Ohrit', title:['Peizazhe kulturore','të Maqedonisë së Veriut'],
    intro:'Nise shtegtimin në Çarshinë e Shkupit, ndigjo kangët e Pollogut e ndiqi poetët deri në Strugë, buzë Liqenit të Ohrit. Në Manastir u mblodhën gegë e toskë për nji alfabet të përbashkët.',
    alpha:'Alfabeti i shqipes', instruction:'Nandë prej 36 shkronjave të alfabetit shkruhen me dy shenja. Zgjidhe nji shkronjë për me e pa në nji fjalë.',
    story:'Kongresi i Alfabetit në Manastir', source:'Burime për alfabetin'
  },
  tosk: {
    name:'Maqedonia e Veriut', jump:'Zbulo Maqedoninë e Veriut', map:'Harta e Maqedonisë së Veriut',
    eyebrow:'Nga Vardari te Liqeni i Ohrit', title:['Peizazhe kulturore','të Maqedonisë së Veriut'],
    intro:'Nise udhëtimin në Çarshinë e Shkupit, dëgjo këngët e Pollogut dhe ndiq poetët deri në Strugë, buzë liqenit të Ohrit. Në Manastir u mblodhën gegë e toskë për një alfabet të përbashkët.',
    alpha:'Alfabeti i shqipes', instruction:'Nëntë nga 36 shkronjat e alfabetit shkruhen me dy shenja. Zgjidh një shkronjë për ta parë në një fjalë.',
    story:'Kongresi i Alfabetit në Manastir', source:'Burime për alfabetin'
  }
};

const alphabetWords = [
  ['Dh','dhomë','værelse','rum','room','odë','pjesë e një banese'],
  ['Gj','gjuhë','sprog','språk','language','gjuha që flasim','gjuha që flasim'],
  ['Ll','llambë','lampe','lampa','lamp','dritë që ndezim','dritë që ndezim'],
  ['Nj','njeri','menneske','människa','human being','nji person','një person'],
  ['Rr','rrugë','vej','väg','road','udhë','udhë'],
  ['Sh','Shkup','Skopje','Skopje','Skopje','kryeqyteti i vendit','kryeqyteti i vendit'],
  ['Th','thelb','kerne','kärna','core','pjesa e mbrendshme','pjesa e brendshme'],
  ['Xh','xhep','lomme','ficka','pocket','vendi ku mban çelësat','vendi ku mban çelësat'],
  ['Zh','zhurmë','støj','buller','noise','potere','potere']
];
let alphabetIndex = 5;
function renderAlphabet(lang) {
  const host=find('alphabetFeature');
  if(host.dataset.language===lang)return;
  host.dataset.language=lang;
  const ui=macedoniaGuide[lang];
  const heading=artElement('h2',ui.alpha);
  const instruction=artElement('p',ui.instruction,'alphabet-instruction');
  const options=artElement('div',null,'alphabet-options');
  const result=artElement('div',null,'alphabet-word');
  result.setAttribute('aria-live','polite');
  const showWord=()=>{
    const word=alphabetWords[alphabetIndex];
    const original=artElement('span',word[1]);original.lang='sq';
    result.replaceChildren(original,artElement('small',word[langColumn[lang]+1]));
    [...options.children].forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===alphabetIndex)));
  };
  alphabetWords.forEach(([letter],i)=>{
    const button=artElement('button',letter);
    button.type='button';button.lang='sq';
    button.onclick=()=>{alphabetIndex=i;showWord()};
    options.append(button);
  });
  const story=artElement('a',ui.story+' →','alphabet-story');
  story.href='?lang='+lang+'&country=north-macedonia&region=pelagonia#story';
  story.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
    e.preventDefault();facet=3;find('regionSearch').value='';selectRegion('pelagonia',true);
  };
  showWord();host.replaceChildren(heading,instruction,options,result,story);
}
