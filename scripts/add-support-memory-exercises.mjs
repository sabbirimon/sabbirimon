/**
 * Add exercises to the "Device support · Memory" chapter.
 *
 * The chapter had the study material but no exercises, so it never
 * appeared in the track: a learner could read the writing and the
 * chart, but there was nothing to check, and the chapter was absent
 * from the catalog and the workbench rail.
 *
 * These exercises cover the material the chapter already carries —
 * the shapes of memory, the channels, the memory errors, mixing
 * modules and the page file — so the writing and the practice say the
 * same thing.
 *
 * Run: node scripts/add-support-memory-exercises.mjs
 */

import fs from 'node:fs';

const url = new URL('../docs/data/lab-track-support.json', import.meta.url);
const payload = JSON.parse(fs.readFileSync(url, 'utf8'));

const MEMORY = 'Device support · Memory';

/**
 * One exercise.
 *
 * The title is written out rather than cut out of the brief: the brief
 * is a sentence that names a function and says what it does, and a
 * title cut out of it reads like half a sentence in the lesson rail.
 */
function ex(id, title, brief, mustContain, mustMatch, why, says = {}) {
  const comment = '# ' + brief.split('. ')[0] + '.\n\n';
  return {
    id,
    language: 'python',
    chapter: MEMORY,
    xp: 20,
    brief,
    starter: { html: '', css: '', js: comment },
    mustContain,
    mustMatch,
    origin: 'Original for this site, topic list from the CompTIA A+ memory objectives',
    source: 'aplus#memory',
    says: { ...says, ...Object.fromEntries(mustMatch.map(m => [m, says[m] || 'the required code'])) },
    title: 'A+: Memory — ' + title
  };
}

