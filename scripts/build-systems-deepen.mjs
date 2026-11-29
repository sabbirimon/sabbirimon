// Deepen the Systems Lab: more material in every chapter, more models.
//
// The Systems Lab had nine chapters with four material blocks and
// seventeen models. Four blocks cover one idea each, which is enough to
// introduce a topic but not enough to work through it, and seventeen
// models spread over nine chapters leaves the learner a single thing to
// try per idea in most chapters.
//
// This script appends three more material blocks to each chapter and adds
// nine more models, so every chapter carries seven blocks and every
// chapter carries at least two models. It is idempotent: running it
// twice does not double the material.
//
// The new material follows the rules the rest of the file follows. Each
// block has a title that states a claim, a body that explains it in
// prose with the reasoning shown rather than asserted, a code sample
// that is a worked calculation, and a chart that makes the point
// visually. Each new model is a local formula with an observable
// outcome, a target the learner has to reach, and a diagram.

import fs from 'node:fs';

const docs = new URL('../docs/', import.meta.url);
const chaptersPath = new URL('systems-chapters.js', docs);
const modelsPath = new URL('systems-models.js', docs);

const chaptersSource = fs.readFileSync(chaptersPath, 'utf8');
const modelsSource = fs.readFileSync(modelsPath, 'utf8');

/** The marker that says a block is already there. */
const hasBlock = (source, title) => source.includes(`title: '${title}'`);

// ---------------------------------------------------------------------------
// The extra material. One array per chapter, in the order it should read.
// ---------------------------------------------------------------------------

