/**
 * The Device Support Lab chapters.
 *
 * The CompTIA A+ path in nine chapters. Each chapter carries a goal, the
 * study material with worked examples, the exam instructions and the
 * outcome, so the panel above the rail teaches before the task is
 * attempted.
 */

/** The course card the catalog shows for this track. */
export const SUPPORT_COURSE = {
  name: 'The Support Bench: A+',
  level: 'Beginner to Intermediate',
  hours: 'About 40 hours',
  free: true,
  topics: [
    'The toolkit and safe working practice',
    'Boot, POST and firmware',
    'Power supplies, cooling and batteries',
    'Storage: SATA, NVMe and RAID',
    'Memory, RAM and cache',
    'Cabling and network basics',
    'Displays, printers and scanners',
    'Mobile devices and laptops',
    'The layered diagnostic workflow'
  ],
  outcome: 'Diagnose a hardware fault by method rather than by guessing, and work on a machine without damaging it or losing the data.',
  needs: 'No prior hardware experience needed. Every tool below is free, and the lab tells you exactly where to get it and what to do with it.',
  tools: [
    {
      name: 'Wireshark',
      purpose: 'The packet capture for the networking side of A+. When a machine will not reach the network, a capture shows you whether it is sending anything at all, and what the server says back.',
      download: 'https://www.wireshark.org/download.html',
      linkText: 'Free from wireshark.org',
      tutorial: [
        'Install it and let it install Npcap, the component that actually captures packets.',
        'Open Wireshark and choose the interface the machine uses — Wi-Fi or Ethernet.',
        'Type "arp" in the display filter and press Enter to see address resolution.',
        'Type "dhcp" to watch a machine ask for and receive an address.',
        'Type "dns" to see the query and the answer side by side.'
      ],
      code: 'Filter box examples:\n  arp            who is asking for which MAC\n  dhcp          the address request\n  dns           the name lookup\n  tcp.flags.syn == 1   a connection attempt'
    },
    {
      name: 'Cisco Packet Tracer',
      purpose: 'A virtual network for practising the configuration half of the A+ networking objectives: cabling, addressing, DHCP and DNS, without touching a live device.',
      download: 'https://www.netacad.com/courses/cybersecurity/13-2-1-packet-tracer',
      linkText: 'Free from Cisco NetAcad',
      tutorial: [
        'Install it, open the app, and choose File > New.',
        'Place a PC, a switch and a router on the floor using the device box.',
        'Cable them with the lightning-bolt tool: click a port on one device, then the port on the next.',
        'Open the PC, go to Desktop > IP Configuration, and set a static address.',
        'Open the CLI tab and check the configuration with "show ip interface brief".'
      ],
      code: 'PC> ipconfig\n\nEthernet adapter\n  IPv4 Address . . . : 192.0.2.10\n  Subnet Mask  . . . : 255.255.255.224\n  Default Gateway  . : 192.0.2.1'
    },
    {
      name: 'CPU-Z and HWMonitor',
      purpose: 'Reading the hardware directly. CPU-Z names the exact chipset, memory and motherboard revision; HWMonitor shows live voltages and temperatures so you can spot a part running hot.',
      download: 'https://www.cpuid.com/softwares/cpu-z.html',
      linkText: 'CPU-Z from cpuid.com',
      tutorial: [
        'Install and run CPU-Z. The Main tab names the processor, the memory type and the clock speed.',
        'Open the Memory tab to see the channel count and whether the module is running at its rated speed.',
        'Open the Mainboard and Graphics tabs to confirm the chipset and the video adapter.',
        'Run HWMonitor alongside a stress test and watch the voltage and temperature columns.',
        'Compare the idle temperature with the load temperature. A big gap under load means the cooler is not doing its job.'
      ],
      code: 'CPU-Z Main tab\n  Name, code name, max TDP\nCPU-Z Memory tab\n  Type, size, channel, bus speed\nHWMonitor\n  Voltages, temperatures, fan RPM'
    },
    {
      name: 'A bootable USB with Ventoy',
      purpose: 'One USB that boots many operating systems and rescue tools. It is how you reinstall an operating system, clone a failing disk and recover files without touching the broken drive.',
      download: 'https://www.ventoy.net/en/download.html',
      linkText: 'Free from ventoy.net',
      tutorial: [
        'Write Ventoy to the USB stick. It warns you the stick is erased, so pick an empty one.',
        'Copy an operating system ISO onto the stick, and a Memtest86 image beside it.',
        'Copy a disk imaging tool onto the stick as well.',
        'Boot the machine from the stick, usually with F12, F8, Esc or F11.',
        'Choose the tool from the Ventoy menu. Nothing needs installing to the hard disk.'
      ],
      code: 'Tools worth keeping on the stick:\n  Memtest86      tests the memory\n  CrystalDiskInfo reads drive health\n  GParted         partitions and clones\n  An OS ISO      installs or repairs'
    },
    {
      name: 'The command line',
      purpose: 'Where the answers hide. Windows, macOS and Linux all ship tools that report exactly what the machine is doing, which is faster and more certain than guessing from the GUI.',
      download: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/command-shell',
      linkText: 'Windows command reference',
      tutorial: [
        'Open the terminal: Windows Terminal, Terminal on macOS, or a terminal on Linux.',
        'Run "ipconfig /all" to see every adapter, its address and its DNS servers.',
        'Run "ping 1.1.1.1" then "ping example.com" to separate a network fault from a name fault.',
        'Run "tracert example.com" on Windows, or "traceroute" on macOS and Linux.',
        'Run "nslookup example.com" to ask the resolver directly what it returns.'
      ],
      code: 'ipconfig /all      adapters, addresses, DNS servers\nping 1.1.1.1        reachability by address\ntracert example.com the path hop by hop\nnslookup           what the resolver says'
    }
  ]
};

