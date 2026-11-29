/**
 * The Systems Lab chapters.
 *
 * The Systems Lab is a simulation workbench rather than a code editor.
 * The learner moves a control, predicts the consequence and then checks
 * the prediction against the model. The exercises live in
 * `systems-models.js`; each one names the chapter its study material
 * belongs to, and the chapter names here match those names exactly so
 * the panel above the model always opens on the right reading.
 *
 * Every chapter carries a goal, the study material with worked examples
 * and a chart, the exam instructions and the outcome, in the same shape
 * the Networking Lab uses, so the two workbenches feel like one course.
 *
 * There is no `tools` key on the card. Everything in this track runs in
 * the browser: there is nothing to download, install or licence.
 */

/** The course card the catalog shows for this track. */
export const SYSTEMS_COURSE = {
  name: 'Keeping Systems Running',
  level: 'Foundation',
  hours: 'About 30 hours',
  free: true,
  topics: [
    'IPv4 subnet sizing and VLAN broadcast domains',
    'Memory pressure diagnosis and recovery image planning',
    'Worker queue drain and cache hit measurement',
    'Cloud instance-hour budgeting and backup retention',
    'Update rollout prioritisation and recovery point objective testing',
    'Capacity engineering: burst backlog, zone loss and p95 latency',
    'Digital signal sampling and least significant bits',
    'Model evaluation: recall and the missed examples'
  ],
  outcome: 'Model the consequence of a change before you make it, in networking, device support, cloud, system design and security, and know which number to look at first when a system misbehaves.',
  needs: 'No prior experience needed. Every model runs in your browser, so there is nothing to install and no account to create.',
  chapters: [
    'Networking · CCNA foundations',
    'Device support · A+ foundations',
    'System design',
    'Cloud usage',
    'Defensive cybersecurity',
    'Capacity engineering',
    'Digital signals',
    'Electronics',
    'Model evaluation'
  ]
};

