/**
 * The deeper exam case bank.
 *
 * `docs/exams/cases.js` holds the papers that were written when each
 * track was small. The SQL and Mobile courses then grew to ten and
 * twelve chapters, so their papers no longer covered the material they
 * teach, and the thinner tracks never had more than two case studies.
 *
 * This file holds the extra cases, written as practical situations the
 * learner has to reason through rather than as questions about a
 * definition. The writer turns them into `docs/exams/cases-extra.js`,
 * which the papers file merges into each paper.
 *
 * The shapes are the ones the exam page and the admin studio already
 * speak: a case has a title, a brief and a list of tasks, and a task
 * is either a number with the right answer or a choice with a list of
 * options and the indexes of the right ones.
 *
 * Run: node scripts/exam-cases-deep.mjs [--dry]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const docs = path.join(here, '..', 'docs');

/**
 * A task with a number for the answer.
 */
const number = (skill, prompt, answer, why) => ({ skill, prompt, answer, why });

/**
 * A task with a list of options and the indexes of the right ones.
 */
const choose = (skill, prompt, options, correct, why) => ({ skill, prompt, options, correct, why });

/**
 * The extra cases, keyed by the paper they belong to.
 *
 * Every case is a situation with a number in it, so the arithmetic can
 * be worked out rather than guessed, and every choice has one right
 * answer with the distractors being the mistakes a learner actually
 * makes.
 */
