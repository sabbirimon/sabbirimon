/**
 * The charts for the course material.
 *
 * Each entry is keyed by the title of the material block it belongs to,
 * and the key is the name of the chapter module it goes in. The chart
 * renderer draws the numbers, so a lesson that talks about a ratio, a
 * budget or a distribution can show it as well as describe it.
 *
 * The charts are drawn from facts the course already states, so they
 * never contradict the text beside them.
 *
 * The file is written by scripts/charts-from-chapters.mjs, which reads
 * the charts back out of the chapter modules. The chapter module is
 * therefore the source of truth, and this file is the index of them.
 */

export const COURSE_CHARTS = {
  'ai-chapters.js': {
    'Low-rank adaptation': {
      kind: 'meters',
      title: 'How many parameters each method trains',
      caption: 'The adapter trains a small pair of matrices instead of the whole weight, which is what makes it cheap.',
      data: [
        { label: 'Full fine-tune', value: 100, max: 100, color: '#f92672' },
        { label: 'LoRA', value: 2, max: 100, color: '#95ffa4' },
        { label: 'Adapters', value: 4, max: 100, color: '#65b2ff' }
      ]
    },
    'The stages': {
      kind: 'bar',
      title: 'The stages of the machine learning lifecycle',
      caption: 'Each stage feeds the next, and the loop runs again when the data drifts.',
      data: [
        { label: 'Collect', value: 1, color: '#65b2ff' },
        { label: 'Prepare', value: 2, color: '#95ffa4' },
        { label: 'Train', value: 3, color: '#ffb86c' },
        { label: 'Evaluate', value: 4, color: '#b9a6ff' },
        { label: 'Deploy', value: 5, color: '#63f2f1' },
        { label: 'Monitor', value: 6, color: '#f92672' }
      ]
    },
    'The four strategies': {
      kind: 'meters',
      title: 'How each release strategy moves the traffic',
      caption: 'Each one trades speed of rollback against the cost of running two versions at once.',
      data: [
        { label: 'Recreate', value: 100, max: 100, color: '#f92672' },
        { label: 'Rolling', value: 50, max: 100, color: '#ffb86c' },
        { label: 'Blue-green', value: 100, max: 100, color: '#65b2ff' },
        { label: 'Canary', value: 10, max: 100, color: '#95ffa4' }
      ]
    },
    'Choosing the weights': {
      kind: 'pie',
      title: 'A canary at ten per cent',
      caption: 'The new version carries a tenth of the traffic and the old version carries the rest. If the error rate stays flat, the weight goes up.',
      data: [
        { label: 'Canary', value: 10, color: '#95ffa4' },
        { label: 'Stable', value: 90, color: '#65b2ff' }
      ]
    },
    'The three kinds of evaluation': {
      kind: 'pie',
      title: 'The three kinds of evaluation',
      caption: 'Each answers a different question. A change can improve one of them and make another worse.',
      data: [
        { label: 'Offline — the dataset', value: 1, color: '#65b2ff' },
        { label: 'Online — the live traffic', value: 1, color: '#95ffa4' },
        { label: 'Human — the judgement', value: 1, color: '#ffb86c' }
      ]
    },
    'What an embedding is': {
      kind: 'meters',
      title: 'What the embedding measures',
      caption: 'The distance between two vectors stands for the similarity of the two texts. Closer means more alike.',
      data: [
        { label: 'Cat — cat', value: 0.12, max: 2, color: '#95ffa4' },
        { label: 'Cat — kitten', value: 0.31, max: 2, color: '#a7ff80' },
        { label: 'Cat — dog', value: 0.78, max: 2, color: '#ffb86c' },
        { label: 'Cat — car', value: 1.64, max: 2, color: '#f92672' }
      ]
    },
    'The agent loop': {
      kind: 'line',
      title: 'One turn of the agent loop',
      caption: 'The model is called, it asks for a tool, the tool runs, and the result goes back in. The loop ends when the model stops asking.',
      data: [
        { label: 'Think', value: 1, group: 'turn', color: '#65b2ff' },
        { label: 'Call a tool', value: 1, group: 'turn', color: '#65b2ff' },
        { label: 'Run the tool', value: 1, group: 'turn', color: '#65b2ff' },
        { label: 'Read the result', value: 1, group: 'turn', color: '#65b2ff' },
        { label: 'Answer', value: 1, group: 'turn', color: '#65b2ff' }
      ]
    },
    'The hub and the spokes': {
      kind: 'pie',
      title: 'The shape of a model hub',
      caption: 'The hub serves the same model to many spokes, so the weights are downloaded once and the adapters stay on the spoke.',
      data: [
        { label: 'Hub — shared weights', value: 1, color: '#65b2ff' },
        { label: 'Spokes — local adapters', value: 4, color: '#95ffa4' }
      ]
    },
    'How the weights move': {
      kind: 'line',
      title: 'The loss over the training steps',
      caption: 'The loss falls quickly at first and then flattens. When it stops falling, more training is only costing time.',
      data: [
        { label: '0', value: 2.4, group: 'training loss', color: '#65b2ff' },
        { label: '100', value: 1.6, group: 'training loss', color: '#65b2ff' },
        { label: '200', value: 1.1, group: 'training loss', color: '#65b2ff' },
        { label: '300', value: 0.8, group: 'training loss', color: '#65b2ff' },
        { label: '400', value: 0.62, group: 'training loss', color: '#65b2ff' },
        { label: '500', value: 0.55, group: 'training loss', color: '#65b2ff' },
        { label: '0', value: 2.5, group: 'validation loss', color: '#95ffa4' },
        { label: '100', value: 1.7, group: 'validation loss', color: '#95ffa4' },
        { label: '200', value: 1.25, group: 'validation loss', color: '#95ffa4' },
        { label: '300', value: 1, group: 'validation loss', color: '#95ffa4' },
        { label: '400', value: 0.9, group: 'validation loss', color: '#95ffa4' },
        { label: '500', value: 0.95, group: 'validation loss', color: '#95ffa4' }
      ]
    }
  },
  'ai-lab-chapters.js': {
    'Compare operating points': {
      kind: 'meters',
      title: 'Two thresholds on the same model',
      caption: 'A lower threshold catches more of the real cases and false alarms with them. The cut is a choice, not a measurement.',
      data: [
        { label: 'Precision at 0.5', value: 91, max: 100, color: '#95ffa4' },
        { label: 'Recall at 0.5', value: 88, max: 100, color: '#65b2ff' },
        { label: 'Precision at 0.8', value: 97, max: 100, color: '#a7ff80' },
        { label: 'Recall at 0.8', value: 62, max: 100, color: '#ffb86c' }
      ]
    },
    'Cost and latency budgets': {
      kind: 'meters',
      title: 'A budget you can hold a request to',
      caption: 'The budget is a limit on both the money and the time. A request that breaks either of them is a failure, not a slow success.',
      data: [
        { label: 'Latency budget used', value: 45, max: 100, color: '#95ffa4' },
        { label: 'Cost budget used', value: 30, max: 100, color: '#65b2ff' },
        { label: 'Token budget used', value: 70, max: 100, color: '#ffb86c' }
      ]
    },
    'Scaling out': {
      kind: 'meters',
      title: 'How the options compare',
      caption: 'Each one buys headroom in a different place, and each one costs something different to operate.',
      data: [
        { label: 'Scale up — bigger machines', value: 40, max: 100, color: '#f92672' },
        { label: 'Scale out — more machines', value: 90, max: 100, color: '#95ffa4' },
        { label: 'Partition the data', value: 70, max: 100, color: '#65b2ff' }
      ]
    },
    'Consistency': {
      kind: 'meters',
      title: 'The consistency models',
      caption: 'The stronger the guarantee, the more the system has to wait for. That is the whole trade.',
      data: [
        { label: 'Eventual', value: 100, max: 100, color: '#95ffa4' },
        { label: 'Read your writes', value: 70, max: 100, color: '#65b2ff' },
        { label: 'Strong', value: 30, max: 100, color: '#f92672' }
      ]
    },
    'The body is JSON': {
      kind: 'bar',
      title: 'The parts of a response',
      caption: 'The status says whether it worked, the body says what it said, and the headers say how to read it.',
      data: [
        { label: 'Status code', value: 1, color: '#65b2ff' },
        { label: 'Headers', value: 1, color: '#95ffa4' },
        { label: 'Body', value: 1, color: '#ffb86c' },
        { label: 'Time taken', value: 1, color: '#b9a6ff' }
      ]
    }
  },
  'c-chapters.js': {
    'The types you will use': {
      kind: 'bar',
      title: 'The types and how many bytes they take',
      caption: 'sizeof is a compile-time constant, so asking for it costs nothing at run time.',
      data: [
        { label: 'char', value: 1, color: '#65b2ff' },
        { label: 'short', value: 2, color: '#95ffa4' },
        { label: 'int', value: 4, color: '#ffb86c' },
        { label: 'long', value: 8, color: '#b9a6ff' },
        { label: 'double', value: 8, color: '#63f2f1' }
      ]
    },
    'An array is a run of memory': {
      kind: 'meters',
      title: 'How the memory is laid out',
      caption: 'The elements sit next to each other, so the address of one plus its index times the size gives the next.',
      data: [
        { label: 'One int', value: 4, max: 40, color: '#65b2ff' },
        { label: 'An array of ten ints', value: 40, max: 40, color: '#95ffa4' }
      ]
    },
    'A string is a char array with a zero at the end': {
      kind: 'bar',
      title: 'The bytes of a short string',
      caption: 'The four letters take four bytes and the terminator takes a fifth. That is why the length is one more than the number of letters.',
      data: [
        { label: 'H', value: 1, color: '#65b2ff' },
        { label: 'e', value: 1, color: '#95ffa4' },
        { label: 'l', value: 1, color: '#ffb86c' },
        { label: 'l', value: 1, color: '#b9a6ff' },
        { label: 'o', value: 1, color: '#63f2f1' },
        { label: ' ', value: 1, color: '#f92672' }
      ]
    },
    'A pointer is an address': {
      kind: 'meters',
      title: 'What a pointer points at',
      caption: 'The pointer holds the address; the size it prints is the size of the address, not of the thing it points at.',
      data: [
        { label: 'Address of an int', value: 4, max: 8, color: '#65b2ff' },
        { label: 'Address of a pointer', value: 8, max: 8, color: '#ffb86c' }
      ]
    },
    'malloc gives you a block of memory': {
      kind: 'bar',
      title: 'The allocation functions and what they give back',
      caption: 'calloc zeroes the memory before handing it over, which saves a loop but costs a pass over the block.',
      data: [
        { label: 'malloc — uninitialised', value: 1, color: '#f92672' },
        { label: 'calloc — zeroed', value: 1, color: '#95ffa4' },
        { label: 'realloc — resized', value: 1, color: '#65b2ff' },
        { label: 'free — released', value: 1, color: '#ffb86c' }
      ]
    }
  },
  'circuits-chapters.js': {
    'Ohm’s law': {
      kind: 'line',
      title: 'Current against voltage for three resistors',
      caption: 'The straight line through the origin is the whole law. The steeper the line, the smaller the resistance.',
      data: [
        { label: '0 V', group: '10 Ω', value: 0, color: '#65b2ff' },
        { label: '1 V', group: '10 Ω', value: 0.1, color: '#65b2ff' },
        { label: '2 V', group: '10 Ω', value: 0.2, color: '#65b2ff' },
        { label: '3 V', group: '10 Ω', value: 0.3, color: '#65b2ff' },
        { label: '0 V', group: '47 Ω', value: 0, color: '#95ffa4' },
        { label: '1 V', group: '47 Ω', value: 0.021, color: '#95ffa4' },
        { label: '2 V', group: '47 Ω', value: 0.043, color: '#95ffa4' },
        { label: '3 V', group: '47 Ω', value: 0.064, color: '#95ffa4' },
        { label: '0 V', group: '100 Ω', value: 0, color: '#ffb86c' },
        { label: '1 V', group: '100 Ω', value: 0.01, color: '#ffb86c' },
        { label: '2 V', group: '100 Ω', value: 0.02, color: '#ffb86c' },
        { label: '3 V', group: '100 Ω', value: 0.03, color: '#ffb86c' }
      ]
    },
    'Why a resistor needs a rating': {
      kind: 'bar',
      title: 'Power dissipated at 5 V',
      caption: 'A quarter-watt resistor is fine up to about 14 V. Past that it gets hot enough to change its value or fail.',
      data: [
        { label: '100 Ω', value: 0.25, color: '#95ffa4' },
        { label: '220 Ω', value: 0.114, color: '#95ffa4' },
        { label: '470 Ω', value: 0.053, color: '#65b2ff' },
        { label: '1 kΩ', value: 0.025, color: '#65b2ff' },
        { label: '10 kΩ', value: 0.0025, color: '#ffb86c' }
      ]
    },
    'Choosing a resistor to limit current': {
      kind: 'line',
      title: 'The current that a series resistor allows',
      caption: 'The smaller the series resistor, the larger the current. Pick the value so the current sits at the rating of the part you are protecting.',
      data: [
        { label: '100 Ω', value: 45, group: 'mA at 5 V', color: '#65b2ff' },
        { label: '220 Ω', value: 20, group: 'mA at 5 V', color: '#65b2ff' },
        { label: '470 Ω', value: 9.4, group: 'mA at 5 V', color: '#65b2ff' },
        { label: '1 kΩ', value: 4.5, group: 'mA at 5 V', color: '#65b2ff' },
        { label: '4.7 kΩ', value: 1, group: 'mA at 5 V', color: '#65b2ff' },
        { label: '100 Ω', value: 180, group: 'mA at 18 V', color: '#95ffa4' },
        { label: '220 Ω', value: 80, group: 'mA at 18 V', color: '#95ffa4' },
        { label: '470 Ω', value: 37, group: 'mA at 18 V', color: '#95ffa4' },
        { label: '1 kΩ', value: 17, group: 'mA at 18 V', color: '#95ffa4' },
        { label: '4.7 kΩ', value: 3.7, group: 'mA at 18 V', color: '#95ffa4' }
      ]
    },
    'Series and parallel': {
      kind: 'bar',
      title: 'Two 1 kΩ resistors, four ways',
      caption: 'In series the values add. In parallel the smaller of two equal resistors is half of one, so four in parallel is a quarter.',
      data: [
        { label: 'One', value: 1000, color: '#65b2ff' },
        { label: 'Two in series', value: 2000, color: '#95ffa4' },
        { label: 'Two in parallel', value: 500, color: '#ffb86c' },
        { label: 'Four in parallel', value: 250, color: '#b9a6ff' }
      ]
    },
    'The formula': {
      kind: 'line',
      title: 'The output of a voltage divider',
      caption: 'As the lower resistor gets smaller the output falls. With equal resistors the output is half the input.',
      data: [
        { label: '1 kΩ', value: 5, group: 'V out with 10 kΩ above', color: '#65b2ff' },
        { label: '2.2 kΩ', value: 3.44, group: 'V out with 10 kΩ above', color: '#65b2ff' },
        { label: '4.7 kΩ', value: 2.04, group: 'V out with 10 kΩ above', color: '#65b2ff' },
        { label: '10 kΩ', value: 1.25, group: 'V out with 10 kΩ above', color: '#65b2ff' },
        { label: '1 kΩ', value: 5, group: 'V out with 1 kΩ above', color: '#95ffa4' },
        { label: '2.2 kΩ', value: 1.39, group: 'V out with 1 kΩ above', color: '#95ffa4' },
        { label: '4.7 kΩ', value: 0.6, group: 'V out with 1 kΩ above', color: '#95ffa4' },
        { label: '10 kΩ', value: 0.25, group: 'V out with 1 kΩ above', color: '#95ffa4' }
      ]
    },
    'The time constant': {
      kind: 'line',
      title: 'The charge of a capacitor over time',
      caption: 'After one time constant the capacitor has reached about 63 per cent of the supply; after five it is within one per cent.',
      data: [
        { label: '0 τ', value: 0, group: 'RC', color: '#65b2ff' },
        { label: '1 τ', value: 63, group: 'RC', color: '#65b2ff' },
        { label: '2 τ', value: 86, group: 'RC', color: '#65b2ff' },
        { label: '3 τ', value: 95, group: 'RC', color: '#65b2ff' },
        { label: '4 τ', value: 98, group: 'RC', color: '#65b2ff' },
        { label: '5 τ', value: 99, group: 'RC', color: '#65b2ff' }
      ]
    },
    'Choosing a time constant': {
      kind: 'bar',
      title: 'Common RC time constants',
      caption: 'The product of the resistance and the capacitance is the time constant, and it decides how fast the circuit responds.',
      data: [
        { label: '1 kΩ × 1 µF', value: 1, color: '#65b2ff' },
        { label: '10 kΩ × 1 µF', value: 10, color: '#95ffa4' },
        { label: '1 kΩ × 10 µF', value: 10, color: '#95ffa4' },
        { label: '10 kΩ × 10 µF', value: 100, color: '#ffb86c' }
      ]
    },
    'Resonance': {
      kind: 'line',
      title: 'The response of an RLC circuit at resonance',
      caption: 'The peak sits at the resonant frequency, and its height is the Q of the circuit. A higher Q means a narrower and taller peak.',
      data: [
        { label: '100 Hz', value: 10, group: 'Q = 5', color: '#65b2ff' },
        { label: '500 Hz', value: 45, group: 'Q = 5', color: '#65b2ff' },
        { label: '1000 Hz', value: 100, group: 'Q = 5', color: '#65b2ff' },
        { label: '1500 Hz', value: 45, group: 'Q = 5', color: '#65b2ff' },
        { label: '2000 Hz', value: 10, group: 'Q = 5', color: '#65b2ff' },
        { label: '100 Hz', value: 4, group: 'Q = 20', color: '#95ffa4' },
        { label: '500 Hz', value: 18, group: 'Q = 20', color: '#95ffa4' },
        { label: '1000 Hz', value: 20, group: 'Q = 20', color: '#95ffa4' },
        { label: '1500 Hz', value: 18, group: 'Q = 20', color: '#95ffa4' },
        { label: '2000 Hz', value: 4, group: 'Q = 20', color: '#95ffa4' }
      ]
    },
    'Damping and Q': {
      kind: 'meters',
      title: 'How damping changes the response',
      caption: 'More resistance means more damping: the peak is lower and wider, and in the limit the circuit stops ringing altogether.',
      data: [
        { label: 'Q = 0.5 (overdamped)', value: 0.5, max: 20, color: '#95ffa4' },
        { label: 'Q = 5', value: 5, max: 20, color: '#65b2ff' },
        { label: 'Q = 20 (ringing)', value: 20, max: 20, color: '#f92672' }
      ]
    }
  },
  'cloud-chapters.js': {
    'The three clouds, the same seven things': {
      kind: 'bar',
      title: 'The same idea under three names',
      caption: 'One course covers the concept; the three clouds only change the words you look up.',
      data: [
        { label: 'AWS', value: 1, color: '#ffb86c' },
        { label: 'Azure', value: 1, color: '#65b2ff' },
        { label: 'GCP', value: 1, color: '#95ffa4' }
      ]
    },
    'Public and private, and the NAT gateway': {
      kind: 'bar',
      title: 'Who can reach whom',
      caption: 'A public instance is reachable from the internet; a private one reaches it only through the NAT gateway.',
      data: [
        { label: 'Public instance — inbound from the internet', value: 1, color: '#f92672' },
        { label: 'Private instance — inbound from the internet', value: 0, color: '#95ffa4' },
        { label: 'Private instance — outbound through the NAT', value: 1, color: '#95ffa4' }
      ]
    },
    'The route table decides the path': {
      kind: 'bar',
      title: 'How the most specific route wins',
      caption: 'A /24 route beats the default route, and that is how traffic is kept inside the network.',
      data: [
        { label: '10.0.2.0/24 — prefix length', value: 24, color: '#65b2ff' },
        { label: '0.0.0.0/0 — prefix length', value: 0, color: '#ffb86c' }
      ]
    },
    'The security group is the stateful firewall': {
      kind: 'bar',
      title: 'What a stateful rule saves you',
      caption: 'An allowed reply comes back automatically, so you never write the return rule.',
      data: [
        { label: 'Rules you write for a request', value: 1, color: '#65b2ff' },
        { label: 'Rules you would write without state', value: 2, color: '#ffb86c' }
      ]
    },
    'The load balancer and the health check': {
      kind: 'bar',
      title: 'A health check that returns 404',
      caption: 'The load balancer believes every instance is broken and takes all of them out of service.',
      data: [
        { label: 'Instances in rotation', value: 0, color: '#f92672' },
        { label: 'Instances out of service', value: 3, color: '#ffb86c' }
      ]
    },
    'Users, roles and the difference between them': {
      kind: 'bar',
      title: 'What each identity carries',
      caption: 'A person has credentials; a role has permissions and borrows a credential for a limited time.',
      data: [
        { label: 'User — stored credentials', value: 1, color: '#f92672' },
        { label: 'Role — stored credentials', value: 0, color: '#95ffa4' },
        { label: 'Role — short-lived credentials', value: 1, color: '#95ffa4' }
      ]
    },
    'The least-privilege policy': {
      kind: 'bar',
      title: 'A wildcard policy against a scoped one',
      caption: 'The wildcard is the same as having no policy, and it is the commonest thing to find in a review.',
      data: [
        { label: 'Wildcard — actions granted', value: 100, color: '#f92672' },
        { label: 'Scoped — actions granted', value: 3, color: '#95ffa4' }
      ]
    },
    'The instance and what it costs': {
      kind: 'bar',
      title: 'What you pay for in each state',
      caption: 'You pay for the hours it runs, not the hours you use it; a stopped instance keeps its disk.',
      data: [
        { label: 'Running — billed hours', value: 1, color: '#f92672' },
        { label: 'Stopped — billed hours', value: 0, color: '#95ffa4' },
        { label: 'Running — disk retained', value: 1, color: '#ffb86c' },
        { label: 'Stopped — disk retained', value: 1, color: '#ffb86c' }
      ]
    },
    'The instance types and the burst credit': {
      kind: 'bar',
      title: 'The three instance families',
      caption: 'The burstable family runs at its baseline once the credits are gone, which is the surprise.',
      data: [
        { label: 'General purpose', value: 2, color: '#65b2ff' },
        { label: 'Compute optimised', value: 3, color: '#ffb86c' },
        { label: 'Memory optimised', value: 2, color: '#b9a6ff' },
        { label: 'Burstable — baseline', value: 1, color: '#f92672' }
      ]
    },
    'The autoscaling group': {
      kind: 'bar',
      title: 'The floor and the ceiling',
      caption: 'The minimum matters as much as the target: two instances survive the first one failing.',
      data: [
        { label: 'Minimum instances', value: 2, color: '#95ffa4' },
        { label: 'Target CPU per cent', value: 50, color: '#ffb86c' }
      ]
    },
    'Spot instances': {
      kind: 'bar',
      title: 'What the notice gives you',
      caption: 'Two minutes is enough to checkpoint and move on, and a system that ignores it loses work.',
      data: [
        { label: 'Notice in minutes', value: 2, color: '#f92672' },
        { label: 'Price against on-demand per cent', value: 70, color: '#95ffa4' }
      ]
    },
    'The serverless function': {
      kind: 'bar',
      title: 'What a function is billed on',
      caption: 'Requests and running time are billed; the time it exists is not.',
      data: [
        { label: 'Requests', value: 1, color: '#65b2ff' },
        { label: 'Running time', value: 1, color: '#ffb86c' },
        { label: 'Idle time', value: 0, color: '#95ffa4' }
      ]
    },
    'The bucket and its two halves': {
      kind: 'bar',
      title: 'What an object store has and has not',
      caption: 'There is no directory and no rename, so a rename is a copy and a delete.',
      data: [
        { label: 'Flat key namespace', value: 1, color: '#65b2ff' },
        { label: 'Directories', value: 0, color: '#f92672' },
        { label: 'Rename', value: 0, color: '#f92672' }
      ]
    },
    'Private by default, and how it stops being': {
      kind: 'bar',
      title: 'The three things that can open a bucket',
      caption: 'The public access block is the safety net, and it should be on before the bucket is used.',
      data: [
        { label: 'Public access block', value: 1, color: '#95ffa4' },
        { label: 'Bucket policy', value: 1, color: '#ffb86c' },
        { label: 'Object ACL', value: 1, color: '#f92672' }
      ]
    },
    'Versioning and the deleted object': {
      kind: 'bar',
      title: 'What a delete does with versioning on',
      caption: 'The delete writes a marker and the old version is still there.',
      data: [
        { label: 'Versions kept after a delete', value: 1, color: '#95ffa4' },
        { label: 'Versions kept without versioning', value: 0, color: '#f92672' }
      ]
    },
    'The managed database': {
      kind: 'bar',
      title: 'Why memory is the thing that runs out first',
      caption: 'A query that spills to disk is a query that is a hundred times slower.',
      data: [
        { label: 'Query in memory', value: 1, color: '#95ffa4' },
        { label: 'Query spilling to disk', value: 100, color: '#f92672' }
      ]
    },
    'The read replica': {
      kind: 'bar',
      title: 'What the replica does and does not give you',
      caption: 'It takes the read load off the primary, and it lags, so a write-then-read can miss its own write.',
      data: [
        { label: 'Reads served by the replica', value: 1, color: '#95ffa4' },
        { label: 'Read-your-write guaranteed', value: 0, color: '#f92672' }
      ]
    },
    'The budget is the first control': {
      kind: 'bar',
      title: 'What a budget alert does',
      caption: 'It notifies you when the spend crosses the threshold; it does not stop anything by itself.',
      data: [
        { label: 'Notifies', value: 1, color: '#95ffa4' },
        { label: 'Caps the spend', value: 0, color: '#f92672' },
        { label: 'Blocks new resources', value: 0, color: '#f92672' }
      ]
    },
    'The instance-hour': {
      kind: 'bar',
      title: 'The instance-hours you pay for',
      caption: 'The hours it runs, not the hours it is used.',
      data: [
        { label: 'Hours billed while running', value: 24, color: '#f92672' },
        { label: 'Hours actually used', value: 6, color: '#95ffa4' }
      ]
    }
  },
  'cloudflare-chapters.js': {
    'The limits on the free plan': {
      kind: 'meters',
      title: 'The Worker limits on the free plan',
      caption: 'The memory and the subrequests are small, but the request allowance is a hundred thousand a day and the CPU is ten milliseconds, which is far more than a request that reads a file and returns it.',
      data: [
        { label: 'Requests a day', value: 100000, max: 100000, color: '#65b2ff' },
        { label: 'CPU per request (ms)', value: 10, max: 100, color: '#95ffa4' },
        { label: 'Memory (MB)', value: 128, max: 128, color: '#ffb86c' },
        { label: 'Subrequests', value: 50, max: 50, color: '#b9a6ff' }
      ]
    },
    'The compatibility date decides the runtime': {
      kind: 'bar',
      title: 'What each part of the config is for',
      caption: 'Every key in the file answers one question: what the Worker is, when its behaviour is pinned, what it may read and where its files come from.',
      data: [
        { label: 'Name', value: 1, color: '#65b2ff' },
        { label: 'Compatibility date', value: 1, color: '#95ffa4' },
        { label: 'Bindings', value: 1, color: '#ffb86c' },
        { label: 'Vars', value: 1, color: '#b9a6ff' },
        { label: 'Assets', value: 1, color: '#63f2f1' }
      ]
    },
    'The commands you will actually use': {
      kind: 'bar',
      title: 'The Wrangler commands',
      caption: 'Most days need three of them: dev to see the change, deploy to publish it, and tail to watch the traffic.',
      data: [
        { label: 'dev', value: 5, color: '#65b2ff' },
        { label: 'deploy', value: 5, color: '#95ffa4' },
        { label: 'tail', value: 4, color: '#ffb86c' },
        { label: 'types', value: 3, color: '#b9a6ff' },
        { label: 'secret put', value: 3, color: '#e879f9' }
      ]
    },
    'The limits of KV': {
      kind: 'meters',
      title: 'The store limits on the free plan',
      caption: 'Each store has a different currency: KV counts reads and writes, D1 counts rows and bytes, and R2 counts gigabytes and operations.',
      data: [
        { label: 'KV reads a day', value: 100000, max: 100000, color: '#65b2ff' },
        { label: 'KV writes a day', value: 1000, max: 1000, color: '#95ffa4' },
        { label: 'D1 rows read a day', value: 5000000, max: 5000000, color: '#ffb86c' },
        { label: 'D1 rows written a day', value: 100000, max: 100000, color: '#b9a6ff' }
      ]
    },
    'Which store to reach for': {
      kind: 'bar',
      title: 'What each store is for',
      caption: 'KV is fast and eventually consistent, D1 is exact and relational, R2 holds large files and Durable Objects hold one live object at a time.',
      data: [
        { label: 'KV', value: 1, color: '#65b2ff' },
        { label: 'D1', value: 1, color: '#95ffa4' },
        { label: 'R2', value: 1, color: '#ffb86c' },
        { label: 'Durable Objects', value: 1, color: '#b9a6ff' }
      ]
    },
    'The four ways to run a statement': {
      kind: 'bar',
      title: 'The four ways to run a statement',
      caption: 'Two of them read and two of them write. The one that returns a single row is first, because it is the most common.',
      data: [
        { label: 'first()', value: 4, color: '#65b2ff' },
        { label: 'all()', value: 3, color: '#95ffa4' },
        { label: 'run()', value: 2, color: '#ffb86c' },
        { label: 'raw()', value: 1, color: '#b9a6ff' }
      ]
    },
    'The free tier and the type rules': {
      kind: 'meters',
      title: 'The D1 limits on the free plan',
      caption: 'The storage is generous, the row size is not, and a statement cannot hold more than a hundred bound parameters.',
      data: [
        { label: 'Storage (GB)', value: 5, max: 10, color: '#65b2ff' },
        { label: 'Row size (KB)', value: 2, max: 2, color: '#95ffa4' },
        { label: 'Statement size (KB)', value: 100, max: 100, color: '#ffb86c' },
        { label: 'Bound parameters', value: 100, max: 100, color: '#b9a6ff' }
      ]
    },
    'Object storage with no egress fee': {
      kind: 'meters',
      title: 'The R2 free tier',
      caption: 'Ten gigabytes a month of storage, a million write operations and ten million read operations. The part that matters most is not on this chart: sending the files out costs nothing at all.',
      data: [
        { label: 'Storage (GB a month)', value: 10, max: 10, color: '#65b2ff' },
        { label: 'Class A operations a month', value: 1000000, max: 1000000, color: '#95ffa4' },
        { label: 'Class B operations a month', value: 10000000, max: 10000000, color: '#ffb86c' }
      ]
    },
    'What egress costs elsewhere': {
      kind: 'bar',
      title: 'The cost of 100 GB of egress',
      caption: 'R2 charges nothing for the traffic leaving the bucket. The other two bill it by the gigabyte, and that is the bill that grows with the traffic.',
      data: [
        { label: 'R2', value: 0, color: '#95ffa4' },
        { label: 'S3', value: 9, color: '#ffb86c' },
        { label: 'GCS', value: 12, color: '#f92672' }
      ]
    },
    'Choosing between the stores': {
      kind: 'bar',
      title: 'Choosing a store by the shape of the data',
      caption: 'A single value read often is KV, a set of rows that must be exact is D1, a file is R2, and one object with a live connection is a Durable Object.',
      data: [
        { label: 'One value, read often', value: 3, color: '#65b2ff' },
        { label: 'Related rows, exact', value: 3, color: '#95ffa4' },
        { label: 'Files and objects', value: 2, color: '#ffb86c' },
        { label: 'One live object', value: 1, color: '#b9a6ff' }
      ]
    },
    'The configuration': {
      kind: 'bar',
      title: 'Where the durable object fits against the other stores',
      caption: 'KV is eventually consistent and read often, D1 is for rows you query, and a Durable Object is for state that one name owns and that has to be exactly right.',
      data: [
        { label: 'KV: eventual, read often', value: 1, color: '#65b2ff' },
        { label: 'D1: rows you query', value: 1, color: '#ffb86c' },
        { label: 'R2: files', value: 1, color: '#b9a6ff' },
        { label: 'Durable Object: exact, one name', value: 1, color: '#95ffa4' }
      ]
    },
    'The cache status header': {
      kind: 'bar',
      title: 'The cache states a response can be in',
      caption: 'HIT means the edge answered, MISS means it went to the origin, DYNAMIC means it was never cached, and BYPASS means a rule sent it past the cache.',
      data: [
        { label: 'HIT', value: 1, color: '#95ffa4' },
        { label: 'MISS', value: 1, color: '#ffb86c' },
        { label: 'DYNAMIC', value: 1, color: '#65b2ff' },
        { label: 'BYPASS', value: 1, color: '#b9a6ff' },
        { label: 'STALE', value: 1, color: '#e879f9' },
        { label: 'EXPIRED', value: 1, color: '#fca5a5' }
      ]
    },
    'Cache-Control and the two clocks': {
      kind: 'bar',
      title: 'Two TTLs, two audiences',
      caption: 'The s-maxage is how long the edge keeps a copy and the max-age is how long the visitor keeps one. They are set separately on purpose.',
      data: [
        { label: 's-maxage (edge)', value: 1, color: '#65b2ff' },
        { label: 'max-age (browser)', value: 1, color: '#95ffa4' },
        { label: 'no-store', value: 1, color: '#ffb86c' },
        { label: 'stale-while-revalidate', value: 1, color: '#b9a6ff' },
        { label: 'stale-if-error', value: 1, color: '#e879f9' }
      ]
    },
    'The order the rules run in': {
      kind: 'bar',
      title: 'The order the firewall runs in',
      caption: 'A custom rule runs first, then the rate limit, then the managed ruleset. The first one to stop the request ends it.',
      data: [
        { label: 'Custom rules', value: 1, color: '#65b2ff' },
        { label: 'Rate limiting', value: 2, color: '#95ffa4' },
        { label: 'Managed ruleset', value: 3, color: '#ffb86c' },
        { label: 'Response rules', value: 4, color: '#b9a6ff' }
      ]
    },
    'Bot management comes in three levels': {
      kind: 'bar',
      title: 'The three levels of bot protection',
      caption: 'Only the first is on the free plan, and the other two need a paid one.',
      data: [
        { label: 'Bot Fight Mode (Free)', value: 1, color: '#95ffa4' },
        { label: 'Super Bot Fight Mode (Pro)', value: 2, color: '#ffb86c' },
        { label: 'Bot Management (Enterprise)', value: 3, color: '#b9a6ff' }
      ]
    },
    'The Gateway policy types': {
      kind: 'bar',
      title: 'The three kinds of Gateway policy',
      caption: 'A DNS rule decides by name, a network rule by address and port, and an HTTP rule by what the request looks like.',
      data: [
        { label: 'DNS', value: 1, color: '#65b2ff' },
        { label: 'Network', value: 2, color: '#95ffa4' },
        { label: 'HTTP', value: 3, color: '#ffb86c' }
      ]
    },
    'The Access application model': {
      kind: 'bar',
      title: 'The kinds of Access application',
      caption: 'A public hostname, a private network and a third-party service each need a different kind of policy.',
      data: [
        { label: 'Self-hosted public hostname', value: 1, color: '#65b2ff' },
        { label: 'Self-hosted private network', value: 2, color: '#95ffa4' },
        { label: 'SaaS application', value: 3, color: '#ffb86c' },
        { label: 'MCP server', value: 4, color: '#b9a6ff' }
      ]
    },
    'Proxied and DNS-only': {
      kind: 'bar',
      title: 'The two kinds of DNS record',
      caption: 'A proxied record hides the origin and turns on the edge features. A DNS-only record exposes the origin and turns them off.',
      data: [
        { label: 'Proxied', value: 2, color: '#95ffa4' },
        { label: 'DNS only', value: 1, color: '#ffb86c' }
      ]
    },
    'Rolling back without a rebuild': {
      kind: 'line',
      title: 'A canary rollout on a version',
      caption: 'The new version takes ten per cent of the traffic while the old one keeps ninety. If nothing breaks, the share moves up; if it does, it goes back to zero without a rebuild.',
      data: [
        { label: 'Start', value: 0, group: 'New version', color: '#95ffa4' },
        { label: 'Canary', value: 10, group: 'New version', color: '#95ffa4' },
        { label: 'Half', value: 50, group: 'New version', color: '#95ffa4' },
        { label: 'All', value: 100, group: 'New version', color: '#95ffa4' },
        { label: 'Start', value: 100, group: 'Old version', color: '#ffb86c' },
        { label: 'Canary', value: 90, group: 'Old version', color: '#ffb86c' },
        { label: 'Half', value: 50, group: 'Old version', color: '#ffb86c' },
        { label: 'All', value: 0, group: 'Old version', color: '#ffb86c' }
      ]
    }
  },
  'data-engineering-chapters.js': {
    'Why the partition matters': {
      kind: 'meters',
      title: 'How much of a table a one-week query reads',
      caption: 'A table partitioned by date and queried over the last week reads one partition, not the whole table.',
      data: [
        { label: 'Read by the query', value: 1, max: 100, color: '#95ffa4' },
        { label: 'Skipped by the query', value: 99, max: 100, color: '#65b2ff' }
      ]
    },
    'The star schema': {
      kind: 'bar',
      title: 'The tables in a star schema',
      caption: 'One fact table holds the measures and each dimension holds one descriptive attribute.',
      data: [
        { label: 'Fact table', value: 1, color: '#ffb86c' },
        { label: 'Dimension tables', value: 4, color: '#65b2ff' }
      ]
    },
    'Slowly changing dimensions': {
      kind: 'bar',
      title: 'What each type does to the old row',
      caption: 'Type 1 loses the history and type 2 keeps it, which is why a report can still be right about last year.',
      data: [
        { label: 'Type 1 — rows kept', value: 1, color: '#f92672' },
        { label: 'Type 2 — rows kept', value: 2, color: '#95ffa4' }
      ]
    },
    'The DAG': {
      kind: 'bar',
      title: 'How a task failure spreads',
      caption: 'A failed task stops everything downstream of it and leaves everything else running.',
      data: [
        { label: 'Tasks stopped', value: 1, color: '#f92672' },
        { label: 'Tasks unaffected', value: 1, color: '#95ffa4' }
      ]
    },
    'Staging, intermediate and mart': {
      kind: 'bar',
      title: 'The three layers and what each one does',
      caption: 'The mart is the only layer a consumer may depend on, and that is what keeps a source change contained.',
      data: [
        { label: 'Staging', value: 1, color: '#65b2ff' },
        { label: 'Intermediate', value: 2, color: '#b9a6ff' },
        { label: 'Mart', value: 3, color: '#ffb86c' }
      ]
    },
    'Materialisation': {
      kind: 'bar',
      title: 'What each materialisation costs',
      caption: 'A view is cheap to write and expensive to read; a table is the other way round.',
      data: [
        { label: 'View — write cost', value: 1, color: '#95ffa4' },
        { label: 'View — read cost', value: 3, color: '#f92672' },
        { label: 'Table — write cost', value: 3, color: '#f92672' },
        { label: 'Table — read cost', value: 1, color: '#95ffa4' }
      ]
    },
    'Tests': {
      kind: 'bar',
      title: 'The two tests that belong on every key',
      caption: 'Unique and not-null catch the mistakes that break every join downstream.',
      data: [
        { label: 'unique', value: 1, color: '#65b2ff' },
        { label: 'not_null', value: 1, color: '#65b2ff' },
        { label: 'Business rules', value: 3, color: '#ffb86c' }
      ]
    },
    'The producer and the consumer': {
      kind: 'bar',
      title: 'How the parallelism scales',
      caption: 'Every partition in a consumer group is read by exactly one consumer, so the ceiling is the partition count.',
      data: [
        { label: 'Partitions', value: 6, color: '#b9a6ff' },
        { label: 'Consumers', value: 3, color: '#63f2f1' },
        { label: 'Partitions per consumer', value: 2, color: '#ffb86c' }
      ]
    },
    'Late data and the watermark': {
      kind: 'bar',
      title: 'What the allowed lateness buys',
      caption: 'A five-minute allowance keeps almost everything and costs five minutes of waiting.',
      data: [
        { label: 'No allowance — records kept', value: 90, color: '#f92672' },
        { label: 'Five minutes — records kept', value: 99, color: '#95ffa4' },
        { label: 'No allowance — wait', value: 0, color: '#f92672' },
        { label: 'Five minutes — wait', value: 5, color: '#ffb86c' }
      ]
    },
    'The small-file problem': {
      kind: 'bar',
      title: 'Ten thousand tiny files against one large one',
      caption: 'The listing and metadata cost dominates the read, which is why compaction exists.',
      data: [
        { label: 'Ten thousand small files', value: 10000, color: '#f92672' },
        { label: 'One compacted file', value: 1, color: '#95ffa4' }
      ]
    },
    'What a full refresh costs': {
      kind: 'bar',
      title: 'What each nightly load writes',
      caption: 'A full refresh writes every row every night; an incremental load writes only what changed.',
      data: [
        { label: 'Full refresh — rows written', value: 100, color: '#f92672' },
        { label: 'Incremental — rows written', value: 2, color: '#95ffa4' }
      ]
    },
    'When a run fails': {
      kind: 'bar',
      title: 'The order of the recovery',
      caption: 'Find the cause, fix it, run the missing window, and only then carry on.',
      data: [
        { label: 'Diagnose', value: 1, color: '#65b2ff' },
        { label: 'Fix the cause', value: 2, color: '#ffb86c' },
        { label: 'Run the missing window', value: 3, color: '#b9a6ff' },
        { label: 'Carry on', value: 4, color: '#95ffa4' }
      ]
    }
  },
  'devops-chapters.js': {
    'An image is a recipe, a container is a running copy': {
      kind: 'bar',
      title: 'Image, container and volume compared',
      caption: 'The image is read-only and shared. The container is the running instance. The volume is the part that outlives it.',
      data: [
        { label: 'Image', value: 1, color: '#65b2ff' },
        { label: 'Container', value: 1, color: '#95ffa4' },
        { label: 'Volume', value: 1, color: '#ffb86c' }
      ]
    },
    'Layers and the cache': {
      kind: 'bar',
      title: 'How much a layer costs to rebuild',
      caption: 'A layer is only rebuilt when the instruction before it changed. That is why the dependency install goes near the top of the file and the source goes near the bottom.',
      data: [
        { label: 'Base image', value: 100, color: '#65b2ff' },
        { label: 'Dependencies', value: 100, color: '#ffb86c' },
        { label: 'Source code', value: 100, color: '#95ffa4' },
        { label: 'Copy source', value: 5, color: '#a7ff80' }
      ]
    },
    'The lifecycle': {
      kind: 'pie',
      title: 'The states a container passes through',
      caption: 'A container is created, started, stopped and removed. Removing it is what actually frees the disk.',
      data: [
        { label: 'Running', value: 1, color: '#95ffa4' },
        { label: 'Paused', value: 1, color: '#ffb86c' },
        { label: 'Exited', value: 1, color: '#65b2ff' },
        { label: 'Removed', value: 1, color: '#2a3049' }
      ]
    },
    'The stages': {
      kind: 'bar',
      title: 'The stages of a pipeline',
      caption: 'Each stage should take minutes, not hours, so a failure is found while the author is still looking at it.',
      data: [
        { label: 'Build', value: 3, color: '#65b2ff' },
        { label: 'Test', value: 5, color: '#95ffa4' },
        { label: 'Security scan', value: 4, color: '#ffb86c' },
        { label: 'Deploy to staging', value: 6, color: '#b9a6ff' },
        { label: 'Deploy to production', value: 8, color: '#f92672' }
      ]
    },
    'What running well means': {
      kind: 'meters',
      title: 'The targets a service is held to',
      caption: 'Availability is a budget over a month, and the latency target is the number that is not crossed.',
      data: [
        { label: 'Availability target', value: 99.9, max: 100, color: '#95ffa4' },
        { label: 'p95 latency target', value: 200, max: 1000, color: '#65b2ff' },
        { label: 'Error budget left', value: 70, max: 100, color: '#ffb86c' }
      ]
    },
    'The service types': {
      kind: 'bar',
      title: 'The Kubernetes service types',
      caption: 'ClusterIP is internal only, NodePort opens a port on every node, LoadBalancer asks the cloud for one, and ExternalName is a name and nothing else.',
      data: [
        { label: 'ClusterIP', value: 1, color: '#65b2ff' },
        { label: 'NodePort', value: 1, color: '#ffb86c' },
        { label: 'LoadBalancer', value: 1, color: '#95ffa4' },
        { label: 'ExternalName', value: 1, color: '#b9a6ff' }
      ]
    },
    'The three signals': {
      kind: 'pie',
      title: 'The three signals of observability',
      caption: 'Metrics say what is happening now, logs say what happened, and traces say how one request travelled through the system.',
      data: [
        { label: 'Metrics', value: 1, color: '#65b2ff' },
        { label: 'Logs', value: 1, color: '#95ffa4' },
        { label: 'Traces', value: 1, color: '#ffb86c' }
      ]
    },
    'The three kinds of metric': {
      kind: 'bar',
      title: 'The three kinds of metric',
      caption: 'A counter only goes up, a gauge goes up and down, and a histogram counts events into buckets of time.',
      data: [
        { label: 'Counter', value: 1, color: '#65b2ff' },
        { label: 'Gauge', value: 1, color: '#95ffa4' },
        { label: 'Histogram', value: 1, color: '#ffb86c' }
      ]
    },
    'The shared responsibility model': {
      kind: 'meters',
      title: 'Who is responsible for what',
      caption: 'The provider keeps the hardware and the platform running. You keep the data, the configuration and the access.',
      data: [
        { label: 'Provider: hardware', value: 100, max: 100, color: '#65b2ff' },
        { label: 'Provider: patching the platform', value: 100, max: 100, color: '#95ffa4' },
        { label: 'You: the data', value: 100, max: 100, color: '#ffb86c' },
        { label: 'You: the configuration', value: 100, max: 100, color: '#b9a6ff' }
      ]
    },
    'Availability and failure': {
      kind: 'meters',
      title: 'Availability against downtime',
      caption: 'Each extra nine costs a lot of availability. The difference between 99.9 and 99.99 is nearly an hour a month.',
      data: [
        { label: '99% — 7 h 12 m a month', value: 99, max: 100, color: '#f92672' },
        { label: '99.9% — 43 m a month', value: 99.9, max: 100, color: '#ffb86c' },
        { label: '99.99% — 4 m a month', value: 99.99, max: 100, color: '#95ffa4' },
        { label: '99.999% — 26 s a month', value: 99.999, max: 100, color: '#65b2ff' }
      ]
    },
    'Latency and throughput': {
      kind: 'line',
      title: 'Latency against concurrency',
      caption: 'Adding workers helps until the queue is gone and the database is the bottleneck. After that, more concurrency only adds waiting.',
      data: [
        { label: '1 worker', value: 100, group: 'ms per request', color: '#65b2ff' },
        { label: '4 workers', value: 30, group: 'ms per request', color: '#65b2ff' },
        { label: '16 workers', value: 22, group: 'ms per request', color: '#65b2ff' },
        { label: '64 workers', value: 45, group: 'ms per request', color: '#65b2ff' },
        { label: '256 workers', value: 120, group: 'ms per request', color: '#65b2ff' }
      ]
    },
    'Consistency and availability': {
      kind: 'meters',
      title: 'The trade the CAP theorem names',
      caption: 'When the network is split you must choose: keep answering and risk being wrong, or stop answering and be right.',
      data: [
        { label: 'Consistency under partition', value: 100, max: 100, color: '#65b2ff' },
        { label: 'Availability under partition', value: 0, max: 100, color: '#f92672' }
      ]
    }
  },
  'django-chapters.js': {
    'The field types': {
      kind: 'bar',
      title: 'The field types and what they map to',
      caption: 'The Django type decides the column type and the validator that runs when the form is checked.',
      data: [
        { label: 'CharField', value: 1, color: '#65b2ff' },
        { label: 'TextField', value: 1, color: '#95ffa4' },
        { label: 'IntegerField', value: 1, color: '#ffb86c' },
        { label: 'BooleanField', value: 1, color: '#b9a6ff' },
        { label: 'DateTimeField', value: 1, color: '#63f2f1' },
        { label: 'ForeignKey', value: 1, color: '#f92672' }
      ]
    },
    'What on_delete means': {
      kind: 'pie',
      title: 'What happens to the rows that point at a deleted one',
      caption: 'The choice decides whether the child rows are deleted, kept and made null, or refused outright.',
      data: [
        { label: 'CASCADE — delete them', value: 40, color: '#f92672' },
        { label: 'PROTECT — refuse', value: 25, color: '#ffb86c' },
        { label: 'SET_NULL — keep them', value: 25, color: '#65b2ff' },
        { label: 'SET_DEFAULT', value: 10, color: '#95ffa4' }
      ]
    },
    'The order matters': {
      kind: 'bar',
      title: 'The order the middleware runs in',
      caption: 'The request goes down the list and the response comes back up it, so the first middleware is the outermost one.',
      data: [
        { label: '1 — Security', value: 1, color: '#65b2ff' },
        { label: '2 — Session', value: 2, color: '#95ffa4' },
        { label: '3 — Common', value: 3, color: '#ffb86c' },
        { label: '4 — Csrf', value: 4, color: '#b9a6ff' },
        { label: '5 — Authentication', value: 5, color: '#63f2f1' },
        { label: '6 — Message', value: 6, color: '#f92672' }
      ]
    },
    'The two kinds of test': {
      kind: 'bar',
      title: 'The two kinds of test',
      caption: 'A unit test checks one piece in isolation; a functional test checks the whole request through the stack.',
      data: [
        { label: 'Unit', value: 1, color: '#65b2ff' },
        { label: 'Functional', value: 1, color: '#95ffa4' }
      ]
    },
    'The serializer': {
      kind: 'bar',
      title: 'What a serializer does for a model',
      caption: 'The serializer is the mirror of the model: it decides which fields cross the boundary and in what form.',
      data: [
        { label: 'Fields', value: 1, color: '#65b2ff' },
        { label: 'Validation', value: 1, color: '#95ffa4' },
        { label: 'Conversion', value: 1, color: '#ffb86c' },
        { label: 'Nested objects', value: 1, color: '#b9a6ff' }
      ]
    }
  },
  'frontend-chapters.js': {
    'The grid': {
      kind: 'meters',
      title: 'The columns at each breakpoint',
      caption: 'Bootstrap is a twelve-column grid. How many of those columns a row uses is what decides the layout.',
      data: [
        { label: 'xs — 1 column', value: 1, max: 12, color: '#65b2ff' },
        { label: 'sm — 6 columns', value: 6, max: 12, color: '#95ffa4' },
        { label: 'md — 6 columns', value: 6, max: 12, color: '#95ffa4' },
        { label: 'lg — 12 columns', value: 12, max: 12, color: '#ffb86c' },
        { label: 'xl — 12 columns', value: 12, max: 12, color: '#ffb86c' }
      ]
    },
    'The breakpoints': {
      kind: 'bar',
      title: 'The breakpoints and what they cover',
      caption: 'Below the smallest breakpoint the layout is one column; between them the grid has more columns.',
      data: [
        { label: 'xs — under 576', value: 1, color: '#65b2ff' },
        { label: 'sm — 576 and up', value: 2, color: '#95ffa4' },
        { label: 'md — 768 and up', value: 3, color: '#ffb86c' },
        { label: 'lg — 992 and up', value: 4, color: '#b9a6ff' },
        { label: 'xl — 1200 and up', value: 5, color: '#63f2f1' }
      ]
    },
    'The spacing and the type scale': {
      kind: 'bar',
      title: 'The spacing scale',
      caption: 'Tailwind uses one scale for every gap, margin and padding, so the page has a rhythm without anybody setting it by hand.',
      data: [
        { label: '1 — 0.25rem', value: 1, color: '#65b2ff' },
        { label: '2 — 0.5rem', value: 2, color: '#95ffa4' },
        { label: '4 — 1rem', value: 4, color: '#ffb86c' },
        { label: '8 — 2rem', value: 8, color: '#b9a6ff' },
        { label: '16 — 4rem', value: 16, color: '#63f2f1' }
      ]
    },
    'The package manager': {
      kind: 'bar',
      title: 'The package managers',
      caption: 'They install the same packages; they differ in the lock file they write and in how they resolve a version.',
      data: [
        { label: 'npm', value: 1, color: '#f92672' },
        { label: 'pnpm', value: 1, color: '#95ffa4' },
        { label: 'yarn', value: 1, color: '#65b2ff' }
      ]
    },
    'Custom properties': {
      kind: 'bar',
      title: 'What a custom property buys you',
      caption: 'A custom property holds a value that can be changed at run time, and it is inherited by everything below it.',
      data: [
        { label: 'Reused', value: 1, color: '#95ffa4' },
        { label: 'Changed at run time', value: 1, color: '#65b2ff' },
        { label: 'Inherited', value: 1, color: '#ffb86c' },
        { label: 'Falls back', value: 1, color: '#b9a6ff' }
      ]
    }
  },
  'java-chapters.js': {
    'The eight primitive types': {
      kind: 'bar',
      title: 'The primitive types and their sizes',
      caption: 'The size is fixed for each primitive, which is why an int is the same on every machine.',
      data: [
        { label: 'byte', value: 8, color: '#65b2ff' },
        { label: 'short', value: 16, color: '#95ffa4' },
        { label: 'int', value: 32, color: '#ffb86c' },
        { label: 'long', value: 64, color: '#b9a6ff' },
        { label: 'float', value: 32, color: '#63f2f1' },
        { label: 'double', value: 64, color: '#f92672' }
      ]
    },
    'Arrays are fixed, lists are not': {
      kind: 'bar',
      title: 'What a fixed size costs',
      caption: 'A fixed array cannot grow, so a new value means a new array and a copy of everything in the old one.',
      data: [
        { label: 'An array of 4', value: 4, color: '#65b2ff' },
        { label: 'An array of 16', value: 16, color: '#95ffa4' },
        { label: 'An array of 64', value: 64, color: '#ffb86c' },
        { label: 'A list of 64', value: 64, color: '#b9a6ff' }
      ]
    },
    'An exception is an object': {
      kind: 'bar',
      title: 'The hierarchy of exceptions',
      caption: 'A catch for Exception catches nearly everything; a catch for a specific type catches only what you meant.',
      data: [
        { label: 'Throwable', value: 1, color: '#2a3049' },
        { label: 'Error', value: 1, color: '#f92672' },
        { label: 'Exception', value: 1, color: '#ffb86c' },
        { label: 'RuntimeException', value: 1, color: '#65b2ff' },
        { label: 'IOException', value: 1, color: '#95ffa4' }
      ]
    },
    'The interfaces you will use': {
      kind: 'meters',
      title: 'How the collections compare',
      caption: 'The choice is between the order, the lookup speed and whether duplicates are allowed.',
      data: [
        { label: 'List — order kept', value: 100, max: 100, color: '#65b2ff' },
        { label: 'Set — no duplicates', value: 100, max: 100, color: '#95ffa4' },
        { label: 'Map — lookup by key', value: 100, max: 100, color: '#ffb86c' },
        { label: 'Queue — first in first out', value: 100, max: 100, color: '#b9a6ff' }
      ]
    }
  },
  'kubernetes-chapters.js': {
    'The image and the layer': {
      kind: 'bar',
      title: 'How a change moves through the layers',
      caption: 'Each layer is cached, so only the layers that changed are rebuilt and pushed.',
      data: [
        { label: 'Base layers rebuilt', value: 0, color: '#95ffa4' },
        { label: 'Application layer rebuilt', value: 1, color: '#ffb86c' }
      ]
    },
    'The order that makes the build fast': {
      kind: 'bar',
      title: 'Copy order in a Dockerfile',
      caption: 'The dependency layer is copied before the source, so a source change does not invalidate the install.',
      data: [
        { label: 'Dependency layer', value: 1, color: '#65b2ff' },
        { label: 'Source layer', value: 2, color: '#ffb86c' }
      ]
    },
    'The multi-stage build': {
      kind: 'bar',
      title: 'What ends up in the final image',
      caption: 'The builder stage is left behind, so the compiler never ships.',
      data: [
        { label: 'Stages in the build', value: 2, color: '#b9a6ff' },
        { label: 'Stages in the final image', value: 1, color: '#95ffa4' }
      ]
    },
    'Running as a normal user': {
      kind: 'bar',
      title: 'Who the process runs as',
      caption: 'A container that runs as root is a container where a shell is one escalation away from the host.',
      data: [
        { label: 'Non-root user', value: 1, color: '#95ffa4' },
        { label: 'Root user', value: 1, color: '#f92672' }
      ]
    },
    'The tag and the digest': {
      kind: 'bar',
      title: 'What a deployment actually pins',
      caption: 'A tag is a name that can be moved; a digest is the content itself.',
      data: [
        { label: 'Tag — mutable', value: 1, color: '#f92672' },
        { label: 'Digest — immutable', value: 1, color: '#95ffa4' }
      ]
    },
    'The deployment and the label': {
      kind: 'bar',
      title: 'The objects a Deployment owns',
      caption: 'The Deployment owns a ReplicaSet, and the ReplicaSet owns the pods.',
      data: [
        { label: 'Deployment', value: 1, color: '#b9a6ff' },
        { label: 'ReplicaSet', value: 1, color: '#65b2ff' },
        { label: 'Pods', value: 3, color: '#ffb86c' }
      ]
    },
    'The service and the stable name': {
      kind: 'bar',
      title: 'The three ways a service can be reached',
      caption: 'Only the LoadBalancer type gets a public address, and the NodePort type opens a port on every node.',
      data: [
        { label: 'ClusterIP — inside the cluster', value: 1, color: '#65b2ff' },
        { label: 'NodePort — on every node', value: 1, color: '#ffb86c' },
        { label: 'LoadBalancer — public address', value: 1, color: '#95ffa4' }
      ]
    },
    'The rolling update': {
      kind: 'bar',
      title: 'The default rolling-update settings',
      caption: 'A quarter may be unavailable at once and a quarter may run above the desired count.',
      data: [
        { label: 'maxUnavailable per cent', value: 25, color: '#ffb86c' },
        { label: 'maxSurge per cent', value: 25, color: '#65b2ff' }
      ]
    },
    'The ConfigMap': {
      kind: 'bar',
      title: 'The two ways a ConfigMap reaches a pod',
      caption: 'A mounted volume updates in place; an environment variable does not.',
      data: [
        { label: 'Volume — updates in place', value: 1, color: '#95ffa4' },
        { label: 'Environment — updates in place', value: 0, color: '#f92672' }
      ]
    },
    'The Secret': {
      kind: 'bar',
      title: 'What a Secret is, and is not',
      caption: 'Base64 is not encryption, so the value needs encryption at rest and tight RBAC.',
      data: [
        { label: 'Encoded in base64', value: 1, color: '#ffb86c' },
        { label: 'Encrypted at rest by default', value: 0, color: '#f92672' }
      ]
    },
    'The quota and the limit range': {
      kind: 'bar',
      title: 'What each one does',
      caption: 'A LimitRange sets the defaults; a ResourceQuota caps the total the namespace may use.',
      data: [
        { label: 'LimitRange — sets defaults', value: 1, color: '#65b2ff' },
        { label: 'ResourceQuota — sets a ceiling', value: 1, color: '#f92672' }
      ]
    },
    'The claim and the class': {
      kind: 'bar',
      title: 'How a claim gets its storage',
      caption: 'The class names the provisioner and the tier, and the binder matches the claim to a volume.',
      data: [
        { label: 'Claim', value: 1, color: '#65b2ff' },
        { label: 'Storage class', value: 1, color: '#b9a6ff' },
        { label: 'Bound volume', value: 1, color: '#95ffa4' }
      ]
    },
    'The access mode': {
      kind: 'bar',
      title: 'The three access modes',
      caption: 'ReadWriteOnce is a node-level restriction, which is why a database pod needs to stay on one node.',
      data: [
        { label: 'ReadWriteOnce — one node', value: 1, color: '#ffb86c' },
        { label: 'ReadWriteMany — many nodes', value: 1, color: '#95ffa4' },
        { label: 'ReadOnlyMany — many nodes, read only', value: 1, color: '#65b2ff' }
      ]
    },
    'The scheduler and the requests': {
      kind: 'bar',
      title: 'What the scheduler reads',
      caption: 'The requests are the reserved amount; the limits are the cap the eviction acts on.',
      data: [
        { label: 'CPU request', value: 1, color: '#65b2ff' },
        { label: 'Memory request', value: 1, color: '#b9a6ff' },
        { label: 'CPU limit', value: 1, color: '#ffb86c' },
        { label: 'Memory limit', value: 1, color: '#f92672' }
      ]
    },
    'The taint and the toleration': {
      kind: 'bar',
      title: 'How a taint keeps pods off a node',
      caption: 'The taint is the refusal and the toleration is the pass for the pods that belong there.',
      data: [
        { label: 'Ordinary pods on the tainted node', value: 0, color: '#f92672' },
        { label: 'Tolerating pods on the tainted node', value: 1, color: '#95ffa4' }
      ]
    },
    'Reading why a pod will not start': {
      kind: 'bar',
      title: 'The common reasons a pod is pending',
      caption: 'The events at the bottom of the describe output name the reason.',
      data: [
        { label: 'Not enough CPU on any node', value: 1, color: '#ffb86c' },
        { label: 'Not enough memory on any node', value: 1, color: '#ffb86c' },
        { label: 'Node selector matches nothing', value: 1, color: '#f92672' },
        { label: 'Image could not be pulled', value: 1, color: '#65b2ff' }
      ]
    },
    'The drain': {
      kind: 'bar',
      title: 'What a drain does in order',
      caption: 'It cordons the node, evicts the pods and honours the disruption budgets on the way.',
      data: [
        { label: 'Cordon', value: 1, color: '#65b2ff' },
        { label: 'Evict the pods', value: 2, color: '#ffb86c' },
        { label: 'Check the budgets', value: 3, color: '#f92672' }
      ]
    },
    'The upgrade': {
      kind: 'bar',
      title: 'The order of a cluster upgrade',
      caption: 'The control plane goes first, then the nodes, one at a time, so the API stays available.',
      data: [
        { label: 'Control plane', value: 1, color: '#b9a6ff' },
        { label: 'First node', value: 2, color: '#65b2ff' },
        { label: 'Remaining nodes', value: 3, color: '#ffb86c' }
      ]
    }
  },
  'lab-chapters.js': {
    'Three ways to declare a name': {
      kind: 'bar',
      title: 'The kinds of scope',
      caption: 'A var is function-scoped and a let or const is block-scoped, which is why a loop variable behaves differently.',
      data: [
        { label: 'Global', value: 1, color: '#65b2ff' },
        { label: 'Function', value: 1, color: '#95ffa4' },
        { label: 'Block', value: 1, color: '#ffb86c' },
        { label: 'Module', value: 1, color: '#b9a6ff' }
      ]
    },
    'setTimeout runs once, later': {
      kind: 'bar',
      title: 'The timers you will use',
      caption: 'A timeout runs once after a delay and an interval keeps running until you clear it.',
      data: [
        { label: 'setTimeout', value: 1, color: '#65b2ff' },
        { label: 'setInterval', value: 1, color: '#95ffa4' },
        { label: 'clearTimeout', value: 1, color: '#ffb86c' },
        { label: 'clearInterval', value: 1, color: '#b9a6ff' }
      ]
    },
    'grid-template-columns sets the columns': {
      kind: 'bar',
      title: 'The grid properties',
      caption: 'The template defines the tracks and the placement properties put the items into them.',
      data: [
        { label: 'grid-template-columns', value: 1, color: '#65b2ff' },
        { label: 'grid-template-rows', value: 1, color: '#95ffa4' },
        { label: 'grid-area', value: 1, color: '#ffb86c' },
        { label: 'gap', value: 1, color: '#b9a6ff' }
      ]
    },
    'The last rule wins': {
      kind: 'bar',
      title: 'The order of the cascade',
      caption: 'Later rules win, but only when they are equally specific. That is where the !important habit starts.',
      data: [
        { label: 'Origin and importance', value: 1, color: '#f92672' },
        { label: 'Specificity', value: 1, color: '#ffb86c' },
        { label: 'Source order', value: 1, color: '#95ffa4' }
      ]
    },
    'The box model can be changed': {
      kind: 'meters',
      title: 'What goes into the box',
      caption: 'The width you set is the content box unless you change the box sizing, which is why padding makes the element grow.',
      data: [
        { label: 'Content', value: 200, max: 400, color: '#65b2ff' },
        { label: 'Padding', value: 40, max: 400, color: '#95ffa4' },
        { label: 'Border', value: 4, max: 400, color: '#ffb86c' },
        { label: 'Margin', value: 40, max: 400, color: '#b9a6ff' }
      ]
    },
    'Display decides how a box behaves': {
      kind: 'bar',
      title: 'The display values you will use',
      caption: 'The value decides how the box is laid out and whether the children can sit beside it.',
      data: [
        { label: 'block', value: 1, color: '#65b2ff' },
        { label: 'inline', value: 1, color: '#95ffa4' },
        { label: 'inline-block', value: 1, color: '#ffb86c' },
        { label: 'flex', value: 1, color: '#b9a6ff' },
        { label: 'grid', value: 1, color: '#63f2f1' },
        { label: 'none', value: 1, color: '#f92672' }
      ]
    },
    'The parent is the flex container': {
      kind: 'bar',
      title: 'The flexbox properties',
      caption: 'The direction decides the main axis; the two distribution properties place the children on the two axes.',
      data: [
        { label: 'flex-direction', value: 1, color: '#65b2ff' },
        { label: 'justify-content', value: 1, color: '#95ffa4' },
        { label: 'align-items', value: 1, color: '#ffb86c' },
        { label: 'flex', value: 1, color: '#b9a6ff' },
        { label: 'gap', value: 1, color: '#63f2f1' }
      ]
    },
    'Grow, shrink and basis share one line': {
      kind: 'bar',
      title: 'The flexbox properties',
      caption: 'The direction decides the main axis; the two distribution properties place the children on the two axes.',
      data: [
        { label: 'flex-direction', value: 1, color: '#65b2ff' },
        { label: 'justify-content', value: 1, color: '#95ffa4' },
        { label: 'align-items', value: 1, color: '#ffb86c' },
        { label: 'flex', value: 1, color: '#b9a6ff' },
        { label: 'gap', value: 1, color: '#63f2f1' }
      ]
    }
  },
  'linux-chapters.js': {
    'What the open source model actually means': {
      kind: 'bar',
      title: 'The licences you will meet',
      caption: 'The permissive licences put no condition on the code you write; the copyleft ones require you to publish the source of anything derived from them.',
      data: [
        { label: 'MIT', value: 4, color: '#95ffa4' },
        { label: 'Apache 2.0', value: 3, color: '#95ffa4' },
        { label: 'BSD', value: 2, color: '#95ffa4' },
        { label: 'LGPL', value: 1, color: '#ffb86c' },
        { label: 'GPL', value: 1, color: '#f92672' }
      ]
    },
    'What Ubuntu adds': {
      kind: 'bar',
      title: 'How long each Ubuntu release is supported',
      caption: 'Even-year releases are the long term support ones. Odd-year releases get nine months, which is enough to try something and not enough to run a server on.',
      data: [
        { label: '24.04 LTS', value: 60, color: '#65b2ff' },
        { label: '22.04 LTS', value: 60, color: '#65b2ff' },
        { label: '20.04 LTS', value: 60, color: '#65b2ff' },
        { label: '26.04 LTS', value: 60, color: '#a7ff80' },
        { label: '25.10', value: 9, color: '#ffb86c' }
      ]
    },
    'The three ways you will meet a Linux machine': {
      kind: 'meters',
      title: 'How heavy each form is',
      caption: 'A container is the lightest because it shares the kernel. A virtual machine carries its own, which is why it can boot a different operating system.',
      data: [
        { label: 'Container', value: 100, max: 400, color: '#95ffa4' },
        { label: 'Virtual machine', value: 400, max: 400, color: '#ffb86c' },
        { label: 'Physical server', value: 400, max: 400, color: '#65b2ff' }
      ]
    },
    'Find out what you are running on': {
      kind: 'bar',
      title: 'What each command tells you',
      caption: 'Four commands cover the questions you ask about a machine you have just been given.',
      data: [
        { label: 'uname -a', value: 1, color: '#65b2ff' },
        { label: 'cat /etc/os-release', value: 1, color: '#65b2ff' },
        { label: 'whoami', value: 1, color: '#95ffa4' },
        { label: 'id', value: 1, color: '#95ffa4' }
      ]
    },
    'Paths are absolute or relative': {
      kind: 'bar',
      title: 'Where each path starts',
      caption: 'An absolute path is written from the root and works from anywhere. A relative path depends on where you are, which is why it fails in a script.',
      data: [
        { label: 'Absolute path', value: 1, color: '#95ffa4' },
        { label: 'Relative path', value: 0, color: '#f92672' }
      ]
    },
    'Setting the permissions': {
      kind: 'bar',
      title: 'The numeric permissions, digit by digit',
      caption: 'Each digit is the sum of read (4), write (2) and execute (1), for the owner, the group and everyone else in that order.',
      data: [
        { label: '4 — read', value: 4, color: '#65b2ff' },
        { label: '2 — write', value: 2, color: '#ffb86c' },
        { label: '1 — execute', value: 1, color: '#95ffa4' }
      ]
    },
    'The directory permissions that catch people out': {
      kind: 'pie',
      title: 'What a 700 directory allows',
      caption: 'A mode of 700 is private to the owner, which is why ~/.ssh is set that way: the key inside is protected even when the key file itself is readable.',
      data: [
        { label: 'The owner', value: 100, color: '#95ffa4' },
        { label: 'The group', value: 0, color: '#2a3049' },
        { label: 'Everyone else', value: 0, color: '#2a3049' }
      ]
    },
    'Where a package comes from': {
      kind: 'bar',
      title: 'Where a package can come from',
      caption: 'The repository is the normal answer. The others are for the software that is not in it, and each one needs a different level of trust.',
      data: [
        { label: 'Ubuntu repository', value: 90, color: '#95ffa4' },
        { label: 'PPA', value: 60, color: '#65b2ff' },
        { label: 'Snap store', value: 50, color: '#ffb86c' },
        { label: 'Flatpak remote', value: 50, color: '#b9a6ff' },
        { label: 'Built from source', value: 20, color: '#f92672' }
      ]
    },
    'Snap, flatpak and the difference': {
      kind: 'meters',
      title: 'How each format carries the dependencies',
      caption: 'A Debian package lists what it needs. A snap and a flatpak carry everything with them, which is why they are bigger and why they behave the same on another machine.',
      data: [
        { label: 'apt package', value: 1, max: 3, color: '#ffb86c' },
        { label: 'snap', value: 3, max: 3, color: '#95ffa4' },
        { label: 'flatpak', value: 3, max: 3, color: '#65b2ff' }
      ]
    },
    'Signals are how you ask a process to stop': {
      kind: 'bar',
      title: 'The signals you will send',
      caption: 'SIGTERM asks politely and can be caught. SIGKILL cannot be caught or ignored, which is why it is the last resort and not the first.',
      data: [
        { label: 'SIGTERM (15)', value: 15, color: '#95ffa4' },
        { label: 'SIGINT (2)', value: 2, color: '#65b2ff' },
        { label: 'SIGHUP (1)', value: 1, color: '#ffb86c' },
        { label: 'SIGKILL (9)', value: 9, color: '#f92672' }
      ]
    },
    'systemd runs the services': {
      kind: 'bar',
      title: 'The commands that run a service',
      caption: 'The same four verbs apply to every unit: start it, stop it, ask it to reload, and see what it is doing.',
      data: [
        { label: 'status', value: 1, color: '#65b2ff' },
        { label: 'start', value: 1, color: '#95ffa4' },
        { label: 'stop', value: 1, color: '#ffb86c' },
        { label: 'restart', value: 1, color: '#b9a6ff' },
        { label: 'enable', value: 1, color: '#63f2f1' }
      ]
    },
    'Reading the routes': {
      kind: 'bar',
      title: 'What each route field tells you',
      caption: 'The destination and the mask say which addresses the route covers; the gateway says where the traffic goes; the metric breaks a tie between two routes to the same place.',
      data: [
        { label: 'Destination', value: 1, color: '#65b2ff' },
        { label: 'Gateway', value: 1, color: '#95ffa4' },
        { label: 'Flags', value: 1, color: '#ffb86c' },
        { label: 'Metric', value: 1, color: '#b9a6ff' }
      ]
    },
    'The space has gone somewhere': {
      kind: 'pie',
      title: 'Where the space on a full disk usually is',
      caption: 'Logs, caches and old images are the three that fill a disk without anybody noticing, and all three are safe to clear.',
      data: [
        { label: 'Logs', value: 40, color: '#f92672' },
        { label: 'Caches', value: 30, color: '#ffb86c' },
        { label: 'Old images', value: 20, color: '#65b2ff' },
        { label: 'Real data', value: 10, color: '#95ffa4' }
      ]
    },
    'Pipes are the point': {
      kind: 'line',
      title: 'What a pipeline does to a stream',
      caption: 'Each stage reads the previous stage’s output and writes its own. The exit status of the whole pipeline is the one of the last stage, unless pipefail is set.',
      data: [
        { label: 'read', group: 'bytes', value: 1000, color: '#65b2ff' },
        { label: 'grep', group: 'bytes', value: 120, color: '#65b2ff' },
        { label: 'sort', group: 'bytes', value: 120, color: '#65b2ff' },
        { label: 'head', group: 'bytes', value: 10, color: '#65b2ff' },
        { label: 'read', group: 'lines', value: 100, color: '#95ffa4' },
        { label: 'grep', group: 'lines', value: 12, color: '#95ffa4' },
        { label: 'sort', group: 'lines', value: 12, color: '#95ffa4' },
        { label: 'head', group: 'lines', value: 1, color: '#95ffa4' }
      ]
    },
    'The updates and the unattended ones': {
      kind: 'bar',
      title: 'How long the security update takes to arrive',
      caption: 'The delay is the time between the fix being published upstream and it reaching your machine, which is what the unattended upgrades are there to shorten.',
      data: [
        { label: 'Upstream publishes', value: 0, color: '#65b2ff' },
        { label: 'Ubuntu builds it', value: 2, color: '#ffb86c' },
        { label: 'Your machine installs it', value: 3, color: '#95ffa4' }
      ]
    },
    'Least privilege, in practice': {
      kind: 'bar',
      title: 'The three checks before an account is made',
      caption: 'The habit is to ask whether the account is needed, what it is allowed to reach, and when it stops being needed.',
      data: [
        { label: 'Is it needed?', value: 1, color: '#95ffa4' },
        { label: 'What can it reach?', value: 1, color: '#65b2ff' },
        { label: 'When does it end?', value: 1, color: '#ffb86c' }
      ]
    }
  },
  'mobile-chapters.js': {
    'The types you will meet first': {
      kind: 'bar',
      title: 'The Swift types you will meet first',
      caption: 'Swift has no implicit conversion, so the type on the right of the assignment is always checked.',
      data: [
        { label: 'Int', value: 1, color: '#65b2ff' },
        { label: 'Double', value: 1, color: '#95ffa4' },
        { label: 'String', value: 1, color: '#ffb86c' },
        { label: 'Bool', value: 1, color: '#b9a6ff' },
        { label: 'Array', value: 1, color: '#63f2f1' },
        { label: 'Dictionary', value: 1, color: '#f92672' }
      ]
    },
    'Optionals: the value or nothing': {
      kind: 'bar',
      title: 'The ways to unwrap an optional',
      caption: 'Each of these asks the same question in a different way: is there a value here?',
      data: [
        { label: 'if let', value: 1, color: '#95ffa4' },
        { label: 'guard let', value: 1, color: '#65b2ff' },
        { label: '?? — default', value: 1, color: '#ffb86c' },
        { label: '! — force', value: 1, color: '#f92672' }
      ]
    },
    'The activity and the composable screen': {
      kind: 'bar',
      title: 'The parts of an Android screen',
      caption: 'The activity hosts the screen and the composable draws it. The state lives above both.',
      data: [
        { label: 'Activity', value: 1, color: '#65b2ff' },
        { label: 'Composable', value: 1, color: '#95ffa4' },
        { label: 'State', value: 1, color: '#ffb86c' },
        { label: 'ViewModel', value: 1, color: '#b9a6ff' }
      ]
    },
    'Flexbox is the layout model': {
      kind: 'bar',
      title: 'The flexbox properties',
      caption: 'The direction decides the main axis, and the justify and align properties place things on the two axes.',
      data: [
        { label: 'flexDirection', value: 1, color: '#65b2ff' },
        { label: 'justifyContent', value: 1, color: '#95ffa4' },
        { label: 'alignItems', value: 1, color: '#ffb86c' },
        { label: 'flex', value: 1, color: '#b9a6ff' },
        { label: 'gap', value: 1, color: '#63f2f1' }
      ]
    }
  },
  'networking-chapters.js': {
    'Seven layers, three jobs': {
      kind: 'bar',
      title: 'What each layer of the OSI model does',
      caption: 'The names are the textbook ones; the three jobs underneath them are what the layers are actually for.',
      data: [
        { label: 'Application', value: 7, color: '#65b2ff' },
        { label: 'Presentation', value: 6, color: '#63f2f1' },
        { label: 'Session', value: 5, color: '#95ffa4' },
        { label: 'Transport', value: 4, color: '#a7ff80' },
        { label: 'Network', value: 3, color: '#ffb86c' },
        { label: 'Data link', value: 2, color: '#b9a6ff' },
        { label: 'Physical', value: 1, color: '#f92672' }
      ]
    },
    'The TCP/IP model you actually configure': {
      kind: 'pie',
      title: 'The TCP/IP model, four layers',
      caption: 'The TCP/IP model is what a device is configured in. It maps onto the seven-layer model, but it is the four-layer version you meet on an interface, a route and a DNS query.',
      data: [
        { label: 'Application', value: 1, color: '#65b2ff' },
        { label: 'Transport', value: 1, color: '#a7ff80' },
        { label: 'Internet', value: 1, color: '#ffb86c' },
        { label: 'Network access', value: 1, color: '#b9a6ff' }
      ]
    },
    'Network, broadcast and hosts': {
      kind: 'bar',
      title: 'How a /24 splits',
      caption: '256 addresses: one is the network, one is the broadcast, and the other 254 are usable hosts.',
      data: [
        { label: 'Network address', value: 1, color: '#65b2ff' },
        { label: 'Usable hosts', value: 254, color: '#95ffa4' },
        { label: 'Broadcast address', value: 1, color: '#f92672' }
      ]
    },
    'Splitting a network': {
      kind: 'bar',
      title: 'Hosts per subnet as the prefix gets longer',
      caption: 'Each extra bit in the prefix halves the number of addresses. This is why /24 is the last prefix a network of any size keeps.',
      data: [
        { label: '/24', value: 254, color: '#95ffa4' },
        { label: '/25', value: 126, color: '#a7ff80' },
        { label: '/26', value: 62, color: '#ffb86c' },
        { label: '/27', value: 30, color: '#63f2f1' },
        { label: '/28', value: 14, color: '#b9a6ff' },
        { label: '/29', value: 6, color: '#f92672' }
      ]
    },
    'IPv6 is a different length': {
      kind: 'meters',
      title: 'Address bits, IPv4 against IPv6',
      caption: 'IPv6 is four times longer in bits. That is why the prefix length, not the number of hosts, is what you do arithmetic on.',
      data: [
        { label: 'IPv4', value: 32, max: 128, color: '#65b2ff' },
        { label: 'IPv6', value: 128, max: 128, color: '#95ffa4' }
      ]
    },
    'The longest prefix wins': {
      kind: 'line',
      title: 'Two routes to the same destination',
      caption: 'The router picks the most specific one, so 10.1.1.0/24 beats 10.0.0.0/8 no matter what the administrative distance says.',
      data: [
        { label: '10.0.0.0/8', value: 8, group: 'prefix', color: '#65b2ff' },
        { label: '10.1.0.0/16', value: 16, group: 'prefix', color: '#ffb86c' },
        { label: '10.1.1.0/24', value: 24, group: 'prefix', color: '#95ffa4' },
        { label: '10.1.1.0/8', value: 8, group: 'admin distance', color: '#b9a6ff' },
        { label: '10.1.0.0/8', value: 8, group: 'admin distance', color: '#b9a6ff' }
      ]
    },
    'Static routes and administrative distance': {
      kind: 'bar',
      title: 'Administrative distance of the common sources',
      caption: 'When two routes cover the same address, the lower distance wins. A directly connected route is always the shortest distance of all.',
      data: [
        { label: 'Connected', value: 0, color: '#95ffa4' },
        { label: 'Static', value: 1, color: '#65b2ff' },
        { label: 'OSPF', value: 110, color: '#ffb86c' },
        { label: 'BGP', value: 20, color: '#b9a6ff' }
      ]
    },
    'VLANs split one switch into several': {
      kind: 'bar',
      title: 'How many VLANs a switch carries',
      caption: 'The number of VLANs is limited by the number of ports on the switch, because one port can only be in one VLAN at a time.',
      data: [
        { label: 'Usable VLAN IDs (1–4094)', value: 4094, color: '#65b2ff' },
        { label: 'Ports on a 48-port switch', value: 48, color: '#ffb86c' }
      ]
    },
    'Spanning tree stops the loops': {
      kind: 'pie',
      title: 'What happens when a loop appears',
      caption: 'A broadcast frame circulates for ever and the storm takes the switch down. Spanning tree puts one port in each loop into blocking state so it cannot happen.',
      data: [
        { label: 'Blocked ports', value: 1, color: '#95ffa4' },
        { label: 'Forwarding ports', value: 3, color: '#65b2ff' }
      ]
    },
    'DHCP hands out the settings': {
      kind: 'bar',
      title: 'The four steps of a DHCP lease',
      caption: 'DISCOVER, OFFER, REQUEST, ACK. The client broadcasts to find a server, and the server broadcasts the answer.',
      data: [
        { label: 'DISCOVER', value: 1, color: '#65b2ff' },
        { label: 'OFFER', value: 1, color: '#ffb86c' },
        { label: 'REQUEST', value: 1, color: '#b9a6ff' },
        { label: 'ACK', value: 1, color: '#95ffa4' }
      ]
    },
    'DNS turns names into addresses': {
      kind: 'line',
      title: 'The records a name can point to',
      caption: 'The type of record decides the answer. The number of seconds beside it is the time to live, which is how long the answer may be cached.',
      data: [
        { label: 'A', group: 'address', value: 1, color: '#65b2ff' },
        { label: 'AAAA', group: 'address', value: 2, color: '#65b2ff' },
        { label: 'CNAME', group: 'alias', value: 3, color: '#95ffa4' },
        { label: 'MX', group: 'mail', value: 4, color: '#ffb86c' },
        { label: 'TXT', group: 'other', value: 5, color: '#b9a6ff' }
      ]
    },
    'NAT lets many hosts share one address': {
      kind: 'meters',
      title: 'Addresses before and after NAT',
      caption: 'The inside hosts each need their own address. The outside sees one public address, which is why the port is part of the translation.',
      data: [
        { label: 'Public addresses before', value: 1, max: 1, color: '#f92672' },
        { label: 'Public addresses after', value: 1, max: 1, color: '#95ffa4' },
        { label: 'Private hosts behind', value: 50, max: 50, color: '#65b2ff' }
      ]
    },
    'Three kinds of cross-site scripting': {
      kind: 'bar',
      title: 'Where the payload travels in each kind of XSS',
      caption: 'The three kinds differ only in the route the payload takes. DOM stays in the browser, reflected goes out and comes back, and stored is saved and replayed to every later visitor.',
      data: [
        { label: 'DOM — browser only', value: 1, color: '#65b2ff' },
        { label: 'Reflected — out and back', value: 2, color: '#ffb86c' },
        { label: 'Stored — saved and replayed', value: 3, color: '#f92672' }
      ]
    },
    'Sanitising is cleaning, encoding is quoting': {
      kind: 'meters',
      title: 'What each technique has to get right',
      caption: 'Encoding has to be right for one context; sanitising has to be right for the whole language. Output encoding is the fix you can rely on when the value is plain data.',
      data: [
        { label: 'HTML body encoding', value: 100, max: 100, color: '#95ffa4' },
        { label: 'HTML attribute encoding', value: 100, max: 100, color: '#95ffa4' },
        { label: 'JavaScript string encoding', value: 100, max: 100, color: '#95ffa4' },
        { label: 'URL encoding', value: 100, max: 100, color: '#95ffa4' },
        { label: 'Sanitiser — known gaps', value: 70, max: 100, color: '#ffb86c' },
        { label: 'Hand-written regex filter', value: 25, max: 100, color: '#f92672' }
      ]
    },
    'Allowlist, never blocklist': {
      kind: 'bar',
      title: 'Elements the SVG allowlist keeps and drops',
      caption: 'The allowlist is small on purpose. Everything not named is dropped, which is why a tag the author has never seen cannot get in.',
      data: [
        { label: 'Allowed', value: 9, color: '#95ffa4' },
        { label: 'Dropped', value: 1000, color: '#f92672' }
      ]
    },
    'A Kubernetes Secret is base64, not encryption': {
      kind: 'meters',
      title: 'What each protection is actually worth',
      caption: 'Base64 in a manifest protects the value from nothing an attacker cannot already do. Encryption at rest with a key held elsewhere is what actually protects it.',
      data: [
        { label: 'Base64 in a Secret', value: 5, max: 100, color: '#f92672' },
        { label: 'Plain text in a tfvars', value: 0, max: 100, color: '#f92672' },
        { label: 'Sealed or external secret', value: 80, max: 100, color: '#ffb86c' },
        { label: 'Encrypted at rest in etcd', value: 90, max: 100, color: '#95ffa4' },
        { label: 'KMS key held outside the cluster', value: 100, max: 100, color: '#95ffa4' }
      ]
    },
    'Reading a capture for signs of tampering': {
      kind: 'bar',
      title: 'What a capture tells you that a page does not',
      caption: 'Each of these is invisible when you only look at the rendered page. The capture shows the bytes that actually crossed the wire.',
      data: [
        { label: 'Injected script in a response', value: 1, color: '#f92672' },
        { label: 'Unencrypted credentials', value: 1, color: '#f92672' },
        { label: 'Unexpected outbound request', value: 1, color: '#ffb86c' },
        { label: 'Body longer than the page', value: 1, color: '#ffb86c' },
        { label: 'Extra session cookie', value: 1, color: '#b9a6ff' },
        { label: 'Request the page never made', value: 1, color: '#65b2ff' }
      ]
    },
    'Reporting a finding honestly': {
      kind: 'pie',
      title: 'What a good report is made of',
      caption: 'The impact and the fix are the two parts the owner acts on. Everything else is the evidence that lets them believe you.',
      data: [
        { label: 'Reproduction steps', value: 25, color: '#65b2ff' },
        { label: 'Evidence', value: 20, color: '#63f2f1' },
        { label: 'Impact', value: 25, color: '#ffb86c' },
        { label: 'Fix', value: 30, color: '#95ffa4' }
      ]
    },
    'Two bands, two jobs': {
      kind: 'meters',
      title: 'The 2.4 GHz and 5 GHz bands',
      caption: 'The lower band reaches further and goes through walls; the higher band carries more and is crowded less, but it does not travel as well.',
      data: [
        { label: '2.4 GHz — range', value: 100, max: 100, color: '#ffb86c' },
        { label: '2.4 GHz — throughput', value: 40, max: 100, color: '#ffb86c' },
        { label: '5 GHz — range', value: 55, max: 100, color: '#65b2ff' },
        { label: '5 GHz — throughput', value: 100, max: 100, color: '#65b2ff' }
      ]
    },
    'Signal is measured in dBm': {
      kind: 'line',
      title: 'Signal strength against distance',
      caption: 'The reading is logarithmic, so a change of ten in the number is a change of ten times in the power. The usable range of a good access point is roughly −50 dBm to −70 dBm.',
      data: [
        { label: '1 m', value: -35, group: 'signal', color: '#65b2ff' },
        { label: '5 m', value: -48, group: 'signal', color: '#65b2ff' },
        { label: '10 m', value: -55, group: 'signal', color: '#65b2ff' },
        { label: '20 m', value: -62, group: 'signal', color: '#65b2ff' },
        { label: '50 m', value: -72, group: 'signal', color: '#65b2ff' },
        { label: 'usable', value: -70, group: 'threshold', color: '#f92672' },
        { label: 'unusable', value: -80, group: 'threshold', color: '#f92672' }
      ]
    },
    'The address is longer and the prefix is longer': {
      kind: 'meters',
      title: 'Address bits, IPv4 against IPv6',
      caption: 'An IPv6 address is written as eight groups of four hex digits, and the prefix is usually /64.',
      data: [
        { label: 'IPv4', value: 32, max: 128, color: '#65b2ff' },
        { label: 'IPv6', value: 128, max: 128, color: '#95ffa4' }
      ]
    },
    'Types of IPv6 address': {
      kind: 'pie',
      title: 'The kinds of IPv6 address',
      caption: 'Global unicast is the one you route. The link-local and unique-local kinds exist so a network keeps working before it has been given a public address.',
      data: [
        { label: 'Global unicast', value: 1, color: '#95ffa4' },
        { label: 'Link-local', value: 1, color: '#ffb86c' },
        { label: 'Unique local', value: 1, color: '#65b2ff' },
        { label: 'Multicast', value: 1, color: '#b9a6ff' }
      ]
    },
    'SLAAC and DHCPv6': {
      kind: 'bar',
      title: 'How a host gets an IPv6 address',
      caption: 'SLAAC lets the host build its own address from the router advertisements, which is the default. DHCPv6 hands one out instead, in one of two forms.',
      data: [
        { label: 'SLAAC (default)', value: 90, color: '#95ffa4' },
        { label: 'DHCPv6 stateless', value: 40, color: '#65b2ff' },
        { label: 'DHCPv6 stateful', value: 20, color: '#ffb86c' }
      ]
    },
    'ICMPv6 does more than ping': {
      kind: 'bar',
      title: 'The ICMPv6 messages that matter',
      caption: 'Neighbor discovery is built on ICMPv6, which is why the protocol is required on every IPv6 link and cannot simply be filtered.',
      data: [
        { label: 'Echo request / reply', value: 1, color: '#65b2ff' },
        { label: 'Router solicitation', value: 1, color: '#95ffa4' },
        { label: 'Router advertisement', value: 1, color: '#95ffa4' },
        { label: 'Neighbor solicitation', value: 1, color: '#ffb86c' },
        { label: 'Neighbor advertisement', value: 1, color: '#ffb86c' },
        { label: 'Redirect', value: 1, color: '#b9a6ff' }
      ]
    },
    'The address is private or global': {
      kind: 'pie',
      title: 'The IPv6 address ranges you will meet',
      caption: 'Global unicast is routable on the internet. The other two are not, and a packet from them should never be routed.',
      data: [
        { label: 'Global unicast (2000::/3)', value: 1, color: '#95ffa4' },
        { label: 'Unique local (fc00::/7)', value: 1, color: '#65b2ff' },
        { label: 'Link-local (fe80::/10)', value: 1, color: '#ffb86c' }
      ]
    },
    'Make the wire worse on purpose': {
      kind: 'meters',
      title: 'The impairments you can add to a link',
      caption: 'Containerlab can delay, drop and corrupt packets on a link so you can watch what the protocols do about it.',
      data: [
        { label: 'Delay', value: 100, max: 100, color: '#65b2ff' },
        { label: 'Loss', value: 60, max: 100, color: '#ffb86c' },
        { label: 'Corruption', value: 40, max: 100, color: '#f92672' },
        { label: 'Bandwidth', value: 80, max: 100, color: '#95ffa4' }
      ]
    },
    'Two blueprints, one exam number': {
      kind: 'bar',
      title: 'How the weight moves between the two blueprints',
      caption: 'The v2.0 blueprint is less about theory and more about how networks are built, operated and secured.',
      data: [
        { label: 'Foundations → Infrastructure', value: 20, color: '#65b2ff' },
        { label: 'Access → Switching', value: 20, color: '#63f2f1' },
        { label: 'Connectivity → Routing', value: 25, color: '#95ffa4' },
        { label: 'Services + Security', value: 10, color: '#ffb86c' },
        { label: 'Automation → AI and Ops', value: 10, color: '#b9a6ff' }
      ]
    },
    'What v2.0 adds': {
      kind: 'meters',
      title: 'The weight of the new v2.0 material',
      caption: 'Most of what v2.0 adds sits in two domains: the network infrastructure domain and the network services and security domain.',
      data: [
        { label: 'AI and network operations', value: 10, max: 100, color: '#f92672' },
        { label: 'Infrastructure and virtualisation', value: 25, max: 100, color: '#65b2ff' },
        { label: 'Services and security', value: 20, max: 100, color: '#ffb86c' }
      ]
    }
  },
  'node-chapters.js': {
    'The event loop': {
      kind: 'bar',
      title: 'The phases of the event loop',
      caption: 'Each phase has its own queue of callbacks and the loop moves through them in order, once per turn.',
      data: [
        { label: 'Timers', value: 1, color: '#65b2ff' },
        { label: 'Pending callbacks', value: 1, color: '#95ffa4' },
        { label: 'Poll', value: 1, color: '#ffb86c' },
        { label: 'Check', value: 1, color: '#b9a6ff' },
        { label: 'Close callbacks', value: 1, color: '#63f2f1' }
      ]
    },
    'The semver range': {
      kind: 'bar',
      title: 'The range operators',
      caption: 'The character before the version says how much may change: the patch, the minor or anything at all.',
      data: [
        { label: '^1.2.3 — patch and minor', value: 1, color: '#65b2ff' },
        { label: '~1.2.3 — patch only', value: 1, color: '#95ffa4' },
        { label: '1.2.3 — exactly', value: 1, color: '#f92672' },
        { label: '* — anything', value: 1, color: '#ffb86c' }
      ]
    },
    'The goroutines and the channels': {
      kind: 'bar',
      title: 'The pieces of a Go program',
      caption: 'A goroutine is cheap, and a channel is how two of them pass work to each other.',
      data: [
        { label: 'goroutine', value: 1, color: '#65b2ff' },
        { label: 'channel', value: 1, color: '#95ffa4' },
        { label: 'select', value: 1, color: '#ffb86c' },
        { label: 'sync.WaitGroup', value: 1, color: '#b9a6ff' }
      ]
    },
    'The multi-stage build': {
      kind: 'meters',
      title: 'What each stage leaves behind',
      caption: 'The compiler stage throws the source away, so the image that is sent does not carry a compiler or the source tree.',
      data: [
        { label: 'Builder image', value: 800, max: 800, color: '#f92672' },
        { label: 'Final image', value: 100, max: 800, color: '#95ffa4' }
      ]
    },
    'The worker pool': {
      kind: 'line',
      title: 'How a pool drains a queue',
      caption: 'Fixed workers take the work off the queue at the rate they can manage it, and the queue is what tells you when they are too few.',
      data: [
        { label: 't=0', value: 100, group: 'queued', color: '#65b2ff' },
        { label: 't=1', value: 80, group: 'queued', color: '#65b2ff' },
        { label: 't=2', value: 60, group: 'queued', color: '#65b2ff' },
        { label: 't=3', value: 40, group: 'queued', color: '#65b2ff' },
        { label: 't=4', value: 20, group: 'queued', color: '#65b2ff' },
        { label: 't=5', value: 0, group: 'queued', color: '#65b2ff' }
      ]
    }
  },
  'php-chapters.js': {
    'PHP runs on the server': {
      kind: 'line',
      title: 'The round trip of a page request',
      caption: 'The request goes to the server, the script runs, and the response comes back. Nothing the browser draws is drawn by the script.',
      data: [
        { label: 'Request', value: 1, group: 'ms', color: '#65b2ff' },
        { label: 'PHP runs', value: 12, group: 'ms', color: '#65b2ff' },
        { label: 'Database', value: 8, group: 'ms', color: '#65b2ff' },
        { label: 'Response', value: 2, group: 'ms', color: '#65b2ff' }
      ]
    },
    'The comparison operators': {
      kind: 'bar',
      title: 'The comparison operators',
      caption: 'The loose ones compare after converting, which is why "10 apples" == 10 is true and is almost never what you meant.',
      data: [
        { label: '== loose', value: 1, color: '#f92672' },
        { label: '=== strict', value: 1, color: '#95ffa4' },
        { label: '!= loose', value: 1, color: '#f92672' },
        { label: '!== strict', value: 1, color: '#95ffa4' },
        { label: '<> loose', value: 1, color: '#f92672' }
      ]
    },
    'The functions that reshape an array': {
      kind: 'bar',
      title: 'The functions that reshape an array',
      caption: 'These take an array and give back an array in a different shape or order.',
      data: [
        { label: 'array_map()', value: 1, color: '#65b2ff' },
        { label: 'array_filter()', value: 1, color: '#95ffa4' },
        { label: 'array_reduce()', value: 1, color: '#ffb86c' },
        { label: 'array_merge()', value: 1, color: '#b9a6ff' },
        { label: 'array_slice()', value: 1, color: '#63f2f1' }
      ]
    },
    'The superglobals': {
      kind: 'bar',
      title: 'The superglobals and what they hold',
      caption: 'Each one is a different kind of input, and each one needs to be read in a different way.',
      data: [
        { label: '$_GET', value: 1, color: '#65b2ff' },
        { label: '$_POST', value: 1, color: '#95ffa4' },
        { label: '$_SERVER', value: 1, color: '#ffb86c' },
        { label: '$_SESSION', value: 1, color: '#b9a6ff' },
        { label: '$_COOKIE', value: 1, color: '#63f2f1' },
        { label: '$_FILES', value: 1, color: '#f92672' }
      ]
    },
    'The session id and the fixation attack': {
      kind: 'bar',
      title: 'The parts of a session',
      caption: 'The identifier is what the browser carries; the data stays on the server. That is why the identifier must be replaced at sign-in.',
      data: [
        { label: 'Session identifier', value: 1, color: '#65b2ff' },
        { label: 'Session data on the server', value: 1, color: '#95ffa4' },
        { label: 'Cookie', value: 1, color: '#ffb86c' }
      ]
    },
    'Why the parameters matter': {
      kind: 'bar',
      title: 'What a prepared statement changes',
      caption: 'The values never become part of the SQL text, so a quote in the input is just a character.',
      data: [
        { label: 'Statement is parsed once', value: 1, color: '#95ffa4' },
        { label: 'Values are bound', value: 1, color: '#65b2ff' },
        { label: 'Input is treated as data', value: 1, color: '#a7ff80' }
      ]
    }
  },
  'python-chapters.js': {
    'Integers and decimals': {
      kind: 'bar',
      title: 'What the two number types get wrong',
      caption: 'The floating point number cannot hold 0.1 exactly, so the error accumulates. The Decimal type holds the number as written.',
      data: [
        { label: '0.1 + 0.2 with float', value: 0.30000000000000004, color: '#f92672' },
        { label: '0.1 + 0.2 with Decimal', value: 0.3, color: '#95ffa4' }
      ]
    },
    'The string methods': {
      kind: 'bar',
      title: 'The string methods you will use daily',
      caption: 'Most of the work on a string is done by one of these five.',
      data: [
        { label: 'strip()', value: 1, color: '#65b2ff' },
        { label: 'split()', value: 1, color: '#95ffa4' },
        { label: 'replace()', value: 1, color: '#ffb86c' },
        { label: 'join()', value: 1, color: '#b9a6ff' },
        { label: 'startswith()', value: 1, color: '#63f2f1' }
      ]
    },
    'The summary statistics': {
      kind: 'bar',
      title: 'The summary statistics of one array',
      caption: 'The mean moves with the outliers; the median does not. That difference is why a median is often the safer summary.',
      data: [
        { label: 'Mean', value: 50.5, color: '#65b2ff' },
        { label: 'Median', value: 50.5, color: '#95ffa4' },
        { label: 'Minimum', value: 1, color: '#ffb86c' },
        { label: 'Maximum', value: 100, color: '#b9a6ff' }
      ]
    },
    'Broadcasting': {
      kind: 'meters',
      title: 'How the shapes are matched',
      caption: 'The smaller shape is repeated across the larger one until the two agree. A dimension of one is the one that repeats.',
      data: [
        { label: 'Column of 3 rows', value: 3, max: 6, color: '#65b2ff' },
        { label: 'Row of 6 columns', value: 6, max: 6, color: '#95ffa4' },
        { label: 'Result', value: 6, max: 6, color: '#ffb86c' }
      ]
    },
    'Grouping and summarising': {
      kind: 'bar',
      title: 'Sales by region',
      caption: 'A groupby followed by an aggregate turns a table of rows into one number per group.',
      data: [
        { label: 'North', value: 4200, color: '#65b2ff' },
        { label: 'South', value: 3800, color: '#95ffa4' },
        { label: 'East', value: 5100, color: '#ffb86c' },
        { label: 'West', value: 2900, color: '#b9a6ff' }
      ]
    },
    'The common plots': {
      kind: 'bar',
      title: 'The plots you will make most',
      caption: 'Which plot you reach for is decided by the question: a comparison, a distribution, a relationship or a part of a whole.',
      data: [
        { label: 'Bar — comparison', value: 1, color: '#65b2ff' },
        { label: 'Histogram — distribution', value: 2, color: '#95ffa4' },
        { label: 'Scatter — relationship', value: 3, color: '#ffb86c' },
        { label: 'Line — over time', value: 4, color: '#b9a6ff' },
        { label: 'Pie — share', value: 5, color: '#63f2f1' }
      ]
    }
  },
  'react-chapters.js': {
    'The three ways': {
      kind: 'bar',
      title: 'The three ways to render conditionally',
      caption: 'Only one of the three can return nothing. The other two return markup with a hole in it.',
      data: [
        { label: 'Ternary', value: 1, color: '#65b2ff' },
        { label: 'Logical AND', value: 1, color: '#95ffa4' },
        { label: 'Early return', value: 1, color: '#ffb86c' }
      ]
    },
    'Choosing a key': {
      kind: 'meters',
      title: 'How good each key is',
      caption: 'An id from the data survives every change to the list. An index does not, and neither does the value itself.',
      data: [
        { label: 'A stable id', value: 100, max: 100, color: '#95ffa4' },
        { label: 'The index', value: 30, max: 100, color: '#ffb86c' },
        { label: 'The value', value: 10, max: 100, color: '#f92672' }
      ]
    },
    'The three moments': {
      kind: 'bar',
      title: 'The three moments of a component',
      caption: 'Mount, update and unmount. The cleanup runs on unmount, and on every update that depends changed.',
      data: [
        { label: 'Mount', value: 1, color: '#65b2ff' },
        { label: 'Update', value: 1, color: '#95ffa4' },
        { label: 'Unmount', value: 1, color: '#ffb86c' }
      ]
    },
    'The rules of hooks': {
      kind: 'bar',
      title: 'The rules of hooks',
      caption: 'Two rules, and both of them exist so the order of the calls can be the same on every render.',
      data: [
        { label: 'Only at the top level', value: 1, color: '#95ffa4' },
        { label: 'Only in a function component', value: 1, color: '#ffb86c' }
      ]
    },
    'The three kinds of state': {
      kind: 'pie',
      title: 'The three kinds of state',
      caption: 'Local state belongs to one component, lifted state belongs to the nearest common parent, and server state belongs to the server and is fetched.',
      data: [
        { label: 'Local', value: 1, color: '#65b2ff' },
        { label: 'Lifted', value: 1, color: '#95ffa4' },
        { label: 'Server', value: 1, color: '#ffb86c' }
      ]
    },
    'Choosing': {
      kind: 'pie',
      title: 'Where state should live',
      caption: 'The rule is to keep the state as low in the tree as it can be while still reaching everything that needs it.',
      data: [
        { label: 'Local state', value: 60, color: '#95ffa4' },
        { label: 'Context', value: 25, color: '#65b2ff' },
        { label: 'A store', value: 15, color: '#ffb86c' }
      ]
    }
  },
  'security-chapters.js': {
    'The vocabulary': {
      kind: 'bar',
      title: 'The five words and how they relate',
      caption: 'An asset has a vulnerability, a threat exploits it, and a control reduces the resulting risk.',
      data: [
        { label: 'Asset — what you protect', value: 1, color: '#65b2ff' },
        { label: 'Vulnerability — the weakness', value: 1, color: '#ffb86c' },
        { label: 'Threat — the cause of harm', value: 1, color: '#f92672' },
        { label: 'Control — the measure', value: 1, color: '#95ffa4' },
        { label: 'Risk — what you measure', value: 1, color: '#b9a6ff' }
      ]
    },
    'The scoring and the policy': {
      kind: 'bar',
      title: 'What drives the score',
      caption: 'Severity alone is an input; the asset value and the exploitability decide the order.',
      data: [
        { label: 'Severity', value: 1, color: '#ffb86c' },
        { label: 'Exploitability', value: 1, color: '#f92672' },
        { label: 'Asset value', value: 1, color: '#65b2ff' }
      ]
    },
    'The three primitives': {
      kind: 'bar',
      title: 'The three primitives and what each one gives',
      caption: 'Hashing checks equality, symmetric encryption hides data, asymmetric encryption signs and agrees.',
      data: [
        { label: 'Hashing — integrity', value: 1, color: '#65b2ff' },
        { label: 'Symmetric — confidentiality', value: 1, color: '#b9a6ff' },
        { label: 'Asymmetric — authenticity', value: 1, color: '#95ffa4' }
      ]
    },
    'The symmetric cipher and the nonce': {
      kind: 'bar',
      title: 'Why the nonce is never reused',
      caption: 'The same key and the same nonce give the same ciphertext, and that is what breaks it.',
      data: [
        { label: 'Unique nonce — safe', value: 1, color: '#95ffa4' },
        { label: 'Reused nonce — safe', value: 0, color: '#f92672' }
      ]
    },
    'The key derivation function': {
      kind: 'bar',
      title: 'Why the work factor exists',
      caption: 'The factor is set so that each guess costs the attacker far more than it costs the server.',
      data: [
        { label: 'Server cost per login', value: 1, color: '#95ffa4' },
        { label: 'Attacker cost per guess', value: 100000, color: '#f92672' }
      ]
    },
    'The rotation': {
      kind: 'bar',
      title: 'What rotating the key bounds',
      caption: 'How much data one key ever protects, and therefore how much a leak costs.',
      data: [
        { label: 'Days one key protects', value: 90, color: '#65b2ff' },
        { label: 'Days one key protects without rotation', value: 3650, color: '#f92672' }
      ]
    },
    'Least privilege': {
      kind: 'bar',
      title: 'The permissions a role actually needs',
      caption: 'Every extra permission is risk with no benefit until somebody uses it.',
      data: [
        { label: 'Permissions needed', value: 3, color: '#95ffa4' },
        { label: 'Permissions granted', value: 12, color: '#f92672' }
      ]
    },
    'The roles and the policy': {
      kind: 'bar',
      title: 'The three parts of a policy',
      caption: 'Effect, actions and resources — and the wildcard stands in for all three at once.',
      data: [
        { label: 'Effect', value: 1, color: '#65b2ff' },
        { label: 'Actions', value: 1, color: '#b9a6ff' },
        { label: 'Resources', value: 1, color: '#ffb86c' },
        { label: 'Wildcards', value: 1, color: '#f92672' }
      ]
    },
    'The boundary': {
      kind: 'bar',
      title: 'The boundary against what is granted',
      caption: 'A permission boundary is the ceiling on what a delegate can hand on.',
      data: [
        { label: 'Granted by the policy', value: 20, color: '#ffb86c' },
        { label: 'Allowed by the boundary', value: 5, color: '#95ffa4' }
      ]
    },
    'The firewall rule': {
      kind: 'bar',
      title: 'What a default-deny rule leaves open',
      caption: 'Nothing, which is the point: the rules that follow are the only traffic that passes.',
      data: [
        { label: 'Traffic allowed by default', value: 0, color: '#95ffa4' },
        { label: 'Rules you write explicitly', value: 4, color: '#65b2ff' }
      ]
    },
    'The segmentation': {
      kind: 'bar',
      title: 'The zones and the paths between them',
      caption: 'Segmentation limits the blast radius of a compromised host and makes lateral movement hard.',
      data: [
        { label: 'Zones', value: 3, color: '#b9a6ff' },
        { label: 'Paths allowed between them', value: 2, color: '#ffb86c' },
        { label: 'Paths blocked', value: 4, color: '#95ffa4' }
      ]
    },
    'The host firewall': {
      kind: 'bar',
      title: 'Where the host firewall sits',
      caption: 'It is the last control before a host that has already been reached.',
      data: [
        { label: 'Network firewall', value: 1, color: '#65b2ff' },
        { label: 'Host firewall', value: 1, color: '#b9a6ff' },
        { label: 'Application control', value: 1, color: '#ffb86c' }
      ]
    },
    'The disk encryption': {
      kind: 'bar',
      title: 'What encryption at rest does and does not cover',
      caption: 'It protects a stolen disk; it does nothing once the machine is running and unlocked.',
      data: [
        { label: 'A stolen disk — protected', value: 1, color: '#95ffa4' },
        { label: 'A running unlocked machine — protected', value: 0, color: '#f92672' }
      ]
    },
    'The patch': {
      kind: 'bar',
      title: 'Why the deadline is set by risk',
      caption: 'An internet-facing flaw with a known exploit does not wait for the monthly window.',
      data: [
        { label: 'Days to patch an internet-facing flaw', value: 7, color: '#f92672' },
        { label: 'Days to patch an internal flaw', value: 90, color: '#65b2ff' }
      ]
    },
    'The shape of an incident': {
      kind: 'bar',
      title: 'The phases in order',
      caption: 'Preparation comes first, because it is what makes the rest possible.',
      data: [
        { label: 'Preparation', value: 1, color: '#65b2ff' },
        { label: 'Detection and analysis', value: 2, color: '#b9a6ff' },
        { label: 'Containment', value: 3, color: '#ffb86c' },
        { label: 'Eradication', value: 4, color: '#f92672' },
        { label: 'Recovery', value: 5, color: '#95ffa4' },
        { label: 'Lessons learned', value: 6, color: '#63f2f1' }
      ]
    },
    'The evidence': {
      kind: 'bar',
      title: 'What is destroyed by a reboot',
      caption: 'A power-off takes the process list, the connections and the memory with it.',
      data: [
        { label: 'Survives a reboot', value: 1, color: '#95ffa4' },
        { label: 'Lost on a reboot', value: 3, color: '#f92672' }
      ]
    },
    'The baseline': {
      kind: 'bar',
      title: 'How much of the traffic is normal',
      caption: 'A baseline of ordinary behaviour is what makes an unusual use of an ordinary tool visible.',
      data: [
        { label: 'Baseline events per day', value: 100, color: '#65b2ff' },
        { label: 'Events on a quiet day', value: 20, color: '#95ffa4' },
        { label: 'Events on the day of the incident', value: 100, color: '#f92672' }
      ]
    }
  },
  'sql-chapters.js': {
    'The server and the client are two things': {
      kind: 'bar',
      title: 'Where the pieces live',
      caption: 'The server is the database itself. The client is the program that talks to it, and it may be on a different machine entirely.',
      data: [
        { label: 'Server', value: 1, color: '#95ffa4' },
        { label: 'Client library', value: 1, color: '#65b2ff' },
        { label: 'Client program', value: 1, color: '#ffb86c' },
        { label: 'psql', value: 1, color: '#b9a6ff' }
      ]
    },
    'The statement you use to see everything': {
      kind: 'bar',
      title: 'The statements that show you the state',
      caption: 'These three answer most of the questions asked of a database that is misbehaving.',
      data: [
        { label: 'SHOW DATABASES', value: 1, color: '#65b2ff' },
        { label: 'SHOW TABLES', value: 1, color: '#95ffa4' },
        { label: 'SHOW CREATE TABLE', value: 1, color: '#ffb86c' },
        { label: 'EXPLAIN', value: 1, color: '#b9a6ff' }
      ]
    },
    'The MySQL types worth knowing': {
      kind: 'bar',
      title: 'The types worth knowing',
      caption: 'The size of the type decides the storage and the index, so the smallest type that holds the data is the right one.',
      data: [
        { label: 'TINYINT', value: 1, color: '#65b2ff' },
        { label: 'INT', value: 4, color: '#95ffa4' },
        { label: 'BIGINT', value: 8, color: '#ffb86c' },
        { label: 'DECIMAL(10,2)', value: 10, color: '#b9a6ff' },
        { label: 'VARCHAR(255)', value: 255, color: '#63f2f1' },
        { label: 'DATETIME', value: 8, color: '#f92672' }
      ]
    },
    'The three levels of replication': {
      kind: 'bar',
      title: 'The three levels of replication',
      caption: 'Asynchronous does not wait, synchronous waits for one standby, and quorum waits for a majority. The trade is speed against the guarantee.',
      data: [
        { label: 'Asynchronous — speed', value: 100, max: 100, color: '#95ffa4' },
        { label: 'Synchronous — guarantee', value: 50, max: 100, color: '#ffb86c' },
        { label: 'Quorum — guarantee', value: 90, max: 100, color: '#65b2ff' }
      ]
    }
  },
  'support-chapters.js': {
    'The rails a power supply must deliver': {
      kind: 'bar',
      title: 'The rails a modern ATX supply delivers',
      caption: 'The 12 V rail carries almost all of the power, because that is what the processor and the graphics card run on.',
      data: [
        { label: '+12 V', value: 12, color: '#65b2ff' },
        { label: '+5 V', value: 5, color: '#95ffa4' },
        { label: '+3.3 V', value: 3.3, color: '#a7ff80' },
        { label: '-12 V', value: 12, color: '#ffb86c' },
        { label: '+5 V standby', value: 5, color: '#b9a6ff' }
      ]
    },
    'What the symptoms are telling you': {
      kind: 'bar',
      title: 'What each symptom usually points at',
      caption: 'The pattern of the fault narrows the search far faster than the fault itself does.',
      data: [
        { label: 'No power at all', value: 90, color: '#f92672' },
        { label: 'Power on, no display', value: 80, color: '#ffb86c' },
        { label: 'Restarts under load', value: 70, color: '#ffb86c' },
        { label: 'Fans loud, machine hot', value: 60, color: '#95ffa4' },
        { label: 'Random restarts', value: 50, color: '#b9a6ff' }
      ]
    },
    'Heat, dust and airflow': {
      kind: 'meters',
      title: 'Where the air has to go',
      caption: 'A case needs a path in at the front and a path out at the back. Blocked intakes raise every temperature inside.',
      data: [
        { label: 'Intake at the front', value: 100, max: 100, color: '#65b2ff' },
        { label: 'Exhaust at the back', value: 100, max: 100, color: '#95ffa4' },
        { label: 'Intake blocked by dust', value: 40, max: 100, color: '#f92672' }
      ]
    },
    'Channels and why they matter': {
      kind: 'meters',
      title: 'How the channels multiply the bandwidth',
      caption: 'Dual channel doubles the bus width and so doubles the bandwidth. It does not make the memory faster, it makes more of it reachable at once.',
      data: [
        { label: 'Single channel', value: 1, max: 8, color: '#ffb86c' },
        { label: 'Dual channel', value: 2, max: 8, color: '#95ffa4' },
        { label: 'Quad channel', value: 4, max: 8, color: '#65b2ff' }
      ]
    },
    'The copper types': {
      kind: 'bar',
      title: 'The cable categories you will be asked about',
      caption: 'Cat5e carries a gigabit to 100 metres. Cat6 and Cat6a are the ones a modern installation runs.',
      data: [
        { label: 'Cat5e', value: 1, color: '#95ffa4' },
        { label: 'Cat6', value: 10, color: '#65b2ff' },
        { label: 'Cat6a', value: 10, color: '#b9a6ff' },
        { label: 'Cat7', value: 10, color: '#ffb86c' }
      ]
    },
    'T568A and T568B': {
      kind: 'pie',
      title: 'The two pinouts',
      caption: 'The two orders differ on the transmit pair. Both are wired to the same standard, so the pair has to match at both ends.',
      data: [
        { label: 'T568B', value: 50, color: '#65b2ff' },
        { label: 'T568A', value: 50, color: '#ffb86c' }
      ]
    },
    'The printer classes': {
      kind: 'bar',
      title: 'The printer classes and what they are for',
      caption: 'The class decides the technology, which decides what the page can look like and what it costs to run.',
      data: [
        { label: 'Inkjet', value: 60, color: '#65b2ff' },
        { label: 'Laser', value: 80, color: '#95ffa4' },
        { label: 'Thermal', value: 90, color: '#ffb86c' },
        { label: 'Dot matrix', value: 40, color: '#b9a6ff' }
      ]
    },
    'Battery health and charging': {
      kind: 'meters',
      title: 'Charge cycles against the health of the cell',
      caption: 'A lithium cell loses capacity as it is cycled. The health figure is the capacity it has left against the capacity it was sold with.',
      data: [
        { label: 'New', value: 100, max: 100, color: '#95ffa4' },
        { label: 'After 200 cycles', value: 92, max: 100, color: '#65b2ff' },
        { label: 'After 500 cycles', value: 84, max: 100, color: '#ffb86c' },
        { label: 'After 1000 cycles', value: 72, max: 100, color: '#f92672' }
      ]
    },
    'The layered method': {
      kind: 'bar',
      title: 'The layers of the diagnostic method',
      caption: 'Each layer assumes the one below it works. Skipping a layer means the answer is a guess.',
      data: [
        { label: 'Power', value: 1, color: '#f92672' },
        { label: 'Hardware', value: 2, color: '#ffb86c' },
        { label: 'Firmware', value: 3, color: '#65b2ff' },
        { label: 'Operating system', value: 4, color: '#95ffa4' },
        { label: 'Software', value: 5, color: '#b9a6ff' }
      ]
    },
    'The three captures worth knowing': {
      kind: 'bar',
      title: 'The captures worth knowing',
      caption: 'Three packets tell you most of what is wrong: who asked, who answered, and who did not.',
      data: [
        { label: 'DNS query', value: 1, color: '#65b2ff' },
        { label: 'TCP handshake', value: 2, color: '#95ffa4' },
        { label: 'HTTP request', value: 3, color: '#ffb86c' },
        { label: 'TLS handshake', value: 4, color: '#b9a6ff' },
        { label: 'ARP request', value: 5, color: '#63f2f1' }
      ]
    }
  },
  'systems-chapters.js': {
    'The prefix fixes the network, the rest is for hosts': {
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
    },
    'A classroom of fifty needs a /26': {
      kind: 'pie',
      title: 'A /26 subnet, 64 addresses in all',
      caption: 'One address is the network, one is the broadcast, and 62 are usable. A /26 gives a classroom of fifty room to grow without wasting half the block.',
      data: [
        { label: 'Network address', value: 1, color: '#65b2ff' },
        { label: 'Usable hosts', value: 62, color: '#95ffa4' },
        { label: 'Broadcast address', value: 1, color: '#f92672' }
      ]
    },
    'A broadcast stays inside its VLAN': {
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
    },
    'Why the two decisions belong together': {
      kind: 'pie',
      title: 'A broadcast in a two-VLAN /26',
      caption: 'The addresses are still 62 usable, but the broadcast domain is only one VLAN. Splitting by VLAN buys isolation, not more addresses.',
      data: [
        { label: 'VLAN 10 — receives the broadcast', value: 30, color: '#95ffa4' },
        { label: 'VLAN 20 — hears nothing', value: 30, color: '#4aa98e' },
        { label: 'Network and broadcast reserved', value: 2, color: '#8fa3bd' }
      ]
    },
    'Compare the working set with what is installed': {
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
    },
    'The symptoms that say paging, not a fault': {
      kind: 'meters',
      title: 'What a healthy machine looks like before you touch the hardware',
      caption: 'Memory used below about 80 per cent of installed, low swap activity and plenty of free disk are the baseline. A breach of any of the three is what turns a hunch into a diagnosis.',
      data: [
        { label: 'Memory in use', value: 62, max: 100, color: '#95ffa4' },
        { label: 'Disk active time', value: 35, max: 100, color: '#65b2ff' },
        { label: 'Pagefile in use', value: 18, max: 100, color: '#63f2f1' }
      ]
    },
    'Count whole images, not bytes': {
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
    },
    'Prove the image works before you need it': {
      kind: 'pie',
      title: 'Why a restore test is part of the backup, not a bonus',
      caption: 'A backup you have never restored is an assumption. The restore test is the only step that turns an image file into a recovery plan.',
      data: [
        { label: 'Image written and verified', value: 70, color: '#65b2ff' },
        { label: 'Restored and booted on a spare device', value: 30, color: '#95ffa4' }
      ]
    },
    'A queue is three numbers, not one': {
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
    },
    'Adding workers has a cost': {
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
    },
    'A cache hit is a database read you did not make': {
      kind: 'bar',
      title: 'Origin reads as the cache hit rate falls',
      caption: 'Traffic is held at 100 reads. Every percentage point of hit rate is one origin read saved, and the database load multiplies just as fast when the cache is cold.',
      data: [
        { label: '95% hits', value: 5, color: '#95ffa4' },
        { label: '85% hits', value: 15, color: '#a7ff80' },
        { label: '50% hits', value: 50, color: '#ffb86c' },
        { label: '0% hits', value: 100, color: '#f92672' }
      ]
    },
    'Know which way to move the lever': {
      kind: 'pie',
      title: 'Where the origin reads went at 85 per cent hits',
      caption: 'Fifteen of every hundred reads reached the database. Each one of those is a query the origin had to answer that a hit would have answered for free.',
      data: [
        { label: 'Served from cache', value: 85, color: '#95ffa4' },
        { label: 'Served from origin', value: 15, color: '#ffb86c' }
      ]
    },
    'Instance-hours are the unit the meter reads': {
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
    },
    'Stopping is not deleting, and storage keeps its own meter': {
      kind: 'pie',
      title: 'Where a stopped instance still costs you',
      caption: 'Stopping removes the compute charge and leaves the storage charge behind. The remaining rows are the ones people forget when they claim that stopping saves the whole bill.',
      data: [
        { label: 'Compute — stopped, not billed', value: 0, color: '#4aa98e' },
        { label: 'Disk and snapshots — still billed', value: 60, color: '#ffb86c' },
        { label: 'Public address and licence — still billed', value: 40, color: '#8fa3bd' }
      ]
    },
    'Retention is a storage cost and a recovery choice': {
      kind: 'bar',
      title: 'Stored backup volume against the retention window',
      caption: 'Four GiB a day, no deduplication and no compression. The window you choose is simultaneously the storage bill and the age of the oldest data you can still recover.',
      data: [
        { label: '2 days', value: 8, color: '#65b2ff' },
        { label: '7 days', value: 28, color: '#95ffa4' },
        { label: '14 days', value: 56, color: '#ffb86c' }
      ]
    },
    'Cost per unit of work beats cost per resource': {
      kind: 'bar',
      title: 'Instance-hours for the same work at two fleet sizes',
      caption: 'Six hours on two instances and two hours on six instances cost the same twelve instance-hours. The second option returns the capacity to the pool four hours sooner.',
      data: [
        { label: '2 instances × 6 h', value: 12, color: '#65b2ff' },
        { label: '6 instances × 2 h', value: 12, color: '#95ffa4' },
        { label: '2 instances × 12 h', value: 24, color: '#f92672' }
      ]
    },
    'A request is not an update': {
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
    },
    'Stage the rollout, then widen it': {
      kind: 'pie',
      title: 'A staged rollout, sized by risk',
      caption: 'Each ring is smaller than the one after it until the last. The point of the pilot ring is to make the failure cheap, not to save time.',
      data: [
        { label: 'Ring 0 — pilot and lab', value: 4, color: '#f92672' },
        { label: 'Ring 1 — early adopter team', value: 8, color: '#ffb86c' },
        { label: 'Ring 2 — low criticality sites', value: 12, color: '#a7ff80' },
        { label: 'Ring 3 — the remaining fleet', value: 76, color: '#95ffa4' }
      ]
    },
    'The recovery point objective is a promise about data loss': {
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
    },
    'A backup you have never restored is an assumption': {
      kind: 'pie',
      title: 'What a backup report has to include',
      caption: 'Success counts alone hide the exposure. The failure count, the age of the newest restorable copy and a real restore test are what make the recovery point objective a measured number.',
      data: [
        { label: 'Jobs succeeded', value: 45, color: '#95ffa4' },
        { label: 'Jobs failed and investigated', value: 25, color: '#ffb86c' },
        { label: 'Age of newest restorable copy', value: 20, color: '#65b2ff' },
        { label: 'Restore test performed', value: 10, color: '#b9a6ff' }
      ]
    },
    'Carry the backlog between seconds': {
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
    },
    'Size for the loss of a zone, not for the steady state': {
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
    },
    'The p95 is a rank, not a smoothed average': {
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
    },
    'Read the whole distribution, not one number': {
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
    },
    'The rightmost bit has weight one': {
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
    },
    'Samples per cycle is just a division': {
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
    },
    'Phase decides which values you capture': {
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
    },
    'Aliasing lies to you': {
      kind: 'pie',
      title: 'Sampling rate against the 8 samples per cycle we need',
      caption: 'At 32 Hz the 4 Hz signal gets eight readings a cycle, which is enough to characterise the shape. At 8 Hz it gets two, the bare Nyquist minimum, where a phase error costs you the whole waveform.',
      data: [
        { label: '32 Hz — 8 per cycle, safe', value: 32, color: '#95ffa4' },
        { label: '24 Hz — 6 per cycle, usable', value: 24, color: '#a7ff80' },
        { label: '16 Hz — 4 per cycle, coarse', value: 16, color: '#ffb86c' },
        { label: '8 Hz — 2 per cycle, minimum', value: 8, color: '#f92672' }
      ]
    },
    'Both resistors carry the same current': {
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
    },
    'The output is measured against ground, not against the top': {
      kind: 'pie',
      title: 'Where 12 V goes when the lower resistor is 3 kΩ',
      caption: 'The 1 kΩ upper resistor drops 3 V and the 3 kΩ lower resistor drops 9 V. The midpoint is 9 V above ground, so that is what a meter across the lower resistor reads.',
      data: [
        { label: 'Drop across R1 (1 kΩ)', value: 3, color: '#65b2ff' },
        { label: 'Drop across R2 (3 kΩ)', value: 9, color: '#95ffa4' }
      ]
    },
    'Loading changes the reading': {
      kind: 'bar',
      title: 'How much the meter loads the divider',
      caption: 'The same divider measured with the same 10 MΩ meter. The lower the divider resistance, the smaller the error, so high-impedance dividers are the ones worth calculating for.',
      data: [
        { label: '1k/3k — error 0.01%', value: 0.01, color: '#95ffa4' },
        { label: '10k/30k — error 0.29%', value: 0.29, color: '#a7ff80' },
        { label: '100k/300k — error 2.8%', value: 2.8, color: '#ffb86c' },
        { label: '1M/3M — error 22%', value: 22, color: '#f92672' }
      ]
    },
    'Ratio, not size, is the design parameter': {
      kind: 'pie',
      title: 'Power drawn by the divider at 12 V',
      caption: 'With 1 kΩ and 3 kΩ the divider draws 3 mA from the supply and burns 36 mW. Halving the resistances doubles the current and quadruples the power, which is the usual reason a divider gets warm.',
      data: [
        { label: 'R1 = 1 kΩ', value: 9, color: '#65b2ff' },
        { label: 'R2 = 3 kΩ', value: 27, color: '#95ffa4' }
      ]
    },
    'Recall asks one question': {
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
    },
    'Precision is a different question': {
      kind: 'pie',
      title: 'Why a high recall alone is not enough',
      caption: 'A model that flags all twenty positives has perfect recall. If only four of the twenty were really positive, its precision is twenty per cent, because sixteen of its twenty flags were wrong.',
      data: [
        { label: 'True positives', value: 4, color: '#95ffa4' },
        { label: 'False positives', value: 16, color: '#f92672' }
      ]
    },
    'Look at the missed examples, not only the number': {
      kind: 'bar',
      title: 'Where the four missed positives were hiding',
      caption: 'Sixteen of twenty found and four missed. If the misses share a cause the fix is local; if they are spread evenly the model is at its limit and the number should be accepted.',
      data: [
        { label: 'Detected positives', value: 16, color: '#95ffa4' },
        { label: 'Missed, one cause', value: 3, color: '#ffb86c' },
        { label: 'Missed, scattered', value: 1, color: '#f92672' }
      ]
    },
    'A metric without a baseline is not a result': {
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
  },
  'tooling-chapters.js': {
    'Three places a file can be': {
      kind: 'bar',
      title: 'The three places a file can be',
      caption: 'Working is what you are changing now, the index is what you have staged, and the repository is what has been committed.',
      data: [
        { label: 'Working directory', value: 1, color: '#65b2ff' },
        { label: 'Index (staged)', value: 1, color: '#ffb86c' },
        { label: 'Repository (committed)', value: 1, color: '#95ffa4' }
      ]
    },
    'The characters you will use most': {
      kind: 'bar',
      title: 'The characters you will use most',
      caption: 'These six cover most of the patterns you will write in a shell or an editor.',
      data: [
        { label: '. — any character', value: 1, color: '#65b2ff' },
        { label: '* — zero or more', value: 1, color: '#95ffa4' },
        { label: '+ — one or more', value: 1, color: '#ffb86c' },
        { label: '^ — start of line', value: 1, color: '#b9a6ff' },
        { label: '$ — end of line', value: 1, color: '#63f2f1' },
        { label: '[] — one of', value: 1, color: '#f92672' }
      ]
    },
    'Measuring coverage': {
      kind: 'meters',
      title: 'What the coverage figure means',
      caption: 'The number is the share of lines that ran at least once. It says nothing about whether the assertions were right.',
      data: [
        { label: 'Lines covered', value: 82, max: 100, color: '#95ffa4' },
        { label: 'Branches covered', value: 74, max: 100, color: '#65b2ff' },
        { label: 'Functions covered', value: 91, max: 100, color: '#ffb86c' }
      ]
    },
    'The exit status': {
      kind: 'bar',
      title: 'The exit statuses you will meet',
      caption: 'Zero means success. Anything else means failure, and the number says which failure it was.',
      data: [
        { label: '0 — success', value: 0, color: '#95ffa4' },
        { label: '1 — general failure', value: 1, color: '#ffb86c' },
        { label: '2 — misuse of the command', value: 2, color: '#f92672' },
        { label: '127 — command not found', value: 127, color: '#b9a6ff' },
        { label: '130 — interrupted', value: 130, color: '#63f2f1' }
      ]
    }
  },
  'typescript-chapters.js': {
    'What strict turns on': {
      kind: 'bar',
      title: 'What strict mode turns on',
      caption: 'Each flag closes a hole that let a value of the wrong type through. Together they stop most of the bugs a plain JavaScript program hides.',
      data: [
        { label: 'noImplicitAny', value: 1, color: '#65b2ff' },
        { label: 'strictNullChecks', value: 1, color: '#95ffa4' },
        { label: 'strictFunctionTypes', value: 1, color: '#ffb86c' },
        { label: 'strictPropertyInitialization', value: 1, color: '#b9a6ff' },
        { label: 'noUncheckedIndexedAccess', value: 1, color: '#63f2f1' }
      ]
    },
    'The primitive types': {
      kind: 'bar',
      title: 'The primitive types and what they hold',
      caption: 'The type is not decoration. It decides what the compiler will let you do and what it will catch.',
      data: [
        { label: 'string', value: 1, color: '#65b2ff' },
        { label: 'number', value: 1, color: '#95ffa4' },
        { label: 'boolean', value: 1, color: '#ffb86c' },
        { label: 'bigint', value: 1, color: '#b9a6ff' },
        { label: 'symbol', value: 1, color: '#63f2f1' },
        { label: 'undefined', value: 1, color: '#f92672' }
      ]
    },
    'When to stop being generic': {
      kind: 'meters',
      title: 'How far to take a generic',
      caption: 'A generic earns its place when two or more types really do share the code. One type does not need the machinery.',
      data: [
        { label: 'One type — no generic', value: 100, max: 100, color: '#95ffa4' },
        { label: 'Two types — a generic', value: 60, max: 100, color: '#65b2ff' },
        { label: 'Many types — a generic', value: 30, max: 100, color: '#ffb86c' }
      ]
    },
    'The resolution modes': {
      kind: 'bar',
      title: 'The resolution modes of an import',
      caption: 'The mode decides how the compiler finds a file and which files it will look at.',
      data: [
        { label: 'node', value: 1, color: '#65b2ff' },
        { label: 'node16', value: 1, color: '#95ffa4' },
        { label: 'nodenext', value: 1, color: '#ffb86c' },
        { label: 'bundler', value: 1, color: '#b9a6ff' }
      ]
    },
    'A promise is a value that will arrive': {
      kind: 'bar',
      title: 'The three states of a promise',
      caption: 'A promise is in exactly one of these three states, and it moves from the first to one of the other two and never back.',
      data: [
        { label: 'Pending', value: 1, color: '#ffb86c' },
        { label: 'Fulfilled', value: 1, color: '#95ffa4' },
        { label: 'Rejected', value: 1, color: '#f92672' }
      ]
    }
  }
};

/**
 * The charts of every track, flattened.
 *
 * A chapter module asks for the charts of its own file, so a track never
 * has to know about another track's material.
 *
 * @param {string} file the chapter module file name
 * @returns {object} a map of material block title to chart
 */
export function chartsFor(file) {
  return COURSE_CHARTS[file] || {};
}