export const SYSTEMS_CHAPTERS = {
  'Networking · CCNA foundations': {
    goal: 'Size a subnet from a prefix length and work out how far a broadcast travels inside a VLAN.',
    material: [
      {
        title: 'The prefix fixes the network, the rest is for hosts',
        body: 'An IPv4 address is 32 bits. The prefix length says how many of the leading bits belong to the network; everything after them is available for hosts. That is why the prefix is the only thing you need to do arithmetic on — the address itself tells you nothing extra.\n\nWith the default convention, the first and last addresses in a subnet are reserved for the network address and the broadcast address. So a /24 gives 256 addresses and 254 usable hosts, and a /30 gives four addresses and two usable hosts.',
        code: '/24 -> 8 host bits -> 256 addresses -> 254 usable\n/26 -> 6 host bits ->  64 addresses ->  62 usable\n/30 -> 2 host bits ->   4 addresses ->   2 usable\n\nusable = 2 ** (32 - prefix) - 2',
        chart: {
          kind: 'bar',
          title: 'Usable hosts per IPv4 prefix',
          caption: 'Each extra bit in the prefix halves the address count. /24 is the last prefix a network of any real size keeps, because /25 throws away half the addresses.',
          data: [
            { label: '/24', value: 254, color: '#95ffa4' },
            { label: '/25', value: 126, color: '#a7ff80' },
            { label: '/26', value: 62, color: '#ffb86c' },
            { label: '/27', value: 30, color: '#63f2f1' },
            { label: '/28', value: 14, color: '#b9a6ff' },
            { label: '/29', value: 6, color: '#f92672' },
            { label: '/30', value: 2, color: '#8fa3bd' }
          ]
        }
      },
      {
        title: 'A classroom of fifty needs a /26',
        body: 'Fifty hosts is a real requirement, not a guess. Work backwards: you need at least 50 usable addresses, so 2^(h) − 2 must be 50 or more. 2^6 − 2 = 62, so six host bits, which is a /26. A /25 would give 126 usable, which is twice what you need and leaves a hundred addresses empty.\n\nThe habit worth keeping is to size up to the requirement and then check the plan still leaves room to grow. A /26 with 12 addresses spare can take a further device or two; a /27 with 30 usable cannot hold fifty at all.',
        code: 'Need 50 usable hosts:\n  /27 -> 30 usable   too small\n  /26 -> 62 usable   fits, 12 spare\n  /25 -> 126 usable  fits, 76 wasted\n\nAnswer: /26',
        chart: {
          kind: 'pie',
          title: 'A /26 subnet, 64 addresses in all',
          caption: 'One address is the network, one is the broadcast, and 62 are usable. A /26 gives a classroom of fifty room to grow without wasting half the block.',
          data: [
            { label: 'Network address', value: 1, color: '#65b2ff' },
            { label: 'Usable hosts', value: 62, color: '#95ffa4' },
            { label: 'Broadcast address', value: 1, color: '#f92672' }
          ]
        }
      },
      {
        title: 'A broadcast stays inside its VLAN',
        body: 'A switch does not forward a broadcast beyond the VLAN it arrived in, unless a router is configured to route it and no vendor does that by default. This is the whole point of splitting a switch into VLANs: a broadcast storm or a noisy device stays in its own segment.\n\nThe count is simple. If a VLAN has eight ports in it and one of them is the sender, the other seven receive the frame. The ingress port already supplied it, so it is not a recipient. That is one less than the port count, and it is why the switch does not flood to ports outside the VLAN at all.',
        code: '12 access ports, all forwarding, no trunks\n\nVLAN has 3 ports  ->  2 recipients\nVLAN has 8 ports  ->  7 recipients\nVLAN has 12 ports -> 11 recipients\n\nrecipients = ports in the VLAN - 1',
        chart: {
          kind: 'bar',
          title: 'Broadcast recipients as the VLAN grows',
          caption: 'One port sends, so the rest receive. The line is always one below the port count — until the VLAN reaches every port on the switch.',
          data: [
            { label: '3 ports', value: 2, color: '#65b2ff' },
            { label: '6 ports', value: 5, color: '#63f2f1' },
            { label: '8 ports', value: 7, color: '#95ffa4' },
            { label: '10 ports', value: 9, color: '#ffb86c' },
            { label: '12 ports', value: 11, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'Why the two decisions belong together',
        body: 'Subnetting and VLANs are usually planned in the same meeting because they divide the same thing in two different ways. The subnet decides how many addresses exist; the VLAN decides who can hear a broadcast. When a subnet is spread across several VLANs — for instance a /26 carved into two /27s — the broadcast domain is the VLAN, not the subnet, so the frame count follows the VLAN size.',
        code: 'Layer 3: the subnet   -> how many addresses, which network\nLayer 2: the VLAN      -> who hears the broadcast\n\nA /26 split across two /27 VLANs:\n  each VLAN has 30 usable addresses\n  a broadcast reaches 29 ports, not 61',
        chart: {
          kind: 'pie',
          title: 'A broadcast in a two-VLAN /26',
          caption: 'The addresses are still 62 usable, but the broadcast domain is only one VLAN. Splitting by VLAN buys isolation, not more addresses.',
          data: [
            { label: 'VLAN 10 — receives the broadcast', value: 30, color: '#95ffa4' },
            { label: 'VLAN 20 — hears nothing', value: 30, color: '#4aa98e' },
            { label: 'Network and broadcast reserved', value: 2, color: '#8fa3bd' }
          ]
        }
      }
    ],
    exam: 'Given a prefix length, state the number of usable addresses and show the calculation. Given a VLAN size, state how many ports receive a broadcast and explain why the sender is not one of them.',
    outcome: 'You can size a subnet for a stated requirement and predict the blast radius of a broadcast before you build either one.'
  },

  'Device support · A+ foundations': {
    goal: 'Diagnose a memory shortfall from the numbers and plan a recovery image that actually fits.',
    material: [
      {
        title: 'Compare the working set with what is installed',
        body: 'Memory pressure is a numbers problem before it is a parts problem. Take the sum of what the operating system itself holds and what the workload needs, and compare it with the installed memory. If the working set is larger than the installed memory, the shortfall is the difference.\n\nOn the bench the demand here is 3 GiB of operating system plus 7 GiB of workload, which is 10 GiB in total. With 8 GiB installed the shortfall is 2 GiB, and it does not close until 10 GiB is installed.',
        code: 'OS working set        3 GiB\nWorkload working set  7 GiB\nTotal demand         10 GiB\n\nInstalled  8 GiB  ->  shortfall 2 GiB\nInstalled 10 GiB  ->  shortfall 0 GiB\n\nshortfall = max(0, demand - installed)',
        chart: {
          kind: 'bar',
          title: 'The shortfall as memory is added',
          caption: 'Demand is fixed at 10 GiB. Every extra GiB installed closes one GiB of the gap, and the last two GiB are the ones that actually stop the paging.',
          data: [
            { label: '4 GiB', value: 6, color: '#f92672' },
            { label: '6 GiB', value: 4, color: '#ffb86c' },
            { label: '8 GiB', value: 2, color: '#ffb86c' },
            { label: '9 GiB', value: 1, color: '#a7ff80' },
            { label: '10 GiB', value: 0, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'The symptoms that say paging, not a fault',
        body: 'A machine that is short of memory does not crash; it slows down in a characteristic way. The pagefile is being read and written constantly, so disk utilisation is high while CPU is often idle waiting on I/O. Task Manager shows the hard fault rate climbing, and applications that were instant become slow after they have been open for a while, because the working set no longer fits.\n\nThe important discipline is that a high memory reading alone proves nothing. Collect three observations before you order a part: the working set against installed memory, the sustained disk activity, and whether the fault rate is constant or spiky. A constant shortfall looks different from a single leaking process.',
        code: 'Windows Task Manager:\n  Performance > Memory\n    In use (compressed) vs Available\n    Paged pool and Non-paged pool\n  Performance > Disk\n    Active time % and average response time\n\nLinux:\n  free -h\n  vmstat 1      si/so = swap in/out, non-zero means paging\n  top           RES is the resident working set',
        chart: {
          kind: 'meters',
          title: 'What a healthy machine looks like before you touch the hardware',
          caption: 'Memory used below about 80 per cent of installed, low swap activity and plenty of free disk are the baseline. A breach of any of the three is what turns a hunch into a diagnosis.',
          data: [
            { label: 'Memory in use', value: 62, max: 100, color: '#95ffa4' },
            { label: 'Disk active time', value: 35, max: 100, color: '#65b2ff' },
            { label: 'Pagefile in use', value: 18, max: 100, color: '#63f2f1' }
          ]
        }
      },
      {
        title: 'Count whole images, not bytes',
        body: 'A recovery image that is only partly written cannot restore anything, so the number that matters is how many complete images fit in the free space. With a 12 GiB image and 30 GiB free, that is two complete images with 6 GiB left over — not two and a half.\n\nLeave the remainder alone. It is the space you need to write the image without running the disk to its end, to hold the verification data, and to keep a spare image so the machine can be recovered to a known state before you start the next job.',
        code: 'Image size      12 GiB\nFree space      30 GiB\n\ncomplete images = floor(30 / 12) = 2\nleft over        = 30 - (2 x 12) = 6 GiB\n\nAt 24 GiB  -> 2 images\nAt 36 GiB  -> 3 images\nAt 48 GiB  -> 4 images',
        chart: {
          kind: 'bar',
          title: 'Complete images that fit at each free-space threshold',
          caption: 'The count only steps up when there is room for a whole additional 12 GiB image plus what is left over. A partial image is worthless, so the remainder is deliberately kept.',
          data: [
            { label: '12 GiB', value: 1, color: '#65b2ff' },
            { label: '24 GiB', value: 2, color: '#63f2f1' },
            { label: '30 GiB', value: 2, color: '#63f2f1' },
            { label: '36 GiB', value: 3, color: '#a7ff80' },
            { label: '48 GiB', value: 4, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'Prove the image works before you need it',
        body: 'An image that has never been restored is a hope, not a backup. Restore it onto a spare machine or a scratch partition and boot it, because that is the only way to find the problems that matter: a missing driver, a firmware setting that was never captured, or a partition scheme the restore tool cannot read.\n\nDo this on a schedule, not once. A restore test is a control on the backup job, and it is the difference between a backup you have and a backup you have.',
        code: 'The test that matters:\n  1. Restore the image to a spare device.\n  2. Boot it and log in.\n  3. Check the network, the printer, the security agent.\n  4. Record the date it passed.\n\nA backup with no successful restore test is unproven.',
        chart: {
          kind: 'pie',
          title: 'Why a restore test is part of the backup, not a bonus',
          caption: 'A backup you have never restored is an assumption. The restore test is the only step that turns an image file into a recovery plan.',
          data: [
            { label: 'Image written and verified', value: 70, color: '#65b2ff' },
            { label: 'Restored and booted on a spare device', value: 30, color: '#95ffa4' }
          ]
        }
      }
    ],
    exam: 'Given installed memory and a stated working set, calculate the shortfall and name two observations that distinguish memory pressure from a failing drive. Given free space and an image size, calculate the number of complete images.',
    outcome: 'You can walk up to a slow machine, take three measurements, and name the fault without swapping parts you did not need to.'
  },

  'System design': {
    goal: 'Work out what happens to a backlog and to a database when a single control changes.',
    material: [
      {
        title: 'A queue is three numbers, not one',
        body: 'Queueing arithmetic goes wrong when arrivals, service capacity and the starting backlog are mixed together. Keep them separate and the model is trivial: work out how many jobs arrived, how many the workers could finish in the window, and subtract one from the other.\n\nHere the queue starts with 15 jobs, 12 more arrive, and each worker finishes 6 jobs in the window. Three workers serve 18, so 27 − 18 = 9 jobs are left. Four workers serve 24 and leave 3. Five workers serve 30, which clears the queue entirely, and the answer cannot go below zero however many workers you add.',
        code: 'Starting backlog   15 jobs\nArrivals           12 jobs\nWorkers            3\nService per worker 6 jobs\n\nserved = 3 x 6 = 18\nbacklog = 15 + 12 - 18 = 9\n\n5 workers -> 27 - 30 -> 0, never negative',
        chart: {
          kind: 'bar',
          title: 'Jobs left in the queue for each worker count',
          caption: 'Twenty-seven jobs of work and six jobs per worker. The last worker that matters is the fifth, because it is the one that empties the queue; beyond that the extra capacity is idle.',
          data: [
            { label: '1 worker', value: 21, color: '#f92672' },
            { label: '2 workers', value: 15, color: '#ffb86c' },
            { label: '3 workers', value: 9, color: '#ffb86c' },
            { label: '4 workers', value: 3, color: '#a7ff80' },
            { label: '5 workers', value: 0, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'Adding workers has a cost',
        body: 'Queueing time is not linear in workers. When the queue is short, adding a worker buys you almost nothing because the workers are idle much of the time. When the queue is long, adding a worker cuts the wait roughly in proportion.\n\nThe practical consequence is that a fixed wait-time target has a fixed concurrency requirement, and the cheapest fix is usually to make the jobs shorter or to remove work from the queue, not to keep adding workers to a service that is already running hot.',
        code: 'Little\'s law:  L = lambda x W\n  L  = number of jobs in the system\n  lambda = arrival rate\n  W  = average time a job spends in the system\n\nIf you want W under 2 s at 30 arrivals a second,\nthen L must stay under 60.',
        chart: {
          kind: 'line',
          title: 'Waiting time as concurrency rises with a fixed arrival rate',
          caption: 'Queueing time collapses when the workers are the constraint and flattens once they are not. The knee of the curve is where extra concurrency stops buying anything.',
          data: [
            { label: '1', value: 21, group: 'wait (jobs)', color: '#65b2ff' },
            { label: '2', value: 15, group: 'wait (jobs)', color: '#65b2ff' },
            { label: '3', value: 9, group: 'wait (jobs)', color: '#65b2ff' },
            { label: '4', value: 3, group: 'wait (jobs)', color: '#65b2ff' },
            { label: '5', value: 0, group: 'wait (jobs)', color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'A cache hit is a database read you did not make',
        body: 'The cache is a copy kept close to the caller so the expensive origin does not have to answer the same question twice. Every hit saves exactly one origin read, so the load on the database is the number of requests that missed.\n\nThis is why a cache hit rate is a database capacity number. At 85 per cent hits, 15 of every 100 reads reach the database. Drop the hit rate to 50 per cent and the same traffic produces double the database load — 50 origin reads instead of 15 — with no change in visitor numbers at all.',
        code: 'requests per window   100\nhits per window        85\norigin reads = 100 - 85 = 15\n\nAt 50% hits -> 50 origin reads\nAt 95% hits ->  5 origin reads',
        chart: {
          kind: 'bar',
          title: 'Origin reads as the cache hit rate falls',
          caption: 'Traffic is held at 100 reads. Every percentage point of hit rate is one origin read saved, and the database load multiplies just as fast when the cache is cold.',
          data: [
            { label: '95% hits', value: 5, color: '#95ffa4' },
            { label: '85% hits', value: 15, color: '#a7ff80' },
            { label: '50% hits', value: 50, color: '#ffb86c' },
            { label: '0% hits', value: 100, color: '#f92672' }
          ]
        }
      },
      {
        title: 'Know which way to move the lever',
        body: 'A low hit rate has several possible causes and they need different fixes. A cold cache after a deploy or a restart is temporary and self-corrects. A cache that is too small for the working set thrashes, evicting entries before they are used again, and the fix is more cache or a better eviction policy. A cache whose keys include something that changes every request, such as a timestamp, will never hit at all, and no amount of memory will help.',
        code: 'Symptom -> likely cause\n  cold right after a deploy   -> cache warm-up, wait it out\n  hits always low            -> key includes a varying field\n  hits low under load only   -> cache too small, evicting early\n  one key hot                -> no negative caching, misses re-query',
        chart: {
          kind: 'pie',
          title: 'Where the origin reads went at 85 per cent hits',
          caption: 'Fifteen of every hundred reads reached the database. Each one of those is a query the origin had to answer that a hit would have answered for free.',
          data: [
            { label: 'Served from cache', value: 85, color: '#95ffa4' },
            { label: 'Served from origin', value: 15, color: '#ffb86c' }
          ]
        }
      }
    ],
    exam: 'Given a starting backlog, an arrival count and a per-worker service rate, calculate the backlog for a given worker count and name the worker count that empties the queue. Given a request count and a hit rate, calculate the origin reads and say which component the number sizes.',
    outcome: 'You can size a worker pool and a cache from two numbers each, and say which lever to pull when a service is under pressure.'
  },

  'Cloud usage': {
    goal: 'Turn a running workload into instance-hours, and a retention policy into stored bytes you can defend.',
    material: [
      {
        title: 'Instance-hours are the unit the meter reads',
        body: 'Cloud compute is billed on how long a machine exists, not on how much it does. One instance running for one hour is one instance-hour, so a job of six hours on five instances is 30 instance-hours. Multiply that by the provider price to get the money.\n\nThe reason to think in instance-hours rather than in machines is that the two decisions are separate. Halving the instance count halves the compute charge but may halve your throughput; shortening the run may be impossible if the data volume is fixed. The unit lets you compare the options without arguing about money before you know the quantities.',
        code: 'Instance-hours = running instances x hours\n\n1 instance  x 6 h =  6 instance-hours\n5 instances x 6 h = 30 instance-hours\n12 instances x 6 h = 72 instance-hours\n\ncost = instance-hours x unit price',
        chart: {
          kind: 'bar',
          title: 'Instance-hours for a six-hour job',
          caption: 'The meter counts instances multiplied by hours. The workload is fixed at six hours, so every bar here is a change in fleet size, not in duration.',
          data: [
            { label: '1 instance', value: 6, color: '#65b2ff' },
            { label: '2 instances', value: 12, color: '#63f2f1' },
            { label: '5 instances', value: 30, color: '#95ffa4' },
            { label: '8 instances', value: 48, color: '#a7ff80' },
            { label: '12 instances', value: 72, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'Stopping is not deleting, and storage keeps its own meter',
        body: 'The single biggest avoidable cost in a small cloud footprint is instances left running after the work is done. A stopped instance stops accruing compute instance-hours, but the disk does not disappear: storage, snapshots, public addresses and sometimes the licence still appear on the bill.\n\nSo the saving has to be measured on the compute line and checked against the storage line, not assumed. Use a scheduled stop with an automatic start for anything that follows a working day, and give every experiment a tag so you can list what is running at the end of the month and actually shut it down.',
        code: 'Cost controls worth having on day one:\n  tag every resource with owner and purpose\n  scheduled start/stop for anything idle overnight\n  budget alerts at 50%, 80% and 100% of the estimate\n  a monthly list of untagged resources\n\nRemember: a stopped instance still owns its disk.',
        chart: {
          kind: 'pie',
          title: 'Where a stopped instance still costs you',
          caption: 'Stopping removes the compute charge and leaves the storage charge behind. The remaining rows are the ones people forget when they claim that stopping saves the whole bill.',
          data: [
            { label: 'Compute — stopped, not billed', value: 0, color: '#4aa98e' },
            { label: 'Disk and snapshots — still billed', value: 60, color: '#ffb86c' },
            { label: 'Public address and licence — still billed', value: 40, color: '#8fa3bd' }
          ]
        }
      },
      {
        title: 'Retention is a storage cost and a recovery choice',
        body: 'A backup policy that keeps one full copy a day, with each copy 4 GiB and no deduplication or compression, stores 4 GiB per retained day. Seven days is 28 GiB, fourteen is 56 GiB. The arithmetic is trivial, which is exactly why it should be checked against the bill rather than estimated.\n\nThe same number is a recovery decision. A seven-day window means the oldest data you can recover is seven days old. Shortening the window to save storage also shortens how far back you can go, and for ransomware the retention window is the window in which you are still able to recover cleanly.',
        code: 'Stored GiB = size of one copy x retained copies\n\n 1 day  ->  4 GiB\n 7 days -> 28 GiB\n14 days -> 56 GiB\n\nAsk two questions: how far back must we recover,\nand how much does that window cost?',
        chart: {
          kind: 'bar',
          title: 'Stored backup volume against the retention window',
          caption: 'Four GiB a day, no deduplication and no compression. The window you choose is simultaneously the storage bill and the age of the oldest data you can still recover.',
          data: [
            { label: '2 days', value: 8, color: '#65b2ff' },
            { label: '7 days', value: 28, color: '#95ffa4' },
            { label: '14 days', value: 56, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'Cost per unit of work beats cost per resource',
        body: 'A resource that costs more but finishes sooner is often cheaper overall. If a batch of 8 million records takes six hours on two instances, that is 12 instance-hours. The same batch on six instances that finishes in two hours is also 12 instance-hours, but it is free for four hours longer and it shortens the window in which the pipeline is degraded.\n\nThe useful habit is to divide the bill by something meaningful — records processed, backups completed, tickets closed — and to compare that ratio over time rather than comparing the total, which changes with everything else.',
        code: 'Cost per unit = total spend / units completed\n\nBatch of 8M records:\n  2 instances x 6 h = 12 instance-hours\n  6 instances x 2 h = 12 instance-hours\n\nSame cost, but the second finishes four hours earlier.',
        chart: {
          kind: 'bar',
          title: 'Instance-hours for the same work at two fleet sizes',
          caption: 'Six hours on two instances and two hours on six instances cost the same twelve instance-hours. The second option returns the capacity to the pool four hours sooner.',
          data: [
            { label: '2 instances × 6 h', value: 12, color: '#65b2ff' },
            { label: '6 instances × 2 h', value: 12, color: '#95ffa4' },
            { label: '2 instances × 12 h', value: 24, color: '#f92672' }
          ]
        }
      }
    ],
    exam: 'Calculate the instance-hours for a fleet running a job for a given number of hours, and say which charges survive stopping an instance. Calculate the stored volume for a retention window and state the recovery cost of shortening it.',
    outcome: 'You can take a cloud bill apart into instance-hours and stored bytes, and make a retention or shutdown decision you can justify on the numbers.'
  },

  'Defensive cybersecurity': {
    goal: 'Plan an update rollout you can verify, and test a recovery point objective instead of assuming it.',
    material: [
      {
        title: 'A request is not an update',
        body: 'The number that matters is verified devices, not devices you sent a request to. A machine can accept an update request and still fail: the installer service is disabled, the disk is full, a driver is in the way, or the machine was asleep and rebooted mid-write. A deployment tool that reports "queued" tells you about the queue.\n\nSo track two numbers: how many devices were made eligible, and how many were confirmed at the new version afterwards. The difference is your real pending list, and it is the number that tells you whether the rollout is finished.',
        code: 'Pending = eligible inventory - verified updates\n\n24 eligible, 18 verified  ->  6 still pending\n 0 verified              -> 24 still pending\n\nVerify by reading the installed version back,\nnot by reading the deployment report.',
        chart: {
          kind: 'bar',
          title: 'Devices still pending at each verification point',
          caption: 'The gap between what you deployed and what you confirmed. Measuring this gap is what stops a rollout being declared complete while devices are still running the vulnerable build.',
          data: [
            { label: '0 verified', value: 24, color: '#f92672' },
            { label: '6 verified', value: 18, color: '#ffb86c' },
            { label: '12 verified', value: 12, color: '#ffb86c' },
            { label: '18 verified', value: 6, color: '#a7ff80' },
            { label: '24 verified', value: 0, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'Stage the rollout, then widen it',
        body: 'The pilot group exists to make the failure cheap. Start with a handful of machines you can afford to lose — a lab, a spare office, the machines of the team that can fix their own — and let them sit on the new build long enough to expose the problems. Reboot problems, driver conflicts and licence errors all show up on the first boot, so the pilot has to survive at least one restart before you widen it.\n\nThen widen in rings, and pause between them long enough to read the results of the previous ring. A rollout that goes to the whole fleet in one step gives you no place to stop.',
        code: 'Ring 0   lab and test machines       hours\nRing 1   the team that can self-repair  a day\nRing 2   low criticality sites        two days\nRing 3   the rest of the fleet\n\nWait for the previous ring to report\nbefore starting the next one.',
        chart: {
          kind: 'pie',
          title: 'A staged rollout, sized by risk',
          caption: 'Each ring is smaller than the one after it until the last. The point of the pilot ring is to make the failure cheap, not to save time.',
          data: [
            { label: 'Ring 0 — pilot and lab', value: 4, color: '#f92672' },
            { label: 'Ring 1 — early adopter team', value: 8, color: '#ffb86c' },
            { label: 'Ring 2 — low criticality sites', value: 12, color: '#a7ff80' },
            { label: 'Ring 3 — the remaining fleet', value: 76, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'The recovery point objective is a promise about data loss',
        body: 'The recovery point objective is the amount of data loss you are willing to accept, expressed as time. The recovery time objective is the amount of downtime. They are different numbers and confusing them is how a plan fails at the worst moment.\n\nIf a service writes ten records an hour and the snapshots are four hours apart, the worst case is that the last four hours of writes are lost: forty records. Halving the snapshot interval halves the exposure but doubles the number of backup jobs, so it is a real trade and not a free improvement.',
        code: 'RPO (time)  = acceptable data loss window\nRTO (time)  = acceptable downtime\n\nrecords at risk = write rate x snapshot interval\n\n10 records/h x 4 h = 40 records at risk',
        chart: {
          kind: 'bar',
          title: 'Records at risk for each snapshot interval',
          caption: 'Ten records an hour, lost since the last successful snapshot. Every hour you add to the interval adds ten records of exposure, whether or not the backup job actually ran.',
          data: [
            { label: '1 hour', value: 10, color: '#95ffa4' },
            { label: '2 hours', value: 20, color: '#a7ff80' },
            { label: '4 hours', value: 40, color: '#ffb86c' },
            { label: '6 hours', value: 60, color: '#ffb86c' },
            { label: '12 hours', value: 120, color: '#f92672' }
          ]
        }
      },
      {
        title: 'A backup you have never restored is an assumption',
        body: 'The recovery point objective is only true if the backup actually ran and the copy actually restores. Both fail quietly: a snapshot job can succeed for months while the destination fills up and the retention policy silently deletes the old copies, and an image can be written cleanly for months while the schema it depends on has moved on.\n\nSo the operational review has to include the failure count, not just the success count. "Twenty-two of twenty-two succeeded" and "twenty of twenty-two succeeded, and here is what the two failures did to the retention chain" are very different reports, and only the second one tells you whether the objective is being met.',
        code: 'What the monthly review reports:\n  jobs run, jobs succeeded, jobs failed\n  the oldest copy still present\n  the age of the newest restorable copy\n  a restore test that was actually performed\n\nFailed jobs count towards your exposure.',
        chart: {
          kind: 'pie',
          title: 'What a backup report has to include',
          caption: 'Success counts alone hide the exposure. The failure count, the age of the newest restorable copy and a real restore test are what make the recovery point objective a measured number.',
          data: [
            { label: 'Jobs succeeded', value: 45, color: '#95ffa4' },
            { label: 'Jobs failed and investigated', value: 25, color: '#ffb86c' },
            { label: 'Age of newest restorable copy', value: 20, color: '#65b2ff' },
            { label: 'Restore test performed', value: 10, color: '#b9a6ff' }
          ]
        }
      }
    ],
    exam: 'Explain why a deployment report is not a verification, describe a staged rollout, and calculate the records at risk for a given write rate and snapshot interval. State the difference between a recovery point objective and a recovery time objective.',
    outcome: 'You can run an update rollout with a pilot and a verification step, and you can say whether the backup actually meets the objective you promised.'
  },

  'Capacity engineering': {
    goal: 'Find the peak a system reaches, size it for the loss of a zone, and read a tail percentile without being misled.',
    material: [
      {
        title: 'Carry the backlog between seconds',
        body: 'The mistake in burst sizing is to look only at the queue at the end. A burst is a spike, and the number that hurts is the highest the queue ever got, because that is when the user waited longest.\n\nThe rule is that arrivals enter before service in each second, the unfinished jobs carry forward, and unused capacity expires at the end of the second rather than banking up for later. With 3, 18, 20, 0 and 0 arrivals and four jobs per worker per second, three workers give a peak of 14 — and the final queue is zero, which is exactly the number that would have hidden the problem.',
        code: 'Q[t] = max(0, Q[t-1] + arrivals[t] - 4 x workers)\npeak = max(Q[t])\n\nworkers = 3:\n  t1  3 arrivals  ->  Q = 0\n  t2 18 arrivals  ->  Q = 6\n  t3 20 arrivals  ->  Q = 14   <- the peak\n  t4  0 arrivals  ->  Q = 2\n  t5  0 arrivals  ->  Q = 0',
        chart: {
          kind: 'bar',
          title: 'Peak backlog during the burst for each worker count',
          caption: 'The peak falls by eight jobs for every worker added, because each worker clears four jobs a second. One worker leaves thirty queued; five workers never build a queue at all.',
          data: [
            { label: '1 worker', value: 30, color: '#f92672' },
            { label: '2 workers', value: 22, color: '#ffb86c' },
            { label: '3 workers', value: 14, color: '#ffb86c' },
            { label: '4 workers', value: 6, color: '#a7ff80' },
            { label: '5 workers', value: 0, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'Size for the loss of a zone, not for the steady state',
        body: 'A system that is comfortably sized when everything is healthy fails when one zone goes, because a third of the capacity disappears while the traffic does not. The sizing exercise is to compute the service rate with only the healthy zones and compare it with the arrival rate.\n\nThree zones serve 75 requests a second. Lose one and you have two zones left. Each replica serves 8 requests a second, so four replicas per zone gives 64 requests a second against 75 arriving: a shortfall of 11 a second, which over ten seconds is 110 requests still waiting. Five replicas per zone gives 80 requests a second, which covers the arrival rate, so the queue never grows.',
        code: 'Healthy zones        2 of 3\nArrival rate         75 requests/s\nReplicas per zone    r\nService rate = 2 x r x 8\n\nr = 4  ->  64/s  ->  shortfall 11/s  ->  110 waiting\nr = 5  ->  80/s  ->  covers 75/s    ->  0 waiting',
        chart: {
          kind: 'bar',
          title: 'Requests still waiting after a ten-second zone loss',
          caption: 'Two healthy zones serve 16 requests a second per replica. Five replicas per zone is the first count whose service rate covers the 75 requests a second that keep arriving.',
          data: [
            { label: '1 replica', value: 590, color: '#f92672' },
            { label: '2 replicas', value: 430, color: '#ffb86c' },
            { label: '3 replicas', value: 270, color: '#ffb86c' },
            { label: '4 replicas', value: 110, color: '#ffb86c' },
            { label: '5 replicas', value: 0, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'The p95 is a rank, not a smoothed average',
        body: 'The nearest-rank percentile is found by sorting the observations and taking the value at position ceil(0.95 x N). For 100 requests that is the 95th value from the bottom. It has no interpolation and no averaging, so one slow response can move it a long way.\n\nHere 95 responses take 30 ms and the rest take 800 ms. With five slow responses the 95th value is still a fast one, so the p95 reads 30 ms. Add a sixth slow response and the 95th value becomes an 800 ms one, so the reported p95 jumps from 30 ms to 800 ms. The median does not move at all — which is exactly why a dashboard showing only the median can report a perfectly healthy system while a twentieth of its users wait nearly a second.',
        code: 'rank = ceil(0.95 x 100) = 95\n\nslow count 5  ->  95 fast values remain  ->  p95 = 30 ms\nslow count 6  ->  94 fast values remain  ->  p95 = 800 ms\n\nThe median is 30 ms in both cases.',
        chart: {
          kind: 'bar',
          title: 'The reported p95 as the slow cohort grows',
          caption: 'The percentile jumps in a single step, not gradually. One extra slow response in a hundred is enough to move the reported figure from 30 ms to 800 ms while the median stays put.',
          data: [
            { label: '0 slow', value: 30, color: '#95ffa4' },
            { label: '4 slow', value: 30, color: '#95ffa4' },
            { label: '5 slow', value: 30, color: '#a7ff80' },
            { label: '6 slow', value: 800, color: '#f92672' },
            { label: '15 slow', value: 800, color: '#f92672' }
          ]
        }
      },
      {
        title: 'Read the whole distribution, not one number',
        body: 'A single percentile is a summary of a sorted list, and it hides the shape. A service with 95 per cent fast responses and 5 per cent very slow ones looks identical to a service where the slow ones are 100 times slower. The dashboard should show the median, the p95, the p99 and the error rate together, and the alert should be on the tail rather than on the median.\n\nThe other half of the discipline is that percentiles need a window and a population. A p95 computed over the last minute of a burst is not comparable with one computed over the last hour, and a p95 that mixes cache hits with database misses is a weighted average of two different things.',
        code: 'Report together:\n  median   the typical user\n  p95      the slow tail most people feel\n  p99      the tail that hurts the worst cases\n  errors   requests that failed outright\n\nAlways state the window: "p95 over 5 min, 100k requests".',
        chart: {
          kind: 'line',
          title: 'The same distribution reported four ways',
          caption: 'One batch of 100 responses. The median stays at 30 ms no matter how many slow responses there are, while p95 and p99 jump once the slow cohort passes their rank.',
          data: [
            { label: '5 slow', value: 30, group: 'median', color: '#65b2ff' },
            { label: '6 slow', value: 30, group: 'median', color: '#65b2ff' },
            { label: '5 slow', value: 30, group: 'p95', color: '#95ffa4' },
            { label: '6 slow', value: 800, group: 'p95', color: '#95ffa4' },
            { label: '5 slow', value: 800, group: 'p99', color: '#ffb86c' },
            { label: '6 slow', value: 800, group: 'p99', color: '#ffb86c' }
          ]
        }
      }
    ],
    exam: 'Compute the peak end-of-second backlog for a burst and explain why the final backlog is the wrong number to report. Compute the outstanding requests after a zone loss for a given replica count and name the smallest count that keeps the queue empty. Explain how the nearest-rank p95 is found and why it can jump.',
    outcome: 'You can size a service for a burst and for a failure, and you will not be fooled by a dashboard that only shows a median.'
  },

  'Digital signals': {
    goal: 'Read the bits of a sample and work out how many readings a cycle really gets.',
    material: [
      {
        title: 'The rightmost bit has weight one',
        body: 'An unsigned eight-bit sample is written as eight binary digits, and the rightmost one is the least significant bit. It has weight one: it contributes one to the value, and every other bit contributes twice as much as the one to its left.\n\nThat makes the least significant bit trivial to compute — it is the remainder after dividing by two. Even numbers end in zero and odd numbers end in one. The practical use is parity: the bit tells you whether the count is even or odd, and it is what a parity check on a serial line is built from.\n\n173 in binary is 10101101, so its least significant bit is 1. 172 is 10101100, so its least significant bit is 0. Changing only that bit changes the reading by exactly one count.',
        code: '173 = 1010 1101   LSB = 1\n172 = 1010 1100   LSB = 0\n\nLSB = sample mod 2\n\nBit weights, left to right:\n  128  64  32  16  8  4  2  1',
        chart: {
          kind: 'bar',
          title: 'The weight of each bit position in an eight-bit sample',
          caption: 'Each bit position carries twice the weight of the one to its right, which is why the rightmost position is worth one and the leftmost is worth 128.',
          data: [
            { label: 'bit 7', value: 128, color: '#65b2ff' },
            { label: 'bit 6', value: 64, color: '#63f2f1' },
            { label: 'bit 5', value: 32, color: '#95ffa4' },
            { label: 'bit 4', value: 16, color: '#a7ff80' },
            { label: 'bit 3', value: 8, color: '#ffb86c' },
            { label: 'bit 2', value: 4, color: '#b9a6ff' },
            { label: 'bit 1', value: 2, color: '#f92672' },
            { label: 'bit 0', value: 1, color: '#8fa3bd' }
          ]
        }
      },
      {
        title: 'Samples per cycle is just a division',
        body: 'Dividing the sampling rate by the signal frequency gives the number of readings you get in one cycle. A 4 Hz sine wave sampled at 32 Hz gives eight readings per cycle. At 8 Hz you get two, which is the minimum that can still show a shape at all: one reading on the way up and one on the way down.\n\nTwo samples per cycle is enough to tell you the frequency and roughly the amplitude, and nothing more. The shape between the samples is unknown, so a signal that looks like a triangle in the samples could be anything in between. Nyquist said this first: to reconstruct a waveform faithfully you need at least two samples per cycle, and in practice rather more than two.',
        code: 'samples per cycle = sample rate / signal frequency\n\n32 Hz / 4 Hz = 8 readings per cycle\n 8 Hz / 4 Hz = 2 readings per cycle\n\nNyquist: at least 2 samples per cycle to\nreconstruct the shape, and more in practice.',
        chart: {
          kind: 'bar',
          title: 'Readings per cycle as the sample rate rises',
          caption: 'The signal is fixed at 4 Hz. Every doubling of the sample rate doubles the readings in each cycle, and with them the detail the samples can capture.',
          data: [
            { label: '8 Hz', value: 2, color: '#f92672' },
            { label: '16 Hz', value: 4, color: '#ffb86c' },
            { label: '24 Hz', value: 6, color: '#a7ff80' },
            { label: '32 Hz', value: 8, color: '#95ffa4' },
            { label: '48 Hz', value: 12, color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'Phase decides which values you capture',
        body: 'The rate tells you how many readings you get, but the phase tells you which ones. If the sampling instants land exactly on the zero crossings, every reading is zero and the record looks flat even though the signal is large. Shift the phase by a quarter cycle and the same signal now shows its peaks and troughs clearly.\n\nThis is why an oscilloscope with a sampling rate only twice the signal frequency can show a trace that changes shape as you move the timebase: the sample positions are moving relative to the signal. It is also why a capture made with the wrong phase cannot be trusted even when the frequency is right.',
        code: 'A 4 Hz sine, sampled at 8 Hz:\n  phase 0    ->  0, 0, 0, 0     looks flat\n  phase pi/4 ->  0.7, -0.7, 0.7, -0.7   shows the shape\n\nRight rate, wrong phase, wrong picture.',
        chart: {
          kind: 'line',
          title: 'The same signal sampled at two phases',
          caption: 'Both captures use eight readings a second. Only the phase differs, and one of them recovers the shape while the other does not.',
          data: [
            { label: '0', value: 0, group: 'phase 0', color: '#65b2ff' },
            { label: '1', value: 0, group: 'phase 0', color: '#65b2ff' },
            { label: '2', value: 0, group: 'phase 0', color: '#65b2ff' },
            { label: '3', value: 0, group: 'phase 0', color: '#65b2ff' },
            { label: '0', value: 0.71, group: 'phase pi/4', color: '#95ffa4' },
            { label: '1', value: -0.71, group: 'phase pi/4', color: '#95ffa4' },
            { label: '2', value: 0.71, group: 'phase pi/4', color: '#95ffa4' },
            { label: '3', value: -0.71, group: 'phase pi/4', color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'Aliasing lies to you',
        body: 'When you sample slower than twice the signal frequency, the samples line up with a different, slower signal and the recorded waveform is not the one on the wire. This is aliasing, and it is the reason a sampling rate is not a quality setting you can lower for speed.\n\nThe practical rule is that the sample rate must be comfortably more than twice the highest frequency you care about. If you are interested in the shape of a 4 Hz wave, 32 Hz gives you eight points a cycle and leaves room to characterise it; 8 Hz gives you the minimum and no margin at all.',
        code: 'Aliasing example:\n  true signal   4 Hz\n  sample rate   6 Hz\n  recorded as   2 Hz\n\nThe record looks like a clean, slower sine.\nIt is not the signal that is there.',
        chart: {
          kind: 'pie',
          title: 'Sampling rate against the 8 samples per cycle we need',
          caption: 'At 32 Hz the 4 Hz signal gets eight readings a cycle, which is enough to characterise the shape. At 8 Hz it gets two, the bare Nyquist minimum, where a phase error costs you the whole waveform.',
          data: [
            { label: '32 Hz — 8 per cycle, safe', value: 32, color: '#95ffa4' },
            { label: '24 Hz — 6 per cycle, usable', value: 24, color: '#a7ff80' },
            { label: '16 Hz — 4 per cycle, coarse', value: 16, color: '#ffb86c' },
            { label: '8 Hz — 2 per cycle, minimum', value: 8, color: '#f92672' }
          ]
        }
      }
    ],
    exam: 'Convert a sample to binary and name its least significant bit, explain why the rightmost bit has weight one, and calculate the samples per cycle for a given rate and frequency. Say why two samples per cycle is the bare minimum and what aliasing is.',
    outcome: 'You can read a sample bit by bit and sanity-check a capture by asking what the sample rate should have been.'
  },

  'Electronics': {
    goal: 'Predict a voltage divider output from the two resistances and see how sensitive it is.',
    material: [
      {
        title: 'Both resistors carry the same current',
        body: 'Two resistors in series across a source share one current, because there is nowhere else for the charge to go. Each resistor drops a share of the supply voltage in proportion to its resistance, so the larger resistor drops the larger voltage.\n\nWith a 12 V source and a 1 kΩ resistor on top, the current is 12 V divided by the total resistance. The midpoint voltage is the drop across the lower resistor: 12 multiplied by the lower resistance divided by the sum of the two.\n\nWith a 3 kΩ lower resistor the midpoint sits at 9 V, which is three quarters of the supply. With 1 kΩ below it is 6 V, exactly half.',
        code: 'Total resistance = R1 + R2\nCurrent           = V / (R1 + R2)\nV at the midpoint = I x R2 = V x R2 / (R1 + R2)\n\n12 V, R1 = 1 kOhm:\n  R2 = 1 kOhm -> 6.00 V\n  R2 = 3 kOhm -> 9.00 V\n  R2 = 9 kOhm -> 10.80 V',
        chart: {
          kind: 'bar',
          title: 'Midpoint voltage as the lower resistor changes',
          caption: 'A 12 V source with a fixed 1 kΩ upper resistor. The output rises steeply at first and then flattens, because the divider approaches the supply voltage asymptotically.',
          data: [
            { label: '1 kΩ', value: 6, color: '#65b2ff' },
            { label: '2 kΩ', value: 8, color: '#63f2f1' },
            { label: '3 kΩ', value: 9, color: '#95ffa4' },
            { label: '5 kΩ', value: 10, color: '#a7ff80' },
            { label: '9 kΩ', value: 10.8, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'The output is measured against ground, not against the top',
        body: 'A multimeter on the midpoint reads the voltage between that point and the ground rail, which is why the divider formula is the one above. Measuring between the top rail and the midpoint gives the drop across the upper resistor instead, and the two readings add up to 12 V.\n\nThe value of the divider is that it scales a signal rather than switching it on and off. If you put 1 V in at the top instead of 12 V, the midpoint becomes 1 V times the same ratio. That is how a sensor output is scaled to a range an ADC can read.',
        code: 'Upper node to midpoint = drop across R1\nMidpoint to ground    = drop across R2\nR1 drop + R2 drop = 12 V always\n\nA 5 V sensor into the same divider:\n  R2 = 3 kOhm -> 5 x 3/4 = 3.75 V out',
        chart: {
          kind: 'pie',
          title: 'Where 12 V goes when the lower resistor is 3 kΩ',
          caption: 'The 1 kΩ upper resistor drops 3 V and the 3 kΩ lower resistor drops 9 V. The midpoint is 9 V above ground, so that is what a meter across the lower resistor reads.',
          data: [
            { label: 'Drop across R1 (1 kΩ)', value: 3, color: '#65b2ff' },
            { label: 'Drop across R2 (3 kΩ)', value: 9, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'Loading changes the reading',
        body: 'The formula assumes nothing is connected to the midpoint. As soon as you attach a voltmeter or a load, that load draws current and the reading falls below the unloaded value. A real meter has a finite input resistance, typically 10 megohms, and the error is small but it is not zero.\n\nThe error is worth calculating rather than assuming. With a 1 kΩ and 3 kΩ divider and a 10 MΩ meter, the meter is roughly a thousand times higher than the divider resistance, so the reading is within a fraction of a per cent of ideal. With a divider built from 10 kΩ and 30 kΩ and the same meter, the meter is only about 33 times higher and the error is now around three per cent.',
        code: 'Loaded value uses R2 in parallel with the meter:\n  R2 || 10 MOhm\n\n1 k / 3 k with a 10 MOhm meter:\n  R2 = 2,999.7 kOhm  ->  8.999 V   (0.01% low)\n10 k / 30 k with a 10 MOhm meter:\n  R2 = 29,910 kOhm    ->  8.974 V   (0.29% low)',
        chart: {
          kind: 'bar',
          title: 'How much the meter loads the divider',
          caption: 'The same divider measured with the same 10 MΩ meter. The lower the divider resistance, the smaller the error, so high-impedance dividers are the ones worth calculating for.',
          data: [
            { label: '1k/3k — error 0.01%', value: 0.01, color: '#95ffa4' },
            { label: '10k/30k — error 0.29%', value: 0.29, color: '#a7ff80' },
            { label: '100k/300k — error 2.8%', value: 2.8, color: '#ffb86c' },
            { label: '1M/3M — error 22%', value: 22, color: '#f92672' }
          ]
        }
      },
      {
        title: 'Ratio, not size, is the design parameter',
        body: 'What matters for scaling is the ratio of the two resistors, and the divider output is that ratio applied to the input. To halve a voltage you need equal resistors; to get three quarters you need the lower one three times the upper one.\n\nThe practical consequence is that the divider draws current from the source all the time, and the power it burns is V² divided by the total resistance. A divider made from very large resistors wastes little power but is easily disturbed by loading; small resistors waste power but are robust. Choosing the total resistance is a trade between the two, and it should be a decision rather than an accident.',
        code: 'Ratio targets:\n  half     R1 = R2\n  3/4      R2 = 3 x R1\n  9/10     R2 = 9 x R1\n\nPower drawn from the source:\n  P = V^2 / (R1 + R2)\n  12 V across 4 kOhm -> 36 mW',
        chart: {
          kind: 'pie',
          title: 'Power drawn by the divider at 12 V',
          caption: 'With 1 kΩ and 3 kΩ the divider draws 3 mA from the supply and burns 36 mW. Halving the resistances doubles the current and quadruples the power, which is the usual reason a divider gets warm.',
          data: [
            { label: 'R1 = 1 kΩ', value: 9, color: '#65b2ff' },
            { label: 'R2 = 3 kΩ', value: 27, color: '#95ffa4' }
          ]
        }
      }
    ],
    exam: 'Calculate the midpoint voltage of a divider from the supply and the two resistances, explain what a voltmeter across the lower resistor reads, and say why a high-impedance meter gives a more accurate result on a high-resistance divider.',
    outcome: 'You can design a divider for a target ratio, predict what a meter will read on it, and know when loading will change your answer.'
  },

  'Model evaluation': {
    goal: 'Read a classifier result as a fraction of what was actually there, and find the examples it missed.',
    material: [
      {
        title: 'Recall asks one question',
        body: 'Recall is the fraction of the actual positives that the model found. It answers "of the things that were really there, how many did we catch".\n\nWith twenty actual positives and sixteen detected, recall is 16 divided by 20, which is 80 per cent. Change the count of detected positives and the formula does not change; the denominator stays at twenty, because that is how many real positives exist. This is the part that trips people up: recall can only reach 100 per cent, and it goes down when the model misses more, never up because of what the model predicted.',
        code: 'Recall (%) = 100 x detected positives / actual positives\n\n16 of 20 detected -> 80%\n 8 of 20 detected -> 40%\n 4 of 20 detected -> 20%\n\nThe denominator is always the truth: 20.',
        chart: {
          kind: 'bar',
          title: 'Recall as the number of detected positives rises',
          caption: 'Twenty actual positives in the validation set. Recall climbs five points for every extra positive found, and reaches 100 per cent only when every one of the twenty is detected.',
          data: [
            { label: '4 detected', value: 20, color: '#f92672' },
            { label: '8 detected', value: 40, color: '#ffb86c' },
            { label: '12 detected', value: 60, color: '#a7ff80' },
            { label: '16 detected', value: 80, color: '#95ffa4' },
            { label: '20 detected', value: 100, color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'Precision is a different question',
        body: 'Precision is the fraction of the model\'s positive predictions that were really positive. It answers "of the things we flagged, how many were genuinely there".\n\nThe two are independent, and a model can be excellent at one and terrible at the other. A model that flags everything has a recall of 100 per cent and a precision equal to the base rate — if positives are rare, that is very poor. A model that flags only the most certain cases has a high precision and a low recall. Which one to optimise is a decision about the cost of the two mistakes, and that decision belongs to the problem, not to the model.',
        code: 'Precision = true positives / all predicted positives\nRecall    = true positives / all actual positives\n\nFlag everything:\n  recall 100%, precision = base rate\nFlag only the certain cases:\n  precision high, recall low\n\nChoose by the cost of each mistake.',
        chart: {
          kind: 'pie',
          title: 'Why a high recall alone is not enough',
          caption: 'A model that flags all twenty positives has perfect recall. If only four of the twenty were really positive, its precision is twenty per cent, because sixteen of its twenty flags were wrong.',
          data: [
            { label: 'True positives', value: 4, color: '#95ffa4' },
            { label: 'False positives', value: 16, color: '#f92672' }
          ]
        }
      },
      {
        title: 'Look at the missed examples, not only the number',
        body: 'The recall figure tells you how many you missed. The missed examples tell you why, and that is where the useful information is. Sort them and look for a pattern: a whole class that the model never gets, a length or a format it fails on, a source it was not trained on.\n\nWhen the misses share a cause, fixing that cause is a data or model change. When they are scattered, the model is probably close to the limit of what the features can separate, and you should expect to change the label quality or accept the number. Writing down a short, specific description of each recurring failure is what turns a metric into a plan.',
        code: 'Triage the misses:\n  group them by class\n  group them by length, format or source\n  note anything the model is confident and wrong about\n\n"A class we never detect" is a data problem.\n"Random misses on one class" is a feature problem.',
        chart: {
          kind: 'bar',
          title: 'Where the four missed positives were hiding',
          caption: 'Sixteen of twenty found and four missed. If the misses share a cause the fix is local; if they are spread evenly the model is at its limit and the number should be accepted.',
          data: [
            { label: 'Detected positives', value: 16, color: '#95ffa4' },
            { label: 'Missed, one cause', value: 3, color: '#ffb86c' },
            { label: 'Missed, scattered', value: 1, color: '#f92672' }
          ]
        }
      },
      {
        title: 'A metric without a baseline is not a result',
        body: 'Eighty per cent recall means nothing on its own. It means something when it is compared against the thing you are replacing: the previous model, a rule-based baseline, or the performance of the simplest possible classifier.\n\nOn an imbalanced dataset, always report the trivial baseline too. If positives are 5 per cent of the data and the model predicts every sample negative, recall is zero — but a random classifier that flags one sample in ten can show a respectable recall while being worse than useless. The confusion matrix is what settles it, because it shows the false positives the single number hides.',
        code: 'Always report alongside recall:\n  precision          what fraction of flags were right\n  the confusion matrix\n  the previous model\'s number\n  the count of actual positives\n\n"Recall went from 62% to 80%" is a result.\n"Recall is 80%" is not.',
        chart: {
          kind: 'bar',
          title: 'Recall against the trivial baselines',
          caption: 'A recall of 80 per cent is impressive only against a starting point. The bar for the simple classifier shows what you would get by flagging samples at random.',
          data: [
            { label: 'Previous model', value: 62, color: '#65b2ff' },
            { label: 'This model', value: 80, color: '#95ffa4' },
            { label: 'Random baseline', value: 50, color: '#ffb86c' },
            { label: 'Predict all negative', value: 0, color: '#f92672' }
          ]
        }
      }
    ],
    exam: 'Calculate recall from the number of detected positives and the actual positives, explain how precision differs from recall, and say what you need alongside a recall figure before you can call it a result.',
    outcome: 'You can read a classifier result, say what the missed examples tell you, and judge a metric against something other than itself.'
  }
};