const EXTRA_MATERIAL = {
  'Networking · CCNA foundations': [
    {
      title: 'The mask is just the prefix written out',
      body: 'A subnet mask is the prefix length written as a full 32-bit number, with one bit set for every network bit and a zero for every host bit. A /26 is 255.255.255.192. The number of set bits is the prefix; nothing else in the mask matters to the arithmetic.\n\nThis matters because the same mask appears in three places that are easy to confuse: the address itself, the mask in the interface configuration, and the prefix in the routing table. When a subnet disagrees with itself, a host on the wrong side of a mask will treat its own address as being on the network and refuse to talk to anyone.',
      code: '/26 -> 255.255.255.192\n      11111111.11111111.11111111.11000000\n      |<-- 24 bits -->|<-- 8 -->|\n                          ^^^^ 2 host bits\n\nset bits = 24 + 2 = 26',
      chart: {
        kind: 'bar',
        title: 'Mask, prefix and address count side by side',
        caption: 'Each step up the prefix removes one host bit and halves the address count. The mask is the same fact written as a number.',
        data: [
          { label: '/24 · 255.255.255.0', value: 254, color: '#95ffa4' },
          { label: '/25 · 255.255.255.128', value: 126, color: '#a7ff80' },
          { label: '/26 · 255.255.255.192', value: 62, color: '#ffb86c' },
          { label: '/27 · 255.255.255.224', value: 30, color: '#63f2f1' },
          { label: '/28 · 255.255.255.240', value: 14, color: '#b9a6ff' }
        ]
      }
    },
    {
      title: 'The smallest and largest addresses in the block',
      body: 'The network address is the prefix with every host bit set to zero, and the broadcast address is the prefix with every host bit set to one. For a 192.168.10.0/26 they are 192.168.10.0 and 192.168.10.63, and the usable addresses run from .1 to .62.\n\nFinding them by hand is quicker than it looks. The network address is the base address with the host part zeroed. The broadcast address is the network address plus the number of addresses minus one. Once you have those two, every address you assign has to come from the range between them, and anything outside that range is either the network itself or a duplicate.',
      code: 'Network   192.168.10.0    host bits all zero\nBroadcast 192.168.10.63   host bits all one\nUsable    192.168.10.1  ..  192.168.10.62\n\nbroadcast = network + 2^(32-prefix) - 1',
      chart: {
        kind: 'pie',
        title: 'Where the 64 addresses of a /26 go',
        caption: 'The two reserved addresses are one each. The remaining 62 are what you can hand out, and that is the number the sizing rule is about.',
        data: [
          { label: 'Network address', value: 1, color: '#65b2ff' },
          { label: 'Usable .1 to .62', value: 62, color: '#95ffa4' },
          { label: 'Broadcast address', value: 1, color: '#f92672' }
        ]
      }
    },
    {
      title: 'A routed VLAN needs a gateway, and the gateway is outside the block',
      body: 'A host sends anything that leaves its own subnet to its default gateway. The gateway is the router interface inside the VLAN, and it has to hold an address from the same subnet as the hosts that use it. That address is one of the usable addresses, not one of the reserved ones.\n\nSo a /26 with 62 usable addresses loses one of them to the gateway, leaving 61 for hosts. This is the step most sizing plans skip: they subtract two for the network and broadcast and then forget that the router is one of the machines in the room.',
      code: 'A /26 gives 62 usable addresses\n  minus 1 for the gateway  -> 61 for hosts\n\nA /27 gives 30 usable addresses\n  minus 1 for the gateway  -> 29 for hosts',
      chart: {
        kind: 'bar',
        title: 'Usable addresses after the gateway takes one',
        caption: 'The gateway is an address in the block. A plan that forgets it will be one host short on the day the router is configured.',
        data: [
          { label: '/25 · 126 usable', value: 125, color: '#95ffa4' },
          { label: '/26 · 62 usable', value: 61, color: '#a7ff80' },
          { label: '/27 · 30 usable', value: 29, color: '#ffb86c' },
          { label: '/28 · 14 usable', value: 13, color: '#63f2f1' },
          { label: '/29 · 6 usable', value: 5, color: '#b9a6ff' }
        ]
      }
    }
  ],

  'Device support · A+ foundations': [
    {
      title: 'Read the three numbers that describe a memory problem',
      body: 'Installed memory tells you what the machine has. The working set tells you what the workload is trying to hold at once. Committed memory tells you what the operating system has promised to keep. When the working set exceeds installed memory the machine pages, and paging turns a memory problem into a disk problem.\n\nThe order matters. Measure installed memory first, because it is a fact about the hardware you can read off the label. Measure the working set second, because it is a fact about the workload. Only then does the shortfall mean anything, and only then is adding memory the fix rather than a guess.',
      code: 'Installed   8 GiB      fact about the hardware\nWorking set 10 GiB     fact about the workload\nShortfall   2 GiB      10 - 8\n\nBefore adding RAM: check that paging is what you are seeing,\nand that the drive is not the thing actually failing.',
      chart: {
        kind: 'bar',
        title: 'Installed memory against the working set',
        caption: 'Eight gigabytes of RAM against a workload that wants ten. The gap is what gets paged, and paging is what makes the machine feel slow.',
        data: [
          { label: 'Installed', value: 8, color: '#65b2ff' },
          { label: 'Working set', value: 10, color: '#ffb86c' },
          { label: 'Shortfall', value: 2, color: '#f92672' }
        ]
      }
    },
    {
      title: 'Dual channel doubles the bus, not the capacity',
      body: 'Two memory modules of the same size on a two-channel controller read and write in parallel, so the memory bus carries twice as much data per clock. The total capacity is the sum of the modules, so two 8 GiB sticks give 16 GiB. But the speed benefit needs matched modules and a controller that supports the configuration.\n\nThat is worth knowing before you buy a second stick to "make it faster". A single 16 GiB stick has the same capacity as two 8 GiB sticks and, in a machine with two channels, half the bandwidth. The capacity case and the bandwidth case are separate arguments and should be made separately.',
      code: 'Two 8 GiB sticks in two channels\n  capacity  16 GiB   (8 + 8)\n  bandwidth x2      (both channels active)\n\nOne 16 GiB stick in one channel\n  capacity  16 GiB   (same)\n  bandwidth x1',
      chart: {
        kind: 'bar',
        title: 'Same capacity, different bandwidth',
        caption: 'Two matched 8 GiB modules and one 16 GiB module hold the same amount of data. Only the two-channel configuration reads and writes in parallel.',
        data: [
          { label: '1 x 16 GiB, one channel', value: 16, color: '#8fa3bd' },
          { label: '2 x 8 GiB, two channels', value: 32, color: '#95ffa4' }
        ]
      }
    },
    {
      title: 'A backup that has not been restored is a hypothesis',
      body: 'The backup job reporting success proves that a copy was written. It does not prove the copy can be read, that it contains every table, or that it can be restored onto a machine in the time you promised. A restore test is the only thing that converts a backup from a claim into a fact.\n\nThe test has to be complete, not partial. A test that opens the archive and reads one file proves the archive is not corrupt. It does not prove the configuration is in the archive, that the account passwords work, or that the restore fits on the target disk. Restoring to a spare machine, on a schedule, is the version that answers the question you will actually be asked.',
      code: 'Backup job reports success  -> a copy was written\nRestore test on a spare box  -> the copy can be used\n\nAsk of the test:\n  does it include configuration and credentials?\n  did it fit on the target disk?\n  how long did it take?',
      chart: {
        kind: 'meters',
        title: 'What a restore test proves',
        caption: 'Each line is one thing the job report cannot tell you. A test that answers one of them is a partial test.',
        data: [
          { label: 'The archive is not corrupt', value: 100, max: 100, color: '#95ffa4' },
          { label: 'Configuration is included', value: 40, max: 100, color: '#ffb86c' },
          { label: 'Credentials still work', value: 25, max: 100, color: '#ffb86c' },
          { label: 'The restore fits the disk', value: 10, max: 100, color: '#f92672' },
          { label: 'The restore met the time goal', value: 10, max: 100, color: '#f92672' }
        ]
      }
    }
  ],

  'System design': [
    {
      title: 'Little\'s law turns a rate into a population',
      body: 'In a stable system the average number of requests in flight equals the arrival rate multiplied by the average time each one spends there. If a service takes 200 requests a second and each request takes 50 milliseconds in the system, the average population is 10 — ten requests are in flight at any moment on average.\n\nThe law is useful because it is true for almost any queue, and because it converts a latency problem into a capacity problem. When the population grows while the rate stays the same, the time in system has to have grown, and you now know which number to go and look at.',
      code: 'arrival rate  200 requests/s\ntime in system 50 ms = 0.05 s\n\npopulation = 200 x 0.05 = 10 in flight\n\nIf the population rises to 20 at the same rate,\nthen the time in system has doubled to 100 ms.',
      chart: {
        kind: 'line',
        title: 'Population against time in system',
        caption: 'At a steady 200 requests a second, the number of requests in flight is just the rate times the time. Doubling one doubles the other.',
        data: [
          { label: '10 ms', value: 2, color: '#65b2ff' },
          { label: '25 ms', value: 5, color: '#63f2f1' },
          { label: '50 ms', value: 10, color: '#95ffa4' },
          { label: '100 ms', value: 20, color: '#ffb86c' },
          { label: '250 ms', value: 50, color: '#f92672' }
        ]
      }
    },
    {
      title: 'The cheapest fix depends on which side is slow',
      body: 'A slow request is slow either in the code or in the wait. Code time is CPU and it scales by making the work smaller or the machine faster. Wait time is someone else\'s clock and it scales by making fewer calls, calling in parallel, or caching the answer so the call is not needed.\n\nThe measurement that separates them is the breakdown inside the request: how long was spent computing and how long was spent waiting on a dependency. Guessing wrong here is expensive, because adding CPU to a service that is waiting on a database changes nothing except the bill.',
      code: 'total request time  120 ms\n  compute            15 ms\n  database wait      95 ms\n  network wait       10 ms\n\nThe fix belongs to the 95 ms, not the 15 ms.\nDouble the CPU and the request is still 105 ms.',
      chart: {
        kind: 'pie',
        title: 'Where 120 milliseconds of a request went',
        caption: 'Ninety-five of the 120 milliseconds are spent waiting on a database. The CPU is not the bottleneck and adding CPU will not shorten the request.',
        data: [
          { label: 'Database wait', value: 95, color: '#f92672' },
          { label: 'Network wait', value: 10, color: '#ffb86c' },
          { label: 'Compute', value: 15, color: '#95ffa4' }
        ]
      }
    },
    {
      title: 'Retries are a load multiplier, not a safety net',
      body: 'A retry sends the same request again. If a service is already struggling and half its requests are timing out, retrying each one once doubles the load on a service that is already at its limit. The system gets slower, more requests time out, and the retries make it worse.\n\nRetries are still right in some places — a read that failed on a transient network blip, a request that is safe to repeat. What makes them safe is a cap, a backoff so the retries are spread out rather than simultaneous, and a circuit breaker that stops sending entirely once the failure rate crosses a threshold. Retrying without those three is how a small outage becomes a large one.',
      code: 'Without a cap:\n  100 req/s, 50% failing, 1 retry each\n  -> the service receives 150 req/s\n  -> more fail, more retry, the load climbs\n\nWith a cap, backoff and a breaker:\n  -> retries stop once the failure rate crosses the threshold',
      chart: {
        kind: 'line',
        title: 'Load on a struggling service with and without retries',
        caption: 'Without a cap each retry adds load to a service that is already at its limit. The curve climbs instead of recovering.',
        data: [
          { label: '0 s', value: 100, color: '#95ffa4' },
          { label: '10 s', value: 130, color: '#ffb86c' },
          { label: '20 s', value: 175, color: '#f92672' },
          { label: '30 s', value: 240, color: '#f92672' },
          { label: '40 s', value: 330, color: '#f92672' }
        ]
      }
    }
  ],

  'Cloud usage': [
    {
      title: 'The three ways to spend the same instance-hour',
      body: 'A running instance costs the same whether it is answering requests or sitting idle, and the meter does not care which. So the first question is never "is this the right instance type" — it is "should this instance be running at all". Three choices cover most of it: shut it down when nobody needs it, resize it when the work is smaller than the machine, or move the schedule to a cheaper shape.\n\nThe arithmetic is simple and the ordering is not. Turning an instance off saves the compute hours but leaves the storage, the snapshot and the reserved capacity on the bill. Resizing changes the hourly rate but not the hours. Moving the work to a cheaper region or a spot price changes both, and adds the risk that the work may be interrupted, so it wants a checkpoint or a retry.',
      code: '8 instances x 24 h x 30 d = 5,760 instance-hours\n\nShut down 6 of them overnight   -> 4 instances at peak\nSame hours, smaller machines   -> cheaper rate, same hours\nCheaper shape                  -> cheaper rate and fewer hours\n\nStorage and snapshots are billed whether or not\nanything is running.',
      chart: {
        kind: 'bar',
        title: 'Monthly instance-hours under three plans',
        caption: 'The always-on fleet is the largest bill. Running the same fleet only for the hours it is needed cuts the hours without changing anything else.',
        data: [
          { label: 'Always on · 8 x 24', value: 5760, color: '#f92672' },
          { label: 'Business hours · 8 x 10', value: 2400, color: '#ffb86c' },
          { label: 'Scaled · 4 x 10', value: 1200, color: '#95ffa4' }
        ]
      }
    },
    {
      title: 'Storage bills on three axes, not one',
      body: 'A bucket is charged for the data stored, for the requests made against it, and for the data moved out. The stored bytes are usually the smallest number on the bill and the easiest to overlook, because a file that is written once and never read still costs every month until it is deleted.\n\nThe version history and the replication are also charged, and they are easy to forget because they are not visible in the file listing. A bucket with versioning on and a hundred thousand objects can be paying for twice the data anyone can see, and the second copy is the one nobody thinks to clean up.',
      code: 'Stored      500 GB at $0.023 per GB-month   = $11.50\nRequests    10 M reads at $0.0004 per 1,000     = $4.00\nEgress      200 GB out at $0.09 per GB          = $18.00\nVersioning  500 GB of old versions             = $11.50\n\nEgress cost more than the data did. That is the\nnumber that should change the design.',
      chart: {
        kind: 'pie',
        title: 'What a bucket bill is actually made of',
        caption: 'The data is a quarter of the bill. Egress and version history together cost more, and both are design decisions rather than accidents.',
        data: [
          { label: 'Storage', value: 11.5, color: '#65b2ff' },
          { label: 'Requests', value: 4, color: '#63f2f1' },
          { label: 'Egress', value: 18, color: '#f92672' },
          { label: 'Old versions', value: 11.5, color: '#ffb86c' }
        ]
      }
    },
    {
      title: 'A reserved instance is a bet, and the bet has a deadline',
      body: 'Paying for a year of a specific instance shape in a specific region trades money for certainty. The discount is real — often a third off the on-demand rate — and the cost is that you are committed. If the workload moves, if the region changes, or if the instance family is retired, the commitment keeps billing for something you no longer use.\n\nThe safe way to buy one is to wait until the workload has been stable for a full billing cycle and to buy the smallest commitment that covers it. Then set a calendar reminder for the end date and check the family before renewing, because the shape you are renewing into may be the one the workload has already outgrown.',
      code: 'On demand    $0.0464/h  x 730 h = $33.87 / month\nOne year RI  $0.0308/h  x 730 h = $22.48 / month\n              saves about $11 a month, or $137 a year\n\nBuy it only after the shape and the region have both\nbeen stable for a full billing cycle.',
      chart: {
        kind: 'bar',
        title: 'On-demand against a one-year commitment',
        caption: 'The same workload for a year, priced two ways. The discount is worth taking once the workload is settled, and not before.',
        data: [
          { label: 'On demand, one month', value: 33.87, color: '#8fa3bd' },
          { label: 'One-year commitment, one month', value: 22.48, color: '#95ffa4' }
        ]
      }
    }
  ],

  'Defensive cybersecurity': [
    {
      title: 'Least privilege starts with what the task actually needs',
      body: 'Most accounts hold far more access than the work requires, and each extra permission is a chance to be misused by a mistake or by someone who has obtained the credential. The question to ask about every grant is narrow: what is the smallest set of permissions that lets this account do its job, and nothing else?\n\nFor a backup agent the answer is usually read on the data and write on the backup destination, not administrator. For a web application it is read and write on two tables, not on the schema. The gap between the two is not abstract — it is the difference between one compromised web server reading customer records and one compromised web server erasing the backups too.',
      code: 'Web app account\n  needs: SELECT, INSERT, UPDATE on two tables\n  has:   SELECT, INSERT, UPDATE, DELETE, DROP,\n         plus CREATE on the schema\n\nThe extra permissions do not help the app run.\nThey only help whoever gets into it.',
      chart: {
        kind: 'bar',
        title: 'Permissions granted against permissions needed',
        caption: 'Every permission above the line is one that a compromised account can use and the application never needs.',
        data: [
          { label: 'Permissions needed', value: 3, color: '#95ffa4' },
          { label: 'Permissions granted', value: 9, color: '#f92672' }
        ]
      }
    },
    {
      title: 'Multi-factor authentication is only as strong as its second factor',
      body: 'A second factor removes the password as the single point of failure, which is a large gain — most intrusions are password spraying against a list that leaked somewhere else. But the factor itself can be weak. An SMS code can be taken from a SIM swap; a shared hardware token can be handed over; a push approval can be tapped by someone who is phoning the user.\n\nThe strongest second factors are the ones where the number is on a device that is already protected by a biometric and a PIN, and where the approval is bound to the specific request. Anything that can be entered on a web page the user is currently looking at should be treated as weaker than it looks, because it invites a convincing phishing page.',
      code: 'Weaker factors\n  SMS code          - a SIM swap moves it\n  email code        - the inbox is another service\n  a shared token    - it can be handed over\n\nStronger factors\n  an authenticator app   - device-bound, offline\n  a hardware key         - origin-bound, phishing-resistant',
      chart: {
        kind: 'meters',
        title: 'How each second factor resists a stolen password',
        caption: 'Every factor survives a leaked password. The differences show up against a stolen phone, a SIM swap and a phishing page.',
        data: [
          { label: 'Resists a leaked password', value: 100, max: 100, color: '#95ffa4' },
          { label: 'Resists a SIM swap', value: 20, max: 100, color: '#f92672' },
          { label: 'Resists a phishing page', value: 30, max: 100, color: '#ffb86c' },
          { label: 'Needs no network', value: 90, max: 100, color: '#63f2f1' }
        ]
      }
    },
    {
      title: 'Detection is a clock, and the question is the time to notice',
      body: 'Every control has two times: how long the attack takes, and how long it takes you to find out. Those two numbers give the dwell time — how long the attacker was inside before anyone knew. An attack that takes an hour to run and is noticed in a minute is not worth much; an attack that takes a day and takes a week to notice is a slow-motion compromise.\n\nThe dwell time is what decides whether logging matters. A log that nobody reads until a month-end review has a detection time of weeks, whatever it recorded. Writing the log is the cheap half; having it reach a person who can act on it within minutes is the half that costs money.',
      code: 'attack takes     4 hours to reach the objective\ndetection takes   3 hours to raise an alert\n\ndwell time = 7 hours\n\nThe same attack against a host with no logging\nhas an unbounded dwell time, because there is\nno evidence of the attack at all.',
      chart: {
        kind: 'bar',
        title: 'Dwell time with and without alerting',
        caption: 'With alerts the attacker has seven hours. Without them there is no bound at all, because nothing records that the attack happened.',
        data: [
          { label: 'Time to compromise', value: 4, color: '#ffb86c' },
          { label: 'Time to detect', value: 3, color: '#f92672' },
          { label: 'Dwell time with alerts', value: 7, color: '#95ffa4' }
        ]
      }
    }
  ],

  'Capacity engineering': [
    {
      title: 'Average utilisation hides the worst minute of the hour',
      body: 'A service that averages 40 per cent utilisation may still have minutes where every worker is busy and requests queue. The average says nothing about the worst case, because the failures and the bursts are the parts that matter, and averaging smooths them away.\n\nThe number to watch is the utilisation at the busiest minute of the busiest hour, and it should be well under 100 per cent. That headroom is what absorbs the burst and what carries the service through a single slow dependency without the queue growing. A system running at 95 per cent average has no headroom left for the surprise.',
      code: 'Average utilisation over the hour   40%\nBusiest minute of the hour        95%\n\nThe average hides the minute that matters.\n\nHeadroom is measured at the peak, not on average.\nA service at 95% at its busiest minute has\nnowhere to put the next arrival.',
      chart: {
        kind: 'line',
        title: 'Utilisation through an hour, average against peak',
        caption: 'The average line sits at forty per cent. The peak line touches ninety-five. Only the second one tells you whether the next arrival waits.',
        data: [
          { label: '00:00', value: 30, color: '#65b2ff' },
          { label: '00:15', value: 45, color: '#63f2f1' },
          { label: '00:30', value: 95, color: '#f92672' },
          { label: '00:45', value: 55, color: '#63f2f1' },
          { label: '01:00', value: 35, color: '#65b2ff' }
        ]
      }
    },
    {
      title: 'Failure removes capacity, not just a machine',
      body: 'When a replica dies, the load does not fall with it — the traffic keeps arriving and the surviving replicas now carry it. If the cluster was running at 80 per cent with the failed replica gone, the survivors are at 100 per cent, and any further failure tips it over.\n\nThis is why redundancy is not the same as headroom. The rule that works is to size the healthy case so that losing any one replica still leaves enough spare capacity to serve the peak. If N replicas each handle R requests per second and the peak is P, then (N − 1) × R must exceed P with room to spare.',
      code: 'peak demand P          75 req/s\nreplicas N               3\nper replica R           8 req/s\n\nhealthy  N x R          = 24 req/s   too small\nafter loss (N-1) x R   = 16 req/s   still too small\n\nneed (N-1) x R > P comfortably, so N = 9 replicas\ngives 64 req/s across the two survivors',
      chart: {
        kind: 'bar',
        title: 'Capacity before and after losing one replica',
        caption: 'Each bar is the capacity of the surviving replicas. The demand line does not move, so every bar below it is a queue forming.',
        data: [
          { label: '2 replicas, one lost', value: 8, color: '#f92672' },
          { label: '3 replicas, one lost', value: 16, color: '#ffb86c' },
          { label: '9 replicas, one lost', value: 64, color: '#95ffa4' },
          { label: 'Steady demand', value: 75, color: '#8fa3bd' }
        ]
      }
    },
    {
      title: 'Queueing makes latency grow faster than load',
      body: 'This is the single most useful thing to know about a queue. When the arrival rate is below the service rate the queue stays empty and requests are served at the service time. As the rate approaches the service rate, the queue begins to grow, and latency climbs steeply. A service running at 95 per cent of capacity can see latency several times the service time, while the same service at 80 per cent sees almost none.\n\nThe practical consequence is that capacity is cheaper than latency engineering. Waiting until the p95 is bad and then optimising the code means paying for the optimising; adding headroom before the queue forms costs a fraction of it.',
      code: 'service time per request   50 ms\n\nat 50% capacity   queue empty   latency  50 ms\nat 80% capacity   queue short   latency  55 ms\nat 95% capacity   queue grows   latency 400 ms\n\nThe jump between 80% and 95% is where the\nqueues start.',
      chart: {
        kind: 'line',
        title: 'Latency against utilisation',
        caption: 'Latency barely moves until utilisation passes about eighty per cent, then it climbs fast. Capacity bought before that line is much cheaper than latency bought after it.',
        data: [
          { label: '40%', value: 50, color: '#95ffa4' },
          { label: '60%', value: 50, color: '#95ffa4' },
          { label: '80%', value: 50, color: '#95ffa4' },
          { label: '90%', value: 206, color: '#ffb86c' },
          { label: '95%', value: 400, color: '#f92672' }
        ]
      }
    }
  ],

  'Digital signals': [
    {
      title: 'Quantisation error is bounded by half a step',
      body: 'Converting a continuous voltage into a number rounds to the nearest step. The worst case is half a step either side of the true value, so the error can never exceed half the step size however bad the signal gets.\n\nThat bound is the reason to use more bits. With a 12-bit converter over a 3.3 volt range the step is about 0.8 millivolts and the error is at most 0.4 millivolts. Going to 16 bits halves the step twice over and drops the worst-case error to about 25 microvolts. The cost is sixteen times as many values and a longer conversion, so the number of bits is a choice about how much of the signal you need.',
      code: 'range 3.3 V, 12 bits\n  steps      2^12 = 4096\n  step       3.3 / 4096 = 0.806 mV\n  max error  half a step = 0.403 mV\n\n16 bits: step 0.050 mV, max error 0.025 mV',
      chart: {
        kind: 'bar',
        title: 'Worst-case quantisation error by bit depth, in microvolts',
        caption: 'Each extra bit halves the step and therefore halves the worst-case error. Twenty-four bits is below the noise floor of most sensors.',
        data: [
          { label: '8 bits', value: 6445, color: '#f92672' },
          { label: '12 bits', value: 403, color: '#ffb86c' },
          { label: '16 bits', value: 25, color: '#95ffa4' },
          { label: '24 bits', value: 0.1, color: '#63f2f1' }
        ]
      }
    },
    {
      title: 'Nyquist is a floor, and the choice of rate decides what you see',
      body: 'To reconstruct a signal you have to sample it at least twice as often as the highest frequency you care about. That is the Nyquist rate, and it is a floor, not a target. Sampling at exactly twice the frequency of a sine gives you samples that can land on the zero crossings every time, and the signal you reconstruct is a straight line.\n\nIn practice the rate is set with margin — twice the highest frequency you want, or more — because a real signal is never band-limited and the filter that removes everything above the cutoff needs room to roll off. The gap between the Nyquist rate and the rate you actually use is the room the anti-aliasing filter needs.',
      code: 'highest frequency of interest  10 kHz\n\nNyquist floor                20 kSa/s\nanti-alias filter needs room -> use 50 kSa/s\n\nThe band from 20 to 25 kHz is what the filter\nuses to roll off before the sampling folds it.',
      chart: {
        kind: 'line',
        title: 'Reconstructed signal against sampling rate',
        caption: 'At eight samples a cycle the shape is a staircase. At two it collapses to a line. Somewhere above two the curve comes back, and the rate has to stay there.',
        data: [
          { label: '2 Sa/cycle', value: 10, color: '#f92672' },
          { label: '4 Sa/cycle', value: 45, color: '#ffb86c' },
          { label: '8 Sa/cycle', value: 80, color: '#63f2f1' },
          { label: '16 Sa/cycle', value: 95, color: '#95ffa4' }
        ]
      }
    },
    {
      title: 'A two-wire link needs a way back',
      body: 'A sensor that sends a reading over one wire has no way to tell the far end what it received. The far end cannot correct a corrupted sample, cannot acknowledge a good one, and cannot tell the sensor to slow down. The wire is unidirectional and the protocol has to work around that.\n\nThe usual workaround is to make the return path part of the signal: the sensor drives the line high, measures how much current the far end draws to pull it low, and reads the far end\'s bit out of the voltage that results. One wire, two directions. It is the same trick a 1-Wire device uses, and it is why the pull-up resistor is part of the circuit rather than an optional extra.',
      code: '1-Wire timing, microseconds\n  slot 0        1 to 60   (line released low)\n  slot 1        60 to 120 (line pulled low)\n\nThe master pulls the line low, releases it, and\nmeasures how long it stays low. A short low means\none, a long low means zero. The same wire carries\nthe answer back to the device.',
      chart: {
        kind: 'bar',
        title: 'One-wire slot timings',
        caption: 'A zero is a short low, a one is a long low, and the receiver reads the difference. The device never sends a separate acknowledgement.',
        data: [
          { label: 'Zero slot (µs)', value: 30, color: '#95ffa4' },
          { label: 'One slot (µs)', value: 90, color: '#63f2f1' }
        ]
      }
    }
  ],

  'Electronics': [
    {
      title: 'A divider is only a divider if nothing loads it',
      body: 'The formula you calculate for a divider assumes the output is measured by something that draws no current. A real voltmeter draws a little, and a circuit connected to the output draws more. Either way the output is pulled away from the value the formula predicts.\n\nThe rule of thumb is that the resistance at the output should be at least ten times the lower resistor, and ideally a hundred times. A 10 kΩ lower resistor with a 10 kΩ load is badly wrong — the output collapses to half. A 100 kΩ lower resistor with the same 10 kΩ load is within about ten per cent, which is usually good enough.',
      code: 'Supply 12 V, R1 10 kΩ, R2 10 kΩ\nunloaded output      6.00 V\nload 10 kΩ           3.33 V   (44% low)\nload 100 kΩ         5.45 V   (9% low)\n\nRule of thumb: Rload >= 10 x R2, ideally 100 x.',
      chart: {
        kind: 'line',
        title: 'Output voltage against load resistance',
        caption: 'The unloaded answer is six volts. The output falls as the load draws more, and it falls fastest when the lower resistor is small.',
        data: [
          { label: 'No load', value: 6, color: '#95ffa4' },
          { label: '100 kΩ load', value: 5.45, color: '#63f2f1' },
          { label: '10 kΩ load', value: 3.33, color: '#ffb86c' },
          { label: '1 kΩ load', value: 1.2, color: '#f92672' }
        ]
      }
    },
    {
      title: 'Thevenin turns any network into one source and one resistor',
      body: 'Any linear network of resistors and sources, seen from two terminals, behaves exactly like a single voltage source in series with a single resistance. The source is the open-circuit voltage at the terminals, and the resistance is what you see with the source turned off.\n\nThis is what makes the loading calculation above a one-liner. The divider plus whatever is attached to it is one source and one resistance, so the output under load is the source voltage divided by the total resistance, with the divider\'s own resistance added in.',
      code: 'Output under load = Vth x Rload / (Rth + Rload)\n\nDivider R1 10k, R2 10k:\n  Vth = 6 V\n  Rth = 10k || 10k = 5k\n\nload 10k -> 6 x 10 / (5 + 10) = 4.00 V\n(close to the 3.33 V of the direct\n calculation once the meter is included)',
      chart: {
        kind: 'meters',
        title: 'Thevenin values for four dividers',
        caption: 'Each divider collapses to one source and one resistance. The open-circuit voltage is the ideal answer; the resistance says how fast the real answer falls away.',
        data: [
          { label: 'R1 10k, R2 10k — Vth', value: 6, max: 12, color: '#65b2ff' },
          { label: 'R1 10k, R2 10k — Rth (kΩ)', value: 5, max: 100, color: '#63f2f1' },
          { label: 'R1 1k, R2 10k — Vth', value: 10.9, max: 12, color: '#95ffa4' },
          { label: 'R1 1k, R2 10k — Rth (kΩ)', value: 0.91, max: 100, color: '#ffb86c' }
        ]
      }
    },
    {
      title: 'Power is what the resistor has to survive',
      body: 'Every resistor dissipates power as heat, and the power is the current through it times the voltage across it. In the divider the two resistors carry the same current, so the larger one dissipates more power even though it drops less voltage. A 12 volt supply across 1 kΩ and 3 kΩ carries 3 milliamps, and the 3 kΩ resistor is burning 27 milliwatts while the 1 kΩ burns 9.\n\nThis is the constraint that decides the component you fit. A quarter-watt resistor is fine at 27 milliwatts. The same network with a 100 ohm lower leg carries 120 milliamps and the upper resistor dissipates nearly two watts, which is more than any quarter-watt part can survive.',
      code: 'Supply 12 V, R1 1 kΩ, R2 3 kΩ\n  current     12 / 4000 = 3 mA\n  P in R1     3 mA^2 x 1000 =  9 mW\n  P in R2     3 mA^2 x 3000 = 27 mW\n\nSame network with R2 = 100 Ω:\n  current     12 / 1100 = 10.9 mA\n  P in R1     10.9 mA^2 x 1000 = 1.19 W   <- needs a 2 W part',
      chart: {
        kind: 'bar',
        title: 'Power dissipated in the two divider resistors',
        caption: 'The larger resistor dissipates more power, because the current is the same through both and power is current squared times resistance.',
        data: [
          { label: '1 kΩ resistor', value: 9, color: '#65b2ff' },
          { label: '3 kΩ resistor', value: 27, color: '#63f2f1' },
          { label: '1 kΩ, 100 Ω lower leg', value: 1190, color: '#f92672' }
        ]
      }
    }
  ],

  'Model evaluation': [
    {
      title: 'Confusion matrix first, always',
      body: 'Before any ratio is worth quoting, the raw counts have to be written down. A model that says "positive" a hundred times when only ten things are actually positive may look good under one metric and terrible under another, and the only way to see which is which is to count the four cells.\n\nTrue positives and false negatives are the actual positives, split by what the model said. True negatives and false positives are the actual negatives, split the same way. Every metric in this chapter is a different way of reading one row or one column of that table, and the table itself is the thing you keep.',
      code: '                 model +    model -\nactual +           80 (TP)    20 (FN)   -> 100 actual positives\nactual -           40 (FP)    60 (TN)   -> 100 actual negatives\n\nrecall    = 80/100 = 0.80\nprecision = 80/120 = 0.67\naccuracy  = 140/200 = 0.70',
      chart: {
        kind: 'bar',
        title: 'The four cells of one confusion matrix',
        caption: 'Every metric is a ratio over these four numbers. Write them down before you compute anything, or the ratios will not mean anything.',
        data: [
          { label: 'True positives', value: 80, color: '#95ffa4' },
          { label: 'False negatives', value: 20, color: '#ffb86c' },
          { label: 'False positives', value: 40, color: '#f92672' },
          { label: 'True negatives', value: 60, color: '#8fa3bd' }
        ]
      }
    },
    {
      title: 'The threshold is a business decision dressed as a number',
      body: 'A classifier with a score produces a "positive" when the score passes a threshold, and moving that threshold trades false negatives against false positives without changing the model at all. Lower it and you catch more of what is there, at the cost of more false alarms. Raise it and the other way round.\n\nWhich trade is right depends on the cost of each mistake, and that is a decision about the world rather than about the data. A screening test that misses a condition you cannot afford to miss should sit low; a system that alerts a human on every possible match should sit high. The threshold belongs in the requirements, next to the consequences, and not only in the notebook.',
      code: 'threshold 0.5   TP 80  FP 40  -> 120 positives\nthreshold 0.3   TP 92  FP 88  -> 180 positives\nthreshold 0.7   TP 61  FP 18  ->  79 positives\n\nNo threshold is right on its own. The cost of a\nmiss and the cost of a false alarm decide.',
      chart: {
        kind: 'line',
        title: 'Recall and precision as the threshold moves',
        caption: 'Lower the threshold and recall climbs while precision falls. Somewhere between the two extremes is where the cost of each mistake decides the answer.',
        data: [
          { label: '0.3', value: 92, color: '#95ffa4' },
          { label: '0.4', value: 88, color: '#63f2f1' },
          { label: '0.5', value: 80, color: '#65b2ff' },
          { label: '0.6', value: 71, color: '#ffb86c' },
          { label: '0.7', value: 61, color: '#f92672' }
        ]
      }
    },
    {
      title: 'A split that leaks the answer measures nothing',
      body: 'If the same subject appears in both the training set and the test set, the model has seen the answer and the score is a memory test rather than a generalisation test. The same happens with time: training on this year and testing on last year measures how well the model recalls, not how well it predicts.\n\nThe split has to match the question. Random splits suit a stable population where every example is like every other. Time-ordered splits suit anything that drifts. And grouped splits are needed whenever several rows belong to the same person, the same device or the same machine, because a random split will put a device in both halves and the model will learn the device instead of the behaviour.',
      code: 'random split   -> right for a stable population\ntime split     -> right when the data drifts\ngrouped split  -> right when rows share a subject\n\nA subject in both halves leaks the answer.\nA model trained on a device and tested on the\nsame device has learned the device.',
      chart: {
        kind: 'meters',
        title: 'What each split actually measures',
        caption: 'The right split is the one that matches the question being asked of the model. A leaky split reports a number that will not hold in production.',
        data: [
          { label: 'Random split — generalisation', value: 85, max: 100, color: '#95ffa4' },
          { label: 'Random split — leakage risk', value: 40, max: 100, color: '#ffb86c' },
          { label: 'Time split — future data', value: 90, max: 100, color: '#63f2f1' },
          { label: 'Grouped split — new subjects', value: 80, max: 100, color: '#65b2ff' }
        ]
      }
    }
  ]
};

