const artsLabels = {
  da: ['Lyt og læs','Sang og musik','Poesi','Litteratur','Afspil her','Åbn optagelsen','Åbn kilden','Kilde til tilknytningen','Lyd fra arkivet','Optagelse og licens','Afspilleren kunne ikke hente lydfilen. Brug linket til optagelsen.'],
  sv: ['Lyssna och läs','Sång och musik','Poesi','Litteratur','Spela här','Öppna inspelningen','Öppna källan','Källa till anknytningen','Arkivinspelning','Inspelning och licens','Ljudfilen kunde inte hämtas. Använd länken till inspelningen.'],
  en: ['Listen and read','Song and music','Poetry','Literature','Play here','Open recording','Open source','Source for the regional connection','Archive recording','Recording and licence','The player could not load the audio. Use the recording link.'],
  geg: ['Ndëgjo e lexo','Kangë e muzikë','Poezi','Letërsi','Lëshoje këtu','Hape incizimin','Hape burimin','Burimi për lidhjen me krahinën','Incizim prej arkivit','Incizimi dhe licenca','Incizimi s’u ngarkue. Hape lidhjen e incizimit.'],
  tosk: ['Dëgjo dhe lexo','Këngë dhe muzikë','Poezi','Letërsi','Luaje këtu','Hap regjistrimin','Hap burimin','Burimi për lidhjen me krahinën','Regjistrim nga arkivi','Regjistrimi dhe licenca','Skedari zanor nuk u ngarkua. Hap lidhjen e regjistrimit.']
};
function artElement(tag, value, className) {
  const element=document.createElement(tag);
  if(value)element.textContent=value;
  if(className)element.className=className;
  return element;
}
function artLink(label, url) {
  const link=artElement('a',label);
  link.href=url;
  link.target='_blank';
  link.rel='noopener noreferrer';
  return link;
}
function youTubeId(url) {
  const u=new URL(url);
  if(u.hostname==='youtu.be')return u.pathname.slice(1);
  if(['youtube.com','www.youtube.com','m.youtube.com'].includes(u.hostname))return u.searchParams.get('v') || u.pathname.match(/^\/(?:embed|shorts)\/([\w-]+)/)?.[1];
  return null;
}
function audioPlayer(url, title, labels) {
  const player=artElement('audio');
  player.controls=true; player.preload='none'; player.src=url; player.setAttribute('aria-label',title);
  player.addEventListener('error',()=>{
    const message=artElement('p',labels[10],'mediaError');
    message.setAttribute('role','status');
    player.replaceWith(message);
  });
  return player;
}
function downloadArchive(item,lang) {
  const action=artElement('button',({da:'Hent originalfil',sv:'Hämta originalfil',en:'Download original file',geg:'Shkarko origjinalin',tosk:'Shkarko skedarin origjinal'})[lang]);
  action.type='button';
  action.onclick=async()=>{
    action.disabled=true;
    try {
      const response=await fetch(item.remote);
      if(!response.ok)throw new Error('Unavailable');
      const file=URL.createObjectURL(await response.blob());
      const link=document.createElement('a');
      link.href=file;link.download=item.remote.split('/').pop();document.body.append(link);link.click();link.remove();
      setTimeout(()=>URL.revokeObjectURL(file),60000);
    }catch{
      action.replaceWith(artLink(artsLabels[lang][5],item.remote));
    }finally{action.disabled=false;}
  };
  return action;
}
function renderArts(id, lang) {
  const entries=all.find(r=>r.id===id)?.art || regionalArts[id];
  const labels=artsLabels[lang];
  const shelf=document.getElementById('arts');
  const heading=artElement('h3',labels[0]);
  const cards=artElement('div',null,'artsGrid');
  ['music','poem','book'].forEach((kind,i)=>{
    const [title,url,note,evidence]=entries[kind];
    const card=artElement('section',null,'artCard');
    const label=artElement('span',labels[i+1],'artKind');
    const name=artElement('h4',title);
    card.append(label,name,artElement('p',note[lang]));
    const actions=artElement('div',null,'artActions');
    if(kind==='music'){
      const videoID=youTubeId(url);
      if(videoID && /^[\w-]{11}$/.test(videoID)){
        const play=artElement('button',labels[4]);
        play.type='button';
        play.onclick=()=>{
          const frame=artElement('iframe');
          frame.title=title;frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
          frame.referrerPolicy='strict-origin-when-cross-origin';
          frame.src='https://www.youtube-nocookie.com/embed/'+videoID+'?autoplay=1';
          play.remove();card.append(frame);frame.focus();
        };
        // A local file cannot provide the HTTP referrer required by YouTube.
        if(location.protocol!=='file:')actions.append(play);
      }else if(/\.(mp3|ogg|oga|wav|webm|m4a)(?:\?|$)/i.test(url)){
        card.append(audioPlayer(url,title,labels));
      }
    }
    actions.append(artLink(labels[kind==='music'?5:6],url));
    if(evidence && evidence!==url)actions.append(artLink(labels[7],evidence));
    card.append(actions);cards.append(card);
  });
  shelf.replaceChildren(heading,cards);
  for(const item of regionalAudio.filter(item=>item.region===id)){
    const row=artElement('div',null,'archiveTrack');
    const details=artElement('div');
    const credits=artElement('p');
    credits.append(item.credit+' · ',artLink(item.license,item.licenseUrl));
    details.append(artElement('span',labels[8],'artKind'),artElement('h4',item.title),credits,artLink(labels[9],item.source));
    row.append(details,audioPlayer(item.src,item.title,labels),downloadArchive(item,lang));
    shelf.append(row);
  }
}
