// ============================================================================
// 30-DAY PROGRESSIVE UNLOCK MASTERY ROADMAP (Petrobangla BUET + KUET AP)
// - Every single Day (1 to 30) splits ALL 5 Subjects cleanly:
//   CSE + বাংলা + English + Math + GK + Daily Mini-Mock!
// - Sequential Unlock: Complete Day 1 -> Unlocks Day 2 -> ... -> Day 30!
// ============================================================================

const THIRTY_DAY_ROADMAP = [
  // ==================== WEEK 1: CORE FOUNDATIONS (DAYS 1–8) ====================
  {
    day: 1, week: 1, phase: 'Week 1: Core Foundations', title: 'C Pointers, সন্ধি, SVA, Percentage & Petrobangla Basics',
    slots: [
      { subj: 'CSE', topic: 'C Programming', task: 'C Storage Classes, Bitwise, Precedence & Output Tracing Rules + 40 MCQs' },
      { subj: 'Bangla', topic: 'ধ্বনি ও বর্ণ', task: 'মাত্রা (৩২/৮/১০), ঘোষ-অঘোষ, যুক্তবর্ণ (ক্ষ/হ্ম/জ্ঞ) Rules + 15 MCQs' },
      { subj: 'English', topic: 'Subject-Verb Agreement', task: 'All 15 Golden SVA Rules + 25 MCQs' },
      { subj: 'Math', topic: 'Percentage', task: 'Successive % & Price-Consumption Shortcut Rules + 40 MCQs' },
      { subj: 'GK', topic: 'Petrobangla Special', task: 'Petrobangla 1972, 13 Subsidiaries & Major Gas Fields + 30 MCQs' }
    ]
  },
  {
    day: 2, week: 1, phase: 'Week 1: Core Foundations', title: 'C Pointers Deep, উপসর্গ, Tense & Profit-Loss',
    slots: [
      { subj: 'CSE', topic: 'C Pointers', task: 'Pointer Arithmetic, Arrays vs Pointers & Function Pointers + 40 MCQs' },
      { subj: 'Bangla', topic: 'উপসর্গ', task: '২১ বাংলা + ২০ তৎসম + বিদেশি উপসর্গ + ৪টি উভয় (আ-সু-বি-নি) + 40 MCQs' },
      { subj: 'English', topic: 'Tense & Usage', task: 'Right Form of Verbs, High Time, No Sooner, Before/After + 30 MCQs' },
      { subj: 'Math', topic: 'Profit & Loss', task: 'CP/SP Count, False Weight & Same SP Loss Shortcut + 40 MCQs' },
      { subj: 'GK', topic: 'Energy Sector GK', task: 'PGCB, BPDB, BERC, BPC/ERL, Rooppur NPP & LNG FSRU + 20 MCQs' }
    ]
  },
  {
    day: 3, week: 1, phase: 'Week 1: Core Foundations', title: 'DSA Complexity, সন্ধি (স্বর), Conditionals & Discount',
    slots: [
      { subj: 'CSE', topic: 'DSA', task: 'Big-O, Master Theorem, Stacks/Queues/Linked Lists + 40 MCQs' },
      { subj: 'Bangla', topic: 'সন্ধি', task: 'স্বরসন্ধির সকল নিয়ম + 50 MCQs' },
      { subj: 'English', topic: 'Conditionals', task: 'Zero/1st/2nd/3rd & Inverted Conditionals (Had I/Were I) + 20 MCQs' },
      { subj: 'Math', topic: 'Discount', task: 'Marked Price, Successive Discount & CP/MP Relation + 35 MCQs' },
      { subj: 'GK', topic: 'Constitution', task: 'Bangladesh Constitution Articles 1–47 (Principles & Rights) + 35 MCQs' }
    ]
  },
  {
    day: 4, week: 1, phase: 'Week 1: Core Foundations', title: 'DSA Trees & Heaps, সন্ধি (ব্যঞ্জন/বিসর্গ), Voice & SI',
    slots: [
      { subj: 'CSE', topic: 'DSA', task: 'Binary Trees, BST, Tree Reconstruction, AVL & Heaps + 50 MCQs' },
      { subj: 'Bangla', topic: 'সন্ধি', task: 'ব্যঞ্জনসন্ধি, বিসর্গসন্ধি ও নিপাতনে সিদ্ধ সন্ধি + 50 MCQs' },
      { subj: 'English', topic: 'Voice Change', task: 'All Tenses, Who/Whom, Imperative, Quasi-Passive & Non-by + 25 MCQs' },
      { subj: 'Math', topic: 'Simple Interest', task: 'SI Formula, Doubling/Tripling Time & Rate Tricks + 35 MCQs' },
      { subj: 'GK', topic: 'Constitution', task: 'Articles 48–153 (President, Parliament, Art. 102/118/137/142) + 35 MCQs' }
    ]
  },
  {
    day: 5, week: 1, phase: 'Week 1: Core Foundations', title: 'DSA Graphs & Sorting, ধ্বনির পরিবর্তন, Narration & CI',
    slots: [
      { subj: 'CSE', topic: 'DSA', task: 'BFS/DFS, Dijkstra, MST, Topo Sort, Sorting Table & Hashing + 50 MCQs' },
      { subj: 'Bangla', topic: 'ধ্বনির পরিবর্তন', task: 'অপিনিহিতি, অভিশ্রুতি, সমীভবন, বিষমীভবন, বিপ্রকর্ষ + 18 MCQs' },
      { subj: 'English', topic: 'Narration', task: 'Assertive, Interrogative, Imperative, Optative & Universal Truth + 20 MCQs' },
      { subj: 'Math', topic: 'Compound Interest', task: 'CI Formula & 2-Year/3-Year CI–SI Difference Shortcuts + 40 MCQs' },
      { subj: 'GK', topic: 'Liberation War', task: '1952–1971 Chronology, Mujibnagar Govt, 11 Sectors & 7 Bir Sreshtho + 35 MCQs' }
    ]
  },
  {
    day: 6, week: 1, phase: 'Week 1: Core Foundations', title: 'DBMS Keys & Normalization, ণ-ত্ব ও ষ-ত্ব, Clauses & Ratio',
    slots: [
      { subj: 'CSE', topic: 'DBMS', task: 'Keys, Functional Dependencies & 1NF → 2NF → 3NF → BCNF + 35 MCQs' },
      { subj: 'Bangla', topic: 'ণ-ত্ব ও ষ-ত্ব বিধান', task: 'ণ-ত্ব ও ষ-ত্ব বিধানের সব নিয়ম, ব্যতিক্রম ও স্বভাবতই ণ/ষ + 18 MCQs' },
      { subj: 'English', topic: 'Clauses', task: 'Noun vs Adjective vs Adverbial Clause 3-Second Test + 20 MCQs' },
      { subj: 'Math', topic: 'Ratio & Proportion', task: 'Inverted-N (A:B:C), Mean Proportional & Mixture/Water + 40 MCQs' },
      { subj: 'GK', topic: 'KUET Special', task: 'KUET History (1967/1986/2003), Engineering Univs & BdREN + 20 MCQs' }
    ]
  },
  {
    day: 7, week: 1, phase: 'Week 1: Core Foundations', title: 'SQL Mastery, সমাস (Part 1), Prepositions & Time-Work',
    slots: [
      { subj: 'CSE', topic: 'DBMS & SQL', task: 'Execution Order, JOINs, GROUP BY/HAVING, 2nd/Nth Max SQL + 40 MCQs' },
      { subj: 'Bangla', topic: 'সমাস', task: 'দ্বন্দ্ব, কর্মধারয় (উপমান/উপমিত/রূপক) ও দ্বিগু সমাস + 50 MCQs' },
      { subj: 'English', topic: 'Prepositions', task: 'Appropriate Prepositions Part 1 (A–F High-Yield Pairs) + 50 MCQs' },
      { subj: 'Math', topic: 'Time & Work', task: 'LCM Unit Method, Efficiency Ratio & MDH Chain Rule + 40 MCQs' },
      { subj: 'GK', topic: 'MP3 Bangladesh Digest', task: 'All 64 Districts, 8 Divisions, Borders & Rivers + 45 MCQs' }
    ]
  },
  {
    day: 8, week: 1, phase: 'Week 1: Core Foundations', title: 'DBMS ACID/Indexing, সমাস (Part 2), Prepositions & Pipes',
    slots: [
      { subj: 'CSE', topic: 'DBMS', task: 'ACID, Isolation Levels, Conflict Serializability, 2PL & B+ Tree + 35 MCQs' },
      { subj: 'Bangla', topic: 'সমাস', task: 'তৎপুরুষ, বহুব্রীহি ও অব্যয়ীভাব সমাস + 50 MCQs' },
      { subj: 'English', topic: 'Prepositions', task: 'Appropriate Prepositions Part 2 (G–Z Confusing Pairs) + 50 MCQs' },
      { subj: 'Math', topic: 'Pipes & Cisterns', task: 'Inlet + Outlet + Leak Shortcut Formulas + 40 MCQs' },
      { subj: 'GK', topic: 'MP3 Bangladesh Digest', task: 'GI Products, Mega Projects (Padma/Metro/Tunnel), UNESCO Sites + 45 MCQs' }
    ]
  },

  // ==================== WEEK 2: SYSTEMS & HIGH-YIELD MASTERY (DAYS 9–16) ====================
  {
    day: 9, week: 2, phase: 'Week 2: Systems & High-Yield', title: 'OS Processes & Scheduling, কারক (Part 1), Causatives & Trains',
    slots: [
      { subj: 'CSE', topic: 'Operating Systems', task: 'Process vs Thread, fork(), FCFS/SJF/SRTF/RR Scheduling + 45 MCQs' },
      { subj: 'Bangla', topic: 'কারক', task: 'কর্তৃ, কর্ম ও করণ কারক + বিভক্তি নির্ণয় সূত্র + 35 MCQs' },
      { subj: 'English', topic: 'Causative Verbs', task: 'Make/Have/Get/Let/Help Active & Passive Causatives + 17 MCQs' },
      { subj: 'Math', topic: 'Speed & Distance', task: 'km/h↔m/s, Average Speed (2xy/x+y) & Train Crossing Pole/Bridge + 40 MCQs' },
      { subj: 'GK', topic: 'Recent BD GK (2024-26)', task: 'July 2024 Uprising, Feb 2026 Election, FY26-27 Budget & LDC 2029 + 30 MCQs' }
    ]
  },
  {
    day: 10, week: 2, phase: 'Week 2: Systems & High-Yield', title: 'OS Deadlock & Sync, কারক (Part 2), Subjunctive & Boat-Stream',
    slots: [
      { subj: 'CSE', topic: 'Operating Systems', task: 'Mutex/Semaphores, 4 Deadlock Conditions, Banker\'s & P(M-1)+1 + 45 MCQs' },
      { subj: 'Bangla', topic: 'কারক', task: 'সম্প্রদান, অপাদান ও অধিকরণ কারক (তিলে তৈল ট্র্যাপ!) + 35 MCQs' },
      { subj: 'English', topic: 'Subjunctive', task: 'Insist/Demand/Suggest/Imperative + that + Base V1 Rules + 17 MCQs' },
      { subj: 'Math', topic: 'Boat & Stream', task: 'Downstream, Upstream, Still-Water & Stream Speed Shortcuts + 40 MCQs' },
      { subj: 'GK', topic: 'Bangladesh Affairs', task: 'National Symbols, Awards, Governance & Historical Milestones + 20 MCQs' }
    ]
  },
  {
    day: 11, week: 2, phase: 'Week 2: Systems & High-Yield', title: 'OS Paging & Virtual Memory, বানান শুদ্ধি, Error Detection & Average',
    slots: [
      { subj: 'CSE', topic: 'Operating Systems', task: 'Paging, Page Table Size, TLB EMAT & FIFO/Belady/LRU + 50 MCQs' },
      { subj: 'Bangla', topic: 'বানান শুদ্ধি', task: 'বাংলা একাডেমির নিয়ম ও শীর্ষ ৬০টি শুদ্ধ বানান + 40 MCQs' },
      { subj: 'English', topic: 'Error Detection', task: 'Modifiers, Parallelism, Redundancy, Uncountables & Few/Little + 25 MCQs' },
      { subj: 'Math', topic: 'Average', task: 'Weighted Average, Replacement & Inclusion Shortcuts + 40 MCQs' },
      { subj: 'GK', topic: 'International', task: 'UN 6 Organs, Security Council & Specialized Agencies HQ + 45 MCQs' }
    ]
  },
  {
    day: 12, week: 2, phase: 'Week 2: Systems & High-Yield', title: 'CN OSI/TCP-IP, প্রত্যয়, Tag Questions & Age Problems',
    slots: [
      { subj: 'CSE', topic: 'Computer Networks', task: 'OSI 7 Layers, PDUs, Hub/Switch/Router, CRC & Top 20 Ports + 45 MCQs' },
      { subj: 'Bangla', topic: 'প্রত্যয়', task: 'কৃৎ ও তদ্ধিত প্রত্যয় (ষ্ণ, ষ্ণ্য, ষ্ণিক, ক্তি, অনট্, ইমন) + 20 MCQs' },
      { subj: 'English', topic: 'Tag Questions', task: 'I am→aren\'t I, Let\'s→shall we, Negative polarity rules + 17 MCQs' },
      { subj: 'Math', topic: 'Age Problems', task: 'Constant Difference & Ratio Shift Shortcut + 22 MCQs' },
      { subj: 'GK', topic: 'International', task: 'SAARC, BIMSTEC, ASEAN, EU, NATO, OIC, BRICS & World Treaties + 45 MCQs' }
    ]
  },
  {
    day: 13, week: 2, phase: 'Week 2: Systems & High-Yield', title: 'IPv4 Subnetting & VLSM, পদ ও বাক্য প্রকরণ, Idioms & Partnership',
    slots: [
      { subj: 'CSE', topic: 'Computer Networks', task: 'CIDR /16–/30 Subnet Mask, Block Size, Network/Broadcast/Hosts + 60 MCQs' },
      { subj: 'Bangla', topic: 'পদ প্রকরণ', task: '৫ প্রকার পদ (বিশেষ্য, বিশেষণ, সর্বনাম, অব্যয়, ক্রিয়া) + 16 MCQs' },
      { subj: 'English', topic: 'Idioms', task: 'High-Yield BCS & Bank Idioms Part 1 + 50 MCQs' },
      { subj: 'Math', topic: 'Partnership', task: 'Simple & Compound (Capital × Time) Profit Sharing + 30 MCQs' },
      { subj: 'GK', topic: 'International', task: 'World Countries Capitals & Currencies (Asia & Europe) + 50 MCQs' }
    ]
  },
  {
    day: 14, week: 2, phase: 'Week 2: Systems & High-Yield', title: 'TCP/Routing/Security, বাচ্য ও বিরাম চিহ্ন, Phrasal Verbs & Number System',
    slots: [
      { subj: 'CSE', topic: 'Computer Networks', task: 'TCP 3-Way Handshake, Congestion Control, RIP/OSPF/BGP, DNS/DHCP + 45 MCQs' },
      { subj: 'Bangla', topic: 'বাচ্য', task: 'কর্তৃ, কর্ম, ভাব ও কর্মকর্তৃবাচ্য + 16 MCQs' },
      { subj: 'English', topic: 'Phrasal Verbs', task: 'High-Yield Phrasal Verbs Part 1 (Break/Bring/Call/Come/Cut) + 50 MCQs' },
      { subj: 'Math', topic: 'Number System', task: 'Divisibility, LCM × HCF, Unit Digit Cyclicity & Remainders + 50 MCQs' },
      { subj: 'GK', topic: 'International', task: 'Boundary Lines (Radcliffe/Durand/McMahon), Straits & World Capitals + 50 MCQs' }
    ]
  },
  {
    day: 15, week: 2, phase: 'Week 2: Systems & High-Yield', title: 'DLD Number Systems & Boolean, বিরাম চিহ্ন, One-Word & Algebra',
    slots: [
      { subj: 'CSE', topic: 'DLD', task: 'Bin/Oct/Hex Conversions, 2\'s Complement, Boolean & De Morgan + 60 MCQs' },
      { subj: 'Bangla', topic: 'বিরাম চিহ্ন', task: '১২টি বিরাম চিহ্নের ব্যবহার ও বিরতিকাল ছক + 16 MCQs' },
      { subj: 'English', topic: 'One-Word Substitution', task: 'Roots (-cracy, -cide, -phobia, -logy, Omni-) Part 1 + 50 MCQs' },
      { subj: 'Math', topic: 'Algebra', task: 'Identities, x+1/x Shortcuts & Quadratic Roots (Sum/Product) + 50 MCQs' },
      { subj: 'GK', topic: 'Recent World GK (2024-26)', task: 'Nobel Prizes 2024/2025/2026, BRICS Expansion & Global Summits + 30 MCQs' }
    ]
  },
  {
    day: 16, week: 2, phase: 'Week 2: Systems & High-Yield', title: 'DLD K-Map & Flip-Flops, বিদেশি শব্দ, Spelling & AP/GP Series',
    slots: [
      { subj: 'CSE', topic: 'DLD', task: 'K-Map Grouping, Mux/Decoder/Adder, SR/JK/D/T Flip-Flops & Counters + 45 MCQs' },
      { subj: 'Bangla', topic: 'বিদেশি শব্দ', task: 'পর্তুগিজ, তুর্কি, ফরাসি, ওলন্দাজ, চিনা, জাপানি, আরবি-ফারসি + 50 MCQs' },
      { subj: 'English', topic: 'Spelling', task: 'Tricky Double-Consonant & -sede/-ceed/-cede Rules + 50 MCQs' },
      { subj: 'Math', topic: 'Series (AP)', task: 'AP & GP nth Term, Sum & Natural Number Formulas + 45 MCQs' },
      { subj: 'GK', topic: 'General Science', task: 'SI Units, Vitamins, Human Body, Acids & Physics Principles + 40 MCQs' }
    ]
  },

  // ==================== WEEK 3: ADVANCED CORE & PAST PAPERS (DAYS 17–24) ====================
  {
    day: 17, week: 3, phase: 'Week 3: Advanced & Past Papers', title: 'COA Cache & Pipelining, বাগধারা, Vocabulary (Syn) & Logarithms',
    slots: [
      { subj: 'CSE', topic: 'COA', task: 'Cache Tag-Index-Offset, AMAT, Pipeline Speedup & Hazards + 60 MCQs' },
      { subj: 'Bangla', topic: 'বাগধারা', task: 'শীর্ষ ১০০+ BCS ও Petrobangla বাগধারা + 60 MCQs' },
      { subj: 'English', topic: 'Vocabulary', task: 'High-Yield BCS & Bank Synonyms Part 1 + 60 MCQs' },
      { subj: 'Math', topic: 'Logarithms', task: 'Laws of Indices, Surds & Logarithms + 25 MCQs' },
      { subj: 'GK', topic: 'General Science & ICT', task: 'Space, Inventions, Instruments, Alloys & Optics + 50 MCQs' }
    ]
  },
  {
    day: 18, week: 3, phase: 'Week 3: Advanced & Past Papers', title: 'OOP & SOLID, এককথায় প্রকাশ, Vocabulary (Ant) & Combinatorics',
    slots: [
      { subj: 'CSE', topic: 'OOP', task: '4 Pillars, Overloading vs Overriding, Virtual/Abstract & SOLID + 40 MCQs' },
      { subj: 'Bangla', topic: 'এককথায় প্রকাশ', task: 'ইচ্ছা, নারী, ধ্বনি ও প্রকৃতি বাচক এককথায় প্রকাশ + 60 MCQs' },
      { subj: 'English', topic: 'Vocabulary', task: 'High-Yield BCS & Bank Antonyms Part 2 + 60 MCQs' },
      { subj: 'Math', topic: 'Combinatorics', task: 'Permutations (nPr), Combinations (nCr), Anagrams & Circular + 35 MCQs' },
      { subj: 'GK', topic: 'ICT GK', task: 'Computing Pioneers, Full Forms (HTTP–SCADA), Bits & Ports + 50 MCQs' }
    ]
  },
  {
    day: 19, week: 3, phase: 'Week 3: Advanced & Past Papers', title: 'Software Engg, সমার্থক ও বিপরীত, Idioms (Part 2) & Probability',
    slots: [
      { subj: 'CSE', topic: 'Software Engg', task: 'SDLC (Agile/Spiral), Black/White-Box Testing, Cohesion/Coupling, UML + 25 MCQs' },
      { subj: 'Bangla', topic: 'সমার্থক শব্দ', task: 'পানি/মেঘ/সমুদ্র/পদ্ম সূত্র + সূর্য/চাঁদ/অগ্নি/বায়ু/নদী + 45 MCQs' },
      { subj: 'English', topic: 'Idioms', task: 'BCS & Bank Idioms Part 2 + Reverse Practice + 50 MCQs' },
      { subj: 'Math', topic: 'Probability', task: 'Dice, Coins, Cards & Balls Without Replacement + 45 MCQs' },
      { subj: 'GK', topic: 'Petrobangla Special', task: 'Deep Revision: Gas Fields, BAPEX/Titas/GTCL/BGFCL & Sylhet-10 + 40 MCQs' }
    ]
  },
  {
    day: 20, week: 3, phase: 'Week 3: Advanced & Past Papers', title: 'TOC & Compiler, বিপরীত শব্দ, Phrasal Verbs (Part 2) & Geometry',
    slots: [
      { subj: 'CSE', topic: 'TOC', task: 'Chomsky Hierarchy (Type 0–3), DFA/NFA, PDA & Halting Problem + 20 MCQs' },
      { subj: 'Bangla', topic: 'বিপরীত শব্দ', task: 'শীর্ষ ১০০+ তৎসম বিপরীত শব্দ জোড়া + 60 MCQs' },
      { subj: 'English', topic: 'Phrasal Verbs', task: 'Phrasal Verbs Part 2 (Get/Give/Look/Put/Run/Take/Turn) + 50 MCQs' },
      { subj: 'Math', topic: 'Geometry', task: 'Triangles, Circles, Polygon Angle Sum & Diagonals + 45 MCQs' },
      { subj: 'GK', topic: 'Constitution', task: 'Rapid Revision: All 75 Key Articles Both Directions + 50 MCQs' }
    ]
  },
  {
    day: 21, week: 3, phase: 'Week 3: Advanced & Past Papers', title: 'Compiler & Discrete Math, পারিভাষিক শব্দ, One-Word (Part 2) & Mensuration',
    slots: [
      { subj: 'CSE', topic: 'Compiler', task: '6 Compiler Phases, Left Recursion, LL(1) vs LR Parsing + 17 MCQs' },
      { subj: 'Bangla', topic: 'পারিভাষিক শব্দ', task: 'সরকারি ও আইনি পারিভাষিক শব্দ (EN↔BN) + 60 MCQs' },
      { subj: 'English', topic: 'One-Word Substitution', task: 'One-Word Substitutions Part 2 + Reverse Practice + 50 MCQs' },
      { subj: 'Math', topic: 'Mensuration', task: 'Circle, Cube, Cylinder, Cone, Sphere & Hemisphere Formulas + 45 MCQs' },
      { subj: 'GK', topic: 'MP3 Bangladesh Digest', task: 'Bangladesh History, Archaeology, Culture & Sports + 50 MCQs' }
    ]
  },
  {
    day: 22, week: 3, phase: 'Week 3: Advanced & Past Papers', title: 'Discrete Math Deep, বাংলা সাহিত্য (প্রাচীন-মধ্য), Spelling & Venn',
    slots: [
      { subj: 'CSE', topic: 'Discrete Math', task: 'Logic, Contrapositive, Equivalence vs POSET, Euler V-E+F=2 + 45 MCQs' },
      { subj: 'Bangla', topic: 'বাংলা সাহিত্য', task: 'চর্যাপদ, শ্রীকৃষ্ণকীর্তন, মঙ্গলকাব্য, মাইকেল, বঙ্কিম, রবীন্দ্র, নজরুল + 50 MCQs' },
      { subj: 'English', topic: 'Spelling', task: 'Error Spotting Misspelled Words Drill + 50 MCQs' },
      { subj: 'Math', topic: 'Venn Diagram', task: '2-Set & 3-Set Inclusion-Exclusion + Neither Traps + 30 MCQs' },
      { subj: 'GK', topic: 'Liberation War', task: 'Deep Revision: Operations, Forces, Foreign Friends & Dates + 40 MCQs' }
    ]
  },
  {
    day: 23, week: 3, phase: 'Week 3: Advanced & Past Papers', title: 'Web & Cloud APIs, বাংলা সাহিত্য (আধুনিক/মুক্তিযুদ্ধ), Grammar Mix & Clock',
    slots: [
      { subj: 'CSE', topic: 'Web & Cloud', task: 'HTTP Methods/401 vs 403, REST vs SOAP, JWT, DNS & Cloud + 23 MCQs' },
      { subj: 'Bangla', topic: 'বাংলা সাহিত্য', task: 'মুক্তিযুদ্ধভিত্তিক উপন্যাস/নাটক, জহির রায়হান, মুনীর, ওয়ালীউল্লাহ, হুমায়ূন + 50 MCQs' },
      { subj: 'English', topic: 'Prepositions', task: 'Mixed Grammar + Prepositions Speed Revision + 50 MCQs' },
      { subj: 'Math', topic: 'Analytical (Clock)', task: 'Clock Angle |30H-5.5M| & Mirror Image (11:60 - Time) + 50 MCQs' },
      { subj: 'GK', topic: 'International', task: 'World Superlatives, Parliaments, Nicknames & Famous Authors + 50 MCQs' }
    ]
  },
  {
    day: 24, week: 3, phase: 'Week 3: Advanced & Past Papers', title: 'Cyber Security, বাক্য প্রকরণ, Vocabulary Sprint & Calendar/Direction',
    slots: [
      { subj: 'CSE', topic: 'Cyber Security', task: 'AES vs RSA, Digital Signatures, SQLi, XSS, CSRF & Salted Hashing + 30 MCQs' },
      { subj: 'Bangla', topic: 'বাক্য প্রকরণ', task: 'সার্থক বাক্যের ৩ গুণ + সরল/জটিল/যৌগিক রূপান্তর + 16 MCQs' },
      { subj: 'English', topic: 'Vocabulary', task: 'High-Frequency Synonym + Antonym Speed Blitz + 60 MCQs' },
      { subj: 'Math', topic: 'Analytical (Calendar)', task: 'Calendar Odd Days, Leap Year Test & Direction Pythagoras + 45 MCQs' },
      { subj: 'GK', topic: 'General Science & ICT', task: 'Full Science + ICT Rapid-Fire Revision + 50 MCQs' }
    ]
  },

  // ==================== WEEK 4: PAST PAPERS, WRITTEN, MOCKS & VIVA SPRINT (DAYS 25–30) ====================
  {
    day: 25, week: 4, phase: 'Week 4: Past Papers, Mocks & Viva', title: '20-Yr Past Papers (2020–2025) + BUET CSE Written Practice',
    slots: [
      { subj: 'CSE', topic: 'DBMS & SQL', task: 'Solve 10 Written SQL + C Coding Qs (Tab: Subjects → Written Q&A)' },
      { subj: 'Bangla', topic: 'সন্ধি', task: 'Past Papers Tab → Practice 50 Past Bangla MCQs (Petrobangla/BCS)' },
      { subj: 'English', topic: 'Subject-Verb Agreement', task: 'Past Papers Tab → Practice 50 Past English MCQs + 2 Written' },
      { subj: 'Math', topic: 'Analytical Reasoning', task: 'Blood Relations, Number Series, Syllogism & Coding + 25 MCQs' },
      { subj: 'GK', topic: 'Petrobangla Special', task: '20-Yr Papers (2021–2025): Petrobangla, Titas, KUET, BPSC, BB' }
    ]
  },
  {
    day: 26, week: 4, phase: 'Week 4: Past Papers, Mocks & Viva', title: '20-Yr Past Papers (2015–2019) + KUET Core CSE Written',
    slots: [
      { subj: 'CSE', topic: 'Computer Networks', task: 'Solve 10 Written Subnetting, OS Scheduling & K-Map Solutions' },
      { subj: 'Bangla', topic: 'সমাস', task: 'Revise All Bangla Written (ভাবসম্প্রসারণ, সারাংশ, শুদ্ধিকরণ)' },
      { subj: 'English', topic: 'Voice Change', task: 'Revise All English Written (Precis, Translation, Formal Letter)' },
      { subj: 'Math', topic: 'Profit & Loss', task: 'Solve 40 Past-Paper Mixed Math MCQs under 30 min' },
      { subj: 'GK', topic: 'Recent BD GK (2024-26)', task: '20-Yr Papers (2016–2020) + Recent Budget/LDC/Energy Revision' }
    ]
  },
  {
    day: 27, week: 4, phase: 'Week 4: Past Papers, Mocks & Viva', title: '20-Yr Past Papers (2006–2014) + Full Petrobangla Timed Mock #1',
    slots: [
      { subj: 'CSE', topic: 'DSA', task: 'Take Petrobangla 50-Q Timed Mock (-0.25 neg) & review every mistake' },
      { subj: 'Bangla', topic: 'কারক', task: 'Flip all 50 Bangla Fast Flashcards until 100% memorized' },
      { subj: 'English', topic: 'Prepositions', task: 'Flip all 50 English Fast Flashcards + Clear English Wrong Vault' },
      { subj: 'Math', topic: 'Time & Work', task: 'Solve 10 Full-Step Written Math Problems on paper' },
      { subj: 'GK', topic: 'MP3 Bangladesh Digest', task: '20-Yr Papers (2006–2015) + Flip all 50 GK Fast Flashcards' }
    ]
  },
  {
    day: 28, week: 4, phase: 'Week 4: Past Papers, Mocks & Viva', title: 'Full KUET Core CSE Timed Mock #2 + Wrong Vault Cleanup',
    slots: [
      { subj: 'CSE', topic: 'Operating Systems', task: 'Take KUET 40-Q Core CSE Timed Mock + Clear CSE Wrong Vault' },
      { subj: 'Bangla', topic: 'বাগধারা', task: 'Clear Bangla Wrong Vault + 15-Min Bangla Speed Blitz' },
      { subj: 'English', topic: 'Vocabulary', task: '15-Min English Speed Blitz + Review Top 25 Idioms & Phrasals' },
      { subj: 'Math', topic: 'Probability', task: 'Clear Math Wrong Vault + 15-Min Math Speed Blitz' },
      { subj: 'GK', topic: 'Recent World GK (2024-26)', task: 'Clear GK Wrong Vault + Nobel 2024–26 & BRICS Final Check' }
    ]
  },
  {
    day: 29, week: 4, phase: 'Week 4: Past Papers, Mocks & Viva', title: 'Practical Lab Test & Board Viva Mastery Day',
    slots: [
      { subj: 'CSE', topic: 'C Programming', task: 'Viva & Practical Tab → Complete all 4 Practical Lab Modules (C, SQL, Linux, Web)' },
      { subj: 'Bangla', topic: 'বাংলা সাহিত্য', task: 'Review Bangla Shortcuts & 20-Yr Repeated Bangla Questions' },
      { subj: 'English', topic: 'Error Detection', task: 'Practice 2-Min Self-Introduction & Technical Project Pitch in English' },
      { subj: 'Math', topic: 'Analytical (Clock)', task: 'Final Formula Sheet Scan (All 14 Math Shortcut Rules)' },
      { subj: 'GK', topic: 'Petrobangla Special', task: 'Viva & Practical Tab → Master all 46 Petrobangla & KUET Board Viva Q&As' }
    ]
  },
  {
    day: 30, week: 4, phase: 'Week 4: Past Papers, Mocks & Viva', title: 'Grand Final Mock Exam, Confidence Polish & Exam-Hall Strategy',
    slots: [
      { subj: 'CSE', topic: 'DBMS & SQL', task: 'Grand Final 50-Q Timed Mock (Aim 80%+ with -0.25 negative marking!)' },
      { subj: 'Bangla', topic: 'বানান শুদ্ধি', task: 'Final 10-Min Scan: বানান, উপসর্গ, সন্ধি & কারক Shortcuts' },
      { subj: 'English', topic: 'Prepositions', task: 'Final 10-Min Scan: SVA, Conditionals, Voice, Prepositions' },
      { subj: 'Math', topic: 'Percentage', task: 'Final 10-Min Scan: Top 15 One-Line Math Formulas' },
      { subj: 'GK', topic: 'Recent BD GK (2024-26)', task: 'Final Viva Checklist + Pack Admit Card, NID, Pens & Rest Early!' }
    ]
  }
];