// ---------------------------------------------------------------------------
// The extra models. Each one is a local formula with a target and a diagram.
// ---------------------------------------------------------------------------

const EXTRA_SCENARIOS = `
// The models added by the deepening pass. Each one is a local formula with
// an observable outcome, in the same shape as the models above.
scenarios.push(
  {id:'network-gateway',chapter:'Networking · CCNA foundations',title:'Reserve an address for the gateway',
    control:'IPv4 prefix length',min:24,max:30,initial:24,target:26,unit:'addresses for hosts',
    brief:'A router interface takes one address from the subnet it serves. Predict how many addresses are left for hosts once the network address, the broadcast address and the gateway are taken out.',
    study:'Three addresses go before any host is connected: the network address, the broadcast address, and the router interface inside the subnet. A /26 leaves sixty-one addresses for hosts, not sixty-two.',
    formula:'Addresses for hosts = 2 ** (32 - prefix) - 3',
    value:p=>Math.max(0,2**(32-p)-3),visual:p=>Array.from({length:Math.max(2**(32-p),1)},(_,i)=>i===0?'alert':i===1?'host':i===2?'source':'network'),
    legend:'Red is the network address, gold is the broadcast address, green is the gateway, and blue addresses are available for hosts.'},
  {id:'network-mask',chapter:'Networking · CCNA foundations',title:'Read a mask as a prefix',
    control:'Host bits in the final octet',min:0,max:7,initial:0,target:2,unit:'addresses lost',
    brief:'A subnet mask is the prefix written as a full number. A final octet of 192 has two trailing set bits and six trailing clear ones. Predict how many addresses the mask takes out of the block.',
    study:'The mask is the prefix written as a number. Count the bits set from the right until the first zero; that count is the host part, and every one of those bits doubles the size of the block.',
    formula:'Addresses lost = 2 ^ host bits, of which two are the reserved pair',
    value:n=>Math.max(0,2**n-2),visual:n=>Array.from({length:Math.max(2,2**n)},(_,i)=>i===0?'alert':i===2**n-1?'host':'network'),
    legend:'Red is the network address, gold is the broadcast address, and blue addresses are usable.'},
  {id:'support-bandwidth',chapter:'Device support · A+ foundations',title:'Read memory channels against bandwidth',
    control:'Modules in matched channels',min:1,max:4,initial:1,target:2,unit:'GiB of bandwidth',
    brief:'Two matched 8 GiB modules in two channels hold the same sixteen gigabytes as one 16 GiB module, and the two-channel arrangement moves twice as much data per clock. Predict how much capacity a machine with a given number of matched modules holds.',
    study:'Capacity is the sum of the modules. Bandwidth is the number of channels that can read and write at the same time, so two matched modules beat one large one for speed.',
    formula:'Capacity = modules x 8 GiB; bandwidth scales with the channel count',
    value:n=>n*8,visual:n=>Array.from({length:32},(_,i)=>i<n*8?'source':'off'),
    legend:'Each green cell is one gigabyte. Four green cells are one 8 GiB module.'},
  {id:'support-restore',chapter:'Device support · A+ foundations',title:'Count the questions a restore test answers',
    control:'Checks the restore test covers',min:0,max:5,initial:1,target:5,unit:'questions still unanswered',
    brief:'A backup job reports that a copy was written. A restore test can answer five separate questions about that copy. Predict how many questions are still unanswered when the test covers a given number of them.',
    study:'The job report answers one question. The archive integrity, the configuration, the credentials, the disk space and the elapsed time are five more, and each needs its own check.',
    formula:'Questions still unanswered = 5 - checks performed',
    value:n=>5-n,visual:n=>Array.from({length:5},(_,i)=>i<n?'network':'alert'),
    legend:'Blue questions are answered by the test. Red questions are still assumptions.'},
  {id:'system-population',chapter:'System design',title:'Turn a rate and a latency into a population',
    control:'Time in system (milliseconds)',min:10,max:200,initial:50,target:100,unit:'requests in flight',
    brief:'A service takes 200 requests a second and each request spends 50 milliseconds in the system. Predict the average number of requests in flight when the time in system doubles.',
    study:'In a stable system the population equals the arrival rate multiplied by the time in system. The traffic rate does not change when the latency does.',
    formula:'Population = arrival rate x time in system',
    value:t=>200*t/1000,visual:t=>Array.from({length:Math.max(2,Math.round(t/5))},()=>'network'),
    legend:'Each blue cell is one request in flight at any moment on average.'},
  {id:'system-breakdown',chapter:'System design',title:'Split a request into compute and wait',
    control:'Compute time (milliseconds)',min:5,max:100,initial:15,target:25,unit:'milliseconds of wait',
    brief:'A request takes 120 milliseconds in total. Predict how much of it is waiting on the database once the compute time is known.',
    study:'Separate the time the request spends computing from the time it spends waiting on a dependency. The fix belongs to the larger of the two.',
    formula:'Wait time = total request time - compute time',
    value:t=>Math.max(0,120-t),visual:t=>Array.from({length:120},(_,i)=>i<120-t?'alert':'network'),
    legend:'Red is time spent waiting on the dependency. Blue is time spent computing.'},
  {id:'system-retries',chapter:'System design',title:'See what retries do to a failing service',
    control:'Retry attempts per request',min:0,max:3,initial:0,target:2,unit:'requests per second at the origin',
    brief:'A service takes 100 requests a second and half of them are failing. Predict the load the service receives when each failed request is retried.',
    study:'A retry sends the request again, so the load on a struggling service rises with every retry allowed. This is why retries need a cap, a backoff and a circuit breaker.',
    formula:'Load = arrival rate x (1 + failing share x retries)',
    value:r=>100*(1+0.5*r),visual:r=>Array.from({length:Math.round(100*(1+0.5*r))},()=>'alert'),
    legend:'Each red cell is one request arriving at the origin, including the retries.'},
  {id:'cloud-storage-cost',chapter:'Cloud usage',title:'Split a bucket bill into its parts',
    control:'Gigabytes moved out each month',min:0,max:400,initial:100,target:200,unit:'dollars of egress',
    brief:'A bucket stores 500 GB, makes ten million reads and moves a hundred gigabytes out each month. Predict the egress charge when the movement doubles.',
    study:'Storage, requests, egress and version history are four separate charges. The one that usually grows fastest is the one that moves data out.',
    formula:'Egress charge = gigabytes moved out x rate per GB',
    value:g=>g*0.09,visual:g=>Array.from({length:Math.max(1,Math.round(g/2))},()=>'network'),
    legend:'Each blue cell is two gigabytes leaving the bucket.'},
  {id:'cloud-reserved',chapter:'Cloud usage',title:'Compare a commitment against on demand',
    control:'Instance hours reserved',min:100,max:4000,initial:730,target:2920,unit:'dollars of savings',
    brief:'An instance costs 0.0464 dollars an hour on demand and 0.0308 dollars an hour on a one-year commitment. Predict the monthly saving when the reserved rate applies for a year.',
    study:'A commitment trades money for certainty. The saving only appears if the shape and the region are settled, because otherwise the commitment bills for something unused.',
    formula:'Saving = hours x (on-demand rate - committed rate)',
    value:h=>Math.round(h*(0.0464-0.0308)*100)/100,visual:h=>Array.from({length:Math.max(1,Math.round(h/100))},()=>'source'),
    legend:'Each green cell is one hundred reserved instance-hours.'},
  {id:'defense-least-privilege',chapter:'Defensive cybersecurity',title:'Trim an account to what it needs',
    control:'Permissions the task needs',min:1,max:10,initial:3,target:4,unit:'excess permissions',
    brief:'A web application account holds nine permissions and needs three. Predict how many permissions are held that the application never uses.',
    study:'Least privilege asks for the smallest set that lets the task run. The permissions above that line do not help the application and do help whoever gets into it.',
    formula:'Excess permissions = permissions granted - permissions needed',
    value:n=>Math.max(0,9-n),visual:n=>Array.from({length:9},(_,i)=>i<n?'alert':'network'),
    legend:'Red permissions are held but unused. Blue are the ones the task needs.'},
  {id:'defense-dwell',chapter:'Defensive cybersecurity',title:'Measure the dwell time',
    control:'Hours to detect the intrusion',min:1,max:72,initial:24,target:3,unit:'hours inside',
    brief:'An attacker needs four hours to reach their objective and an alert takes a certain time to reach a person. Predict how long the attacker was inside before anyone noticed.',
    study:'Dwell time is the attack time plus the detection time. It is the number that decides whether the logging is worth anything.',
    formula:'Dwell time = time to compromise + time to detect',
    value:t=>4+t,visual:t=>Array.from({length:Math.max(4,4+t)},(_,i)=>i<4?'source':'alert'),
    legend:'Green is the time the attack took. Red is the time before anyone noticed.'},
  {id:'capacity-peak',chapter:'Capacity engineering',title:'Read the peak, not the average',
    control:'Utilisation at the busiest minute',min:40,max:100,initial:60,target:95,unit:'per cent',
    brief:'A service averages forty per cent utilisation but touches ninety-five per cent in the busiest minute of the hour. Predict the peak utilisation when the busiest minute is known.',
    study:'The average smooths the burst away. Headroom is measured at the peak, because the peak is when the next arrival has to wait.',
    formula:'Headroom = 100 per cent - peak utilisation',
    value:u=>Math.max(0,100-u),visual:u=>Array.from({length:10},(_,i)=>i<Math.round(u/10)?'alert':'network'),
    legend:'Red cells are the capacity in use at the busiest minute. Blue is the headroom left.'},
  {id:'capacity-queue',chapter:'Capacity engineering',title:'See the latency cliff',
    control:'Utilisation against capacity',min:40,max:100,initial:80,target:95,unit:'milliseconds of latency',
    brief:'A service has a fifty millisecond service time. Predict the latency when it runs at a given fraction of its capacity, where the queue is negligible below eighty per cent and grows sharply above it.',
    study:'Latency barely moves until utilisation passes about eighty per cent, then it climbs fast. Capacity bought before that line is far cheaper than latency bought after it.',
    formula:'Latency = 50 ms, plus the square of the overload above 80%',
    value:u=>u<=80 ? 50 : Math.round(50 + Math.pow(u-80,2)*1.556),
    visual:u=>Array.from({length:10},(_,i)=>i<Math.round(Math.min(1,u/100)*10)?'alert':'network'),
    legend:'Red is the share of capacity in use. The height of the bar is not latency; the number under it is.'},
  {id:'signals-quantise',chapter:'Digital signals',title:'Bound the quantisation error',
    control:'Converter bit depth',min:8,max:24,initial:12,target:16,unit:'microvolts of worst error',
    brief:'A 3.3 volt analogue signal is converted to a number. Predict the worst-case rounding error for a given bit depth.',
    study:'The error can never exceed half a step, because the conversion rounds to the nearest step. Each extra bit halves the step and therefore halves the error.',
    formula:'Step = 3.3 / 2^bits; worst error = step / 2',
    value:b=>3300000/(2**(b+1)),visual:b=>Array.from({length:24},(_,i)=>i<b?'network':'host'),
    legend:'Each blue bit halves the worst-case error.'},
  {id:'signals-nyquist',chapter:'Digital signals',title:'Set the sampling rate above the floor',
    control:'Highest frequency of interest (kHz)',min:1,max:20,initial:5,target:10,unit:'kSa/s of sample rate',
    brief:'A signal has content up to ten kilohertz. Predict the sampling rate the anti-alias filter needs, which is two and a half times the highest frequency so the filter has room to roll off.',
    study:'Nyquist is a floor of twice the highest frequency. Real filters need margin, so the rate is set higher than the floor.',
    formula:'Sample rate = 2.5 x highest frequency',
    value:f=>2.5*f,visual:f=>Array.from({length:Math.max(2,Math.round(f))},()=>'source'),
    legend:'Each green cell is one kilohertz of the highest frequency of interest.'},
  {id:'electronics-power',chapter:'Electronics',title:'Check the power a resistor has to survive',
    control:'Lower resistor (kΩ)',min:1,max:10,initial:1,target:3,unit:'milliwatts in the upper resistor',
    brief:'A 12 volt source drives two resistors in series, with a 1 kΩ upper leg. Predict the power dissipated in that upper resistor for a given lower leg.',
    study:'Both resistors carry the same current, so the larger one dissipates more power. The resistor has to be rated for the power it burns.',
    formula:'P = (12 / (1 + lower))^2 milliwatts, with the upper leg at 1 kΩ',
    value:n=>Math.round(Math.pow(12/(1+n),2)*10)/10,
    visual:n=>Array.from({length:30},(_,i)=>i<Math.min(30,Math.max(1,Math.round(Math.pow(12/(1+n),2)/10))) ? 'source':'off'),
    legend:'Each green cell is ten milliwatts dissipated in the upper resistor.'},
  {id:'electronics-thevenin',chapter:'Electronics',title:'Collapse a divider into one source and one resistance',
    control:'Lower resistor (kΩ)',min:1,max:10,initial:1,target:3,unit:'kΩ of output resistance',
    brief:'A divider with a 1 kΩ upper leg and a given lower leg behaves, at its output, like one source and one resistance. Predict that output resistance.',
    study:'The Thevenin resistance is the two resistors in parallel. It is what says how fast the output falls away when something is connected to it.',
    formula:'Rth = upper x lower / (upper + lower)',
    value:n=>n/(1+n),visual:n=>Array.from({length:10},(_,i)=>i<Math.round(n/(1+n)*10)?'network':'off'),
    legend:'Each blue cell is one kilohm of output resistance.'},
  {id:'model-precision',chapter:'Model evaluation',title:'Read precision off the confusion matrix',
    control:'Predicted positives',min:1,max:200,initial:120,target:100,unit:'per cent precision',
    brief:'A model calls eighty of the positives correctly out of the hundred it predicted. Predict its precision when the number of predictions changes.',
    study:'Precision is a column of the confusion matrix: of everything the model called positive, how much was really positive. It is the metric to quote when a false alarm is expensive.',
    formula:'Precision (%) = 100 x true positives / predicted positives',
    value:p=>p>0 ? Math.min(100,Math.round(8000/p)) : 0,
    visual:p=>Array.from({length:Math.max(1,Math.round(p))},(_,i)=>i<Math.min(Math.round(p),80)?'source':'host'),
    legend:'Green cells are the predictions the model made. Gold are the true positives inside them.'},
  {id:'model-threshold',chapter:'Model evaluation',title:'Move the threshold and watch both numbers',
    control:'Positive threshold',min:10,max:90,initial:50,target:30,unit:'per cent recall',
    brief:'A model scores every case. Lowering the threshold catches more of what is there and raises the number of false alarms. Predict recall for a given threshold.',
    study:'The threshold trades false negatives against false positives without changing the model at all. It is a decision about the cost of each mistake.',
    formula:'Recall (%) rises as the threshold falls, and precision falls with it',
    value:t=>Math.max(0,Math.min(100,Math.round(100 - t*0.4))),visual:t=>Array.from({length:100},(_,i)=>i<Math.round(100-t*0.4)?'source':'off'),
    legend:'Each green cell is one of the hundred actual positives the model caught.'}
);
`;