const memory = [
  ex(
    'aplus-memory-01-dimm-vs-sodimm',
    'DIMM or SO-DIMM',
    'A desktop takes full size DIMM modules and a laptop takes the smaller SO-DIMM. Write a function `memory_form_factor` that takes a device kind and returns "DIMM" for a desktop and "SO-DIMM" for a laptop.',
    ['return', 'DIMM'],
    ['def\\s+memory_form_factor\\s*\\([^)]*\\)\\s*:'],
    'DIMM is the desktop board and SO-DIMM is the laptop board.',
    { 'def\\s+memory_form_factor\\s*\\([^)]*\\)\\s*:': 'a function called memory_form_factor' }
  ),
  ex(
    'aplus-memory-02-ddr-generation-key',
    'The DDR generation key',
    'DDR4 and DDR5 modules are physically keyed so a DDR4 board will not accept a DDR5 module. Write a function `fits_slot` that takes the generation on the board and the generation on the module and returns True only when they match.',
    ['return', 'and'],
    ['def\\s+fits_slot\\s*\\([^)]*\\)\\s*:'],
    'The generations are keyed differently, so the two have to be the same.',
    { 'def\\s+fits_slot\\s*\\([^)]*\\)\\s*:': 'a function called fits_slot' }
  ),
  ex(
    'aplus-memory-03-ecc-needs-support',
    'ECC needs a board that supports it',
    'ECC memory carries extra error correction, and it only runs on a board that supports it. Write a function `ecc_supported` that takes the board support and the module type and returns True only when an ECC module is fitted to a board that supports ECC.',
    ['return', 'and'],
    ['def\\s+ecc_supported\\s*\\([^)]*\\)\\s*:'],
    'An ECC module needs a board that supports ECC, and a non-ECC module needs no help.',
    { 'def\\s+ecc_supported\\s*\\([^)]*\\)\\s*:': 'a function called ecc_supported' }
  ),
  ex(
    'aplus-memory-04-channel-bandwidth',
    'Channels and bandwidth',
    'Two channels give twice the bandwidth of one because the bus is twice as wide. Write a function `bandwidth` that takes the number of channels and the per-channel width and returns the total bandwidth.',
    ['return', '*'],
    ['def\\s+bandwidth\\s*\\([^)]*\\)\\s*:'],
    'The total bandwidth is the channels multiplied by the width of one channel.',
    { 'def\\s+bandwidth\\s*\\([^)]*\\)\\s*:': 'a function called bandwidth' }
  ),
  ex(
    'aplus-memory-05-fill-the-pairs',
    'Filling the channel pairs',
    'Dual channel needs both slots of a pair filled. Write a function `channels_in_use` that takes the number of populated slots and the number of slots per pair and returns the number of channels in use.',
    ['return', '/'],
    ['def\\s+channels_in_use\\s*\\([^)]*\\)\\s*:'],
    'Every full pair of slots gives one channel.',
    { 'def\\s+channels_in_use\\s*\\([^)]*\\)\\s*:': 'a function called channels_in_use' }
  ),
  ex(
    'aplus-memory-06-memtest-error-is-fatal',
    'A single Memtest86 error',
    'Memtest86 writes and reads the same data over and over. Write a function `memory_is_faulty` that takes the number of errors the test found and returns True when the module should be replaced.',
    ['return', '>'],
    ['def\\s+memory_is_faulty\\s*\\([^)]*\\)\\s*:'],
    'Any error at all means the module is faulty, so the test is greater than zero.',
    { 'def\\s+memory_is_faulty\\s*\\([^)]*\\)\\s*:': 'a function called memory_is_faulty' }
  ),
  ex(
    'aplus-memory-07-memory-symptom',
    'The classic memory symptoms',
    'Failing memory looks like everything else. Write a function `is_memory_symptom` that takes a symptom and returns True when it is one of the classic memory faults: random restarts, blue screens, boot failures or corrupted files.',
    ['return', 'or'],
    ['def\\s+is_memory_symptom\\s*\\([^)]*\\)\\s*:'],
    'The four classic symptoms are random restarts, blue screens, boot failures and corrupted files.',
    { 'def\\s+is_memory_symptom\\s*\\([^)]*\\)\\s*:': 'a function called is_memory_symptom' }
  ),
  ex(
    'aplus-memory-08-test-one-module',
    'Test one module at a time',
    'The reliable way to find a bad module is to test one module at a time in a known-good slot. Write a function `test_plan` that takes the number of modules and returns the number of modules to test in one pass.',
    ['return', '1'],
    ['def\\s+test_plan\\s*\\([^)]*\\)\\s*:'],
    'One module is tested at a time, so the pass tests a single module.',
    { 'def\\s+test_plan\\s*\\([^)]*\\)\\s*:': 'a function called test_plan' }
  ),
  ex(
    'aplus-memory-09-mixed-speed',
    'The slowest module wins',
    'Modules of different speeds both run at the speed of the slowest one. Write a function `effective_speed` that takes a list of module speeds and returns the slowest of them.',
    ['return', 'min'],
    ['def\\s+effective_speed\\s*\\([^)]*\\)\\s*:'],
    'The slowest speed is the smallest of the list.',
    { 'def\\s+effective_speed\\s*\\([^)]*\\)\\s*:': 'a function called effective_speed' }
  ),
  ex(
    'aplus-memory-10-mixed-capacity',
    'The smaller capacity is used',
    'Modules of different capacities work, but the smaller capacity is used on both sticks. Write a function `usable_capacity` that takes a list of module capacities and returns the smallest of them.',
    ['return', 'min'],
    ['def\\s+usable_capacity\\s*\\([^)]*\\)\\s*:'],
    'The smaller capacity is used on both modules, so the usable amount is the smallest.',
    { 'def\\s+usable_capacity\\s*\\([^)]*\\)\\s*:': 'a function called usable_capacity' }
  ),
  ex(
    'aplus-memory-11-mixed-brands-unstable',
    'Mixed brands and instability',
    'Mixing brands and timings is a common source of instability that looks like a fault. Write a function `mixed_modules_unstable` that takes the brand list and returns True when more than one brand is present.',
    ['return', 'len', '>'],
    ['def\\s+mixed_modules_unstable\\s*\\([^)]*\\)\\s*:'],
    'More than one brand means the modules are mixed.',
    { 'def\\s+mixed_modules_unstable\\s*\\([^)]*\\)\\s*:': 'a function called mixed_modules_unstable' }
  ),
  ex(
    'aplus-memory-12-page-file-is-not-ram',
    'The page file is not RAM',
    'The page file is overflow space on disk, not a substitute for memory. Write a function `is_page_file_substitute` that takes the page file size and returns False, because a page file never makes heavy work fast.',
    ['return', 'False'],
    ['def\\s+is_page_file_substitute\\s*\\([^)]*\\)\\s*:'],
    'The answer is always False: a disk is thousands of times slower than memory.',
    { 'def\\s+is_page_file_substitute\\s*\\([^)]*\\)\\s*:': 'a function called is_page_file_substitute' }
  ),
  ex(
    'aplus-memory-13-page-file-on-fast-disk',
    'A page file on an SSD',
    'A large page file on a fast SSD is reasonable. Write a function `page_file_recommendation` that takes the page file size and the disk type and returns the recommended page file size, which is the same size on an SSD and zero on a slow disk.',
    ['return', 'SSD'],
    ['def\\s+page_file_recommendation\\s*\\([^)]*\\)\\s*:'],
    'On an SSD the recommendation is to keep the page file, on any other disk there is no recommendation to keep it.',
    { 'def\\s+page_file_recommendation\\s*\\([^)]*\\)\\s*:': 'a function called page_file_recommendation' }
  ),
  ex(
    'aplus-memory-14-capacity-above-installed',
    'Only the fitted memory counts',
    'You can never use more memory than is fitted. Write a function `usable_above` that takes the installed memory and the memory a workload wants and returns how much of that workload the machine can actually hold.',
    ['return', 'min'],
    ['def\\s+usable_above\\s*\\([^)]*\\)\\s*:'],
    'The machine holds the smaller of what is fitted and what is wanted.',
    { 'def\\s+usable_above\\s*\\([^)]*\\)\\s*:': 'a function called usable_above' }
  ),
  ex(
    'aplus-memory-15-rank-does-not-change-size',
    'What the rank changes',
    'The rank changes which boards accept a module but not the physical size of the slot. Write a function `rank_changes_fit` that takes the rank and returns True when the rank affects which board accepts the module.',
    ['return', 'True'],
    ['def\\s+rank_changes_fit\\s*\\([^)]*\\)\\s*:'],
    'The rank does change which boards accept the module, so the answer is True.',
    { 'def\\s+rank_changes_fit\\s*\\([^)]*\\)\\s*:': 'a function called rank_changes_fit' }
  )
];

const existing = new Set(payload.exercises.map(e => e.id));
const added = memory.filter(e => !existing.has(e.id));
const replaced = memory.filter(e => existing.has(e.id)).length;

// A changed exercise is replaced rather than duplicated, so the script
// can be run again after an edit.
payload.exercises = [
  ...payload.exercises.filter(e => !existing.has(e.id) || !memory.some(m => m.id === e.id)),
  ...memory
];

fs.writeFileSync(url, JSON.stringify(payload, null, 2) + '\n');
console.log(
  'added ' + added.length + ' exercises, replaced ' + replaced
  + ', track now holds ' + payload.exercises.length);
