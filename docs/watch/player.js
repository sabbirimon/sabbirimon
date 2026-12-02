import {parseVideo} from './video.js';
import {tutorials} from './tutorials.js';
const get = id => document.getElementById(id);
const input=get('video-url'), status=get('status');
const params = new URLSearchParams(location.search);
const compact = params.get('compact') === '1';
document.body.classList.toggle('compact-player',compact);
function attachPopout(anchor) {
  anchor.addEventListener('click',event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    // Let the normal link open a tab when the browser declines a popup.
    const player = window.open(anchor.href,anchor.target,'popup,width=620,height=660');
    if (player) {
      event.preventDefault();
      player.opener = null;
      player.focus();
    }
  });
}
attachPopout(get('audio-popout'));
attachPopout(get('video-popout'));

function closePlayer() {
  get('screen').querySelector('iframe, video')?.remove();
  get('cover').hidden=false;
  get('actions').hidden=get('fallback').hidden=true;
  get('external').removeAttribute('href');
  get('video-popout').removeAttribute('href');
}
get('choose').addEventListener('submit', event => {
  event.preventDefault();
  const video=parseVideo(input.value);
  if (!video) {
    status.textContent='Enter a YouTube, Bilibili, Vimeo or direct HTTPS video link.';
    input.setAttribute('aria-invalid','true'); input.focus(); return;
  }
  closePlayer(); input.removeAttribute('aria-invalid');
  const frame=document.createElement(video.media ? 'video' : 'iframe');
  frame.title=video.provider+' video player';
  if (video.media) {
    frame.controls = true;
    frame.playsInline = true;
    frame.preload = 'metadata';
    frame.src = video.media;
  } else {
    frame.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';
    frame.allowFullscreen=true;
    frame.referrerPolicy='strict-origin-when-cross-origin';
    frame.src=video.embed;
  }
  get('cover').hidden=true; get('screen').append(frame);
  get('external').href=video.original;
  get('external').textContent=video.media ? 'Open video source ↗' : 'Watch on '+video.provider+' ↗';
  get('video-popout').href='?'+new URLSearchParams({compact:'1',video:video.original});
  get('actions').hidden=get('fallback').hidden=false;
  status.textContent=video.provider+' selected.';
});
get('close').addEventListener('click',async()=>{
  closePlayer();
  await exitFullWindow();
  status.textContent='Player closed.';
  input.focus();
});
input.addEventListener('input',()=>{input.removeAttribute('aria-invalid');status.textContent='';});

const room=get('room');
get('wide').onclick=()=>{
  const on=room.classList.toggle('wide');get('wide').setAttribute('aria-pressed',String(on));
};
function fullState(){
  const expanded=room.classList.contains('expanded');
  const on=Boolean(document.fullscreenElement)||expanded;
  get('full').textContent=on?'Exit full window':'Full window';
  get('full').setAttribute('aria-pressed',String(on));
  for(const sibling of room.parentElement.children){
    if(sibling!==room)sibling.inert=expanded;
  }
  document.documentElement.classList.toggle('full-window',expanded);
}
async function exitFullWindow(){
  room.classList.remove('expanded');
  if(document.fullscreenElement)await document.exitFullscreen().catch(()=>{});
  fullState();
}
get('full').onclick=async()=>{
  if(document.fullscreenElement||room.classList.contains('expanded'))await exitFullWindow();
  else{
    try{await room.requestFullscreen()}catch{room.classList.add('expanded')}
    fullState();
  }
};
document.addEventListener('fullscreenchange',fullState);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&room.classList.contains('expanded')){
    void exitFullWindow();
    get('full').focus();
  }
});
const picks=[
  ['HTML in 100 Seconds','Fireship','youtu.be/ok-plXXHlWw'],
  ['But what is a neural network?','3Blue1Brown','youtu.be/Ilg3g-GewQ5'],
  ['Big Buck Bunny','Blender Foundation','youtu.be/aqz-KE-bpKQ'],
  ['External player demo','Bilibili','BV1B7411m7LV']
];
const storage='imon-video-playlist-v1';
let queue=[];
try{const saved=JSON.parse(localStorage.getItem(storage));if(Array.isArray(saved))queue=saved.filter(url=>typeof url==='string'&&parseVideo(url)).slice(0,50)}catch{}
function playButton(title,url,by){
  const button=document.createElement('button');button.type='button';button.dataset.play='';button.textContent=title;
  if(by){const author=document.createElement('small');author.textContent=by;button.append(author)}
  button.onclick=()=>{input.value=url;get('choose').requestSubmit();get('screen').scrollIntoView({block:'nearest'})};return button;
}
let library = [...tutorials];
for (const [title,author,url] of picks) {
  const video = parseVideo(url);
  if (!library.some(item => item.url === video.original)) {
    library.push({title, author, url:video.original, topics:[], provider:video.provider});
  }
}
const search = get('find-video');
const topic = get('video-topic');
const addTopic = get('add-topic');
let requestedTopic = params.get('topic');