const EXTRA = {
  sql: [
    {
      title: 'Read the shape of the data before you query it',
      brief: 'A shop has three tables. The customers table holds 500 rows, the orders table holds 12,000 rows and the order_items table holds 40,000 rows. Every order belongs to one customer and every order_item belongs to one order. The team wants a report of the 20 customers who have spent the most.',
      tasks: [
        number('Joins', 'How many tables does the report have to join together?', 3,
          'The report needs the customer, the order and the order_item, so three tables are joined.'),
        number('Aggregation', 'How many rows does the join produce before the grouping?', 40000,
          'Every order_item row matches one order row and one customer row, and joining does not create rows, so the join still gives 40,000 rows.'),
        choose('Fan out', 'The report sums the line totals, but one customer appears with a total far higher than their orders add up to. What has happened?',
          ['The join multiplied the order rows and the sum counted them more than once',
            'The ORDER BY sorted the rows and the sum reads them in order',
            'The GROUP BY ran before the join',
            'The LIMIT cut the rows before the sum'],
          [0],
          'A join that fans out rows repeats each order once per line item, so a plain SUM counts every order as many times as it has lines. COUNT(DISTINCT order_id) or a pre-aggregated subquery is the fix.'),
        choose('Shape', 'Which arrangement counts each order once and then adds up its lines?',
          ['Sum the line totals in a subquery per order, then join that to the customer and sum the order totals',
            'Join everything and use SUM(line_total) with no distinct',
            'Join everything and use COUNT(*) per customer',
            'Filter the rows with WHERE and select the maximum'],
          [0],
          'Aggregating before the join keeps one row per order, so the outer sum sees each order exactly once.'),
        number('Ranking', 'How many customers does the LIMIT of 20 return?', 20,
          'The limit is applied after the grouping and the ordering, so the report has exactly twenty rows.')
      ]
    },
    {
      title: 'Keep the transaction honest',
      brief: 'A shop moves money between two accounts. The system takes 100 from account 1 and gives it to account 2. Two requests arrive at the same moment and both read the same balance. The team has to decide the isolation level and the locking rule.',
      tasks: [
        number('Atomicity', 'How many statements does the transfer need to be atomic?', 2,
          'Both the debit and the credit have to succeed or both have to be undone, so the pair is the unit that must be atomic.'),
        choose('Isolation', 'Which isolation level keeps the second request from acting on a balance that is about to change?',
          ['SERIALIZABLE, or READ COMMITTED with the row locked',
            'READ UNCOMMITTED',
            'READ COMMITTED with no lock',
            'NONE'],
          [0],
          'The second request has to be prevented from working on the old balance. Serializable does it by aborting one of the two, and a row lock with FOR UPDATE does it by making the second request wait.'),
        choose('Locking', 'Which clause locks the account row for the rest of the transaction?',
          ['SELECT * FROM account WHERE id = 1 FOR UPDATE',
            'SELECT * FROM account WHERE id = 1',
            'SELECT * FROM account WHERE id = 1 FOR SHARE',
            'LOCK TABLE account'],
          [0],
          'FOR UPDATE locks the rows against any other change. FOR SHARE only blocks a change and lets other readers through, and a plain SELECT locks nothing.'),
        choose('Deadlock', 'Two transactions each lock one account and then ask for the other. What is the result and how is it avoided?',
          ['A deadlock, and it is avoided by always taking the locks in the same order',
            'A deadlock, and it is avoided by retrying forever',
            'No deadlock, because the locks are released at each statement',
            'A deadlock, and it is avoided by using a bigger isolation level'],
          [0],
          'Each transaction waits for the lock the other holds, and the database aborts one of them. Taking the locks in the same order means one transaction always gets there first.'),
        number('Isolation', 'How many of the four isolation levels does PostgreSQL offer?', 4,
          'Read uncommitted, read committed, repeatable read and serializable are the four.'),
        choose('Visibility', 'What does READ COMMITTED promise?',
          ['Each statement sees the data committed before that statement began',
            'The whole transaction sees one snapshot from the start',
            'Uncommitted data from other transactions is visible',
            'The transaction sees only the rows it inserted'],
          [0],
          'Read committed takes a new snapshot for each statement, so the two counts in a repeatable read transaction differ, and in read committed they would differ as well if another transaction committed in between.')
      ]
    },
    {
      title: 'Make the slow query fast',
      brief: 'A table of orders has 4 million rows. A report filters on the customer, filters on the date and sorts by the date. The report takes nine seconds. The team reads the plan and finds a sequential scan over the whole table.',
      tasks: [
        number('Scan', 'How many rows does a sequential scan read?', 4000000,
          'A sequential scan reads every row in the table, so it reads all four million.'),
        choose('Index', 'Which index serves the report best?',
          ['A composite index on (customer_id, placed_at)',
            'An index on the customer_id alone',
            'An index on the primary key',
            'An index on the total column'],
          [0],
          'The composite index is sorted by the customer and then by the date within the customer, so it answers both the filter and the sort without a separate sort step.'),
        choose('Leftmost', 'Why can the same index not serve a query that filters only on the date?',
          ['The leftmost column of a composite index decides whether the index can be used at all',
            'The date column is not indexed',
            'The index is too wide',
            'Dates cannot be compared'],
          [0],
          'The index is ordered by the customer first, so the date rows for one customer are scattered and there is no single ordered range of dates to find.'),
        choose('Explain', 'Which command shows the plan the database actually ran, with the real times and row counts?',
          ['EXPLAIN ANALYZE',
            'EXPLAIN',
            'ANALYZE',
            'SHOW PLAN'],
          [0],
          'EXPLAIN only shows the plan the database intends to use. EXPLAIN ANALYZE runs the query and reports what really happened, which is how the estimated and the actual row counts are compared.'),
        choose('Measure', 'Why is a plain EXPLAIN not enough to prove the index helps?',
          ['It shows the intended plan, not the time the query actually took',
            'It does not read the table',
            'It only works on views',
            'It disables the cache'],
          [0],
          'The intended plan may differ from the real one, so the only proof is the measured plan with the timing.')
      ]
    }
  ],

  mobile: [
    {
      title: 'Keep the screen correct while the work is in flight',
      brief: 'A Swift screen loads a list of notes. The loading starts on a background task and the result comes back on the main task. The screen shows a spinner while the work runs and the list when it finishes. The list may be empty, and the load may fail.',
      tasks: [
        number('Actors', 'How many places can the result of the load be delivered to?', 2,
          'The work is done off the main thread and the result is handed back to the main thread, so there are two places involved.'),
        choose('Isolation', 'What must be done before the result touches the screen?',
          ['The result has to be moved to the main actor, because a view may only be touched on the main thread',
            'Nothing, a view may be updated from any thread',
            'The result has to be moved to a background actor',
            'The view has to be locked'],
          [0],
          'SwiftUI reads the state on the main thread, so a value that came back on a background task has to cross back before the view is rebuilt.'),
        choose('Failure', 'The load fails. What should the screen show?',
          ['An error state with a way to try again',
            'An empty list',
            'The spinner, forever',
            'Nothing, silently'],
          [0],
          'A failure and an empty result are different states, and a screen that shows them the same way hides a real problem from the reader.'),
        choose('State', 'Why does the chapter insist on a single source of truth for the load state?',
          ['Two places that both decide whether the load is running can disagree, and the screen shows the wrong one',
            'It uses less memory',
            'The compiler requires it',
            'It makes the spinner faster'],
          [0],
          'A single enum holding idle, loading, loaded and failed leaves one place to ask, and the view cannot show a spinner over a list that has already arrived.'),
        number('States', 'How many states does the load have in the chapter?', 4,
          'Idle, loading, loaded and failed are the four.')
      ]
    },
    {
      title: 'Build the screen so the state survives',
      brief: 'An Android screen holds a counter and a list of topics. The counter has to survive the activity being recreated when the phone is rotated. The list comes from a repository that runs off the main thread, and the screen shows an error when the repository fails.',
      tasks: [
        choose('Survival', 'Where should the counter live so it survives a rotation?',
          ['In a ViewModel, which outlives the activity',
            'In the composable body',
            'In a companion object on the activity',
            'In a global variable'],
          [0],
          'The activity is destroyed and recreated on a rotation, but the ViewModel is kept, so the state that lives there comes back with the new activity.'),
        choose('Recomposition', 'What does a composable function return?',
          ['A description of the UI, not the UI itself',
            'A view hierarchy',
            'A reference to the activity',
            'Nothing, it draws directly'],
          [0],
          'A composable describes what the screen should look like, and the framework decides when to build it. That is why a plain variable in the body is thrown away on every rebuild.'),
        choose('Threading', 'Which part of the work must not run on the main thread?',
          ['The network call',
            'Reading a value from a state holder',
            'Calling a composable',
            'Rendering a text'],
          [0],
          'A network call blocks, and the main thread is the one that draws the screen, so a blocking call there makes the whole interface stutter or freeze.'),
        choose('Lifecycle', 'Which scope is the right one for the work that should survive the rotation but stop when the screen is closed?',
          ['viewModelScope',
            'GlobalScope',
            'the activity lifecycle scope',
            'a plain thread'],
          [0],
          'viewModelScope is tied to the ViewModel, so it survives the rotation and is cancelled when the ViewModel is cleared. GlobalScope outlives everything and leaks.'),
        number('State', 'How many of the four topics does the screen list in the brief?', 4,
          'The screen lists four topics.')
      ]
    },
    {
      title: 'Ship the build without breaking the users',
      brief: 'An Android app is at version 1.4.0 with build number 42. A new version is being prepared. The team has to update the version, keep the release working, and make sure the new build does not break the old phones.',
      tasks: [
        number('Ordering', 'How many of the two numbers has to go up for every upload, even when the version has not changed?', 1,
          'The build number has to go up on every upload, and the version only goes up when the app changes for the reader.'),
        choose('Identifiers', 'Which statement is true about the application id?',
          ['It names the app on the device, so changing it ships a different app',
            'It changes every build automatically',
            'It is the same as the version code',
            'It is set by the store'],
          [0],
          'The application id is the identity of the app, so a change to it means the store treats it as a different application and the users do not get the update.'),
        choose('Release', 'Which track should a release build come from?',
          ['A release build signed with the upload key',
            'A debug build signed with the debug key',
            'A debug build renamed',
            'An unsigned build'],
          [0],
          'The store accepts only a signed release build, and the signing key has to match the one the previous version was signed with, or it is rejected.'),
        choose('Rollout', 'Which release approach limits the blast radius of a bad build?',
          ['A staged rollout, starting with a small share of the devices',
            'Publishing to every device at once',
            'Waiting for the store review',
            'Publishing at 3 a.m.'],
          [0],
          'A staged rollout can be halted before every device has it, which is why the store offers one.'),
        choose('Crash', 'A crash on one device model only. Which check finds the cause?',
          ['The crash report grouped by the device model and the app version',
            'The release notes',
            'The store rating',
            'The install count'],
          [0],
          'The report is grouped by the version and the device, so the group that is failing says which combination broke.')
      ]
    },
    {
      title: 'Fetch the data and handle it honestly',
      brief: 'A Flutter screen loads a list of items from an API. The screen shows a loading state, the list, an empty message when there are none, and an error with a retry when the call fails. The list may be long and the items may arrive out of order.',
      tasks: [
        choose('States', 'Why does the screen need four states rather than a list and an error?',
          ['Loading, loaded, empty and failed are genuinely different, and showing one for another misleads the reader',
            'Four states is the convention',
            'A list cannot show an error',
            'The API returns four kinds of response'],
          [0],
          'An empty result and a failed call look identical if only a list and an error exist, and the reader is told the data is missing when in fact it never arrived.'),
        choose('Ordering', 'The items arrive out of order. What should the screen do?',
          ['Sort them on one side of the setState so the build always sees them in order',
            'Call setState for every item as it arrives',
            'Ignore the order',
            'Sort them inside the build method'],
          [0],
          'Sorting outside the build keeps the build a pure description of the state, and one setState means one rebuild rather than one per item.'),
        choose('Disposal', 'Why does the screen cancel the request when it is closed?',
          ['So the response does not try to update a screen that is gone',
            'To save battery',
            'To make the request faster',
            'To clear the cache'],
          [0],
          'A response that arrives after the screen is disposed of would call setState on a dead object, which throws rather than doing nothing.'),
        choose('Caching', 'What does an HTTP 304 mean for the app?',
          ['The cached copy is still good and the body was not sent again',
            'The server has failed',
            'The resource has moved',
            'The request needs a new key'],
          [0],
          'Not modified means the cache is still valid, so the app keeps the copy it has rather than parsing a new body.'),
        number('Widgets', 'How many states does the chapter name for the list screen?', 4,
          'Loading, loaded, empty and failed are the four the chapter names.')
      ]
    }
  ],

  ai: [
    {
      title: 'Separate the training data from the evidence',
      brief: 'A team builds a classifier for a support queue. There are 40,000 labelled tickets, and the labels come from 12 annotators. Two of the annotators disagree often with the rest. The model is going to be used to route tickets to a team that did not write the labels.',
      tasks: [
        number('Annotators', 'How many of the twelve annotators is the largest group of agreement likely to be, if eleven of them agree?', 11,
          'If eleven of the twelve agree, then eleven is the majority group and the disagreement comes from the one left out.'),
        choose('Agreement', 'Why measure the agreement between the annotators at all?',
          ['A low agreement rate caps how well any model can do, and the ceiling has to be reported',
            'It proves the model is good',
            'It removes the need for a test set',
            'It speeds up the training'],
          [0],
          'Agreement is the ceiling on the achievable accuracy, so a model that reaches it is as good as the labels allow and one that does not reach it has room left.'),
        choose('Shift', 'The model routes tickets for a team that did not write the labels. What has to be checked?',
          ['Whether the two teams phrase things the same way, because a shift in the wording is a shift in the input',
            'Whether the new team has more people',
            'Whether the training set was big enough',
            'Whether the model is a neural network'],
          [0],
          'The routing team writes the tickets the model will read, and if their phrasing differs from the annotators the model is being asked a different question.'),
        choose('Split', 'How should the tickets be split before training?',
          ['Randomly, stratified by the label, and the same tickets never appear in two splits',
            'By the date they arrived, newest first in the training set',
            'All of them in the training set',
            'By which annotator labelled them'],
          [0],
          'A random stratified split keeps the label balance in each part and keeps the same ticket out of the test set, so a duplicate cannot leak the answer.'),
        choose('Baseline', 'Which baseline should the model beat before it is worth shipping?',
          ['Always route to the largest class',
            'A model built on the training data with no features',
            'The previous manual routing rule',
            'A randomly guessing model'],
          [0],
          'The largest class is the accuracy a trivial rule gets, and a classifier that cannot beat it is adding cost for nothing.'),
        number('Data', 'How many tickets are left for the test set if the test set is one tenth of the data?', 4000,
          'One tenth of forty thousand is four thousand tickets.')
      ]
    },
    {
      title: 'Read the errors the model makes',
      brief: 'A classifier labels 200 photos as damaged or not damaged. It gets 160 right. Of the 40 it gets wrong, 30 are photos of a type it has seen very little of and 10 are ordinary photos that are clearly damaged.',
      tasks: [
        number('Accuracy', 'What is the accuracy as a percentage?', 80,
          'One hundred and sixty out of two hundred is eighty per cent.'),
        choose('Error shape', 'What does the error pattern tell the team?',
          ['The model needs more examples of the type it has seen little of',
            'The model should be retrained on the ordinary photos',
            'The threshold is too high',
            'The photos are too large'],
          [0],
          'Three quarters of the errors are on the rare type, so the model is short of data for that class rather than wrong everywhere.'),
        choose('Data', 'Which change helps the most?',
          ['Label more photos of the rare type',
            'Add more ordinary photos',
            'Lower the image resolution',
            'Train for longer on the same data'],
          [0],
          'The gap is in coverage of the rare class, so more of that class is what changes the result; more ordinary photos and longer training add nothing to the missing class.'),
        choose('Threshold', 'The rare type is a false negative. Which change trades precision for recall on that class?',
          ['Lower the decision threshold for that class',
            'Raise the decision threshold for that class',
            'Remove the confidence score',
            'Round the output to a whole number'],
          [0],
          'Lowering the threshold lets more of the doubtful photos through as positives, which finds more of the rare type and also lets more wrong ones through.'),
        number('Errors', 'How many of the forty errors are on the rare type?', 30,
          'Thirty of the forty are on the type the model has seen little of.')
      ]
    }
  ],

  circuits: [
    {
      title: 'Design the divider that has to feed a load',
      brief: 'A 12 V supply feeds a load that draws 200 mA. A resistor divider senses the supply voltage across an analogue input whose input impedance is 10 kΩ. The divider has a top resistor and a bottom resistor.',
      tasks: [
        number('Sense', 'What is the voltage at the analogue input if the divider is 20 kΩ over 20 kΩ?', 6,
          'Equal resistors split the supply in half, so the input sees 6 V.'),
        choose('Loading', 'The input impedance is 10 kΩ, which is half the bottom resistor. What does that do?',
          ['The bottom resistor and the input are in parallel, so the input reads lower than the divider alone would',
            'Nothing, the input draws no current',
            'It doubles the reading',
            'It protects the input'],
          [0],
          'The input is a load across the bottom resistor, so the two in parallel give a smaller value and the reading is pulled down. A divider feeding a 10 kΩ input needs much larger resistors or an op-amp buffer.'),
        choose('Choice', 'Which pair keeps the loading error under five per cent?',
          ['A bottom resistor of at least 200 kΩ',
            'A bottom resistor of 2 kΩ',
            'A bottom resistor of 10 kΩ',
            'A bottom resistor of 100 Ω'],
          [0],
          'The rule of thumb is that the input impedance should be at least ten times the output impedance, so ten times 10 kΩ is 100 kΩ and more is better.'),
        number('Current', 'How many milliamps flow through the load?', 200,
          'The brief says the load draws 200 mA, and the answer is in milliamps.'),
        choose('Noise', 'Why is a resistor divider on a slow signal noisy?',
          ['The input impedance forms a divider with the resistor itself, and any current in the resistor is a voltage error',
            'Resistors generate noise',
            'The input is too sensitive',
            'The supply is too quiet'],
          [0],
          'Any change in the supply or a stray current becomes a voltage at the input, so the divider needs to be stiff relative to the load and the input needs filtering.')
      ]
    },
    {
      title: 'Read the waveform the way an engineer would',
      brief: 'A square wave on a scope has a 5 V amplitude, a 20 µs period and a duty cycle of 30 per cent high. The probe is set to 10x and the signal is at a logic level that must not exceed 3.3 V at the pin.',
      tasks: [
        number('Period', 'What is the frequency in kilohertz?', 50,
          'Twenty microseconds is 0.00002 seconds, so the frequency is fifty kilohertz.'),
        number('High time', 'How many microseconds is the signal high?', 6,
          'Thirty per cent of twenty microseconds is six microseconds.'),
        choose('Probe', 'What does a 10x probe do to the signal at the pin?',
          ['It divides the voltage by ten and raises the input impedance',
            'It multiplies the voltage by ten',
            'It changes the frequency',
            'It inverts the signal'],
          [0],
          'A 10x probe divides what the scope reads by ten, so the scope shows ten times the voltage at the pin, and it presents a much higher impedance to the circuit.'),
        choose('Levels', 'What has to be checked against the 3.3 V pin limit?',
          ['The voltage at the pin after the divider, not the voltage at the source',
            'The source voltage',
            'The probe setting',
            'The duty cycle'],
          [0],
          'The pin sees whatever the divider leaves, and a 5 V source straight onto a 3.3 V pin will damage it whatever the scope shows.'),
        number('Amplitude', 'What is the high level in volts when the scope reads 5 V at a 10x probe setting?', 0.5,
          'The scope shows ten times the pin voltage, so the pin is at 5 divided by 10, which is 0.5 V.'),
        choose('Timebase', 'Which timebase shows one full period across the screen comfortably?',
          ['1 µs per division',
            '100 ms per division',
            '10 s per division',
            '1 ns per division'],
          [0],
          'Ten divisions of one microsecond is ten microseconds, which shows half a period of the twenty microsecond signal, so a couple of microseconds per division frames the whole period.')
      ]
    }
  ],

  systems: [
    {
      title: 'Size the machine that has to hold the data',
      brief: 'A service stores 2 TB of data. The disk array gives 12 TB raw with a RAID 6 layout, and the usable figure after the overhead is 8 TB. The service keeps three copies for safety and the growth is 5 per cent a month. A backup is taken every night and kept for 30 days.',
      tasks: [
        number('Copies', 'How much usable space do the three copies need?', 6,
          'Three copies of two terabytes is six terabytes, which fits inside the eight terabytes that are usable.'),
        number('Growth', 'How many terabytes does five per cent a month take in six months?', 0.6,
          'Two terabytes times five per cent is 0.1 TB a month, and six months of that is 0.6 TB.'),
        choose('RAID', 'What does RAID 6 give over RAID 5?',
          ['It can survive two failed disks rather than one',
            'It is faster',
            'It needs no parity',
            'It uses less capacity'],
          [0],
          'RAID 6 writes two parity blocks, so it tolerates two simultaneous failures where RAID 5 tolerates one, at the cost of more capacity.'),
        choose('Backup', 'Why keep thirty daily backups if the data is on three separate machines?',
          ['The copies protect against a disk failure, not against a mistake or a corruption that reaches all of them',
            'The backups make the disks faster',
            'The copies are not backups',
            'It reduces the cost'],
          [0],
          'A bad delete or a corruption propagates to the copies as well, so the independent history held by the backups is the thing that protects against it.'),
        number('Nightly', 'How many nightly backups are kept at once?', 30,
          'One is taken every night and thirty are kept, so there are thirty on disk at any time.'),
        choose('Restore', 'Which practice proves the backups are usable?',
          ['Restoring one on a schedule and checking it',
            'Checking that the backup job reported success',
            'Storing them on a second disk',
            'Compressing them'],
          [0],
          'A backup that has never been restored is only a hope. The job reporting success proves the job ran, not that the data can be read back.')
      ]
    },
    {
      title: 'Plan the network the service runs on',
      brief: 'A service runs in three zones across a region. The clients are on a corporate network with the range 10.20.0.0/16 split into six equal subnets, one per office. Each office has a firewall and a router that translates between the office range and an internal range of 172.16.0.0/12.',
      tasks: [
        number('Prefix', 'What prefix length does each office subnet use?', 20,
          'Six is not a power of two, so the split that holds six equal subnets takes three bits, giving a /20, which yields sixteen.'),
        number('Capacity', 'How many usable host addresses does a /20 hold?', 4094,
          'A /20 leaves twelve host bits, so 4096 addresses minus the network and the broadcast leaves 4094.'),
        choose('Translation', 'What does the router at the office do?',
          ['It translates between the office range and the internal range, so the service sees one address per client',
            'It encrypts the traffic to the internet',
            'It resolves names for the office',
            'It splits the office range further'],
          [0],
          'The translation is what lets the service behind the firewall be addressed by the internal range, and it is why the service sees a consistent source address.'),
        choose('Zones', 'What does placing the service in three zones buy?',
          ['A failure in one zone does not take the whole service down',
            'Three times the storage',
            'Lower latency everywhere',
            'Free compute'],
          [0],
          'Spreading across zones means the loss of one zone leaves the others serving, which is availability rather than throughput.'),
        number('Addresses', 'How many addresses does a /12 leave for hosts?', 1048574,
          'A /12 leaves twenty host bits, so 1,048,576 addresses minus the network and the broadcast leaves 1,048,574.'),
        choose('Firewall', 'Where should the rule that lets the office reach the service sit?',
          ['On the firewall of the zone that holds the service',
            'On every host in the service',
            'On the office router only',
            'In the DNS record'],
          [0],
          'The rule is placed where the traffic enters the protected zone, which is the firewall of that zone, so a bad source is dropped before it reaches the service.')
      ]
    }
  ],

  node: [
    {
      title: 'Keep the event loop free',
      brief: 'A server reads a 200 MB file and sends it to a client. The read takes 1.5 seconds on the disk. While the read is in flight, 800 other requests arrive. The team wants to know what happens to them and how to keep the process healthy.',
      tasks: [
        number('Requests', 'How many requests arrive during the read?', 800,
          'The brief says eight hundred arrive while the read is in flight.'),
        choose('Blocking', 'What happens if the file is read with readFileSync?',
          ['Nothing else runs for the 1.5 seconds, because the thread is blocked',
            'The other requests queue in the kernel and are handled at the same speed',
            'The other requests fail with an error',
            'The file read is moved to a worker thread automatically'],
          [0],
          'The event loop is one thread, so a synchronous read stops every other request from being handled until it finishes.'),
        choose('Streaming', 'Which approach keeps the loop free?',
          ['A read stream piped to the response, with backpressure handled',
            'readFileSync followed by res.end',
            'A setTimeout around the synchronous read',
            'A while loop that reads the file in chunks synchronously'],
          [0],
          'A stream reads a chunk, hands it to the socket and yields, and the backpressure is what stops the reader from running ahead of a slow client.'),
        choose('Backpressure', 'What does backpressure mean here?',
          ['The reader stops when the socket is full, so memory stays bounded',
            'The client sends data back',
            'The socket is closed on error',
            'The read is retried'],
          [0],
          'Without it the whole file would sit in memory waiting for a slow client, which is how a small file becomes an out-of-memory crash.'),
        choose('Errors', 'What happens to the other requests if the read fails and the error is not handled?',
          ['The unhandled error takes down the process, and the other requests are lost',
            'Only that one request fails',
            'The error is printed and the process continues',
            'The server retries the read'],
          [0],
          'An error that reaches the top of the stack is an uncaught exception, and Node stops the process rather than continuing with a damaged state.'),
        number('Chunks', 'How many chunks does the read produce if it reads 64 KB at a time from a 200 MB file?', 3200,
          '200 MB is 204800 KB, and dividing that by 64 gives 3200 chunks.'),
        choose('Health', 'Which signal tells a load balancer that the process should be taken out of rotation?',
          ['The health endpoint answering with a failure while the event loop is blocked',
            'The CPU usage',
            'The number of open sockets',
            'The version of Node'],
          [0],
          'The health check has to be answered by the same event loop that is blocked, so it fails while the process is stuck, which is exactly what the load balancer needs to see.')
      ]
    },
    {
      title: 'Build the small framework the service needs',
      brief: 'A team wants a tiny HTTP framework. It has to match a path with a method, to read a JSON body, and to answer with a JSON body. The router holds the routes in a map keyed by the method and the path.',
      tasks: [
        number('Keys', 'How many keys does a route map hold for the four combinations of two methods and two paths?', 4,
          'Two methods times two paths gives four entries.'),
        choose('Lookup', 'How should the router find the handler for a request?',
          ['Look up the method and the path together, and answer 404 when the key is not there',
            'Scan every route and call the first that matches',
            'Look up the path and ignore the method',
            'Look up the method and ignore the path'],
          [0],
          'The method and the path together are the key, and a missing key has to be a 404 rather than a crash.'),
        choose('Body', 'Why must the body be read before the handler runs?',
          ['The body arrives as a stream, so it has to be collected and parsed first',
            'The body is optional',
            'The body is always a string',
            'The socket cannot be read twice'],
          [0],
          'The body is a stream that arrives in chunks, so the handler would see a half-read body unless the framework collects it first.'),
        choose('Order', 'Why must the body parser run before the handler in the middleware chain?',
          ['The handler expects the parsed body, and the parser is what puts it there',
            'The parser is faster',
            'The parser logs the request',
            'The handler cannot be async'],
          [0],
          'The chain runs in order, so the parser has to be registered before the route that reads the body.'),
        number('Status', 'How many of the four status codes does the framework use for the common replies?', 4,
          '200, 201, 400 and 404 are the four the chapter names.')
      ]
    }
  ],

  django: [
    {
      title: 'Model the data and keep the query honest',
      brief: 'A shop has authors and books. Every book has one author. An author may write many books. A book has a title, a published year and a price. The listing page shows each book with the name of its author, and the page has to work when a book has no author yet.',
      tasks: [
        number('Relation', 'What kind of relation links a book to its author?', 2,
          'It is the many-to-one side: one author has many books and each book has one author.'),
        choose('Field', 'How is the link stored on the book?',
          ['A foreign key to the author',
            'The author name as a text field',
            'A many-to-many field on the book',
            'A primary key made from the author id'],
          [0],
          'A foreign key stores the reference and gives the database the guarantee that the author exists.'),
        choose('Join', 'Which ORM call produces the book with the author name in one query?',
          ['select_related("author")',
            'prefetch_related("author")',
            'filter(author__name="X")',
            'annotate(author=Count("books"))'],
          [0],
          'select_related is for the many-to-one side and joins in the same query, and prefetch_related is for the reverse side where a second query is made.'),
        choose('Missing', 'A book exists with no author. Which query style still returns it?',
          ['A left join, which in the ORM is a filtered relation on the reverse side',
            'An inner join on the author',
            'select_related("author") with no filter',
            'exclude(author=None)'],
          [0],
          'An inner join drops the rows with no match, and that is exactly the case that has to be kept.'),
        number('Fields', 'How many fields does the book model hold in the brief?', 3,
          'The title, the year and the price are the three.'),
        choose('Query', 'Which lookup finds books published after 2015?',
          ['Book.objects.filter(published__year__gt=2015)',
            'Book.objects.filter(published > 2015)',
            'Book.objects.get(published=2015)',
            'Book.objects.filter(year=2015)'],
          [0],
          'The double underscore walks the relation, and year__gt is the lookup on the year field rather than on the date itself.')
      ]
    },
    {
      title: 'Keep the request safe from the outside',
      brief: 'A form accepts an email address and a password. The password must be stored hashed, never in the clear. The form must show the errors back to the user, and the view must only handle the submission when the form is valid.',
      tasks: [
        choose('Storage', 'How is the password stored?',
          ['With a one-way hasher that produces a salt and a hash',
            'Base64 encoded',
            'Reversed and encrypted with the site key',
            'In the session'],
          [0],
          'A password hash is one way, and the salt makes two identical passwords produce different hashes, which stops one rainbow table cracking all of them.'),
        choose('Validation', 'Which check decides whether the submitted form is acceptable?',
          ['is_valid() on the form, which runs the field validators',
            'The view checking the request body by hand',
            'The database rejecting the insert',
            'The template reading the fields'],
          [0],
          'is_valid runs the validators and populates the cleaned data, and the view only uses that data when it is true.'),
        choose('CSRF', 'What does the CSRF token in the form protect against?',
          ['Another site making the browser send the form as if the user did',
            'A password being reused',
            'A form being submitted twice',
            'A slow network'],
          [0],
          'The token is a secret the page gives the browser and the server checks on the way back, and a foreign site cannot read it.'),
        choose('Redirect', 'What should the view do after a successful form submission?',
          ['Redirect, so a refresh does not resubmit the form',
            'Render the same page',
            'Return the password',
            'Clear the session'],
          [0],
          'The redirect after a post is the pattern that stops a refresh from sending the form a second time.'),
        number('Fields', 'How many of the two fields does the form hold?', 2,
          'The email and the password are the two.')
      ]
    }
  ],

  devops: [
    {
      title: 'Build the image that can be trusted',
      brief: 'A service is built into a container image. The image runs as root, copies the whole source tree into it, and installs the dependencies with the newest versions every time it is built. The image is 1.4 GB and the build takes nine minutes.',
      tasks: [
        number('Layers', 'How many of the six changes below address a stated problem?', 6,
          'Each of the six changes addresses one of the stated problems, so all six count.'),
        choose('Users', 'Why should the image run as a non-root user?',
          ['A process that is not root cannot damage the host if it is escaped',
            'It starts faster',
            'It uses less memory',
            'The registry requires it'],
          [0],
          'Root inside the container is root on the host in the cases that matter, and running unprivileged is the cheapest way to cut the blast radius of a compromise.'),
        choose('Layer order', 'Why do the copied dependency files come before the copied source?',
          ['A changed dependency file invalidates the layer, so the cache is reused whenever only the source changed',
            'The build needs the files in that order to work',
            'It makes the image smaller',
            'The registry requires it'],
          [0],
          'The layers are cached in order, so putting the stable, slow-changing files first is what keeps the common rebuild short.'),
        choose('Versions', 'Why pin the dependency versions?',
          ['So the same commit builds the same image every time',
            'To install fewer packages',
            'To make the build faster',
            'Because the registry checks them'],
          [0],
          'Without a lock file the newest version is taken each time, so the same commit can produce two different images and the one that was tested is not the one that shipped.'),
        choose('Size', 'Which change cuts the image size the most?',
          ['Using a small base image and installing only what is needed',
            'Adding a health check',
            'Setting an environment variable',
            'Adding a label'],
          [0],
          'A full distribution image carries a package manager, a shell and a documentation set that the service never uses.'),
        number('Time', 'How many minutes does the build take before the change?', 9,
          'The brief says the build takes nine minutes.'),
        choose('Digest', 'Why deploy by digest rather than by tag?',
          ['A digest names the exact image, so the tag cannot move underneath the deployment',
            'A digest is faster to pull',
            'A digest uses less storage',
            'The registry requires it'],
          [0],
          'A tag can be moved, and a mutable tag is what makes a rollback and a reproducibility check impossible.')
      ]
    },
    {
      title: 'Run the cluster without surprises',
      brief: 'A workload runs on Kubernetes with three replicas. A rolling update changes the image. One pod fails to start. The team wants to know what happens to the traffic and how the deployment should be configured.',
      tasks: [
        number('Replicas', 'How many pods serve the traffic during a healthy rolling update?', 3,
          'The old pods keep serving while the new ones come up, so the service keeps its three replicas throughout.'),
        choose('Readiness', 'Why does a pod need a readiness probe?',
          ['The pod only receives traffic once it is actually ready, so a slow start does not cause errors',
            'It restarts the pod when it fails',
            'It collects the logs',
            'It allocates the resources'],
          [0],
          'The readiness probe is the gate on traffic, and the liveness probe is the gate on restarting, and using one for the other is a common mistake.'),
        choose('Liveness', 'Which probe should restart a pod that has hung?',
          ['The liveness probe',
            'The readiness probe',
            'The startup probe',
            'Neither'],
          [0],
          'Liveness answers "is this process broken", and a failure of it restarts the container, while readiness only takes it out of rotation.'),
        choose('Rollback', 'What does the rollback command do?',
          ['It moves the deployment back to the previous revision',
            'It deletes the failed pods',
            'It scales the deployment to zero',
            'It deletes the namespace'],
          [0],
          'A rollback moves the recorded revision back, which is why the previous revision has to be kept around.'),
        number('Pods', 'How many pods does the workload have before the update?', 3,
          'The workload runs with three replicas.')
      ]
    }
  ],

  python: [
    {
      title: 'Shape the data before you analyse it',
      brief: 'A pandas frame holds daily sales for a year, with a row per order. There are 366 rows, one column for the date, one for the region and one for the amount. Two rows have a missing amount and one row has the date in the wrong format. The team wants the daily total per region.',
      tasks: [
        number('Missing', 'How many rows have an unknown amount?', 2,
          'Two of the rows have no amount recorded.'),
        choose('Missing', 'Which call finds the rows with a missing amount?',
          ['df[df["amount"].isna()]',
            'df[df["amount"] == None]',
            'df[df["amount"] == 0]',
            'df.dropna()'],
          [0],
          'isna is the test for a missing value, and the equality test against None does not catch a NaN, because NaN is not equal to anything including itself.'),
        choose('Grouping', 'Which call gives the total per region per day?',
          ['df.pivot_table(index="date", columns="region", values="amount", aggfunc="sum")',
            'df.groupby("amount").sum()',
            'df.groupby(["date", "region"])["amount"].sum()',
            'df.sort_values("region")'],
          [0],
          'The pivot table is the form that gives a date by region table, and the groupby is the form that gives a long result, and the brief asks for the table.'),
        choose('Dates', 'How should the date column be fixed?',
          ['Convert it with pd.to_datetime and handle the failures',
            'Sort by it',
            'Rename it',
            'Cast it to a string'],
          [0],
          'The column is text until it is parsed, and to_datetime reports which values it could not read rather than silently producing a wrong date.'),
        number('Days', 'How many days does the frame cover?', 366,
          'The brief says the frame holds a year of daily sales and the year has 366 days.'),
        choose('Copy', 'Why does the fix make a copy of the frame?',
          ['So the original data is not changed underneath the rest of the code',
            'To use less memory',
            'To make the code faster',
            'Because the original is read-only'],
          [0],
          'A change in place can reach code that was not expecting it, and a copy makes the change local and explicit.')
      ]
    },
    {
      title: 'Work with the numbers the right way',
      brief: 'A NumPy array holds the daily temperatures for a year, as float64. The team wants the mean, the standard deviation and the days above thirty degrees. The array is 366 elements long.',
      tasks: [
        number('Bytes', 'How many bytes does the array take?', 2928,
          '366 elements times eight bytes each is 2928 bytes.'),
        choose('Mean', 'What does arr.mean() give?',
          ['The arithmetic mean of every element',
            'The median',
            'The first element',
            'The sum divided by the length of the longest axis'],
          [0],
          'mean averages the whole array, and median is the separate call for the middle value.'),
        choose('Boolean', 'How many elements are above thirty degrees?',
          ['(arr > 30).sum()',
            'arr.sum(30)',
            'arr.count(30)',
            'arr > 30'],
          [0],
          'The comparison builds a boolean array and sum counts the true ones, while the comparison on its own gives the mask rather than the count.'),
        number('Zeros', 'How many elements of the boolean mask are true if twelve days were above thirty degrees?', 12,
          'One true per qualifying day, so the count is the number of qualifying days.'),
        choose('Float', 'Why is the array float64 rather than int?',
          ['The temperatures have decimals, and an integer array would round them',
            'Integers cannot be stored in an array',
            'Float64 is faster',
            'The sum would overflow'],
          [0],
          'An integer array casts the values to whole numbers, which would quietly change the numbers being measured.')
      ]
    }
  ],

  react: [
    {
      title: 'Hold the state in the right place',
      brief: 'A page has a header, a list of topics and a filter box that is only used by the list. The topics come from the server and the filter changes which of them are shown. The header shows a count of the visible topics.',
      tasks: [
        number('Scope', 'How many of the three pieces of state are read by more than one component?', 1,
          'Only the topic list is read by both the list and the header, because the header shows the count of what is visible.'),
        choose('Lift', 'Where should the filter state live?',
          ['In the component that renders both the filter and the list, and passed down',
            'In the list component',
            'In the header',
            'In a module-level variable'],
          [0],
          'The state belongs in the nearest common parent of everything that reads it, and the filter only affects the list, so the list is the natural home for it.'),
        choose('Derived', 'What should the count of visible topics be?',
          ['A value computed from the topics and the filter while rendering',
            'A second piece of state set in an effect',
            'A value fetched from the server',
            'A ref'],
          [0],
          'A derived value kept in step by hand is a second source of truth, and it drifts as soon as one of the two updates is missed.'),
        choose('Effect', 'When is an effect the wrong tool?',
          ['When it is used to keep a piece of state in step with another piece of state',
            'When it subscribes to something outside React',
            'When it fetches on mount',
            'When it cleans up a subscription'],
          [0],
          'An effect for synchronising state with state is an extra step where things can go wrong, and the value usually belongs in the render instead.'),
        number('Renders', 'How many times does the header render when the filter changes?', 1,
          'The filter change rebuilds the parent, which rebuilds the header once with the new count.')
      ]
    },
    {
      title: 'Write the form the browser helps with',
      brief: 'A signup form has an email field and a password field. The submit button must not send anything while a request is in flight, and the server may answer with an error that has to be shown next to the form.',
      tasks: [
        choose('Submit', 'How does the form stop the page reloading on submit?',
          ['The submit handler calls preventDefault',
            'The button has type="reset"',
            'The form has no action',
            'The inputs are disabled'],
          [0],
          'A form with a submit handler that does not prevent the default will navigate, which reloads the page and throws away the React state.'),
        choose('Disabled', 'Why is the button disabled while the request is in flight?',
          ['So a second request cannot be sent while the first is still running',
            'To style it differently',
            'To make it focusable',
            'To validate the fields'],
          [0],
          'A double submit sends the request twice, and on a sign-up that means two accounts or a confusing error.'),
        choose('Error', 'Where should a server error message go?',
          ['Into the state the form renders, near the field or the form',
            'Into the console',
            'Into a cookie',
            'Into the URL'],
          [0],
          'A message that is not rendered is a message the reader never sees, and the state is what makes it appear.'),
        number('Inputs', 'How many controlled inputs does the form have?', 2,
          'The email and the password are the two.')
      ]
    }
  ],

  frontend: [
    {
      title: 'Keep the styles maintainable as the page grows',
      brief: 'A design system has three button sizes, four colours and two spacing scales. The styles are written in Sass with variables, nested rules and a mixin for the button. The team wants to add a fifth colour without hunting through the file.',
      tasks: [
        number('Values', 'How many colour values does the map hold?', 4,
          'The map holds the four colours the design system defines.'),
        choose('Map', 'How does a Sass map help when a fifth colour is added?',
          ['The colour is added in one place and every rule that reads the map picks it up',
            'It makes the CSS smaller',
            'It removes the need for nesting',
            'It makes the browser faster'],
          [0],
          'A map is one table of the values, so a change to a colour is one edit rather than an edit in every rule that uses it.'),
        choose('Nesting', 'What does nesting cost?',
          ['The selector gets longer and the specificity climbs, so a deep nest makes the rule hard to override',
            'Nothing',
            'The CSS is smaller',
            'The styles are applied in a different order'],
          [0],
          'Nesting reads well but it multiplies the selectors, and the specificity that comes with it is what makes a reset fight the rules that follow.'),
        choose('Mixin', 'What does a mixin buy over a placeholder?',
          ['It can take arguments, so one mixin makes the button at every size',
            'It loads faster',
            'It removes the specificity',
            'It is only for colours'],
          [0],
          'A placeholder is copied at compile time with no arguments, and a mixin is a function that takes what it needs, which is what makes one rule serve three sizes.'),
        number('Sizes', 'How many button sizes does the mixin serve?', 3,
          'The mixin makes the button at the three sizes the design system defines.')
      ]
    },
    {
      title: 'Watch the network and the paint',
      brief: 'A page loads a JavaScript bundle of 800 KB, four fonts and eight images. The largest contentful paint is 4.2 seconds and the total blocking time is 900 ms. The team wants to find out what to change first.',
      tasks: [
        number('Payload', 'How many kilobytes does the page download in total, before the images?', 800,
          'The bundle is 800 KB, and the fonts and the images are counted separately.'),
        choose('Fonts', 'Why do the fonts delay the first paint?',
          ['The browser waits for the font before it can draw the text with it, and a hidden text delays the paint',
            'Fonts are always slow',
            'The fonts are not compressed',
            'The fonts block the JavaScript'],
          [0],
          'A font that arrives late holds back the text that needs it, which is the largest contentful paint on a text page.'),
        choose('Blocking', 'What does a high total blocking time mean?',
          ['The main thread is busy for long stretches, so the page cannot respond to the reader',
            'The page loads slowly on the network',
            'The images are too large',
            'The JavaScript has an error'],
          [0],
          'Blocking time is measured on the main thread, so it points at the work happening in the script rather than at the bytes on the wire.'),
        choose('Split', 'Which change helps a reader on a slow connection?',
          ['Splitting the bundle so the first part holds what the first screen needs',
            'Adding more fonts',
            'Moving the images into the JavaScript',
            'Renaming the bundle'],
          [0],
          'Code splitting lets the browser fetch what the first screen needs and the rest afterwards, which is what shortens the time to the first paint.'),
        number('Time', 'How many milliseconds over the usual two second target is the largest contentful paint?', 2200,
          '4200 minus 2000 is 2200 milliseconds over the target.')
      ]
    }
  ],

  tooling: [
    {
      title: 'Undo something that was already shared',
      brief: 'A commit has been pushed to a shared branch. The commit turns out to be wrong. The team wants to undo it and to keep the history of what happened rather than rewriting it.',
      tasks: [
        number('Command', 'How many commands are needed to record an undo of the pushed commit?', 1,
          'A single revert command records the undo as a new commit, which is why the history is kept.'),
        choose('Revert', 'Why is revert preferred over a reset when the commit is already shared?',
          ['It adds a new commit, so nobody who has already pulled has their history rewritten',
            'It is faster',
            'It rewrites the history cleanly',
            'It deletes the branch'],
          [0],
          'A reset rewrites history, so anyone who has the old commit finds a different history when they pull, and a revert is safe in that situation.'),
        choose('Reset', 'When is a reset the right tool?',
          ['For commits that have not been pushed anywhere',
            'For any commit on a shared branch',
            'To undo a merge commit',
            'To change a commit message'],
          [0],
          'A reset moves the branch pointer, which is only safe while nobody else has the commits, because it is the rewrite that causes the trouble.'),
        choose('Merge', 'Which command shows the commits on the branch that are not yet on the main branch?',
          ['git log main..feature',
            'git log feature',
            'git log --all',
            'git diff main'],
          [0],
          'The two-dot range takes the commits reachable from feature but not from main, which is exactly what is not merged yet.'),
        number('Commits', 'How many commits does the branch have that the main branch does not?', 1,
          'The branch has one commit that the main branch does not.')
      ]
    },
    {
      title: 'Write the pipeline that catches the mistake',
      brief: 'A project has a linter, a unit test suite and a build. The pipeline runs them in that order on every pull request, and the coverage report is kept as an artifact. The team wants the fastest signal on a broken change.',
      tasks: [
        number('Order', 'How many of the three steps have to pass before the build step runs?', 2,
          'The linter and the tests run first, so both have to pass before the build is worth running.'),
        choose('Speed', 'Why does the linter run before the tests?',
          ['It is much faster, so a formatting mistake is reported in seconds rather than minutes',
            'It is more important',
            'The tests need it',
            'It uses less memory'],
          [0],
          'The cheap check comes first, so the common and trivial failure is caught before the expensive check has run.'),
        choose('Coverage', 'Why is the coverage report an artifact rather than a gate?',
          ['Because a coverage number is a signal to read rather than a threshold that fits every project',
            'Because artifacts cannot be gated',
            'Because the coverage tool is unreliable',
            'To save storage'],
          [0],
          'A hard coverage gate fails builds for changes that do not touch the tested code, and the report gives the reviewer the number to judge.'),
        choose('Trigger', 'Why keep the pull request trigger narrow?',
          ['So the runs stay few enough that the one that matters is visible',
            'To use less of the quota',
            'Because pushes cannot run workflows',
            'Because the tests are slow'],
          [0],
          'A wall of runs hides the signal, and the pull request run is the one that decides whether the change goes in.'),
        number('Steps', 'How many steps does the pipeline describe?', 3,
          'The linter, the tests and the build are the three steps.')
      ]
    }
  ],

  typescript: [
    {
      title: 'Type the thing that comes from outside',
      brief: 'An API returns JSON that is read from a fetch call. The shape is not known at compile time, so it arrives as any. The team wants the compiler to check the fields from that point on.',
      tasks: [
        number('Safe', 'Which of the two types is the safe one to start from?', 1,
          'unknown is the one that is safe, because it has to be checked before anything is done with it.'),
        choose('Guard', 'How is the value narrowed to its real type?',
          ['With a type guard that checks the shape, so the compiler narrows the type in the branch where the check passed',
            'With a cast, which tells the compiler to trust you',
            'By declaring the variable again with the type',
            'With a try and catch around the fetch'],
          [0],
          'A type guard is a check the compiler understands, and the cast only silences it, so a wrong cast moves the failure to run time.'),
        choose('Any', 'What does any do to the checking?',
          ['It turns the type checker off for that value',
            'It makes the value unknown',
            'It requires a check before use',
            'It makes the value readonly'],
          [0],
          'any is an escape hatch, and it lets a wrong shape travel through the whole program until it fails somewhere unrelated.'),
        choose('Schema', 'Why does a runtime schema library help here?',
          ['It checks the value at run time and gives a typed result when the shape is wrong',
            'It makes the network faster',
            'It converts the JSON into TypeScript',
            'It generates the fetch call'],
          [0],
          'A schema is both the runtime check and the source of the type, so the two cannot drift apart.'),
        number('Any', 'How many of the two escape hatches does TypeScript give for a value of an unknown shape?', 2,
          'any and unknown are the two, and they are opposites.')
      ]
    },
    {
      title: 'Model the state that can fail',
      brief: 'A form has a value, a list of errors and a flag for whether it was submitted. The errors only matter after a submission. The team wants the type to stop the errors being read before the submission.',
      tasks: [
        choose('Discriminated', 'How does a discriminated union model this?',
          ['A union of an unsubmitted shape with no errors and a submitted shape that carries them',
            'An interface with the errors optional',
            'Two separate variables',
            'A type with the errors always present'],
          [0],
          'The discriminator tells the compiler which member it has, so the errors can be read in the submitted branch and nowhere else.'),
        choose('Optional', 'Why is an optional field a weaker model?',
          ['The compiler cannot tell an absent error list from an empty one',
            'Optional fields are slower',
            'Optional fields cannot be read',
            'They take more memory'],
          [0],
          'Optional says the value may be missing but not when, and a union says exactly which state it is in.'),
        number('States', 'How many states does the union have?', 2,
          'Unsubmitted and submitted are the two states the union models.'),
        choose('Exhaustive', 'What does an exhaustive switch check give?',
          ['A compile error when a new state is added and not handled',
            'A runtime error',
            'A warning in the console',
            'Nothing'],
          [0],
          'The check on the never case turns a forgotten state into a compile error, which is the point of modelling the states at all.')
      ]
    }
  ],

  c: [
    {
      title: 'Read the memory the program actually uses',
      brief: 'A program allocates an array of 100 ints on the heap, a struct of three ints and one double on the stack, and a buffer of 256 bytes. The machine has an int of four bytes, a double of eight bytes and a pointer of eight bytes.',
      tasks: [
        number('Array', 'How many bytes does the array of 100 ints take?', 400,
          'One hundred ints times four bytes each is four hundred bytes.'),
        number('Struct', 'How many bytes does the struct take?', 24,
          'Three ints take twelve bytes and the double takes eight, so the struct is twenty bytes with the padding the compiler adds, which rounds it to twenty-four.'),
        choose('Allocation', 'Which of the two allocations can be released when it is no longer needed?',
          ['The heap array, with free',
            'Neither, the stack is managed by hand',
            'Both, with delete',
            'The stack struct, with free'],
          [0],
          'The stack is reclaimed when the function returns, and only the heap needs to be freed by hand, and only once.'),
        number('Buffer', 'How many bytes are left in the 256 byte buffer after writing 200 bytes with the terminator?', 55,
          '201 bytes are used, so 256 minus 201 leaves 55 bytes.'),
        number('Total', 'How many bytes do the array and the buffer take together?', 656,
          'Four hundred plus two hundred and fifty-six is six hundred and fifty-six bytes.'),
        choose('Error', 'What happens when free is called on a pointer that was already freed?',
          ['The behaviour is undefined, so the program may crash or corrupt the heap',
            'It frees it a second time safely',
            'It returns null',
            'It is caught by the compiler'],
          [0],
          'This is why the pointer is set to NULL after the free, so a second free cannot happen by mistake.')
      ]
    },
    {
      title: 'Get the array right',
      brief: 'A function takes an array of 10 ints and a count, and returns the sum of the first count values. The array is passed by a caller that has 10 values. The function must not read past what it was given.',
      tasks: [
        number('Sum', 'What is the sum of the first 5 values of the array 2, 4, 6, 8, 10, 12, 14, 16, 18, 20?', 30,
          'Two plus four plus six plus eight plus ten is thirty.'),
        choose('Signature', 'Which signature carries the count alongside the array?',
          ['int sum(const int values[], int count)',
            'int sum(const int values[])',
            'int sum(int values)',
            'int sum(const int values[], const int count)'],
          [0],
          'An array parameter decays to a pointer, so the length is lost and the count has to be passed with it.'),
        choose('Bounds', 'What does the count check protect against?',
          ['Reading past the end of the array',
            'The compiler warning',
            'The integer overflow',
            'The stack overflow'],
          [0],
          'Without the count the function has no idea where the data ends, and reading past it is what turns a logic bug into a memory bug.'),
        number('Elements', 'How many elements does the array hold?', 10,
          'The caller has ten values.'),
        choose('Const', 'What does the const on the parameter protect?',
          ['The function cannot modify the caller\'s data through the pointer',
            'The array is copied',
            'The pointer cannot be changed',
            'The function cannot be called'],
          [0],
          'It is a promise to the caller written in the type, and it stops the function from changing what it was given.')
      ]
    }
  ],

  php: [
    {
      title: 'Answer a request without losing the plot',
      brief: 'A page reads a page number and a search term from the query string. The page number is used to slice a list and the search term is shown on the page. The page also sets a cookie that remembers the theme.',
      tasks: [
        number('Sources', 'How many of the two request parts does $_REQUEST hold?', 2,
          '$_REQUEST holds both the query string and the form body.'),
        choose('Reading', 'Which call reads the page number as a positive integer with a default?',
          ['filter_input(INPUT_GET, "page", FILTER_VALIDATE_INT, ["options" => ["default" => 1, "min_range" => 1]])',
            '$_GET["page"]',
            'intval($_GET["page"])',
            '$_REQUEST["page"]'],
          [0],
          'The filter with the options gives the type, the range and the fallback in one call, so the raw value is never used unchecked.'),
        choose('Output', 'Which call prints the search term safely on the page?',
          ['echo htmlspecialchars($term, ENT_QUOTES, "UTF-8");',
            'echo $term;',
            'echo strip_tags($term);',
            'echo nl2br($term);'],
          [0],
          'The characters that mean something in HTML have to become entities, and strip_tags leaves the rest of a payload intact.'),
        choose('Cookie', 'Which call sets a cookie that lasts a week?',
          ['setcookie("theme", "dark", time() + 604800)',
            'setcookie("theme", "dark")',
            '$_COOKIE["theme"] = "dark";',
            'session_start()'],
          [0],
          'The expiry is the third argument and it is a Unix timestamp, and a cookie without one dies when the browser closes.'),
        number('Days', 'How many seconds is a week?', 604800,
          'Seven days times 86,400 seconds is 604,800 seconds.')
      ]
    },
    {
      title: 'Keep the data and the code apart',
      brief: 'A page has a class that talks to the database and a page that renders the result. The team wants to test the rendering without a database, and to be able to change the database without touching the page.',
      tasks: [
        choose('Separation', 'What does separating the two buy?',
          ['The rendering can be tested on its own and the database can be changed behind the class',
            'The code runs faster',
            'The pages become shorter',
            'The SQL becomes safer automatically'],
          [0],
          'The boundary is what lets each side be replaced, and a test that needs a live database is a test that cannot run anywhere.'),
        choose('Prepared', 'Why use a prepared statement?',
          ['The values are sent separately from the SQL, so the data cannot change the statement',
            'It runs faster',
            'It caches the query',
            'It encrypts the result'],
          [0],
          'The placeholders are filled in by the driver as data, so a value that looks like SQL is just a string.'),
        choose('Transaction', 'Which pair of calls ends a transaction that was rolled back?',
          ['beginTransaction(), then rollBack(), then commit()',
            'beginTransaction(), then commit()',
            'beginTransaction(), then rollBack()',
            'commit(), then beginTransaction()'],
          [0],
          'Rollback undoes the work and commit then ends the transaction cleanly, and leaving it open holds the locks.'),
        number('Calls', 'How many of the listed calls belong to the transaction lifecycle?', 3,
          'beginTransaction, commit and rollBack are the three.')
      ]
    }
  ],

  java: [
    {
      title: 'Keep the collection right',
      brief: 'A service keeps 5,000 order ids in a set so a customer cannot order the same thing twice, and keeps them in a list so they can be shown in the order they were added. The list is also used to look an id up quickly.',
      tasks: [
        number('Structures', 'How many collection types does the service need?', 2,
          'A set for the membership test and a list for the order, or a set and a map if the lookup is by id.'),
        choose('Duplicates', 'What happens when the same id is added to the set twice?',
          ['It stays in the set once',
            'It appears twice',
            'An exception is thrown',
            'It is removed'],
          [0],
          'A set is defined by the absence of duplicates, so the second add changes nothing.'),
        choose('Lookup', 'What does a set give that a list does not?',
          ['A membership test that does not scan every element',
            'Ordered iteration',
            'Index access',
            'A smaller memory footprint'],
          [0],
          'A hash set answers "is this in there" from a hash rather than by walking the elements, and a list has to look at each one.'),
        number('Items', 'How many ids are in the collection?', 5000,
          'The service keeps five thousand order ids.'),
        choose('Both', 'Which structure gives uniqueness and a fast lookup at once?',
          ['A set',
            'A list',
            'An array',
            'A queue'],
          [0],
          'A set is the one that gives both, and if the order also matters then a LinkedHashSet keeps the insertion order as well.')
      ]
    },
    {
      title: 'Read the interface, not the class',
      brief: 'A service depends on a repository that saves and finds orders. The test needs to run without a database. The team writes an interface with two methods and two implementations, one for the database and one that keeps the orders in memory.',
      tasks: [
        number('Methods', 'How many methods does the interface declare?', 2,
          'The interface names save and find, so it declares two methods.'),
        choose('Dependency', 'Why does the service take the interface rather than the concrete class?',
          ['So the test can pass the in-memory one',
            'To make the code shorter',
            'So the compiler generates the class',
            'To avoid generics'],
          [0],
          'Depending on the interface is what lets the implementation be swapped, and the in-memory one is only useful if the type is the interface.'),
        choose('Visibility', 'Which method modifier allows an implementation to change?',
          ['protected',
            'private',
            'final',
            'static'],
          [0],
          'protected is visible to the class and to its subclasses, so an override can change it, and private is not inherited at all.'),
        number('Implementations', 'How many implementations does the repository have?', 2,
          'There is one for the database and one that keeps the orders in memory.'),
        choose('Naming', 'What does the @Override annotation do?',
          ['Asks the compiler to check that the method really overrides one',
            'Makes the method faster',
            'Makes the method private',
            'Creates an interface'],
          [0],
          'It turns a typo in the method name into a compile error rather than a method that quietly does nothing.')
      ]
    }
  ],

  code: [
    {
      title: 'Keep the page correct when the data arrives late',
      brief: 'A page loads a list of items from an API. The list is empty while the request is in flight, and the request may fail. The page must not show "no items" while it is still loading, because that is a different message.',
      tasks: [
        number('States', 'How many states does the list have to model?', 3,
          'Loading, loaded and failed are the three, and a separate empty check belongs to the loaded state.'),
        choose('Render', 'What should the page show while the request is in flight?',
          ['A loading state',
            'The empty message',
            'An error message',
            'Nothing'],
          [0],
          'Showing the empty message while loading tells the reader there is no data when in fact the data has not arrived yet.'),
        choose('Failure', 'What should the page show when the request fails?',
          ['An error message with a way to try again',
            'The empty message',
            'A loading state',
            'The previous results'],
          [0],
          'A failure and an empty result are different, and the reader needs to be able to do something about it.'),
        choose('Fetch', 'Why does a 404 not reject the fetch promise?',
          ['The promise only rejects on a network failure',
            'The 404 is not a valid response',
            'The browser retries',
            'The code is wrong'],
          [0],
          'The status has to be checked with res.ok, because the promise itself resolves for any response the server sent.'),
        number('Checks', 'How many things does the code have to check on the response?', 2,
          'The status and the body, and a failed status means the body is not the data.')
      ]
    },
    {
      title: 'Write the function that other people can change',
      brief: 'A team has a function that calculates a total. It takes a list of prices and an optional discount rate. The default discount is zero, the function must not change the list it is given, and the result is rounded to two decimals.',
      tasks: [
        number('Parameters', 'How many of the two parameters can be left out?', 1,
          'The discount has a default and the prices cannot.'),
        choose('Purity', 'Which pair of statements describes a function that does not change its input?',
          ['It leaves the list alone and returns a new value',
            'It sorts the list in place',
            'It returns the list',
            'It empties the list'],
          [0],
          'A function that mutates its argument is one the caller has to know about, and sorting it in place changes the order the caller sees.'),
        choose('Rounding', 'Why is the rounding done before the value is returned rather than at the display?',
          ['So every caller gets the same value',
            'So it is faster',
            'So it takes fewer parameters',
            'So it avoids a loop'],
          [0],
          'Rounding at the display leaves two callers with different values for the same order, and the total on screen stops adding up to the total in the code.'),
        choose('Testing', 'Which test proves the function does not change the list?',
          ['Compare the list before and after the call',
            'Check the return value',
            'Call it with an empty list',
            'Check it returns a number'],
          [0],
          'The mutation only shows up when the input is compared across the call, so that is what the test has to look at.'),
        number('Parameters', 'How many parameters does the function take in total?', 2,
          'The prices and the discount are the two.')
      ]
    }
  ],

  support: [
    {
      title: 'Find the fault with a measurement',
      brief: 'A customer reports that a desktop restarts when the air conditioning cycles. The machine is three years old, has four sticks of memory and a power supply the customer replaced last year with a cheap one. The technician has a multimeter and a known-good power supply.',
      tasks: [
        number('Suspects', 'How many of the four suspects fit a fault that appears only when the mains load changes?', 2,
          'The power supply and the memory fit a fault tied to a change in the supply, and the two others do not.'),
        choose('Method', 'Which two checks come first?',
          ['Swap in the known-good supply, and watch the 5 V rail while the fault appears',
            'Replace the motherboard',
            'Reinstall the operating system',
            'Update the drivers'],
          [0],
          'Both are cheap and both produce a measurement, and a fault that follows the mains load points at the supply before anything inside the case is touched.'),
        choose('Rail', 'Which measurement is worth taking while the fault is happening?',
          ['The voltage on the 12 V rail at the moment of the restart',
            'The resistance of the memory',
            'The clock speed of the CPU',
            'The serial number of the disk'],
          [0],
          'The fault is intermittent and follows the mains load, so it has to be caught while it is happening rather than measured on a bench that is not loaded.'),
        choose('Memory', 'Why does the cheap replacement supply make the memory a suspect?',
          ['A weak supply shows up first as a memory fault',
            'The memory is too new for the board',
            'The memory is faster than the CPU',
            'The board has to match the memory'],
          [0],
          'Memory is the first thing to complain when the rails dip, so a marginal supply and marginal memory produce the same symptom and the supply has to be ruled out first.'),
        number('Checks', 'How many checks does the technician do before opening the case?', 2,
          'The known-good supply and the rail measurement are the two.')
      ]
    },
    {
      title: 'Get the network working on the phone',
      brief: 'A phone on the office wireless gets an address but cannot reach the file server by name. It reaches the server by address. The office wireless uses WPA2-Enterprise with a certificate, and the phone has a certificate profile installed but the profile is not marked as trusted for Wi-Fi.',
      tasks: [
        number('Symptom', 'What does reaching the server by address but not by name tell you?', 1,
          'The network path works and the fault is in name resolution.'),
        choose('Certificate', 'What is wrong with the certificate profile?',
          ['It is not trusted for the Wi-Fi use',
            'It has expired the server',
            'It is the wrong format',
            'It has no password'],
          [0],
          'A certificate profile carries a payload that says what it may be used for, and a profile that does not allow the Wi-Fi use will not be offered for it.'),
        choose('Test', 'Which test separates the resolver from the server?',
          ['Try the server by address with the file manager, and then check the DNS setting',
            'Reboot the access point',
            'Replace the phone',
            'Reimage the phone'],
          [0],
          'The address already answers, so the second check has to look at the resolver rather than at the server.'),
        choose('Enterprise', 'Why does a WPA2-Enterprise phone need more than a password?',
          ['It also has to validate the server certificate',
            'It needs a static address',
            'It needs the SSID hidden',
            'It needs a VPN profile'],
          [0],
          'The password proves the user to the server, and the certificate proves the server to the phone, and one without the other is only half of the authentication.'),
        number('Layers', 'How many of the two checks have to pass for a name to resolve?', 2,
          'The query has to reach a resolver and the reply has to come back.')
      ]
    }
  ],

  linux: [
    {
      title: 'Read the logs and find the service that broke',
      brief: 'A server is slow and the operations team wants to know which service is using the memory. They can look at the running processes, at what is listening on the ports, and at the service logs. One service started at 02:00 and has been restarting ever since.',
      tasks: [
        number('Processes', 'How many of the listed commands show the memory used by each process?', 1,
          'Only the one that lists the processes with their memory shows it, and the port and the log commands do not.'),
        choose('Restarting', 'Which command shows that a service is being restarted?',
          ['systemctl status the service',
            'ls /var/log',
            'df -h',
            'ss -tulpn'],
          [0],
          'The status output says how long the unit has been running and how many times it has been restarted, and a service that restarts every few seconds shows a very short uptime.'),
        choose('Memory', 'Which command shows the memory used by each process, largest first?',
          ['ps aux sorted by memory',
            'ls -l /proc',
            'du -sh /var/log',
            'free -h'],
          [0],
          'free shows the system total, and du shows the space on disk, and neither of them says which process is holding the memory.'),
        choose('Journal', 'Which command follows one service log live?',
          ['journalctl -u the service -f',
            'journalctl --since today',
            'tail -f /var/log/messages',
            'cat /var/log/syslog'],
          [0],
          'The unit filter picks the service out of everything the journal holds, and the follow flag keeps the output open.'),
        number('Service', 'How many services are named in the brief?', 1,
          'Only one service is named, and it is the one that restarted.')
      ]
    },
    {
      title: 'Script it so it runs the same every time',
      brief: 'A deployment script copies a release into place, switches a symlink and reloads a service. It has to stop at the first failure, refuse to run with an unset variable, and fail if any command in a pipeline fails.',
      tasks: [
        number('Options', 'How many of the three settings has the script need?', 3,
          'The three are the stop-on-error, the unset-variable and the pipefail settings.'),
        choose('Options', 'Which line sets all three at once?',
          ['set -euo pipefail',
            'set -x',
            'set -v',
            'set +e'],
          [0],
          'The three letters are the three settings, and a failure anywhere in a pipeline then fails the whole line.'),
        choose('Idempotency', 'What makes the deployment safe to run twice?',
          ['Each step checks whether it has already been done and does nothing if so',
            'The script exits at the end',
            'The symlink is deleted first',
            'The script takes a lock for a fixed time'],
          [0],
          'A deployment that fails halfway and is then re-run has to converge on the same result, which is what checking the state before each step buys.'),
        choose('Symlink', 'Why switch a symlink rather than copying over the live directory?',
          ['The switch is one atomic rename',
            'It is faster to copy',
            'It uses less disk',
            'It keeps the old files'],
          [0],
          'A rename is atomic, so a request arriving during the switch sees either the old release or the new one, and never a half-copied directory.'),
        number('Steps', 'How many steps does the deployment describe?', 3,
          'Copy, switch and reload are the three steps.')
      ]
    }
  ],

  cloudflare: [
    {
      title: 'Keep the edge fast and the bill predictable',
      brief: 'A site on the free plan serves 95,000 requests a day and peaks at 3,000 a minute for five minutes at the start of each hour. The pages are static and the images are large. The team wants the images to stop costing money and the pages to stay fast.',
      tasks: [
        number('Quota', 'How many requests a day are left in the free quota?', 5000,
          'A hundred thousand requests a day against ninety-five thousand leaves five thousand.'),
        number('Peak', 'How many requests does the five minute peak represent?', 15000,
          'Three thousand a minute for five minutes is fifteen thousand requests.'),
        choose('Images', 'Which change cuts the image cost?',
          ['Serve them through the image resizing and caching options',
            'Move them into a Worker',
            'Store them in D1',
            'Base64 them into the HTML'],
          [0],
          'The edge resizes and caches them, so the origin sends each size once rather than serving the full-size file on every request.'),
        choose('Cost', 'What does the request quota count?',
          ['The requests the edge handles',
            'The requests the origin handles',
            'The files stored',
            'The Worker invocations'],
          [0],
          'The quota is on the requests that reach the edge, which is why the static assets are served through the CDN rather than through a Worker function.'),
        number('Files', 'How many files does the image resizing option add to a request for one image?', 1,
          'One resized variant is cached and served, rather than the original being fetched from the origin every time.')
      ]
    },
    {
      title: 'Bind the state to the right product',
      brief: 'A Worker needs three things: a setting that is read on every request and changed once a month, a list of uploads that is written once and read many times over months, and a per-user counter that has to be exactly right.',
      tasks: [
        number('Bindings', 'How many of the three needs are met by a different product?', 3,
          'Each need is met by a different one, and none of them is served well by another.'),
        choose('Counter', 'Which product holds a counter that has to be exactly right?',
          ['A Durable Object',
            'Workers KV',
            'R2',
            'The Cache API'],
          [0],
          'A Durable Object gives one object a single-threaded turn, so a read followed by a write cannot interleave with another request.'),
        choose('Setting', 'Which product holds a setting read on every request and changed once a month?',
          ['Workers KV',
            'A Durable Object',
            'D1',
            'R2'],
          [0],
          'KV is built for the shape of a value read far more often than written, and a change that takes a minute to reach the edge is fine for a monthly setting.'),
        choose('Uploads', 'Which product holds the upload files?',
          ['R2',
            'D1',
            'KV',
            'A Durable Object'],
          [0],
          'R2 is object storage, and the metadata about the uploads can live in D1 while the bytes live in R2.'),
        number('Products', 'How many Cloudflare storage products does the brief use?', 3,
          'KV, R2 and the Durable Object are the three.')
      ]
    }
  ]
};