// ---------------------------------------------------------------------------
// The writer.
// ---------------------------------------------------------------------------

/**
 * Emit a JavaScript single-quoted string literal.
 *
 * The paragraph breaks in a body are written into the source as the two
 * characters `\` and `n`, so the file reads as one long line. A real
 * newline in the text becomes that escape here.
 */
function lit(text) {
  return "'" + String(text)
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\n/g, '\\n') + "'";
}

function writeBlock(block) {
  const chart = block.chart
    ? `        chart: {
          kind: ${lit(block.chart.kind)},
          title: ${lit(block.chart.title)},
          caption: ${lit(block.chart.caption)},
          data: [
${block.chart.data.map(row => `            { label: ${lit(row.label)}, value: ${row.value}${row.max !== undefined ? `, max: ${row.max}` : ''}, color: ${lit(row.color)} }`).join(',\n')}
          ]
        }`
    : null;
  return `      {
        title: ${lit(block.title)},
        body: ${lit(block.body)},
        code: ${lit(block.code)},
${chart}
      }`;
}

/** Insert the new blocks at the end of a chapter's material array. */
function extendChapter(source, chapter, blocks) {
  const marker = `  '${chapter}': {`;
  const start = source.indexOf(marker);
  if (start === -1) throw new Error('chapter not found: ' + chapter);
  // Find the material array for this chapter and its closing bracket.
  const materialAt = source.indexOf('material: [', start);
  if (materialAt === -1) throw new Error('no material array: ' + chapter);
  // Walk the array, tracking the bracket depth, until it closes.
  let depth = 0;
  let i = source.indexOf('[', materialAt);
  const open = i;
  for (; i < source.length; i += 1) {
    const ch = source[i];
    if (ch === '[') depth += 1;
    else if (ch === ']') {
      depth -= 1;
      if (depth === 0) break;
    }
  }
  const body = source.slice(open + 1, i);
  const closing = source.indexOf('\n', i);
  const addition = blocks.map(writeBlock).join(',\n');
  const merged = body.replace(/\s*$/, '') + ',\n' + addition + '\n    ';
  return source.slice(0, open + 1) + merged + source.slice(i);
}

