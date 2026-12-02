// Generate portable, directly addressable practice sheets from one curated list.
import {readFileSync, writeFileSync} from 'node:fs';
const output = new URL('../docs/practice/', import.meta.url);
const languages = [
  ['python','Python','python.html','Iterate over a list, count with a dict, and compare list and deque operations.'],
  ['javascript','JavaScript','lab.html','Use arrays, Map and Set. Compare numeric values with an explicit sort comparator.'],
  ['typescript','TypeScript','typescript.html','Type your inputs, return values and Map keys. Narrow an optional result before using it.'],
  ['java','Java','java.html','Choose between arrays, HashMap and ArrayDeque. Compare values with the appropriate equality method.'],
  ['kotlin','Kotlin','java.html?exercise=java-34-kotlin-val','Use IntArray, mutable maps and nullable lookup results. Distinguish mutation from creating a new collection.'],
  ['c','C','c.html','Pass array lengths explicitly, check indices, and identify who owns each allocation.'],
  ['cpp','C++','c.html?exercise=c-33-namespace','Use vector, unordered_map and stack. Pass large inputs by reference and check iterator validity.'],
  ['csharp','C#','language-syllabi.html#csharp','Use arrays, Dictionary and Stack. Handle a missing key with TryGetValue.'],
  ['php','PHP','php.html','Compare indexed and associative arrays, check key existence, and use strict equality.'],
  ['swift','Swift','mobile.html?exercise=mobile-01-swift-let-binding','Use Array, Dictionary and Set. Account for optional lookups and String.Index.'],
  ['dart','Dart','mobile.html?exercise=mobile-29-flutter-stateless-widget','Use List, Set and Map. Check nullable results before accessing values.'],
  ['go','Go','node.html?exercise=go-067-maps','Compare slices with arrays. Use the two-result map lookup and track slice capacity.'],
  ['sql','SQL','sql.html','Start with a filter, then join tables, group rows and rank results. Check NULLs and ties.'],
  ['bash','Bash','linux.html','Quote shell arguments and test pipelines with empty input and repeated lines.']
];
const groups = [
 ['Beginner · Read and scan','Trace a loop by hand before using library helpers.',[
 ['Length of Last Word','length-of-last-word','length-of-last-word'],['Contains Duplicate','contains-duplicate','duplicate-integer'],['Valid Anagram','valid-anagram','is-anagram']]],
 ['Foundation · Search and lookup','Compare a nested loop with a lookup table. Explain when a sorted input matters.',[
 ['Two Sum','two-sum','two-integer-sum'],['Binary Search','binary-search','binary-search'],['Valid Parentheses','valid-parentheses','validate-parentheses']]],
 ['Intermediate · Links and traversal','Draw nodes and edges. Record what each pointer or queue entry represents.',[
 ['Reverse Linked List','reverse-linked-list','reverse-a-linked-list'],['Maximum Depth of Binary Tree','maximum-depth-of-binary-tree','depth-of-binary-tree'],['Number of Islands','number-of-islands','count-number-of-islands']]],
 ['Intermediate · State and reuse','Write a small recurrence or stack invariant, then trace it through a repeated value.',[
 ['Climbing Stairs','climbing-stairs','climbing-stairs'],['Daily Temperatures','daily-temperatures','daily-temperatures']]],
 ['Advanced · Bound the work','Start with a correct baseline and explain why the optimized version visits fewer states.',[
 ['Trapping Rain Water','trapping-rain-water','trapping-rain-water'],['Sliding Window Maximum','sliding-window-maximum','sliding-window-maximum'],['Word Ladder','word-ladder','word-ladder']]]
];
const sql = [
 ['Beginner · Filter','Predict which records survive the predicate.',[['Big Countries','big-countries']]],
 ['Foundation · Join','Trace an unmatched row through a left join.',[['Combine Two Tables','combine-two-tables']]],
 ['Intermediate · Rank','Test equal scores and gaps in the sequence.',[['Rank Scores','rank-scores']]],
 ['Advanced · Partition','Rank within each department and preserve ties.',[['Department Top Three Salaries','department-top-three-salaries']]]
];
const bash = [
 ['Beginner · Select a line','Test input shorter than the requested line number.',[['Tenth Line','tenth-line']]],
 ['Foundation · Match records','Check valid and malformed lines against the same expression.',[['Valid Phone Numbers','valid-phone-numbers']]],
 ['Intermediate · Aggregate','Count repeated words and specify the sort order.',[['Word Frequency','word-frequency']]],
 ['Advanced · Reshape','Trace a rectangular input through a row-to-column transformation.',[['Transpose File','transpose-file']]]
];
const header = title => `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · IMON Learning</title><link rel="stylesheet" href="practice.css"><header><nav aria-label="Learning"><a href="../courses.html">Courses</a><a href="index.html">Interview practice</a></nav></header><main>`;
const listings = '<footer>Explore the full collections on <a href="https://leetcode.com/studyplan/leetcode-75/">LeetCode 75</a> and <a href="https://neetcode.io/practice">NeetCode Practice</a>.</footer></main></html>';
function save(name,html){
 const file = new URL(name,output);
 if(process.argv.includes('--check')){
   if(readFileSync(file,'utf8')!==html)throw Error('Regenerate '+name);
 } else writeFileSync(file,html);
}
save('index.html',header('Interview practice')+'<h1>Interview practice</h1><p>Choose your language. Learn its core tools, then practise one problem pattern at a time.</p><ul class="languages">'+languages.map(([slug,name])=>`<li><a href="${slug}.html">${name}</a></li>`).join('')+'</ul>'+listings);
for(const [slug,name,course,concepts] of languages){
 const stages = slug==='sql'?sql:slug==='bash'?bash:groups;
 const lead = `<h1>${name} interview practice</h1><section class="intro"><h2>Start with the language</h2><p>${concepts}</p><a href="../${course}">Open the core lessons</a></section><p>For each problem, predict the result for a small input, implement your answer, then test a boundary case. Record why your approach works. Check a box to save your place on this device.</p>`;
 const sections = stages.map(([title,skill,rows])=>`<section><h2>${title}</h2><p>${skill}</p><ul>${rows.map(([label,lc,nc])=>`<li><label><input type="checkbox" data-task="${slug}/${lc}"> ${label}</label><span><a href="https://leetcode.com/problems/${lc}/" aria-label="${label} on LeetCode">LeetCode</a>${nc?` · <a href="https://neetcode.io/problems/${nc}/question" aria-label="${label} on NeetCode">NeetCode</a>`:''}</span></li>`).join('')}</ul></section>`).join('');
 save(slug+'.html',header(name+' interview practice')+lead+sections+'<script type="module" src="progress.js"></script>'+listings);
}