/**
 * A string that can be written into a JavaScript source file.
 */
function quote(value) {
  return `'${String(value).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
}

/**
 * Write the cases as a module the papers file can merge.
 */
function render() {
  const lines = [];

  lines.push('// The deeper case studies, written for the courses that grew.');
  lines.push('//');
  lines.push('// Each paper in cases.js holds the case studies that were written');
  lines.push('// when the track was small. These are the ones that cover the');
  lines.push('// chapters the courses grew into, and the papers file merges');
  lines.push('// them in.');
  lines.push('export const extraCases = {');

  for (const [key, cases] of Object.entries(EXTRA)) {
    lines.push(` ${key}: [`);
    for (const entry of cases) {
      lines.push(`  {title:${quote(entry.title)},brief:${quote(entry.brief)},tasks:[`);
      for (const task of entry.tasks) {
        if (task.options) {
          const options = task.options.map(quote).join(',');
          const correct = Array.isArray(task.correct) ? task.correct.join(',') : String(task.correct);
          lines.push(
            `   {skill:${quote(task.skill)},prompt:${quote(task.prompt)},options:[${options}],correct:[${correct}],why:${quote(task.why)}},`
          );
        } else {
          lines.push(
            `   {skill:${quote(task.skill)},prompt:${quote(task.prompt)},answer:${task.answer},why:${quote(task.why)}},`
          );
        }
      }
      lines.push('  ]},');
    }
    lines.push(' ],');
  }

  lines.push('};');
  lines.push('');

  return lines.join('\n');
}

const target = path.join(docs, 'exams', 'cases-extra.js');
const body = render();

if (!process.argv.includes('--dry')) {
  fs.writeFileSync(target, body, 'utf8');
}

const count = Object.values(EXTRA).reduce((total, cases) => total + cases.length, 0);
console.log(`${process.argv.includes('--dry') ? 'would write' : 'wrote'} ${count} case studies to docs/exams/cases-extra.js`);