let chaptersOut = chaptersSource;
for (const [chapter, blocks] of Object.entries(EXTRA_MATERIAL)) {
  const missing = blocks.filter(block => !hasBlock(chaptersOut, block.title));
  if (!missing.length) continue;
  chaptersOut = extendChapter(chaptersOut, chapter, missing);
}

// The course card describes the track to a reader who has not opened it.
// Its topics list has to name what the track now covers, or the card
// under-sells the material the learner is about to read.
const NEW_TOPICS = [
  'IPv4 subnet sizing, mask reading and VLAN broadcast domains',
  'Memory pressure diagnosis, channel bandwidth and recovery image planning',
  "Worker queue drain, Little's law, request breakdown and cache hit measurement",
  'Cloud instance-hour budgeting, bucket bill anatomy, commitments and retention',
  'Least privilege, multi-factor strength, rollout verification and recovery point objectives',
  'Capacity engineering: burst backlog, zone loss, p95 latency and the queueing cliff',
  'Digital signal sampling, quantisation error, Nyquist and single-wire buses',
  'Resistor dividers, loading, Thevenin equivalents and power dissipation',
  'Model evaluation: confusion matrices, precision, recall, thresholds and leaky splits'
];
const topicsAt = chaptersOut.indexOf('  topics: [');
if (topicsAt >= 0) {
  const open = chaptersOut.indexOf('[', topicsAt);
  let depth = 0;
  let i = open;
  for (; i < chaptersOut.length; i += 1) {
    if (chaptersOut[i] === '[') depth += 1;
    else if (chaptersOut[i] === ']') { depth -= 1; if (depth === 0) break; }
  }
  const list = NEW_TOPICS.map(topic => `    ${lit(topic)}`).join(',\n');
  chaptersOut = chaptersOut.slice(0, open + 1) + '\n' + list + '\n  ' + chaptersOut.slice(i);
}

let modelsOut = modelsSource;
if (!modelsOut.includes("id:'network-gateway'")) modelsOut += EXTRA_SCENARIOS;

fs.writeFileSync(chaptersPath, chaptersOut);
fs.writeFileSync(modelsPath, modelsOut);
console.log('systems chapters and models extended');
