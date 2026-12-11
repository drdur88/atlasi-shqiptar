(function () {
  const concepts = [
    { term: 'Besa', da: 'At holde sit ord', sv: 'Att hålla sitt ord', en: 'Keeping one’s word', geg: 'Me e mbajtë fjalën e dhanë', tosk: 'Të mbash fjalën e dhënë' },
    { term: 'Nderi', da: 'Ære og værdighed', sv: 'Heder och värdighet', en: 'Honour and dignity', geg: 'Nder e dinjitet', tosk: 'Nder dhe dinjitet' },
    { term: 'Mikpritja', da: 'Gæstfrihed', sv: 'Gästfrihet', en: 'Hospitality', geg: 'Me e pritë mirë mikun', tosk: 'Të mirëpresësh mikun' },
    { term: 'Bujaria', da: 'Gavmildhed', sv: 'Givmildhet', en: 'Generosity', geg: 'Me nda çka ke me të tjerët', tosk: 'Të ndash atë që ke me të tjerët' },
    { term: 'Familja', da: 'Familien', sv: 'Familjen', en: 'Family', geg: 'Lidhjet mes njerëzve të familjes', tosk: 'Lidhjet mes pjesëtarëve të familjes' },
    { term: 'Trimëria', da: 'Tapperhed', sv: 'Tapperhet', en: 'Bravery', geg: 'Me pasë guxim përballë rrezikut', tosk: 'Të kesh guxim përballë rrezikut' },
    { term: 'Besnikëria', da: 'Loyalitet', sv: 'Lojalitet', en: 'Loyalty', geg: 'Me i ndejtë besnik dikujt', tosk: 'T’i qëndrosh besnik dikujt' },
    { term: 'Liria', da: 'Frihed', sv: 'Frihet', en: 'Freedom', geg: 'Me mujtë me vendosë vetë', tosk: 'Të mund të vendosësh vetë' },
    { term: 'Bashkimi', da: 'Enhed', sv: 'Enighet', en: 'Unity', geg: 'Me u ba bashkë', tosk: 'Të bashkohesh me të tjerët' },
    { term: 'Falja', da: 'Tilgivelse', sv: 'Förlåtelse', en: 'Forgiveness', geg: 'Me ia falë dikujt nji të keqe', tosk: 'T’ia falësh dikujt një të keqe' },
    { term: 'Solidariteti', da: 'Solidaritet', sv: 'Solidaritet', en: 'Solidarity', geg: 'Me iu gjetë pranë njani-tjetrit', tosk: 'T’i gjendesh pranë tjetrit' },
    { term: 'Dija', da: 'Viden', sv: 'Kunskap', en: 'Knowledge', geg: 'Ajo që din e mëson njeriu', tosk: 'Ajo që di dhe mëson njeriu' },
    { term: 'Puna', da: 'Arbejdsomhed', sv: 'Arbetsamhet', en: 'Diligence', geg: 'Me punue me zell', tosk: 'Të punosh me zell' },
    { term: 'Krenaria', da: 'Stolthed', sv: 'Stolthet', en: 'Pride', geg: 'Me u ndie krenar', tosk: 'Të ndihesh krenar' },
    { term: 'Respekti për të moshuarit', da: 'Respekt for de ældre', sv: 'Respekt för äldre', en: 'Respect for older people', geg: 'Me i nderue ma të vjetrit', tosk: 'T’i nderosh më të moshuarit' }
  ];

  const glossaryCopy = {
    da: ['Albanske værdibegreber', 'Søg på albansk eller dansk', 'Ingen begreber fundet.', 'Ordet puna betyder arbejde. Her bruger vi det om værdien arbejdsomhed.'],
    sv: ['Albanska värdebegrepp', 'Sök på albanska eller svenska', 'Inga begrepp hittades.', 'Ordet puna betyder arbete. Här använder vi det om värdet arbetsamhet.'],
    en: ['Albanian words for values', 'Search in Albanian or English', 'No matching terms.', 'Puna means work. In this glossary it refers to diligence as a value.'],
    geg: ['Fjalë shqipe për vlerat', 'Kërko nji fjalë a shpjegim', 'S’u gjet asnji fjalë.', 'Këtu puna nënkupton edhe zellin me të cilin punon njeriu.'],
    tosk: ['Fjalë shqipe për vlerat', 'Kërko një fjalë ose shpjegim', 'Nuk u gjet asnjë fjalë.', 'Këtu puna nënkupton edhe zellin me të cilin punon njeriu.']
  };
  const original = 'Shpija e shqiptarit asht e Zotit dhe e mikut.';
  const historical = 'Shpija e Shqyptarit âsht e Zotit e e mikut';
  const translations = {
    da: 'Albanerens hus tilhører Gud og gæsten.',
    sv: 'Albanens hus tillhör Gud och gästen.',
    en: 'The Albanian’s house belongs to God and the guest.',
    geg: 'Shpija e shqiptarit i përket Zotit e mikut.',
    tosk: 'Shtëpia e shqiptarit i përket Zotit dhe mikut.'
  };
  const proverbNotes = {
    da: 'Øverst står kortlægningens gengivelse af ordsproget. I Shtjefën Gjeçovis optegnelse af Kanun, § 602, lyder det «' + historical + '». Folkloreforskeren Arbnora Dushi beskriver gæstfrihed som en af Kosovos ældste skikke. Den variant, hun gengiver, nævner også husets vært.',
    sv: 'Överst står den form som användes i kartläggningen. I Shtjefën Gjeçovis uppteckning av Kanun, § 602, lyder ordspråket «' + historical + '». Folkloristen Arbnora Dushi beskriver gästfriheten som en av Kosovos äldsta seder. Den variant hon återger nämner också värden.',
    en: 'The wording above is the version used in the mapping. Shtjefën Gjeçovi recorded it in § 602 of the Kanun as «' + historical + '». Folklorist Arbnora Dushi describes hospitality as one of Kosovo’s oldest customs. The version she cites also mentions the host.',
    geg: 'Ma sipër asht trajta e përdorun në këtë përmbledhje. Në Kanunin e mbledhun prej Shtjefën Gjeçovit, § 602, shkruhet «' + historical + '». Studiuesja e folklorit Arbnora Dushi e përshkruen mikpritjen si nji prej zakoneve ma të vjetra të Kosovës. Trajta që sjell ajo përmend edhe të zotin e shpisë.',
    tosk: 'Më sipër është trajta e përdorur në këtë përmbledhje. Në Kanunin e mbledhur nga Shtjefën Gjeçovi, § 602, shkruhet «' + historical + '». Studiuesja e folklorit Arbnora Dushi e përshkruan mikpritjen si një prej zakoneve më të vjetra të Kosovës. Trajta që sjell ajo përmend edhe të zotin e shtëpisë.'
  };

  globalThis.proverbContent = function (lang) {
    return {
      original,
      translation: translations[lang],
      note: proverbNotes[lang],
      sources: [
        ['Shtjefën Gjeçovi · Kanuni i Lekë Dukagjinit, § 602', 'https://plisi.org/biblio/libra/gjechovi/kanuni.pdf#page=106'],
        ['Arbnora Dushi · Customs and Traditions, p. 63', 'https://oegjk.org/wp-content/uploads/2024/02/Libri_Facts-and-Figure_web_1.pdf#page=64']
      ]
    };
  };

  function plain(text) {
    return text.toLowerCase().replace(/æ/g,'ae').replace(/ø/g,'o').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
  }
  globalThis.renderValues = function (host,lang) {
    const copy = glossaryCopy[lang];
    if (host.dataset.glossaryLanguage === lang && host.querySelector('dl')) return;
    host.dataset.glossaryLanguage = lang;
    if (!document.getElementById('atlas-glossary-style')) {
      const style = document.createElement('style');
      style.id = 'atlas-glossary-style';
      style.textContent = `.valueGlossary{margin:2rem 0 1.4rem}.valueGlossary h2{margin-bottom:1rem}.valueGlossary label{display:flex;align-items:center;gap:.8rem;flex-wrap:wrap;font-size:.95rem}.valueGlossary input{box-sizing:border-box;min-width:0;width:min(22rem,100%);border:1px solid #c8c0ad;border-radius:4px;padding:.55rem .7rem;background:#fffdf9;font:inherit;color:inherit}.valueGlossary dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr));gap:0 1.5rem;margin:.9rem 0}.valueGlossary dl div{border-top:1px solid #dcd7ca;padding:.6rem 0}.valueGlossary dt{font-weight:650}.valueGlossary dd{margin:.15rem 0 0}.valueGlossary small{display:block;color:#544f47}.valueGlossary [hidden]{display:none}`;
      document.head.append(style);
    }
    host.classList.add('valueGlossary');
    const title = document.createElement('h2');
    title.textContent = copy[0];
    const label = document.createElement('label');
    label.textContent = copy[1];
    const input = document.createElement('input');
    input.type = 'search';
    label.append(input);
    const list = document.createElement('dl');
    const empty = document.createElement('p');
    empty.setAttribute('role','status');
    empty.textContent = copy[2];
    empty.hidden = true;
    const rows = concepts.map(concept => {
      const row = document.createElement('div');
      const term = document.createElement('dt');
      term.lang = 'sq';
      term.textContent = concept.term;
      const meaning = document.createElement('dd');
      meaning.textContent = concept[lang];
      row.append(term, meaning);
      if (concept.term === 'Puna') {
        const note = document.createElement('small');
        note.textContent = copy[3];
        meaning.append(note);
      }
      list.append(row);
      return {row, text:plain(row.textContent + ' ' + concept.term + ' ' + concept[lang])};
    });
    input.addEventListener('input', () => {
      const search = plain(input.value);
      let matches = 0;
      for (const {row,text} of rows) {
        row.hidden = !text.includes(search);
        if (!row.hidden) matches++;
      }
      empty.hidden = matches > 0;
    });
    host.replaceChildren(title,label,list,empty);
  };
})();
