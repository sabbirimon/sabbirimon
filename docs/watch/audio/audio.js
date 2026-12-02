const get = id => document.getElementById(id);
const audio = get('audio');
const status = get('audio-status');
const queueKey = 'imon-audio-playlist-v1';
const item = (title, topic, url, source = url) => ({title, topic, url, source});
const library = [
  item('Orbital Drift','Focus music',new URL('orbital-drift.mp3',location.href).href),
  item('Quiet Circuits','Focus music',new URL('quiet-circuits.mp3',location.href).href),
  item('A seminal moment in computing · The Changelog','Technology','https://cdn.changelog.com/uploads/podcast/692/the-changelog-692.mp3','https://changelog.com/podcast/692'),
  item('Warp bets on the software factory · The Changelog','Technology','https://cdn.changelog.com/uploads/podcast/693/the-changelog-693.mp3','https://changelog.com/podcast/693'),
  item('Capturing Artemis Return · NASA','Science','https://traffic.megaphone.fm/NATIONALAERONAUTICSANDSPACEADMINISTRATION5999466310.mp3','https://www.nasa.gov/podcasts/houston-we-have-a-podcast/capturing-artemis-return/'),
  item('Apply to be a Moonwalker · NASA','Science','https://traffic.megaphone.fm/NATIONALAERONAUTICSANDSPACEADMINISTRATION1369565567.mp3','https://www.nasa.gov/podcasts/houston-we-have-a-podcast/apply-to-be-a-moonwalker/')
];

function httpsLink(value) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && !url.username && !url.password) return url.href;
  } catch {}
  return '';
}

let queue = [];
let current = null;
try {
  const saved = JSON.parse(localStorage.getItem(queueKey));
  if (Array.isArray(saved)) queue = saved.filter(entry => entry && typeof entry.title === 'string' && (httpsLink(entry.url) || library.some(track => track.url === entry.url))).slice(0,50);
} catch {}

function button(label, action) {
  const node = document.createElement('button');
  node.type = 'button';
  node.textContent = label;
  node.addEventListener('click',action);
  return node;
}

function nextTrack() {
  const index = current ? queue.findIndex(entry => entry.url === current.url) : -1;
  return queue[index+1];
}
function updateNext() {
  get('audio-next').disabled = !nextTrack();
}
function play(entry) {
  current = entry;
  audio.src = entry.url;
  get('now-playing').textContent = entry.title;
  const source = get('audio-source');
  source.href = httpsLink(entry.source) || entry.url;
  source.hidden = false;
  if ('mediaSession' in navigator && typeof MediaMetadata === 'function') {
    navigator.mediaSession.metadata = new MediaMetadata({title: entry.title, artist: entry.topic});
  }
  audio.play().catch(() => { status.textContent = 'Use the play button to start this track, or open the source if playback is restricted.'; });
  updateNext();
}

function storeQueue() {
  try {localStorage.setItem(queueKey,JSON.stringify(queue));} catch {}
  const list = get('audio-queue');
  list.replaceChildren();
  get('audio-empty').hidden = queue.length > 0;
  for (const entry of queue) {
    const row = document.createElement('li');
    const remove = button('Remove',() => {
      queue = queue.filter(track => track.url !== entry.url);
      storeQueue();
    });
    remove.setAttribute('aria-label','Remove '+entry.title);
    row.append(button(entry.title,() => play(entry)),remove);
    list.append(row);
  }
  updateNext();
}

function add(entries) {
  const existing = new Set(queue.map(track => track.url));
  const newTracks = [];
  for (const entry of entries) {
    if (existing.has(entry.url) || queue.length + newTracks.length >= 50) continue;
    existing.add(entry.url);
    newTracks.push(entry);
  }
  queue.push(...newTracks);
  storeQueue();
  status.textContent = newTracks.length ? 'Added '+newTracks.length+' to your audio playlist.' : 'No tracks added. Your playlist may already contain them or be full.';
}

function renderLibrary() {
  const selected = get('audio-topic').value;
  const rows = library.filter(entry => !selected || entry.topic === selected).map(entry => {
    const row = document.createElement('li');
    row.append(button(entry.title,() => play(entry)),button('Save',() => add([entry])));
    return row;
  });
  get('audio-library').replaceChildren(...rows);
}

async function loadFeed(url) {
  const response = await fetch(url,{credentials:'omit',signal:AbortSignal.timeout(10000)});
  if (!response.ok) throw Error('Feed unavailable');
  const xml = new DOMParser().parseFromString(await response.text(),'application/xml');
  if (xml.querySelector('parsererror')) throw Error('Invalid feed');
  const entries = [];
  for (const episode of xml.querySelectorAll('item, entry')) {
    const enclosure = episode.querySelector('enclosure, link[rel="enclosure"]');
    const audioUrl = httpsLink(enclosure?.getAttribute('url') || enclosure?.getAttribute('href'));
    const type = enclosure?.getAttribute('type') || '';
    if (!audioUrl || (type && !type.startsWith('audio/'))) continue;
    const title = episode.querySelector('title')?.textContent.trim() || 'Podcast episode';
    entries.push(item(title.slice(0,220),'Imported podcast',audioUrl,url));
    if (entries.length===20) break;
  }
  if (!entries.length) throw Error('No audio enclosures');
  return entries;
}

get('audio-import').addEventListener('submit',async event => {
  event.preventDefault();
  const url = httpsLink(get('audio-url').value);
  if (!url) {status.textContent = 'Enter an HTTPS link.';return;}
  if (get('audio-import-type').value === 'track') {
    const title = new URL(url).pathname.split('/').filter(Boolean).pop() || new URL(url).hostname;
    add([item(title,'Imported audio',url)]);
    return;
  }
  const submit = event.submitter;
  if (submit) submit.disabled = true;
  status.textContent = 'Reading the podcast feed…';
  try {add(await loadFeed(url));}
  catch {status.textContent = 'This feed could not be read in the browser. Try a feed that allows cross-site access, or import its episode audio URL.';}
  finally {if (submit) submit.disabled = false;}
});
function playNext() { const next = nextTrack(); if (next) play(next); }
get('audio-next').addEventListener('click',playNext);
audio.addEventListener('ended',playNext);
audio.addEventListener('error',() => {status.textContent = 'This audio link could not be played. Open its source or choose another track.';});
get('repeat-track').addEventListener('change',event => {audio.loop = event.target.checked;});
get('audio-topic').addEventListener('change',renderLibrary);
storeQueue();
renderLibrary();
