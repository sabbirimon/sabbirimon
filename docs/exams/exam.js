import {exams,grade,review} from './cases.js';
import {TRACKS} from '../lab-tracks.js';
import {playSound} from '../audio.js';


const query=new URLSearchParams(location.search).get('track');
const track=Object.hasOwn(exams,query)?query:'code', exam=exams[track];
const paper=document.querySelector('#paper'),report=document.querySelector('#report');
// The nav entry for the track that is being shown. Every paper in
// cases.js has one, so this only guards against a track that was added
// to the papers without a nav entry.
const navEntry=document.querySelector('#tracks [data-track="'+track+'"]');
if(navEntry)navEntry.setAttribute('aria-current','page');
document.getElementById('track-title').textContent=exam.name;
const key='imon-practice-exam-v1-'+track;
function el(tag,text){const node=document.createElement(tag);node.textContent=text;return node}
function best(){try{const n=localStorage.getItem(key);return n===null?null:Number(n)}catch{return null}}
function record(){const score=best();document.querySelector('#record').textContent=Number.isFinite(score)?'Best on this device: '+score+'%':'First attempt on this device'}
record();
if (Object.hasOwn(exams,query) && !location.hash) {
  requestAnimationFrame(()=>document.getElementById('exam-paper')?.scrollIntoView());
}

const questions=[];
for(const study of exam.cases){
 const section=el('section','');section.append(el('h3',study.title),el('p',study.brief));
 for(const task of study.tasks){
  const name='task-'+questions.length,field=el('fieldset','');questions.push({task,name,field});
  field.append(el('legend',task.prompt));
  if(task.options){
   for(const [index,answer] of task.options.entries()){
    const label=el('label',''),input=document.createElement('input');input.type=task.correct.length>1?'checkbox':'radio';input.name=name;input.value=index;label.append(input,' ',el('span',answer));field.append(label);
   }
  }else{const input=document.createElement('input');input.type='number';input.step='any';input.name=name;input.setAttribute('aria-label',task.prompt);field.append(input)}
  // The place a wrong answer is explained, right under the question.
  const feedback=el('p','feedback');feedback.className='task-feedback';feedback.hidden=true;field.append(feedback);
  section.append(field);
 }
 paper.append(section);
}
const course=TRACKS.find(entry=>entry.exam===track);
const study=el('a','Review syllabus');
study.href=course?'../learn/'+course.id+'/#syllabus':'../courses.html';
const work=el('a','Open practice lab ↗');
work.href='../'+exam.lab;
document.querySelector('#prepare').append(study,work);
const search=document.getElementById('exam-query');
const choices=Array.from(document.querySelectorAll('#tracks [data-track]'));
function filterExams(){
 const words=search.value.toLowerCase().trim().split(/\s+/);
 for(const item of choices){
   const subject=TRACKS.find(entry=>entry.exam===item.dataset.track);
   const terms=[item.textContent,item.dataset.track,subject?.title,exams[item.dataset.track]?.name].join(' ').toLowerCase();
   item.hidden=!words.every(word=>terms.includes(word));
 }
 const shown=choices.filter(item=>!item.hidden).length;
 document.getElementById('match-count').textContent=shown?shown+' of '+choices.length+' exams':'No match. Try a language or another topic.';
}
search.addEventListener('input',filterExams);
filterExams();
const meter=document.getElementById('completion'),bar=meter.querySelector('progress');
bar.max=questions.length;
function updateProgress(){
 const pending=questions.filter(({field})=>!field.querySelector('input:checked')&&!field.querySelector('input[type="number"]:valid')?.value);
 bar.value=questions.length-pending.length;
 meter.querySelector('output').textContent=bar.value+' / '+bar.max+' answered';
 meter.querySelector('button').disabled=!pending.length;
 return pending;
}
meter.querySelector('button').onclick=()=>updateProgress()[0]?.field.querySelector('input').focus();
paper.addEventListener('input',updateProgress);
updateProgress();
const submit=el('button','Submit for evaluation');submit.type='submit';paper.append(submit);

/**
 * Show the learner what the right answer was and why.
 *
 * A wrong answer is never shown on its own. The real answer sits next to
 * it, the options that were missed and the options that were wrongly
 * chosen are named, and the explanation says why.
 */
