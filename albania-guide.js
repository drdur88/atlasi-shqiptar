// The place labels below follow the cited collections. They indicate attestation, not origin.
const albanianSayings = {
  shkoder: {
    original:'Ec me kambë tueja e jo me mend të hueja.',
    versions:['Gå på dine egne ben og tænk med dit eget hoved.','Gå på egna ben och tänk med ditt eget huvud.','Walk on your own legs and think for yourself.','Ec me kambët e tua e mendo me kryet tand.','Ec me këmbët e tua dhe mendo me kokën tënde.'],
    source:['Izber Hoti · Gjurmime albanologjike, p. 178','https://albanica.al/gjurmealbanlogjike/sq/article/download/9872/13195/16645#page=6']
  },
  tirana: {
    original:'Mëngjesi është më i mençëm se nata.',
    versions:['Morgenen er klogere end natten.','Morgonen är klokare än natten.','Morning is wiser than night.','Mëngjesi asht ma i mençëm se nata.','Mëngjesi është më i mençëm se nata.'],
    source:['Shqipëria.com · Fjalë të urta, Tiranë','https://www.shqiperia.com/Fjale-te-urta.1774/']
  },
  elbasan: {
    original:'Ai që s’ka gojë, vdes pa ardhur dita.',
    versions:['Den, der ingen mund har, dør før sin tid.','Den som saknar mun dör i förtid.','Those without a mouth die before their time.','Ai që s’ka gojë, vdes pa i ardhë dita.','Ai që s’ka gojë, vdes pa i ardhur dita.'],
    source:['Të mësojmë gjuhën amtare · Fjalë të urta, p. 158','https://www.linguaalbanese.it/images/materiale/Te_mesojme_gjuhen_amtare.pdf#page=159']
  },
  berat: {
    original:'S’ka qeder shqiponja, nga mushkonjat.',
    versions:['Ørnen lader sig ikke gå på af myggene.','Örnen bekymrar sig inte om myggen.','Mosquitoes do not trouble the eagle.','Shqiponja s’bahet merak për mushkonjat.','Shqiponja nuk shqetësohet nga mushkonjat.'],
    source:['Të mësojmë gjuhën amtare · Fjalë të urta, p. 158','https://www.linguaalbanese.it/images/materiale/Te_mesojme_gjuhen_amtare.pdf#page=159']
  },
  korca: {
    original:'Ku është besa, aty është dhe shpresa.',
    versions:['Hvor der er et ord, man kan stole på, er der også håb.','Där man kan lita på ett löfte finns också hopp.','Where a promise can be trusted, there is also hope.','Ku asht besa, aty asht edhe shpresa.','Ku ka besë, ka edhe shpresë.'],
    source:['Të mësojmë gjuhën amtare · Fjalë të urta, p. 158','https://www.linguaalbanese.it/images/materiale/Te_mesojme_gjuhen_amtare.pdf#page=159']
  },
  malesia: {
    original:'Kush ecë kadalë, shkon shnosh e çpejt.',
    versions:['Den, der går roligt, kommer rask og hurtigt frem.','Den som går lugnt kommer fram frisk och rask.','Walk slowly and you arrive safe and swift.','Kush ecën kadalë, mbërrin shëndosh e shpejt.','Kush ecën ngadalë, mbërrin shëndoshë e shpejt.'],
    source:['Dita · Si lartësohet nderi i Malësisë së Madhe','https://gazetadita.al/si-lartesohet-nderi-i-malesise-se-madhe/']
  },
  laberia: {
    original:'Kau lidhet për brirësh, burri për fjalë.',
    versions:['Oksen bindes ved hornene, manden ved sit ord.','Oxen binds vid hornen, mannen vid sitt ord.','An ox is bound by its horns, a man by his word.','Kau lidhet për brina, burri për fjalë.','Kau lidhet nga brirët, burri nga fjala.'],
    source:['Vlera kulturore e gjuhësore të shprehura në Kanunin e Labërisë','https://konferenca.al/igjl/sq/article/download/1218/1271#page=3']
  }
};
const albaniaUI={
  da:['Albanien','Andre steder','Kort over Albanien','Otte steder i Albanien','Værdier · atlassets fortolkning','Sammenlign de otte steder i Albanien','Det albanske motto er skrevet til portrættet. Ordsprog med kilde kan læses under Ordsprog.','Ordsprog knyttet til stedet i kilden','Albansk ordsprog om gæstfrihed · fælles kulturhistorie','Hør Tiranas bysange, mød dragtmagerne i Mirdita, eller gå på opdagelse i Korças serenader.','Udforsk Albanien','Se de otte mottoer'],
  sv:['Albanien','Andra platser','Karta över Albanien','Åtta platser i Albanien','Värden · atlasens tolkning','Jämför de åtta platserna i Albanien','Det albanska mottot skrevs för porträttet. Under Ordspråk finns ordspråk med källor.','Ordspråk som källan knyter till platsen','Albanskt ordspråk om gästfrihet · gemensam kulturhistoria','Följ hur musik, hantverk och berättelser förs vidare i Albaniens städer och bergstrakter.','Utforska Albanien','Se de åtta mottona'],
  en:['Albania','Other places','Map of Albania','Eight places in Albania','Values · an atlas interpretation','Compare the eight places in Albania','The Albanian motto was written for the portrait. The Proverbs section gives sayings with their sources.','A saying the source associates with this place','Albanian proverb about hospitality · shared cultural history','Explore how songs, crafts and stories are passed on in Albania’s highlands and cities.','Explore Albania','Explore the eight mottos'],
  geg:['Shqipnia','Vende të tjera','Harta e Shqipnisë','Tetë vende në Shqipni','Vlerat · leximi i atlasit','Krahasoji tetë vendet në Shqipni','Motoja shqip asht shkrue për këtë portret. Te Fjalët e urta mundesh me i lexue thaniet bashkë me burimet.','Thanë e urtë që burimi e lidh me vendin','Fjalë e urtë për mikpritjen shqiptare · trashëgimi e përbashkët','Zbulo si barten kangët, zejet e rrëfimet në qytetet e malësitë e Shqipnisë.','Shfleto Shqipninë','Shihi tetë motot'],
  tosk:['Shqipëria','Vende të tjera','Harta e Shqipërisë','Tetë vende në Shqipëri','Vlerat · interpretimi i atlasit','Krahaso tetë vendet në Shqipëri','Motoja shqip u shkrua për këtë portret. Te Fjalët e urta jepen thëniet bashkë me burimet.','Fjalë e urtë që burimi e lidh me vendin','Fjalë e urtë për mikpritjen shqiptare · trashëgimi e përbashkët','Zbulo si përcillen këngët, zejet dhe rrëfimet në qytetet dhe malësitë e Shqipërisë.','Shfleto Shqipërinë','Shiko tetë motot']
};
