// Each path selects actual chapters from the course bank, in teaching order.
const routes = [
 ['html','HTML','code',/^(Markup|HTML)/,'Build an accessible page with forms and media.'],
 ['css','CSS','code',/^(Styling|CSS)/,'Style pages with the box model, flexbox and grid.'],
 ['javascript','JavaScript','code',/^(Logic|JavaScript)/,'Handle clicks, change the page and store data.'],
 ['python','Python','python',/^Python/,'Work with data, functions, classes and files.'],
 ['sql','SQL','sql',/^(?!Data services)/,'Query, join and optimise relational data.'],
 ['typescript','TypeScript','typescript',/./,'Model data and catch mistakes before runtime.'],
 ['go','Go','node',/^Go( |$)/,'Work through Go services and RPC exercises.'],
 ['java','Java','java',/^Java/,'Build programs using classes and collections.'],
 ['c','C','systems-c',/^C ·/,'Manage strings, pointers and memory.'],
 ['cpp','C++','systems-c',/^C\+\+/,'Start with C++ syntax and practise problem solving.'],
 ['kotlin','Kotlin','java',/^Kotlin/,'Explore Kotlin basics and interview problems.'],
 ['php','PHP','php',/./,'Handle server-side requests and data.'],
 ['swift','Swift','mobile',/Swift/,'Build views and work with concurrency.'],
 ['dart','Dart & Flutter','mobile',/Flutter/,'Explore cross-platform mobile layouts.'],
 ['bash','Shell & Bash','linux',/shell|permissions|processes|services/i,'Work with files, permissions and processes.'],
 ['react','React','react',/./,'Compose components and manage state.'],
 ['node','Node.js','node',/^(?!Go)/,'Build a service and explore the web stack.'],
 ['django','Django','django',/./,'Connect Python views, models and URLs.'],
 ['data','Python for data','python',/^Data/,'Analyse and plot data with NumPy and pandas.'],
 ['frontend','Frontend tools','frontend',/./,'Use Sass, Tailwind and browser APIs.'],
 ['android','Android','mobile',/Android/,'Explore app architecture on Android.'],
 ['native','React Native','mobile',/React Native/,'Create native interfaces using React.'],
 ['tools','Developer tools','tooling',/./,'Use version control, tests and pipelines.'],
 ['ai','AI with Python','ai',/./,'Practise Python and model fundamentals.']
];
const practice = new Set(['go','cpp','c','java','kotlin','python','sql','swift','dart','php','javascript','typescript','bash']);
export function buildPaths(banks,save,page,escape){
 const cards = routes.map(([id,name,source,filter,description],i)=>{
   const {chapters,paths,listing,course} = banks.get(source);
   const selected = chapters.filter(c=>filter.test(c.name));
   if(!selected.length)throw Error('Empty path '+id);
   const lesson=c=>'../'+source+'/'+paths.get(c.name);
   const activities=selected.map(c=>listing.exercises.filter(e=>e.chapter===c.name));
   const count=activities.flat().length;
   const lab=e=>'../..'+new URL(e.url).pathname+new URL(e.url).search;
   const syllabus=selected.map((c,n)=>`<li><a href="${lesson(c)}">${escape(c.name)}</a><p>${escape(c.goal)}</p>${activities[n].length?`<a class="practise" href="${escape(lab(activities[n][0]))}">Open lab · ${activities[n].length} ${activities[n].length===1?'activity':'activities'} →</a>`:''}</li>`).join('');
   const first=activities.flat()[0];
   const body=`<a class="back" href="./">← All coding paths</a><div class="guide-head"><small>${selected.length} chapters · ${count} activities</small><h1>${escape(name)} syllabus</h1><p>${description}</p><nav class="study-actions"><a href="${lesson(selected[0])}">Start first lesson</a>${first?`<a href="${escape(lab(first))}">Open lab</a>`:''}${practice.has(id)?`<a href="../../practice/${id}.html">Interview practice</a>`:''}</nav></div>
   <h2>Learning sequence</h2><p>Read each example, predict the output, then try the lab. Test a second input before you move on.</p>
   <section><ol class="sequence">${syllabus}</ol></section>
   <p>Part of <a href="../${source}/#syllabus">${escape(course.title)}</a>. Later exercises may require sign-in.</p>`;
   save('learn/code/path-'+id+'.html',page(name+' syllabus',body,'../../'));
   return `<a class="path-card" href="path-${id}.html"><span class="path-symbol" aria-hidden="true">${['&lt;/&gt;','#','JS','Py','SQL','TS','Go','J','C','C++','Kt','php','Sw','Fl','>_','Re','JS','Dj','Py','UI','An','RN','Git','AI'][i]}</span><strong>${escape(name)}</strong><p>${description}</p><span>${selected.length} ${selected.length===1?'chapter':'chapters'} · ${count} activities →</span></a>`;
 });
 return `<div class="path-heading"><small>Code Lab / ${cards.length} paths</small><h1>Choose a coding path</h1><p>Pick a language or tool to see its syllabus, examples and hands-on labs.</p><nav><a href="#syllabus">Combined web syllabus</a><a href="../../language-syllabi.html#practice">C#, Angular, XML and more</a></nav></div><div class="path-grid">${cards.join('')}</div>`;
}