function explain(field,task,response){
 const note=field.querySelector('.task-feedback');
 const result=review(task,response);
 const lines=[];
 if(result.right){
  lines.push('Correct.');
 }else{
  lines.push('The answer is: '+result.expected+'.');
  if(result.given&&result.given!==result.expected)lines.push('You entered: '+result.given+'.');
  if(result.missingOptions?.length)lines.push('You missed: '+result.missingOptions.join(' · ')+'.');
  if(result.wrongOptions?.length)lines.push('That is not right: '+result.wrongOptions.join(' · ')+'.');
 }
 if(task.why)lines.push(task.why);
 note.replaceChildren(el('strong',lines[0]),el('span',' '+lines.slice(1).join(' ')));
 note.dataset.result=result.right?'correct':'incorrect';
 note.hidden=false;
 // Mark the options themselves so the wrong one is visible in place.
 field.querySelectorAll('label').forEach((label,index)=>{

  delete label.dataset.result;
  if(task.options){
   const wasChecked=[...field.querySelectorAll('input')].some(input=>input.checked&&Number(input.value)===index);
   if(wasChecked)label.dataset.result=task.correct.includes(index)?'correct':'incorrect';
   else if(task.correct.includes(index))label.dataset.result='expected';
  }
 });
 return result;
}

paper.addEventListener('submit',event=>{
 event.preventDefault();
 const data=new FormData(paper);
 const results=questions.map(({task,name})=>{
  const response=task.options?data.getAll(name).map(Number):data.get(name);
  return {task,response,points:grade(task,response)};
 });
 const missing=results.findIndex(r=>r.response===null||r.response.length===0);
 if(missing!==-1){const input=paper.querySelector('[name="'+questions[missing].name+'"]');input.focus();input.setCustomValidity('Answer this question before submitting.');input.reportValidity();input.setCustomValidity('');return}
 const total=results.reduce((n,r)=>n+r.points,0),percent=Math.round(100*total/results.length);
 try{localStorage.setItem(key,String(Math.max(best()||0,percent)))}catch{}
 // Show the explanation under every question before the summary, so a
 // wrong answer is read where it was made.
 for(const [index,{task,name,field}] of questions.entries())explain(field,task,results[index].response);
 paper.hidden=true;report.hidden=false;meter.hidden=true;
 playSound(percent>=75?'correct':'retry');
 report.replaceChildren(
  el('h2',percent+'% · '+(percent>=75?'Passed':'Keep practising')),
  el('p',total+' of '+results.length+' points. Multiple selections earn partial credit; incorrect selections reduce it.'),
  el('p','Review the answers below. Use the explanations to decide what to practise next.'));
 for(const {task,response,points} of results){
  const result=review(task,response);
  const row=el('article','');
  row.append(el('h3',task.skill+' · '+points+' / 1'),el('p',task.prompt));
  row.append(el('p','Your answer: '+(task.options?result.given||'none':response)));
  row.append(el('p','Correct answer: '+result.expected));
  if(result.wrongOptions?.length)row.append(el('p','Not correct: '+result.wrongOptions.join(' · ')));
  if(result.missingOptions?.length)row.append(el('p','You missed: '+result.missingOptions.join(' · ')));
  row.append(el('p',task.why));
  row.dataset.result=result.right?'correct':'incorrect';
  report.append(row);
 }
 const lab=el('a','Practise in the lab');lab.href='../'+exam.lab;
 const retry=el('button','Try again');retry.type='button';retry.onclick=()=>{report.hidden=true;paper.hidden=false;for(const input of paper.elements)input.disabled=false;paper.reset();meter.hidden=false;updateProgress();questions.forEach(({field})=>{const note=field.querySelector('.task-feedback');note.hidden=true;delete note.dataset.result;field.querySelectorAll('label').forEach(label=>delete label.dataset.result)});paper.querySelector('input').focus()};
 const expand=el('button','Review marked paper');expand.type='button';
 expand.setAttribute('aria-expanded','false');
 expand.onclick=()=>{
   paper.hidden=!paper.hidden;
   expand.textContent=paper.hidden?'Review marked paper':'Hide marked paper';
   expand.setAttribute('aria-expanded',String(!paper.hidden));
   if(!paper.hidden)paper.scrollIntoView({block:'start'});
 };
 for(const input of paper.elements)input.disabled=true;
 report.insertBefore(expand,report.querySelector('article'));
 report.append(lab,' · ',retry);record();report.focus();
});