export const SUPPORT_CHAPTERS = {
  'Device support · The toolkit': {
    goal: 'Work on a machine without damaging it, and know which tool does what.',
    material: [
      {
        title: 'The nine tools that cover most work',
        body: 'A support bench does not need a van full of gear. A screwdriver set with the right bits, an antistatic strap, a multimeter, tweezers, a thermal paste syringe, a can of compressed air, a cable tester, a loopback plug and a bootable USB will get you through almost every ticket.',
        code: 'Precision screwdriver set  — opening cases without stripping screws\nAntistatic strap + mat     — protecting parts from static\nMultimeter                — volts, amps, continuity\nThermal paste syringe      — replacing dried paste on a CPU\nCompressed air             — clearing dust from fans and heatsinks\nCable tester               — finding a broken run in a patch lead\nLoopback plug              — testing a port\nBootable USB               — reinstalling an operating system'
      },
      {
        title: 'Static is the quiet enemy',
        body: 'Static discharge does not always fry a part loudly. It can damage a memory module so it works today and fails next month, which makes it look like a hardware fault with no cause. Clip the strap to the case, not the motherboard, and touch bare metal before you touch a component.',
        code: '1. Unplug the power supply and the battery.\n2. Press and hold the power button to drain.\n3. Clip the antistatic strap to a bare metal part of the case.\n4. Only then touch the board.'
      },
      {
        title: 'Know which bit fits the screw',
        body: 'A stripped screw head is a repair that ends in a ruined board. Match the bit to the head exactly. The worst common mistake is using a Phillips bit on a Torx screw, which gouges the head and turns a five minute job into a whole new one.',
        code: 'Phillips #0 / #1 / #2  — the most common in desktops\nTorx T5 / T6 / T8        — laptops and servers\nHex (Allen) 4 / 5 mm      — drive bays and standoffs\nPentalobe P2             — Apple screw heads, not a Torx'
      },
      {
        title: 'Documentation beats memory',
        body: 'Before you take anything apart, write down the exact model number, find the service manual, and note which cable goes where. Photographs are better than notes. A support ticket that ends with "it does not boot" because the ribbon cable was reversed is avoidable.',
        code: 'Record:  model, serial, part numbers, original layout\nTake:    one photo of every connector before unplugging\nKeep:   the screws in a labelled tray or a piece of tape'
      },
      {
        title: 'Label the cables',
        body: 'Everything looks the same when it is out of the case. Label both ends of every cable before you disconnect it. When a customer says "the internet stopped working", a swapped cable between two identical ports is a real and common answer.',
        code: 'Good:   "ETH-to-router" on both ends of the patch lead\nBad:    the one in the middle of the pile'
      },
      {
        title: 'A good repair note',
        body: 'Write down what you found, what you changed and what you tested, so the next person does not repeat the work. Note the part number of anything you replace. If the answer is "it works now", you have not finished the ticket.',
        code: 'Found:     PSU fan seized, no 12V rail under load\nReplaced:  450W part 123-45, 120mm\nTested:    cold boot twice, load test 15 minutes\nLeft:      customer\'s old PSU bagged for return'
      }
    ],
    exam: 'List the tools on a basic bench and say what each is for. Explain why the antistatic strap clips to the case and not the board.',
    outcome: 'You can open a machine safely and leave it in a state you can describe.'
  },

  'Device support · Booting and firmware': {
    goal: 'Follow a machine from power-on to desktop, and find where it stops.',
    material: [
      {
        title: 'The order of a cold boot',
        body: 'Every startup runs the same stages. Power is applied, the power supply checks itself, the firmware runs POST, the bootloader finds a device to boot from, the operating system loader starts, and then the operating system itself takes over. Each stage has its own evidence on screen.',
        code: '1. PSU self-test      — fans spin, no beep, no display\n2. POST               — beep codes or a logo, device detection\n3. Bootloader         — "no boot device" or a device menu\n4. OS loader          — file system and driver loading\n5. Operating system   — desktop or login screen'
      },
      {
        title: 'What POST tells you',
        body: 'POST is the firmware checking that the basics are alive: CPU, memory, display adapter and the rest of the hardware. A single short beep usually means success. The exact code list is vendor specific, so learn the pattern for the brand in front of you rather than memorising one universal table.',
        code: 'One short beep        -> POST passed\nNo beep, no display    -> PSU, CPU or memory problem\nLong beep then stop    -> memory failure\nRepeated short beeps   -> power or display fault\nVideo but no beep      -> a device may be failing'
      },
      {
        title: 'The bootloader and its entries',
        body: 'The bootloader is the first code that looks for an operating system. Its entries tell you what it can boot: the internal drive, a USB stick, the network for PXE, or an old system it kept for a dual-boot. If the machine cannot find the right entry, the operating system is not broken; the path to it is.',
        code: 'Internal drive   — Windows or Linux already installed\nUSB device        — installer or repair tool\nNetwork (PXE)     — the machine boots from the server\nPrevious system   — kept for a second operating system'
      },
      {
        title: 'UEFI, legacy and the partition table',
        body: 'Older machines boot in legacy mode and read an MBR partition table. Newer ones use UEFI and read GPT. A disk cloned from one to the other will not boot, because the firmware cannot read the partition table. Secure Boot is a third thing entirely: it checks that the boot loader is signed.',
        code: 'Legacy BIOS + MBR  — older machines\nUEFI + GPT          — newer machines\nSecure Boot        — UEFI feature that checks signatures\nSecure Boot off    — needed to boot an unsigned custom system'
      },
      {
        title: 'Where the firmware actually lives',
        body: 'BIOS is firmware written on a chip and changed by flashing. UEFI is firmware that also reads a small partition called the EFI System Partition, which is where it keeps the boot entries. The reset switch on a motherboard usually clears the UEFI settings, and the clear-CMOS jumper clears an older BIOS setup.',
        code: 'BIOS    — chip on the motherboard, needs a flash\nUEFI    — motherboard firmware plus an EFI System Partition\nReset switch — clears UEFI settings\nClear CMOS jumper — clears older BIOS setup'
      },
      {
        title: 'The software side of booting',
        body: 'After the OS loads, it still has work: reading the registry, loading drivers, starting services, running startup programs. A machine that boots but hangs on "Welcome" is usually a driver or a startup program, not the firmware.',
        code: 'Safe mode  — loads a minimal driver set, no startup programs\nStartup repair — repairs the boot files\nSystem restore — returns the machine to a known good state'
      }
    ],
    exam: 'Put the cold boot stages in order and say what evidence each one gives. Explain the difference between legacy BIOS and UEFI with a partition table.',
    outcome: 'You can tell whether a machine fails before POST, at POST, or after it loads the operating system.'
  },

  'Device support · Power and cooling': {
    goal: 'Measure a power supply, and know why a machine that runs fine can still shut down.',
    material: [
      {
        title: 'The rails a power supply must deliver',
        body: 'A power supply converts mains power into several DC rails at fixed voltages. Modern supplies also have a 12V rail that carries most of the graphics card and CPU power. A rail that is present at idle but collapses under load is a classic and confusing fault, because the machine works until you ask more of it.',
        code: '+12V  — CPU and graphics card\n+5V   — legacy, some USB and SATA drives\n+3.3V — memory and modern chips\n0V    — the reference every other rail is measured against',
        chart: {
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
        }
      },
      {
        title: 'How to test a supply',
        body: 'A multimeter on a supply that is running tells you little, because the rails are hidden. A PSU tester checks the rails under a light load. The reliable test is to swap in a known-good supply, or to watch the voltages under load with a tester that supports it. Never open a power supply: the capacitors inside can hold a lethal charge.',
        code: '1. Test with a PSU tester for a quick verdict.\n2. Compare with a known-good unit if the tester passes.\n3. Watch the rails under load for an intermittent fault.\nNever open the case. The big capacitors stay charged.'
      },
      {
        title: 'What the symptoms are telling you',
        body: 'Each symptom points somewhere. No power at all is the supply or the outlet. Power on, no display is the display path. Power on, then off after a few seconds is thermal or a bad supply. Restarting loops are memory or a failing drive. Naming the symptom narrows the parts you should test.',
        code: 'No fans, no lights        -> PSU, outlet, or the power switch\nFans spin, no display     -> display path, CPU, memory\nRuns then shuts off       -> heat, or the supply under load\nRestarts at random        -> memory, PSU, or the OS\nNo beeps, lights on       -> the POST video path',
        chart: {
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
        }
      },
      {
        title: 'Heat, dust and airflow',
        body: 'Heat is the leading cause of random shutdowns and shortened component life. Dust acts as insulation. Fans push air through the case, and a blocked filter or a clogged heatsink raises the internal temperature until a sensor cuts out. The fix is air, not a faster CPU.',
        code: 'Front intake filters  — clean every few months\nCPU heatsink fins     — packed dust blocks airflow\nCase fans            — check they spin and are wired to run\nThermal paste        — replace when it dries out',
        chart: {
          kind: 'meters',
          title: 'Where the air has to go',
          caption: 'A case needs a path in at the front and a path out at the back. Blocked intakes raise every temperature inside.',
          data: [
            { label: 'Intake at the front', value: 100, max: 100, color: '#65b2ff' },
            { label: 'Exhaust at the back', value: 100, max: 100, color: '#95ffa4' },
            { label: 'Intake blocked by dust', value: 40, max: 100, color: '#f92672' }
          ]
        }
      },
      {
        title: 'Thermal paste and mounting pressure',
        body: 'Thermal paste fills the microscopic gap between the processor and its cooler. It does not need to be thick. Too much paste can be worse than none because it can spill onto the socket, and an uneven mount or a missing spring means the cooler never touches the chip at all.',
        code: 'Pea-sized amount in the centre is enough.\nEven pressure from all four springs.\nClean old paste off both surfaces before applying new.'
      },
      {
        title: 'Batteries and laptops',
        body: 'A battery that is swollen is a safety problem, not a nuisance. Stop using the machine, do not puncture the pack, and store and ship it according to local rules. For a machine that will not charge, test the charger output first, then the jack, then the battery.',
        code: 'Swollen pack     -> stop using it, replace it\nNo charge light   -> charger, then jack, then battery\nVery short runtime -> battery health has fallen\nWill not hold any charge -> the pack is finished'
      }
    ],
    exam: 'Name the voltages a modern power supply delivers and say what each one feeds. Explain the difference between a supply that dies at idle and one that dies under load.',
    outcome: 'You can narrow a power or thermal fault to a small set of parts before you open anything.'
  },

  'Device support · Storage and memory': {
    goal: 'Store data on the right medium and keep it safe.',
    material: [
      {
        title: 'What the interfaces are',
        body: 'The interface decides the speed. SATA and its smaller variants carried the mass market for years. NVMe uses the PCIe lanes that a graphics card would use, so it is far faster and uses a different connector. USB is for external drives and is limited by the bus it sits on.',
        code: 'SATA III      — up to 6 Gb/s, 15-pin power and data connector\nM.2 NVMe    — up to several GB/s, a small card slot\nM.2 SATA     — same shape, slower, uses a different key\nUSB 3.2     — up to 10 Gb/s, hot-swappable'
      },
      {
        title: 'Read the drive model number',
        body: 'Every drive has a model number on the label, and that number maps to a datasheet with the exact capacity, interface, form factor and cache size. Guessing from the shape alone gets the interface wrong, which is the classic way to install a drive that is never seen by the BIOS.',
        code: 'Model number -> capacity, interface, form factor, cache\nCheck the key on an M.2 drive: M, B or B+M.\nA B-key drive will not fit an M-key slot.'
      },
      {
        title: 'The filesystem and the partition table',
        body: 'A filesystem is the structure that holds the files: NTFS, exFAT, FAT32, ext4. The partition table is the map that says where the partitions live: MBR or GPT. They are different jobs and are chosen separately. GPT is the right answer on any modern machine, and it is what UEFI expects.',
        code: 'NTFS   — Windows, large files, permissions\nexFAT  — removable media that macOS and Windows share\nFAT32  — old, limited to 4 GB per file\next4   — Linux\nMBR    — legacy partition table\nGPT    — modern, supports UEFI and very large disks'
      },
      {
        title: 'RAID is not a backup',
        body: 'RAID keeps a machine running when a drive dies. It does not protect against deletion, corruption, ransomware or theft, and it does not make a restore faster. A RAID set of drives can be destroyed by one mistaken command. Backups live somewhere else and are tested.',
        code: 'RAID 0  — speed, no redundancy, one failure loses everything\nRAID 1  — mirroring, two drives, survives one failure\nRAID 5  — striping with parity, survives one failure\nRAID 10 — mirrored stripes, survives two failures\nNone of these is a backup.'
      },
      {
        title: 'The image and the clone',
        body: 'A disk image is a file that contains a whole disk or partition, and it can be restored onto a different machine. A clone copies a partition onto another drive directly, so the result boots on its own. Both are worth keeping, but a backup is a verified, restorable copy that you have actually tried to restore.',
        code: 'Image  -> a file, restored onto other hardware, portable\nClone  -> a live copy on another drive, boots on its own\nBackup -> verified and restore-tested, stored off-site'
      },
      {
        title: 'SMART and the failing drive',
        body: 'SMART is the drive reporting on its own health. Attributes such as reallocated sectors and pending sectors rise before a drive dies, and a rising count is a warning to replace it now rather than after the failure. Check it with the drive vendor\'s tool, not only the operating system summary.',
        code: 'Reallocated sectors count -> replace the drive\nPending sectors           -> replace the drive\nPower-on hours            -> useful only alongside the trend\nA SMART-clean drive can still fail. Back up regardless.'
      }
    ],
    exam: 'Tell the difference between a partition table and a filesystem and name both examples of each. Explain why RAID is not a backup.',
    outcome: 'You can pick the right medium for a job and describe what protects the data and what does not.'
  },

  'Device support · Memory': {
    goal: 'Fit, size and test memory, and read the errors it produces.',
    material: [
      {
        title: 'RAM and its shapes',
        body: 'DIMM is the desktop board, SO-DIMM is the smaller laptop board. DDR generations are physically keyed so a DDR4 board will not accept a DDR5 module. The number beside the speed is the rank and does not change the slot size, but it does change which boards accept the module.',
        code: 'DIMM    — full size, desktop slots\nSO-DIMM  — small, laptop slots\nDDR3/4/5 are keyed differently and are not interchangeable\nECC    — extra error correction, needs a board that supports it'
      },
      {
        title: 'Channels and why they matter',
        body: 'Two channels means two independent 64-bit paths between memory and the processor, which is far more bandwidth than one. The rule of thumb is to fill every slot the board offers, in the pairs the manual names, so the dual-channel paths are used.',
        code: 'One channel   — one slot per pair\nTwo channels  — fill the slots the manual pairs together\nPopulating both slots of a pair is what enables it.',
        chart: {
          kind: 'meters',
          title: 'How the channels multiply the bandwidth',
          caption: 'Dual channel doubles the bus width and so doubles the bandwidth. It does not make the memory faster, it makes more of it reachable at once.',
          data: [
            { label: 'Single channel', value: 1, max: 8, color: '#ffb86c' },
            { label: 'Dual channel', value: 2, max: 8, color: '#95ffa4' },
            { label: 'Quad channel', value: 4, max: 8, color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'The memory errors',
        body: 'Memory is the component that fails most often, and it fails in ways that look like everything else. Random restarts, blue screens, strange boot failures and corrupted files are all classic symptoms. The Memtest86 tool writes and reads the same data over and over, which finds errors that only appear under load.',
        code: 'Symptom:  random restarts, BSODs, boot failures, file corruption\nTest:     Memtest86, at least one full pass\nResult:   any error means replace the module, not the board\nAlways test one module at a time in a known-good slot'
      },
      {
        title: 'Mixing speeds and sizes',
        body: 'Modules of different speeds run at the speed of the slowest one. Modules of different capacities can work, but the smaller capacity is used on both sticks. Mixing brands and timings is a common source of instability that looks like a fault.',
        code: 'Different speeds -> both run at the slower speed\nDifferent sizes -> the smaller capacity is used on both\nMixed brands     -> a common cause of instability'
      },
      {
        title: 'Virtual memory and the page file',
        body: 'When RAM runs out the system moves the least used pages to the page file on disk. The page file is not a substitute for RAM, and a disk is thousands of times slower than memory. Its job is to make sure a program that needs a little more gets it, not to make heavy work fast.',
        code: 'Page file  — disk space used as overflow memory\nA large page file on a fast SSD is reasonable\nIt will not make heavy work fast'
      }
    ],
    exam: 'Explain what dual channel does and how to enable it. Name three symptoms of failing memory and say how you would confirm it.',
    outcome: 'You can size and fit memory correctly and can confirm a memory fault with a test.'
  },

  'Device support · Cabling and networking basics': {
    goal: 'Terminate, test and label the copper that carries a network.',
    material: [
      {
        title: 'The copper types',
        body: 'Twisted pairs come in categories that describe how well they reject interference. Cat 5e carries 1 Gbit/s to 100 metres, Cat 6 to 10 Gbit/s and Cat 6a keeps 10 Gbit/s to 100 metres with better crosstalk margin. The rating is printed on the sheath.',
        code: 'Cat 5e  — 1 Gb/s to 100 m\nCat 6    — 10 Gb/s to 55 m\nCat 6a   — 10 Gb/s to 100 m\nCat 8    — 25 Gb/s to 30 m, mostly data centres',
        chart: {
          kind: 'bar',
          title: 'The cable categories you will be asked about',
          caption: 'Cat5e carries a gigabit to 100 metres. Cat6 and Cat6a are the ones a modern installation runs.',
          data: [
            { label: 'Cat5e', value: 1, color: '#95ffa4' },
            { label: 'Cat6', value: 10, color: '#65b2ff' },
            { label: 'Cat6a', value: 10, color: '#b9a6ff' },
            { label: 'Cat7', value: 10, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'T568A and T568B',
        body: 'Both standards put the same eight wires in the same order. They differ in which colour is the first pair. A straight-through patch lead has the same standard at both ends, and a crossover lead has one of each. Plugging both ends to the same standard on a switch-to-switch lead is the classic reason a link does not come up.',
        code: 'T568B:  white-orange, orange, white-green, blue,\n         white-blue, green, white-brown, brown\nStraight-through: A-A or B-B\nCrossover:       A-B',
        chart: {
          kind: 'pie',
          title: 'The two pinouts',
          caption: 'The two orders differ on the transmit pair. Both are wired to the same standard, so the pair has to match at both ends.',
          data: [
            { label: 'T568B', value: 50, color: '#65b2ff' },
            { label: 'T568A', value: 50, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'Terminating a jack',
        body: 'Strip only as much sheath as the jack needs, untwist the pairs as little as possible, and keep the twist to under 13 millimetres. The wires must reach past the contact blades. A pair untwisted too far is the most common cause of a run that passes a test but fails under load.',
        code: 'Cut the sheath to the length the punchdown tool expects.\nUntwist no more than 6 mm.\nEach wire must seat fully and the jacket must reach the jack.'
      },
      {
        title: 'Testing and certifying',
        body: 'A wire map tester checks that each pin reaches the same pin at the far end and that no two are shorted. A certification tester checks the full channel against the category standard, including length, crosstalk and return loss. A wire map pass is necessary but not sufficient.',
        code: 'Wire map      -> continuity and pin order only\nCertification -> the category standard, the real test\nA run that passes wire map but fails certification is a termination or cable quality problem'
      },
      {
        title: 'Light and the levels',
        body: 'Fibre carries light, so it is immune to electrical interference and does not need a ground. Multimode uses a cheap LED source and works over a short distance inside a building. Single mode uses a laser, reaches far, and costs more. Fibre does not carry power, so a device on the end needs local power or Power over Fibre.',
        code: 'Multimode (OM1-OM5)  — LED, short runs inside a building\nSingle mode (OS2)        — laser, long runs between buildings\nAlways test fibre with a light source, never a VFL on a live link'
      },
      {
        title: 'PoE and the safe disconnect',
        body: 'Power over Ethernet delivers power and data on the same cable. The key rule for any cabling work is to disconnect the power first, because a live PoE port can damage equipment and, in rare cases, harm the person holding the tool. Label both ends of every run.',
        code: 'PoE carries 15.4 W (802.3af), 30 W (802.3at), 60-90 W (802.3bt)\nDisconnect PoE before swapping a device.\nNever work on a live link with a light source.'
      }
    ],
    exam: 'Describe the difference between T568A and T568B and what a crossover lead is. Name three things to check before terminating a jack.',
    outcome: 'You can terminate, test and label a copper run and say what a certification test adds.'
  },

  'Device support · Displays and printers': {
    goal: 'Tell a panel fault from a graphics card fault, and a printer fault from a driver fault.',
    material: [
      {
        title: 'Panel or adapter',
        body: 'A blank screen has more than one cause. If the machine beeps and the monitor reports no signal, the fault is behind the screen: the adapter, the cable, the port, or the machine itself. If the monitor reports a signal and shows an image, the fault is in the panel. Testing with a second monitor separates the two quickly.',
        code: 'No signal on the second monitor -> adapter, cable, port or machine\nSignal present but the panel is wrong -> the panel or its driver\nA screen that works but flickers -> refresh rate, cable or the panel'
      },
      {
        title: 'Common panel symptoms',
        body: 'Dead pixels are stuck or dead dots in the matrix. Dead pixels do not spread; stuck pixels sometimes can be cleared by changing the image. Backlight bleed is light leaking around the edges from an unevenly mounted panel. Vertical or horizontal lines usually mean a fault in the electronics of the panel itself.',
        code: 'Dead pixels   -> fixed stuck dots, no spread\nBacklight bleed -> uneven glow at the edges\nLines across the screen -> panel electronics, not the cable'
      },
      {
        title: 'The printer classes',
        body: 'A laser printer uses an electrophotographic drum and toner, which is fast for volume and gives sharp text. An inkjet sprays liquid ink, which is cheaper per page for small colour volumes but dries out in the nozzle. A 3D printer builds an object layer by layer. The consumable and the mechanism differ in all three.',
        code: 'Laser   -> toner drum, fast, sharp text, warm-up time\nInkjet  -> liquid ink, cheap colour, nozzles can clog\n3D      -> filament or resin, layer by layer',
        chart: {
          kind: 'bar',
          title: 'The printer classes and what they are for',
          caption: 'The class decides the technology, which decides what the page can look like and what it costs to run.',
          data: [
            { label: 'Inkjet', value: 60, color: '#65b2ff' },
            { label: 'Laser', value: 80, color: '#95ffa4' },
            { label: 'Thermal', value: 90, color: '#ffb86c' },
            { label: 'Dot matrix', value: 40, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'The printer path',
        body: 'Before blaming the printer, check the whole path: does the computer see the queue, does the printer have paper and correct toner, is it online, and is the driver right? A printer that is offline in the queue will not print until you set it to online. A spooler jam in Windows is a software queue problem, not a hardware one.',
        code: '1. Is the job in the queue?\n2. Is the printer online and does it have paper?\n3. Is the toner or ink level known?\n4. Does the same page print from another computer?\n5. Is the driver the correct model?'
      },
      {
        title: 'Print quality faults',
        body: 'The pattern of the fault points at the part. Lines down the page mean the drum or the imaging unit. Blurred or shifted text means a worn drum or a dirty feed path. Streaks only in one colour mean that toner cartridge. Faded output across the whole page usually means the drum has worn out rather than the toner being empty.',
        code: 'Vertical lines   -> drum or imaging unit\nBlurred text      -> worn drum or dirty fuser\nOne colour bad    -> that colour cartridge\nWhole page faded  -> drum worn, not low toner'
      },
      {
        title: 'Scanners and multifunction devices',
        body: 'A scanner works by moving a light source or sensor across the document. A flatbed needs clean glass and a still document. A sheet-fed scanner pulls the page past the sensor, so a double-feed or a misaligned page is a mechanical or a paper-guide problem rather than an optics problem.',
        code: 'Flatbed  -> clean the glass, the document must not move\nSheet-fed -> clean and align the guides, check for double feeds\nBoth     -> the resolution setting decides the output detail'
      }
    ],
    exam: 'Give a procedure for a blank screen that shows the difference between a panel fault and an adapter fault. Name three quality faults on a laser printer and the part each one points at.',
    outcome: 'You can isolate a display or print fault to a small set of parts by pattern.'
  },

  'Device support · Mobile and laptops': {
    goal: 'Work on a portable device without taking it apart for no reason.',
    material: [
      {
        title: 'The portable form factor',
        body: 'A laptop is a desktop with a battery, a screen and a keyboard attached, but the parts are soldered and the design is tight. Many models have a separate service panel on the bottom, and some have no user-accessible memory at all. Check the service manual before you assume a part is replaceable.',
        code: 'Most laptops: memory and storage are replaceable\nSome ultrabooks: everything is soldered\nTablets: a different world, screens and batteries are the usual jobs'
      },
      {
        title: 'Battery health and charging',
        body: 'A battery reports its design capacity and its current full charge capacity. The difference is the health. When health drops to about 80 percent the battery no longer holds a working charge. A laptop that will not charge at all usually means the charger, the port, the battery or the charge controller.',
        code: 'Health = full charge capacity / design capacity\nBelow 80% -> the pack has aged out\nNo charge at all -> test the charger and the port first',
        chart: {
          kind: 'meters',
          title: 'Charge cycles against the health of the cell',
          caption: 'A lithium cell loses capacity as it is cycled. The health figure is the capacity it has left against the capacity it was sold with.',
          data: [
            { label: 'New', value: 100, max: 100, color: '#95ffa4' },
            { label: 'After 200 cycles', value: 92, max: 100, color: '#65b2ff' },
            { label: 'After 500 cycles', value: 84, max: 100, color: '#ffb86c' },
            { label: 'After 1000 cycles', value: 72, max: 100, color: '#f92672' }
          ]
        }
      },
      {
        title: 'Keyboard and trackpad faults',
        body: 'Before replacing a keyboard, test it in a second device or over the on-screen keyboard. A key that does nothing may be a stuck switch, a blocked key, or a software shortcut. The fingerprint reader on some laptops sits in the power button and shares its ribbon cable.',
        code: 'Test with the on-screen keyboard to separate hardware from software.\nA stuck or blocked key is often just debris under the keycap.\nCheck for a stuck Fn or modifier key before blaming the board.'
      },
      {
        title: 'Screen and hinge faults',
        body: 'A hinge that has gone stiff puts strain on the display cable, and a frayed cable shows as flickering, a dark half of the screen or lines. A display that only fails when the lid moves points at the cable or the hinge, not at the panel. Touch and image can fail independently.',
        code: 'Flickers when the lid moves -> display cable or hinge strain\nImage present, touch dead -> digitiser fault\nImage dead, backlight present -> panel fault'
      },
      {
        title: 'Mobile device safety',
        body: 'A swollen phone battery must not be used, charged or pierced. Heat from a swollen pack can cause a fire. Move the device to a non-flammable surface, do not press on it, and have it replaced by a technician. Heat from use and from charging is also a common sign of a failing pack.',
        code: 'Swelling -> do not charge, do not press, replace it\nHeat when not charging -> failing battery\nWater damage -> do not charge it, get it opened first'
      },
      {
        title: 'Data first, always',
        body: 'Before any repair on a device with personal data, copy what matters off it or confirm the data is backed up and synced. A repair that should take an hour should not become data loss. On company devices, follow the organisation\'s process and the device management policy.',
        code: '1. Back up or confirm the backup and sync.\n2. Know the passcode and the account credentials.\n3. Follow the device management policy for work devices.'
      }
    ],
    exam: 'Explain how to tell a display cable fault from a panel fault. Say what must be done with a swollen battery and why.',
    outcome: 'You can diagnose the common portable faults and know the safety limits of each repair.'
  },

  'Device support · The diagnostic workflow': {
    goal: 'Work in a fixed order so the fault is found once.',
    material: [
      {
        title: 'Ask and record before touching',
        body: 'The ticket starts with a conversation, and the conversation is part of the diagnosis. What exactly changed, when did it start, does it happen every time, what has already been tried, and is there any data on the machine that is not backed up. Write the answers down; they are what you will be judged against later.',
        code: 'Questions:\n  What is the exact symptom, in their words?\n  When did it last work, and what changed since?\n  Is it every time or only sometimes?\n  What has already been tried?'
      },
      {
        title: 'Start with the simple things',
        body: 'Most tickets are not complicated. The screen is dim because the brightness is low. The machine will not connect because the flight mode is on. The customer wants a new laptop but the drive is fine and only needs a new connector. Verify the obvious before you take anything apart.',
        code: 'Power, brightness, flight mode, volume, cables seated,\ninput source, the right account, the right device,\nrestart, external power, external display'
      },
      {
        title: 'The layered method',
        body: 'Work from the outside in and from the general to the specific. Establish the scope first: is it one machine or many? One user or many? Then narrow by layer, physical to logical, then by component. Each step should eliminate possibilities rather than just try things.',
        code: 'Scope:   one machine or many?\nBoundary: which layer fails? physical, firmware, OS, app\nChange:  what changed just before it broke?\nHypothesis, test, confirm, record.',
        chart: {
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
        }
      },
      {
        title: 'Change one thing at a time',
        body: 'Two changes at once mean you cannot tell which one worked, and if the fault returns you have to start again. Make one change, test, record the result, then make the next. This is slower for two minutes and much faster over a whole ticket.',
        code: 'Change one thing.\nTest.\nRecord the result, including the ones that did not work.\nOnly then change the next thing.'
      },
      {
        title: 'Know when to stop and escalate',
        body: 'Escalate when the fault is beyond your tools, when the data is at risk, when the security is at risk, when the warranty requires it, or when the customer wants something you cannot deliver. Saying "this needs the vendor" early is a better outcome than a board that has been damaged trying.',
        code: 'Escalate when:\n  the fault needs vendor access or a firmware service tool\n  data could be lost by continuing\n  security may be compromised\n  the warranty requires it\n  the repair is beyond the stated scope'
      },
      {
        title: 'Close the ticket properly',
        body: 'A ticket is closed when the fault is fixed and verified with the customer present, the work is documented, the old part is returned if required, and the customer knows what to do next. Verify with them, in front of them, and write it down.',
        code: '1. Test the fix with the customer watching.\n2. Document findings, parts and actions.\n3. Return the old part if the contract says so.\n4. Say what they should watch for, and for how long.'
      }
    ],
    exam: 'Describe the layered method in order and say why you change one thing at a time. Give three reasons to escalate rather than continue.',
    outcome: 'You find faults in a fixed order and can hand over a ticket that another person can pick up and finish.'
  },

  'Device support · The tools on the bench': {
    goal: 'Know what each tool on the bench is for, and get it working before you need it.',
    material: [
      {
        title: 'The bench, in one list',
        body: 'A support bench does not need a van full of gear. These seven cover almost every ticket, and every one of them is free or cheap. The rule that matters is that each tool answers one question: the multimeter answers what the power is doing, the tester answers whether the cable is broken, the capture answers what went over the wire.',
        code: 'Multimeter       what voltage is it putting out, and is the path continuous\nCable tester      is this run broken, and where\nCPU-Z            what hardware is actually fitted\nHWMonitor        is this part running too hot\nWireshark        what actually crossed the network\nMemtest86        is the memory reliable\nBootable USB     reinstall, clone and recover'
      },
      {
        title: 'Wireshark, and when it earns its place',
        body: 'Wireshark records the traffic on a network interface and decodes it. On the A+ exam it matters less for its filters than for the habit it forces: you stop believing what a machine says and start looking at what it did. A laptop that "has internet" but cannot reach the file server is a fact you can check in one capture.',
        code: 'Open Wireshark and choose the interface the machine uses.\nType "arp" in the filter box and press Enter.\n\nAn arp request with no arp reply means the machine asked\nand nothing answered. That is a layer 2 fault, and no amount\nof restarting the browser will fix it.'
      },
      {
        title: 'The three captures worth knowing',
        body: 'Three filters cover most of the network faults a technician meets. ARP shows whether the machine can find a neighbour on its own segment. DHCP shows whether it got an address and from which server. DNS shows whether the name resolves and what the answer was.',
        code: 'arp     who is asking for which hardware address\ndhcp    the request for an address and the offer\ndns     the name lookup and the answer\n\nA machine with a self-assigned 169.254.x.x address never got\na DHCP offer. That is a different fault from a DNS fault,\nand the capture tells them apart.',
        chart: {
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
      {
        title: 'Packet Tracer for the configuration side',
        body: 'Packet Tracer is a simulator from Cisco and it is free. It is where you practise addressing, cabling, DHCP and DNS without touching a live device, which is what the A+ networking objectives ask for. It is also where you learn to read a console message properly, because it will not waste your time pretending the link is fine.',
        code: 'Place a PC, a switch and a router.\nCable them with the lightning-bolt tool.\n\nPC> ipconfig\n  IPv4 Address  . . : 192.0.2.10\n  Subnet Mask  . . : 255.255.255.224\n  Default Gateway: 192.0.2.1\n\nNow change the mask on one machine and watch it break.'
      },
      {
        title: 'CPU-Z and HWMonitor',
        body: 'CPU-Z answers what hardware is fitted, which is the question a warranty claim depends on. The Main tab names the processor, the Memory tab gives the type and the speed, and the Mainboard tab gives the chipset. HWMonitor reads the live voltage and temperature sensors, so you can compare idle with load and judge whether a cooler is failing.',
        code: 'CPU-Z Memory tab:\n  Type      DDR4\n  Size      8192 MBytes\n  Channel   Dual\n  Bus speed 2666 MHz\n\nHWMonitor under load:\n  CPU 28 C -> 71 C   normal\n  CPU 28 C -> 95 C   the cooler is failing'
      },
      {
        title: 'A bootable USB is the rescue plan',
        body: 'One USB stick with an operating system image, a memory test and a disk imaging tool on it will reinstall an operating system, test memory, clone a failing drive and recover files. Writing it takes ten minutes and saves the ticket where the customer has already been told the machine cannot be recovered.',
        code: 'On the stick:\n  an OS image        reinstall or repair\n  Memtest86         test the memory properly\n  a disk imaging tool  clone before replacing a drive\n  CrystalDiskInfo   read the drive health records'
      },
      {
        title: 'The command line is faster than the GUI',
        body: 'The graphical tools are for looking, and the command line is for knowing. Every operating system ships commands that report exactly what is happening, and they answer faster and more precisely than clicking through a settings screen looking for a number.',
        code: 'ipconfig /all      every adapter, address and DNS server\nping 1.1.1.1        reachability by address\nping example.com    reachability by name\ntracert example.com the path hop by hop\nnslookup           what the resolver answers\nsysteminfo         model, build and hotfixes'
      },
      {
        title: 'A fault is a fact, not a guess',
        body: 'The whole point of the tools is that they turn a guess into a fact. Before you swap a part, get a reading that points at it. "The power supply is faulty" is a guess; "the 3.3 V rail reads 0 V with the board connected" is a fact, and it is a fact you can act on.',
        code: 'A guess:     "It is probably the motherboard."\nA fact:      "The 12 V rail reads 12.1 V, the 5 V rail reads 0 V."\nThe fact:    the 5 V rail, so the supply, not the board.\n\nRead before you replace.'
      }
    ],
    exam: 'Name four tools on the bench and what question each one answers. Say which capture filter you would use to find out whether a machine received an address.',
    outcome: 'You can put a working tool on the bench, use it to turn a guess into a fact, and say which tool answers the question in front of you.'
  }
};