function updateTopics() {
  const selected = topic.value || requestedTopic;
  const names = [...new Set(library.flatMap(item => item.topics))].sort((a,b) => a.localeCompare(b));
  topic.replaceChildren(new Option('All topics', ''), ...names.map(name => new Option(name, name)));
  if (names.includes(selected)) {
    topic.value = selected;
    requestedTopic = null;
  }
}

function showLibrary() {
  const words = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = library.filter(item => {
    const description = [item.title, item.author, item.provider, ...item.topics].join(' ').toLowerCase();
    return (!topic.value || item.topics.includes(topic.value)) && words.every(word => description.includes(word));
  });
  addTopic.disabled = !topic.value;
  get('video-count').textContent = matches.length+' '+(matches.length === 1 ? 'video' : 'videos');
  get('picks').replaceChildren(...matches.map(item => {
    const card = document.createElement('div');
    card.append(playButton(item.title,item.url,[item.author,...item.topics].filter(Boolean).join(' · ') || item.provider));
    const share = document.createElement('a');
    share.href = '?video='+encodeURIComponent(item.url);
    share.textContent = 'Open video page';
    card.append(share);
    return card;
  }));
}
search.addEventListener('input',showLibrary);
topic.addEventListener('change',() => {
  requestedTopic = null;
  get('topic-status').textContent = '';
  showLibrary();
});
get('video-search').addEventListener('submit',event => {
  event.preventDefault();
  showLibrary();
});
addTopic.addEventListener('click',() => {
  const existing = new Set(queue.map(url => parseVideo(url).original));
  const entries = library.filter(item => item.topics.includes(topic.value) && !existing.has(item.url));
  const additions = entries.slice(0,50-queue.length);
  queue.push(...additions.map(item => item.url));
  save();
  showQueue();
  get('topic-status').textContent = additions.length
    ? 'Added '+additions.length+' to your playlist.'+(additions.length < entries.length ? ' Your playlist is full.' : '')
    : entries.length ? 'Your playlist is full.' : 'This topic is already in your playlist.';
});
updateTopics();
showLibrary();
fetch('../data/study-videos.json').then(response => {
  if (!response.ok) throw new Error('Video catalog unavailable');
  return response.json();
}).then(records => {
  for (const record of records) {
    const existing = library.find(item => item.url === record.url);
    if (existing) existing.topics = [...new Set([...existing.topics,...record.topics])];
    else library.push(record);
  }
  updateTopics();
  showLibrary();
  showQueue();
}).catch(() => {});
const selected = params.get('video');
if (selected && parseVideo(selected)) {
  input.value = selected;
  get('choose').requestSubmit();
}
function save(){try{localStorage.setItem(storage,JSON.stringify(queue))}catch{}}
function showQueue(){
  get('empty').hidden=queue.length>0;get('queue').replaceChildren();
  for(const url of queue){
    const video=parseVideo(url),item=document.createElement('li'),remove=document.createElement('button');
    const original=new URL(video.original);
    const shortId=original.searchParams.get('v') || original.pathname.split('/').pop();
    const title=library.find(entry=>entry.url===video.original)?.title || video.provider+' · '+shortId;
    const parts=[title];
    if(original.searchParams.has('p'))parts.push('part '+original.searchParams.get('p'));
    if(original.searchParams.has('t'))parts.push('at '+parseInt(original.searchParams.get('t'),10)+'s');
    const label=parts.join(' · ');
    remove.type='button';remove.textContent='×';remove.setAttribute('aria-label','Remove '+label);
    remove.onclick=()=>{queue=queue.filter(entry=>entry!==url);save();showQueue();get('enqueue').focus()};
    item.append(playButton(label,url),remove);get('queue').append(item);
  }
}
get('enqueue').onclick=()=>{
  const video=parseVideo(input.value);
  if(!video){status.textContent='Enter a supported video link first.';input.focus();return}
  if(queue.includes(video.original)){status.textContent='Already in your playlist.';return}
  if(queue.length>=50){status.textContent='Remove a video before adding another. The playlist holds 50.';return}
  queue.push(video.original);save();showQueue();status.textContent='Added to your playlist.';
};
showQueue();
