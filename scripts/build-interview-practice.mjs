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
 ['Beginner · Read and scan','A scan keeps a small summary of the prefix already visited. To detect duplicates in [4, 1, 4], the seen set starts empty, then contains 4, then 4 and 1. The third value is already present. Decide whether to check before or after inserting, and try the empty input.',[
 ['Length of Last Word','length-of-last-word','length-of-last-word'],['Contains Duplicate','contains-duplicate','duplicate-integer'],['Valid Anagram','valid-anagram','is-anagram']]],
 ['Foundation · Search and lookup','For a target of 9 and inputs [2, 7], store 2 after looking for its complement 7. On the next step, the complement of 7 is already stored. Looking before storing prevents using one element twice. Binary search uses a different property: sorted order lets one comparison discard half the remaining candidates.',[
 ['Two Sum','two-sum','two-integer-sum'],['Binary Search','binary-search','binary-search'],['Valid Parentheses','valid-parentheses','validate-parentheses']]],
 ['Intermediate · Links and traversal','To visit an island, start at one land cell and add its land neighbours to a worklist. Mark a neighbour as seen when adding it so two paths cannot schedule it twice. When the worklist empties, the entire connected component has been visited. Trace a two-by-two square of land.',[
 ['Reverse Linked List','reverse-linked-list','reverse-a-linked-list'],['Maximum Depth of Binary Tree','maximum-depth-of-binary-tree','depth-of-binary-tree'],['Number of Islands','number-of-islands','count-number-of-islands']]],
 ['Intermediate · State and reuse','If the final step onto stair n is either one or two stairs long, the number of routes is the sum of the routes to n−1 and n−2. With one empty route to stair zero and one to stair one, stairs two and three have two and three routes. Only two earlier counts are needed for the next result.',[
 ['Climbing Stairs','climbing-stairs','climbing-stairs'],['Daily Temperatures','daily-temperatures','daily-temperatures']]],
 ['Advanced · Bound the work','For a moving maximum, keep a deque of candidate indices in increasing time order and decreasing value order. A newer, larger value outlives and dominates smaller candidates. An expired front index must leave even if its value is largest. Each index can enter and leave only once, giving linear total work.',[
 ['Trapping Rain Water','trapping-rain-water','trapping-rain-water'],['Sliding Window Maximum','sliding-window-maximum','sliding-window-maximum'],['Word Ladder','word-ladder','word-ladder']]]
];
const sql = [
 ['Beginner · Filter','A WHERE clause tests each input row. Only true keeps the row. A comparison against a NULL value can produce unknown, so test missingness with IS NULL. Predict the result for three countries with areas below the boundary, exactly on it, and missing.',[['Big Countries','big-countries']]],
 ['Foundation · Join','A left join emits a row for an unmatched left record and fills right-side columns with NULL. A condition on the right table in WHERE can then discard that very row. Compare placing a status condition in ON and in WHERE for a customer with no orders.',[['Combine Two Tables','combine-two-tables']]],
 ['Intermediate · Rank','For scores 90, 90 and 70, RANK gives 1, 1 and 3. DENSE_RANK gives 1, 1 and 2. Choose based on whether ties should leave a gap, then specify the descending sort inside the window.',[['Rank Scores','rank-scores']]],
 ['Advanced · Partition','Partitioning resets the ranking for each department. Compute a dense rank for salaries within each department, then filter the computed ranks in an outer query. A global LIMIT of three would pick rows across the company and would also break ties.',[['Department Top Three Salaries','department-top-three-salaries']]]
];
const bash = [
 ['Beginner · Select a line','A line-oriented filter counts complete records, including blank lines. For a file with nine lines, requesting the tenth should produce no output. Counting words would treat blank lines differently and fails when one record contains several words.',[['Tenth Line','tenth-line']]],
 ['Foundation · Match records','Anchoring both ends makes a phone validator test the whole record. Without the end anchor, a valid prefix followed by an extra digit can still match. Test one correct number, the same number with a trailing digit, and an empty line.',[['Valid Phone Numbers','valid-phone-numbers']]],
 ['Intermediate · Aggregate','A counting pipeline first turns text into one word per line. Sort equal words together before using uniq -c, which counts adjacent runs. In the sequence red, blue, red, omitting that sort creates two separate counts for red.',[['Word Frequency','word-frequency']]],
 ['Advanced · Reshape','Transposition groups values by their original column position. For rows “a b” and “c d”, the output rows are “a c” and “b d”. Store the position with each value and preserve row order within each group. Decide how to handle a row with a missing field.',[['Transpose File','transpose-file']]]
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
