// Massive Fast-Memory Expansion: +75 Flashcards (Total 150), +12 Shortcuts (Total 36), +15 Viva Q&As (Total 46)

FAST_FLASHCARDS.push(
  // ==================== EXTRA CSE FLASHCARDS (+30 → Total 60 CSE) ====================
  { id: 'fc-cse-31', subject: 'CSE', topic: 'C Programming', front: 'C Bit Manipulation: Set, Clear, and Toggle k-th bit of n?', back: 'Set: n | (1 << k)\nClear: n & ~(1 << k)\nToggle: n ^ (1 << k)\nCheck: (n & (1 << k)) != 0.' },
  { id: 'fc-cse-32', subject: 'CSE', topic: 'C Programming', front: 'Why does #define SQ(x) x*x fail on SQ(3+2), and what is the fix?', back: 'Macro expands literally: 3+2*3+2 = 11 (NOT 25)!\nFix: Always wrap args & body → #define SQ(x) ((x)*(x)).' },
  { id: 'fc-cse-33', subject: 'CSE', topic: 'C Pointers', front: 'const int *p vs int * const p vs const int * const p?', back: 'const int *p = pointer to const int (value locked, pointer movable).\nint * const p = const pointer to int (pointer locked, value movable).\nconst int * const p = BOTH locked!' },
  { id: 'fc-cse-34', subject: 'CSE', topic: 'C Programming', front: 'C fopen() modes ("r", "w", "a", "r+") & strcmp() return values?', back: '"r" = read (must exist) | "w" = write/ERASES existing | "a" = append at EOF.\nstrcmp(a,b): 0 if equal, <0 if a<b, >0 if a>b.' },
  { id: 'fc-cse-35', subject: 'CSE', topic: 'C++ OOP', front: 'Pure Virtual Function, Virtual Destructor & Diamond Problem fix in C++?', back: 'Pure Virtual: virtual void f() = 0; (makes class Abstract).\nVirtual Destructor: ensures derived destructor runs via base pointer (no leak!).\nDiamond Fix: Virtual Inheritance (class B : virtual public A).' },
  { id: 'fc-cse-36', subject: 'CSE', topic: 'OOP', front: 'Composition ("Part-of") vs Aggregation ("Has-a") & Checked vs Unchecked Java Exceptions?', back: 'Composition (strong): Child dies with Parent (Room-House).\nAggregation (weak): Child lives independently (Student-Dept).\nJava Checked = compile-time (IOException/SQLException); Unchecked = RuntimeException (NPE).' },
  { id: 'fc-cse-37', subject: 'CSE', topic: 'DSA', front: '2 Queues → 1 Stack? 2 Stacks → 1 Queue? Floyd Cycle Detection?', back: '2 Queues simulate a Stack; 2 Stacks simulate a Queue.\nFloyd Tortoise & Hare: slow +1, fast +2 → detects Linked List cycle in O(n) time, O(1) space!' },
  { id: 'fc-cse-38', subject: 'CSE', topic: 'DSA', front: '0-Indexed Binary Heap Formulas + Leaf Nodes in Full Binary Tree?', back: 'Heap: left = 2i+1, right = 2i+2, parent = ⌊(i−1)/2⌋.\nFull Binary Tree: Leaf nodes = (Internal nodes with 2 children) + 1!' },
  { id: 'fc-cse-39', subject: 'CSE', topic: 'DSA', front: 'Trie, Segment Tree, Topological Sort & Kosaraju SCC — When to use?', back: 'Trie = O(L) prefix/autocomplete | Segment Tree/BIT = O(log n) range sum + point update.\nTopological Sort = DAG only | Kosaraju/Tarjan = O(V+E) Strongly Connected Components.' },
  { id: 'fc-cse-40', subject: 'CSE', topic: 'DSA', front: 'DP 2 Required Properties + LCS Complexity + Greedy vs DP Knapsack?', back: 'DP requires: (1) Optimal Substructure + (2) Overlapping Subproblems.\nLCS(m,n) = O(m×n) | Fractional Knapsack = Greedy | 0/1 Knapsack = DP.' },
  { id: 'fc-cse-41', subject: 'CSE', topic: 'DSA', front: 'Unique Binary Tree Reconstruction & Binary Search Overflow-Safe mid?', back: 'Inorder + Preorder (or Inorder + Postorder) uniquely rebuilds a Binary Tree.\nSafe mid = low + (high − low) / 2 (prevents integer overflow!).' },
  { id: 'fc-cse-42', subject: 'CSE', topic: 'DBMS', front: '3-Schema Architecture Levels + Surrogate Key + Weak Entity?', back: 'Internal (Physical storage) → Conceptual (Tables) → External (Views).\nSurrogate Key = artificial auto-ID/UUID.\nWeak Entity = no own PK, depends on Owner PK + Partial Key.' },
  { id: 'fc-cse-43', subject: 'CSE', topic: 'DBMS & SQL', front: 'SQL NULL Trap, COALESCE, LIKE wildcards & COUNT(*) vs COUNT(col)?', back: 'NEVER write "= NULL" → ALWAYS use "IS NULL"!\nCOALESCE(a, 0) replaces NULL with 0.\nLIKE: % = 0+ chars, _ = exact 1 char.\nCOUNT(*) counts NULLs; COUNT(col) skips NULLs.' },
  { id: 'fc-cse-44', subject: 'CSE', topic: 'DBMS & SQL', front: '4 Isolation Levels & 3 Concurrency Anomalies (Dirty, Non-Repeatable, Phantom)?', back: 'Levels (weak→strong): Read Uncommitted → Read Committed → Repeatable Read → Serializable.\nDirty = reads uncommitted | Non-Repeatable = row updated | Phantom = new rows appear in range query.' },
  { id: 'fc-cse-45', subject: 'CSE', topic: 'DBMS', front: 'Strict 2PL, WAL (Write-Ahead Log), SQL View & Trigger?', back: 'Strict 2PL holds X-locks till commit → prevents Cascading Rollbacks.\nWAL logs changes to disk BEFORE modifying data pages (ensures Durability).\nView = virtual saved query | Trigger = auto-runs on INSERT/UPDATE/DELETE.' },
  { id: 'fc-cse-46', subject: 'CSE', topic: 'DBMS', front: 'Relational Algebra Symbols & CAP Theorem (NoSQL)?', back: 'σ = Selection (rows) | π = Projection (cols) | ⋈ = Join | ρ = Rename.\nCAP: During Partition (P), choose Consistency (CP: MongoDB/HBase) OR Availability (AP: Cassandra/DynamoDB).' },
  { id: 'fc-cse-47', subject: 'CSE', topic: 'Computer Networks', front: 'MAC Size, TTL Field, VLAN (802.1Q) & STP (802.1D)?', back: 'MAC = 48 bits (6 bytes) | TTL stops infinite routing loops (decremented per router).\nVLAN splits 1 Switch into multiple Broadcast Domains.\nSTP prevents Layer-2 broadcast storms/switching loops.' },
  { id: 'fc-cse-48', subject: 'CSE', topic: 'Computer Networks', front: 'CSMA/CD vs CSMA/CA, ICMP & POP3 vs IMAP vs SMTP?', back: 'Ethernet = CSMA/CD (Collision Detection) | Wi-Fi = CSMA/CA (Collision Avoidance).\nICMP powers ping & traceroute.\nSMTP (25) sends | POP3 (110) downloads | IMAP (143) syncs across all devices.' },
  { id: 'fc-cse-49', subject: 'CSE', topic: 'Computer Networks', front: 'TCP Slow Start vs Congestion Avoidance & NAT Purpose?', back: 'Slow Start: cwnd DOUBLES every RTT until ssthresh.\nCongestion Avoidance: cwnd grows linearly (+1 MSS/RTT).\nNAT maps private LAN IPs (192.168.x.x) to public IPv4.' },
  { id: 'fc-cse-50', subject: 'CSE', topic: 'Cyber Security', front: 'IDS vs IPS, Zero-Day, HttpOnly Cookie & Least Privilege?', back: 'IDS = monitors & alerts | IPS = inline & actively BLOCKS attacks.\nZero-Day = flaw unknown to vendor (0 patch days).\nHttpOnly blocks JS from stealing cookies during XSS.\nLeast Privilege = grant minimum needed permissions only.' },
  { id: 'fc-cse-51', subject: 'CSE', topic: 'Operating Systems', front: 'Mutex vs Semaphore, Zombie vs Orphan Process & Convoy Effect?', back: 'Mutex = owned by locking thread | Semaphore = signaling counter.\nZombie = terminated, waiting for parent wait() | Orphan = parent died first.\nConvoy Effect = FCFS short jobs stuck behind 1 huge CPU job.' },
  { id: 'fc-cse-52', subject: 'CSE', topic: 'Operating Systems', front: 'Unix Inode, Best Fit vs First Fit, & Disk SCAN vs C-SCAN?', back: 'Inode stores metadata + block pointers (NOT filename).\nBest Fit = smallest fitting hole | First Fit = first fitting hole.\nC-SCAN services one sweep direction only → fairer uniform wait than SCAN.' },
  { id: 'fc-cse-53', subject: 'CSE', topic: 'DLD', front: 'MUX Select Lines, MOD-2^n Counter Flip-Flops & Half Adder Gates?', back: '2ⁿ:1 MUX needs n select lines (16:1 → 4 lines).\nMOD-16 Counter needs 4 Flip-Flops (2⁴=16).\nHalf Adder: Sum = A ⊕ B (XOR), Carry = A · B (AND).' },
  { id: 'fc-cse-54', subject: 'CSE', topic: 'COA', front: 'SRAM vs DRAM, DMA, PC vs IR & Write-Through vs Write-Back?', back: 'Cache = SRAM (fast, no refresh); RAM = DRAM (dense, needs refresh).\nDMA transfers I/O↔RAM directly without CPU.\nPC = next instruction addr | IR = current instruction.\nWrite-Back updates RAM on eviction (uses Dirty Bit).' },
  { id: 'fc-cse-55', subject: 'CSE', topic: 'Software Engg', front: 'Scrum Roles (3), Artifacts (3) & Black-Box vs White-Box Testing?', back: 'Roles: Product Owner, Scrum Master, Dev Team.\nArtifacts: Product Backlog, Sprint Backlog, Increment.\nBlack-Box = Equivalence Partitioning & BVA | White-Box = Cyclomatic Complexity (E−N+2).' },
  { id: 'fc-cse-56', subject: 'CSE', topic: 'Software Engg', front: 'UML Structural vs Behavioral Diagrams & Spiral SDLC?', back: 'Structural: Class, Component, Deployment.\nBehavioral: Use Case, Sequence (time-ordered messages), Activity, State.\nSpiral Model (Boehm) = Risk Analysis at every iteration.' },
  { id: 'fc-cse-57', subject: 'CSE', topic: 'Web & Cloud', front: 'JWT 3 Parts, CORS, JS Microtask vs Macrotask & == vs ===?', back: 'JWT = Header.Payload.Signature (Payload is Base64, NOT encrypted!).\nCORS controls cross-origin API access.\nJS Event Loop: Microtasks (Promises) run BEFORE Macrotasks (setTimeout).\n=== checks value + type strictly.' },
  { id: 'fc-cse-58', subject: 'CSE', topic: 'Git & DevOps', front: 'git merge vs git rebase & CI vs CD?', back: 'merge preserves branch history (safe for shared branches); rebase creates clean linear history (local feature branches only).\nCI = auto build & test on push; CD = auto deploy verified builds.' },
  { id: 'fc-cse-59', subject: 'CSE', topic: 'Discrete Math', front: 'Power Set Size, Equivalence vs Partial Order & Non-Regular Language Example?', back: '|P(S)| = 2ⁿ (n=5 → 32 subsets).\nEquivalence = Refl + Sym + Trans | Partial Order = Refl + Antisym + Trans.\nL = {0ⁿ1ⁿ} is NOT Regular (needs PDA/Stack → Context-Free!).' },
  { id: 'fc-cse-60', subject: 'CSE', topic: 'Linux CLI', front: 'Top 6 Linux Practical Commands (grep, ps, df, free, ss, systemctl)?', back: 'grep -i "err" log (search) | ps aux (processes) | df -h (disk usage) | free -m (RAM) | ss -tuln (open ports) | systemctl status nginx (service health).' },

  // ==================== EXTRA বাংলা FLASHCARDS (+15 → Total 30 বাংলা) ====================
  { id: 'fc-bn-16', subject: 'Bangla', topic: 'যুক্তবর্ণ', front: '৪টি সবচেয়ে কমন যুক্তবর্ণ বিশ্লেষণ: ক্ষ, জ্ঞ, হ্ম, ষ্ণ?', back: 'ক্ষ = ক্ + ষ\nজ্ঞ = জ্ + ঞ\nহ্ম = হ্ + ম\nষ্ণ = ষ্ + ণ (যেমন: কৃষ্ণ, উষ্ণ)।' },
  { id: 'fc-bn-17', subject: 'Bangla', topic: 'সন্ধি', front: 'ব্যঞ্জন ও বিসর্গ সন্ধির ৬টি সুপার হিট উদাহরণ?', back: 'উচ্চারণ = উৎ+চারণ | সজ্জন = সৎ+জন | তন্ময় = তৎ+ময় | ষষ্ঠ = ষষ্+থ | পুরস্কার = পুরঃ+কার | মনোরম = মনঃ+রম | নিরোগ = নিঃ+রোগ।' },
  { id: 'fc-bn-18', subject: 'Bangla', topic: 'সমাস', front: 'উপমান বনাম উপমিত কর্মধারয় ও ব্যতিহার বহুব্রীহি চেনার সহজ উপায়?', back: 'উপমান (সাধারণ গুণ থাকে): কাজলের ন্যায় কালো = কাজলকালো।\nউপমিত (গুণ উহ্য): মুখ চন্দ্রের ন্যায় = মুখচন্দ্র।\nব্যতিহার বহুব্রীহি (পারস্পরিক কাজ): হাতাহাতি, কানাকানি।' },
  { id: 'fc-bn-19', subject: 'Bangla', topic: 'সমাস', front: 'নিত্য সমাস ও একশেষ দ্বন্দ্বের বিখ্যাত উদাহরণ?', back: 'নিত্য সমাস: গ্রামান্তর (অন্য গ্রাম), দর্শনমাত্র (কেবল দর্শন), কালসাপ।\nএকশেষ দ্বন্দ্ব: আমরা (আমি, তুমি ও সে) | জায়া ও পতি = দম্পতি।' },
  { id: 'fc-bn-20', subject: 'Bangla', topic: 'কারক', front: '৪টি কমন কারক ট্র্যাপ: বুলবুলিতে ধান খেয়েছে, পাপে বিরত হও, অঙ্কে কাঁচা, তিলে তৈল হয়?', back: 'বুলবুলিতে → কর্তৃকারকে ৭মী।\nপাপে (বিরত/ভীত) → অপাদানে ৭মী।\nঅঙ্কে (বিষয়) → বিষয়াধিকরণে ৭মী।\nতিলে তৈল হয় → অপাদান (উৎপন্ন); তিলে তৈল আছে → অধিকরণ!' },
  { id: 'fc-bn-21', subject: 'Bangla', topic: 'প্রত্যয়', front: '৫টি বারবার আসা প্রকৃতি-প্রত্যয় (মুক্তি, পাঠক, দোলনা, কর্তব্য, নায়ক)?', back: 'মুক্তি = √মুচ্+ক্তি | পাঠক = √পঠ্+অক | দোলনা = √দুল্+অনা | কর্তব্য = √কৃ+তব্য | নায়ক = √নী+অক।' },
  { id: 'fc-bn-22', subject: 'Bangla', topic: 'বাক্য প্রকরণ', front: 'সরল, জটিল ও যৌগিক বাক্য চেনার ১-সেকেন্ডের চাবিকাঠি?', back: 'সরল = ১টি সমাপিকা ক্রিয়া।\nজটিল = যদিও...তবুও, যে...সে, যখন...তখন।\nযৌগিক = এবং, ও, কিন্তু, অথবা, অথচ।' },
  { id: 'fc-bn-23', subject: 'Bangla', topic: 'বিদেশি শব্দ', front: 'আরবি বনাম ফারসি শব্দের শীর্ষ ১০টি উদাহরণ?', back: 'আরবি: আদালত, কলম, দলিল, রায়, নগদ, বাকি, কিতাব, মহকুমা।\nফারসি: কারখানা, চশমা, দপ্তর, তারিখ, দস্তখত, নালিশ, আমদানি, রপ্তানি।' },
  { id: 'fc-bn-24', subject: 'Bangla', topic: 'এককথায় প্রকাশ', front: '৬টি হিট এককথায় প্রকাশ: অধীত, দুর্দমনীয়, সব্যসাচী, ভূতপূর্ব, বাচাল, নিরুপায়?', back: 'অধীত = যা অধ্যয়ন করা হয়েছে | দুর্দমনীয় = যা দমন করা কষ্টকর | সব্যসাচী = দুই হাত সমান চলে যার | ভূতপূর্ব = যা পূর্বে ছিল এখন নেই | বাচাল = বেশি কথা বলে যে | নিরুপায় = যার কোনো উপায় নেই।' },
  { id: 'fc-bn-25', subject: 'Bangla', topic: 'সমার্থক শব্দ', front: 'নদী, বাতাস ও আগুনের ৪টি করে সমার্থক শব্দ?', back: 'নদী: তটিনী, তরঙ্গিণী, স্রোতস্বিনী, নির্ঝরিণী।\nবাতাস: পবন, অনিল, সমীরণ, মারুত।\nআগুন: অনল, পাবক, বহ্নি, হুতাশন।' },
  { id: 'fc-bn-26', subject: 'Bangla', topic: 'পারিভাষিক শব্দ', front: '৮টি সরকারি অফিসিয়াল পরিভাষা: Act, Affidavit, Audit, Deed, Gazette, Lease, Minutes, Voucher?', back: 'Act=আইন | Affidavit=হলফনামা | Audit=নিরীক্ষা | Deed=দলিল | Gazette=বিজ্ঞপ্তি | Lease=ইজারা | Minutes=কার্যবিবরণী | Voucher=প্রমাণক/রসিদ।' },
  { id: 'fc-bn-27', subject: 'Bangla', topic: 'বাংলা সাহিত্য', front: 'গদ্যের জনক, সাহিত্যসম্রাট, বিদ্রোহী কবি, পল্লীকবি ও সব্যসাচী লেখক কে কে?', back: 'গদ্যের জনক = বিদ্যাসাগর | সাহিত্যসম্রাট = বঙ্কিমচন্দ্র | বিদ্রোহী কবি = নজরুল | পল্লীকবি = জসীমউদ্‌দীন | সব্যসাচী = সৈয়দ শামসুল হক।' },
  { id: 'fc-bn-28', subject: 'Bangla', topic: 'বাংলা সাহিত্য', front: 'মীর মশাররফ হোসেন, বেগম রোকেয়া ও জসীমউদ্‌দীনের সেরা গ্রন্থ?', back: 'মীর মশাররফ = বিষাদ-সিন্ধু, জমিদার দর্পণ।\nবেগম রোকেয়া = সুলতানার স্বপ্ন, অবরোধবাসিনী, মতিচূর।\nজসীমউদ্‌দীন = নক্সী কাঁথার মাঠ, সোজন বাদিয়ার ঘাট, কবর (রাখালী)।' },
  { id: 'fc-bn-29', subject: 'Bangla', topic: 'বাংলা সাহিত্য', front: 'মধ্যযুগের ৩টি মঙ্গলকাব্য ও শেষ কবির বিখ্যাত উক্তি?', back: 'মনসামঙ্গল (বিজয় গুপ্ত), চণ্ডীমঙ্গল (মুকুন্দরাম — কবিকঙ্কণ), অন্নদামঙ্গল (ভারতচন্দ্র রায়গুণাকর — মধ্যযুগের শেষ কবি: "আমার সন্তান যেন থাকে দুধে ভাতে")।' },
  { id: 'fc-bn-30', subject: 'Bangla', topic: 'বাংলা সাহিত্য', front: 'রবীন্দ্রনাথের নোবেল সাল/গ্রন্থ এবং নজরুলের অগ্নিবীণার ১ম কবিতা?', back: 'রবীন্দ্রনাথ: ১৯১৩ সালে ‘Song Offerings’ (গীতাঞ্জলি ইংরেজি অনুবাদ)-এর জন্য নোবেল।\nনজরুল: ‘অগ্নিবীণা’ (১৯২২)-র ১ম কবিতা ‘প্রলয়োল্লাস’, ২য় ‘বিদ্রোহী’!' },

  // ==================== EXTRA ENGLISH FLASHCARDS (+10 → Total 20 English) ====================
  { id: 'fc-en-11', subject: 'English', topic: 'SVA', front: 'Distance/Money as single unit + "Slow and steady" + "As if"?', back: 'Fifty miles IS long | Slow and steady WINS | Present + "as if" → WERE / V2 (unreal present); Past + "as if" → had + V3.' },
  { id: 'fc-en-12', subject: 'English', topic: 'Prepositions', front: 'Consist IN vs Consist OF + Insist ON + Congratulate ON + Indifferent TO?', back: 'Consist IN = lie in (abstract) | Consist OF = made of (parts).\nInsist ON + V-ing | Congratulate ON (never for!) | Indifferent TO | Exempt FROM.' },
  { id: 'fc-en-13', subject: 'English', topic: 'Voice & Narration', front: 'Known/Filled passive prepositions + Universal Truth Narration + Negative Imperative Passive?', back: 'Known TO, Filled WITH, Covered WITH, Surprised AT (never "by"!).\nUniversal Truth tense NEVER changes in indirect speech.\n"Do not..." → "Let not + Obj + be + V3".' },
  { id: 'fc-en-14', subject: 'English', topic: 'Tag Questions', front: '4 Irregular Tag Questions (I am, Let\'s, Scarcely anyone, Open the door)?', back: 'I am → aren\'t I? | Let\'s → shall we? | Scarcely anyone (negative!) → did they? | Open the door → will you?' },
  { id: 'fc-en-15', subject: 'English', topic: 'Error Detection', front: 'Between vs Among, Unless Rule, & Scarcely Inversion?', back: 'Between (2 + comparative "higher") vs Among (3+ + superlative "highest").\nUnless already means "if not" → NEVER add "not"!\nScarcely HAD HE arrived WHEN...' },
  { id: 'fc-en-16', subject: 'English', topic: 'Phrasal Verbs', front: 'Put out, Turn down, Give in, Give up, Carry out, Come across?', back: 'Put out = extinguish | Turn down = reject | Give in = surrender | Give up = quit | Carry out = execute | Come across = find by chance.' },
  { id: 'fc-en-17', subject: 'English', topic: 'Idioms', front: 'Leave no stone unturned, Once in a blue moon, In a nutshell, Pros and cons?', back: 'Leave no stone unturned = try every possible effort | Once in a blue moon = very rarely | In a nutshell = briefly | Pros and cons = advantages & disadvantages.' },
  { id: 'fc-en-18', subject: 'English', topic: 'Vocabulary', front: 'Candid, Benevolent, Obsolete, Plausible, Meticulous, Resilient?', back: 'Candid = Frank | Benevolent = Kind (↔Malevolent) | Obsolete = Outdated | Plausible = Credible | Meticulous = Very precise | Resilient = Recovers quickly.' },
  { id: 'fc-en-19', subject: 'English', topic: 'One-Word', front: 'Red-tapism, Omnipotent, Omniscient, Incorrigible, Posthumous?', back: 'Red-tapism = bureaucratic delay | Omnipotent = all-powerful | Omniscient = all-knowing | Incorrigible = cannot be corrected | Posthumous = after death.' },
  { id: 'fc-en-20', subject: 'English', topic: 'Spelling', front: '6 Killer Spelling Traps (Bureaucracy, Maintenance, Occurrence, Questionnaire, Lieutenant, Embarrass)?', back: 'Bu-reau-cra-cy | Main-te-nance (not tain!) | Oc-cur-rence (2C,2R) | Question-naire (2N) | Lieu-ten-ant | Em-bar-rass (2R,2S).' },

  // ==================== EXTRA MATH FLASHCARDS (+10 → Total 20 Math) ====================
  { id: 'fc-mt-11', subject: 'Math', topic: 'Profit & Loss', front: 'CP of x items = SP of y items → Profit/Loss % Shortcut?', back: 'Formula: [(x − y) / y] × 100%!\nExample: CP of 15 = SP of 12 → (3/12)×100% = +25% Profit!' },
  { id: 'fc-mt-12', subject: 'Math', topic: 'Compound Interest', front: 'Half-Yearly & Quarterly Compound Interest Adjustments?', back: 'Half-yearly: Rate = r/2, Periods = 2t.\nQuarterly: Rate = r/4, Periods = 4t.\nExample: 20% for 1 yr half-yearly = 10% for 2 periods = 21% effective!' },
  { id: 'fc-mt-13', subject: 'Math', topic: 'Speed & Time', front: 'Walking at a/b of usual speed makes you late by t min → Usual Time?', back: 'If speed becomes 3/4, time ratio is 4:3 (extra 1 part = t min) → Usual time = 3 × t!\nOpposite-direction trains: ADD speeds; Same direction: SUBTRACT speeds.' },
  { id: 'fc-mt-14', subject: 'Math', topic: 'Average & Primes', front: 'Average of odd-count consecutive series + Primes count (1–50 & 1–100)?', back: 'Average of odd-count consecutive AP = EXACT MIDDLE term!\nPrimes 1–50 = 15 primes | Primes 1–100 = 25 primes.' },
  { id: 'fc-mt-15', subject: 'Math', topic: 'Algebra & Logs', front: 'Cubic Identity (x + 1/x = k) + Infinite GP Sum + Log Conversion?', back: 'x³ + 1/x³ = k³ − 3k | x³ − 1/x³ = k³ + 3k.\nInfinite GP (|r|<1) = a / (1 − r).\nlog_a(x) = y ⇔ x = a^y.' },
  { id: 'fc-mt-16', subject: 'Math', topic: 'Mensuration', front: 'Equilateral Triangle, Cube, Cylinder, Cone & Sphere Volume Formulas?', back: 'Equilateral Area = (√3/4)a² | Cube Vol = a³, TSA = 6a².\nCylinder Vol = πr²h | Cone Vol = (1/3)πr²h | Sphere Vol = (4/3)πr³, SA = 4πr².' },
  { id: 'fc-mt-17', subject: 'Math', topic: 'Probability', front: 'Card Deck Breakdown (52 cards) + Addition Rule P(A ∪ B)?', back: '52 cards = 4 suits × 13 (26 Red, 26 Black, 4 Kings, 4 Aces, 12 Face cards).\nP(A ∪ B) = P(A) + P(B) − P(A ∩ B) (subtract overlap like King of Hearts!).' },
  { id: 'fc-mt-18', subject: 'Math', topic: 'Combinatorics', front: 'Permutation (Order matters) vs Combination (Order ignored) + Repeated Letters?', back: 'ⁿPᵣ = n!/(n−r)! | ⁿCᵣ = n!/[r!(n−r)!].\nRepeated letters (e.g. DATA has two A\'s): 4!/2! = 12 ways!' },
  { id: 'fc-mt-19', subject: 'Math', topic: 'Calendar & Leap Year', front: 'Century Leap Year Rule + Path Around Rectangle Area Shortcut?', back: 'Century year is leap ONLY if ÷400 (2000 ✓, 1900 ✗).\nOuter path of width w around L×W garden: Outer dims = (L+2w) × (W+2w)!' },
  { id: 'fc-mt-20', subject: 'Math', topic: 'Ratio', front: 'Joining Ratios A:B and B:C quickly + Partnership Profit Formula?', back: 'Multiply to equalize middle B (LCM): A:B=2:3 & B:C=4:5 → 8:12:15.\nPartnership Profit Ratio = (Capital₁ × Time₁) : (Capital₂ × Time₂).' },

  // ==================== EXTRA GK FLASHCARDS (+10 → Total 20 GK) ====================
  { id: 'fc-gk-11', subject: 'GK', topic: 'Petrobangla Special', front: 'All 6 Gas Distribution Companies of Petrobangla by Region?', back: 'Titas (Dhaka/Mymensingh) | Bakhrabad (Cumilla/Noakhali) | Jalalabad (Sylhet) | Karnaphuli (Chattogram) | Pashchimanchal/PGCL (Rajshahi/Rangpur) | Sundarban/SGCL (Khulna/Barishal).' },
  { id: 'fc-gk-12', subject: 'GK', topic: 'Petrobangla Special', front: 'BGFCL vs SGFL, First Offshore Gas Field & Odorant Chemical in Gas?', back: 'BGFCL = Titas, Habiganj, Bakhrabad | SGFL = Haripur, Rashidpur, Kailashtila.\n1st Offshore field = Sangu (Bay of Bengal).\nLeak-smell chemical added to Methane = Ethyl Mercaptan!' },
  { id: 'fc-gk-13', subject: 'GK', topic: 'Energy Sector GK', front: 'Payra, Rampal, Matarbari, Rooppur & Kaptai Power Plant Locations?', back: 'Payra (1320 MW) = Kalapara, Patuakhali | Rampal = Bagerhat | Matarbari = Cox\'s Bazar | Rooppur Nuclear (2400 MW) = Ishwardi, Pabna | Kaptai Hydro (230 MW) = Rangamati.' },
  { id: 'fc-gk-14', subject: 'GK', topic: 'Liberation War', front: 'Mujibnagar PM, Operation Jackpot & Only Foreign Bir Protik?', back: 'PM = Tajuddin Ahmad | Acting Pres = Syed Nazrul Islam | C-in-C = Gen. M.A.G. Osmani.\nOperation Jackpot = 15 Aug 1971 (Sector 10 Naval Commandos).\nOnly Foreign Bir Protik = W.A.S. Ouderland (Dutch-Australian).' },
  { id: 'fc-gk-15', subject: 'GK', topic: 'Constitution', front: 'Article 22, Parliament Seats (Art 65) & 4 Fundamental Principles (Art 8)?', back: 'Art 22 = Separation of Judiciary from Executive | Art 65 = 350 Parliament seats (300 general + 50 women).\nArt 8 Principles: Nationalism, Socialism, Democracy, Secularism.' },
  { id: 'fc-gk-16', subject: 'GK', topic: 'Bangladesh Affairs', front: 'BD Area, Largest/Smallest District, MRT-6 Length & Sundarbans UNESCO Year?', back: 'Area: 1,47,570 sq km | Largest District: Rangamati | Smallest: Narayanganj.\nDhaka Metro MRT-6: 20.1 km (Uttara–Motijheel) | Sundarbans UNESCO Heritage: 1997.' },
  { id: 'fc-gk-17', subject: 'GK', topic: 'KUET & ICT BD', front: 'UGC, BCC (Tier-IV Data Center) & e-GP Meaning?', back: 'UGC = University Grants Commission (Est 1973, oversees KUET).\nBCC = Bangladesh Computer Council (Tier-IV National Data Center, Kaliakoir).\ne-GP = Electronic Government Procurement (online public tendering).' },
  { id: 'fc-gk-18', subject: 'GK', topic: 'International', front: 'UNSC P5 Veto Members, SAARC Founding vs HQ & BRICS Original 5?', back: 'UNSC P5: USA, UK, France, Russia, China.\nSAARC: Founded in Dhaka (8 Dec 1985), HQ in Kathmandu.\nBRICS: Brazil, Russia, India, China, South Africa.' },
  { id: 'fc-gk-19', subject: 'GK', topic: 'International', front: 'Paris Agreement vs Montreal Protocol & Suez vs Panama Canal?', back: 'Paris Agreement (2015) = Climate/Global Warming (<2°C) | Montreal Protocol (1987) = Ozone Layer.\nSuez Canal = Mediterranean ↔ Red Sea | Panama Canal = Atlantic ↔ Pacific.' },
  { id: 'fc-gk-20', subject: 'GK', topic: 'General Science', front: 'SI Units (Ohm, Hertz, Watt) & Vitamins Deficiency (A, B1, C, D, K)?', back: 'Resistance=Ohm(Ω), Freq=Hertz(Hz), Power=Watt(W).\nVit A=Night blindness | B1=Beriberi | C=Scurvy | D=Rickets (Sunlight) | K=Blood clotting.' }
);

// ==================== +12 EXTRA SHORTCUT CARDS (Total 36 Cards) ====================
SHORTCUTS_DATA.push(
  {
    subject: 'CSE', badge: 'C & Bitwise',
    title: 'C Bitwise Operations & Pointer Const Rules in 5 Seconds',
    mnemonic: 'Set = OR (|) | Clear = AND NOT (& ~) | Toggle = XOR (^) | Power of 2 = n & (n−1) == 0',
    points: [
      'Read pointer declarations RIGHT-TO-LEFT: "int * const p" = const pointer to int',
      '1 << k = 2^k | n << k = n × 2^k | n >> k = n ÷ 2^k | ~0 = −1 (signed)',
      'Always parenthesize macros: #define SQ(x) ((x)*(x)) — otherwise SQ(3+2) = 11!',
      'Integer division trap: 7 / 2 = 3 (not 3.5); cast (float)7 / 2 = 3.5'
    ],
    quickRule: 'Remember: a = 0 inside if(a = 0) is ASSIGNMENT (false!), NOT comparison (==)!'
  },
  {
    subject: 'CSE', badge: 'DSA Trees & Graphs',
    title: 'Tree, Heap, Graph & DP Rapid Recognition Table',
    mnemonic: 'Unweighted shortest path → BFS | Positive weights → Dijkstra | Negative weights → Bellman-Ford | All-pairs → Floyd-Warshall',
    points: [
      '0-indexed Heap: left = 2i+1, right = 2i+2, parent = ⌊(i−1)/2⌋ | Build Heap = O(n)',
      'Linked List Cycle in O(1) space = Floyd\'s Slow (+1) & Fast (+2) pointers',
      'Prefix/Autocomplete = Trie O(L) | Range Sum + Update = Segment Tree / Fenwick O(log n)',
      'Unique Binary Tree rebuild = ALWAYS needs Inorder + (Preorder OR Postorder)'
    ],
    quickRule: 'Full Binary Tree Shortcut: Leaves = (2-child Internal Nodes) + 1; MST always has V − 1 edges!'
  },
  {
    subject: 'CSE', badge: 'SQL & Transactions',
    title: 'SQL NULL Traps, Isolation Levels & Indexing Cheat Code',
    mnemonic: 'NEVER write "= NULL" → Use "IS NULL" & COALESCE(col, 0)!',
    points: [
      'LIKE wildcards: % = 0 or more chars, _ = exact 1 char ("S__%" = starts with S, len ≥ 3)',
      'Isolation (weak → strong): Read Uncommitted → Read Committed → Repeatable Read → Serializable',
      'Strict 2PL (holds X-locks until commit) = Conflict Serializable + ZERO Cascading Rollbacks',
      'B+ Tree wins range queries because ALL leaf nodes form a linked sequential list'
    ],
    quickRule: 'Write-Ahead Logging (WAL): Log hits disk BEFORE data page → guarantees Durability & Atomicity!'
  },
  {
    subject: 'CSE', badge: 'OS, 8086 & Linux',
    title: '8086 Segmentation, Linux chmod & Disk Scheduling Shortcut',
    mnemonic: '8086 Physical Address = (Segment × 10H) + Offset  |  chmod: r=4, w=2, x=1',
    points: [
      'CS = 3000H, IP = 0250H → 30000H + 0250H = 30250H (add one 0 to Segment in hex, then add Offset!)',
      'chmod 755 = rwxr-xr-x (scripts) | chmod 644 = rw-r--r-- (normal files) | chmod 600 = SSH keys',
      'n sequential fork() calls → 2ⁿ total processes (2ⁿ − 1 new children)',
      'SRAM = CPU Cache (fast, no refresh) | DRAM = Main RAM (capacitor, needs refresh)'
    ],
    quickRule: 'Zombie process = dead, waiting for parent wait(); Orphan = parent died first!'
  },
  {
    subject: 'CSE', badge: 'TOC & Compiler',
    title: 'Chomsky Hierarchy & 6 Compiler Phases Mnemonic',
    mnemonic: 'Compiler Order: "Lazy Students Sleep In Our Class" (Lexical, Syntax, Semantic, IR, Optimize, CodeGen)',
    points: [
      'Type 3 Regular → DFA/NFA (finite memory — CANNOT count 0ⁿ1ⁿ!)',
      'Type 2 Context-Free (CFG) → Pushdown Automaton (PDA — uses Stack, CAN count 0ⁿ1ⁿ)',
      'Type 1 Context-Sensitive → Linear Bounded Automaton | Type 0 → Turing Machine',
      'Euler Circuit: ALL vertices EVEN degree | Handshaking Lemma: Σ deg(v) = 2|E|'
    ],
    quickRule: 'Power Set size of n elements = 2ⁿ; Binary Tree max nodes of height h = 2^(h+1) − 1!'
  },
  {
    subject: 'Bangla', badge: 'যুক্তবর্ণ ও সন্ধি',
    title: 'যুক্তবর্ণ ও ব্যঞ্জন/বিসর্গ সন্ধির সুপার ফাস্ট হ্যাক',
    mnemonic: 'ক্ষ = ক্+ষ | জ্ঞ = জ্+ঞ | হ্ম = হ্+ম | ষ্ণ = ষ্+ণ (পরীক্ষায় ১০০% কমন!)',
    points: [
      'ত্/দ্ + চ = চ্চ (উৎ+চারণ=উচ্চারণ) | ত্/দ্ + জ = জ্জ (সৎ+জন=সজ্জন) | ত্ + ম = ন্ম (তৎ+ময়=তন্ময়)',
      'বিসর্গ (ঃ) + কার = স্কার (পুরঃ+কার=পুরস্কার, তিরঃ+কার=তিরস্কার)',
      'ও + স্বর = অব্ (গো+এষণা=গবেষণা, পো+ইত্র=পবিত্র, ভো+অন=ভবন)',
      'নৌ + ইক = নাবিক | গৈ + অক = গায়ক'
    ],
    quickRule: 'সমাসবদ্ধ (ত্রিনয়ন, দুর্নাম) ও বিদেশি শব্দে (কোরান, গভর্নর) কখনো মূর্ধন্য ‘ণ’ হয় না!'
  },
  {
    subject: 'Bangla', badge: 'বাক্য ও বিরাম চিহ্ন',
    title: 'বাক্য, বাচ্য ও ১২টি বিরাম চিহ্নের বিরতিকাল শর্টকাট',
    mnemonic: 'কমা = ১ বলা | সেমিকোলন = ২× | দাঁড়ি/কোলন/ড্যাস/?/! = ১ সেকেন্ড | হাইফেন/ইলেক/বন্ধনী = ০',
    points: [
      'সার্থক বাক্যের ৩ গুণ: আকাঙ্ক্ষা, আসত্তি, যোগ্যতা',
      'জটিল বাক্য = জোড়া অব্যয় (যদিও...তবুও, যে...সে) | যৌগিক = এবং, কিন্তু, অথবা',
      'কর্মকর্তৃবাচ্য = কর্মই কর্তা ("বাঁশি বাজে", "শাঁখ বাজে") | ভাববাচ্য = কর্ম নেই ("আমার যাওয়া হবে না")',
      'উপমান (গুণ আছে: কাজলকালো) বনাম উপমিত (গুণ নেই: মুখচন্দ্র)'
    ],
    quickRule: 'বিরাম চিহ্নের প্রবর্তক = ঈশ্বরচন্দ্র বিদ্যাসাগর (১৮৪৭, বেতালপঞ্চবিংশতি)!'
  },
  {
    subject: 'English', badge: 'Voice, Narration & Tags',
    title: 'Tag Questions, Special Passive & Clause 3-Sec Hack',
    mnemonic: 'I am → aren\'t I? | Let\'s → shall we? | Hardly/Scarcely/Nobody → Positive Tag!',
    points: [
      'Special Passive Prepositions: Known TO, Filled WITH, Covered WITH, Surprised AT (NEVER "by"!)',
      'Universal Truth in Indirect Speech → Tense NEVER changes!',
      'Ask "WHAT?" → Noun Clause | Describes Noun → Adjective Clause | When/Where/Why → Adverb Clause',
      'Distance/Time/Money as 1 unit ("Fifty miles IS...", "Ten thousand taka IS...") → Singular Verb!'
    ],
    quickRule: 'Between = 2 items + Comparative (higher); Among = 3+ items + Superlative (highest)!'
  },
  {
    subject: 'English', badge: 'Vocab Roots',
    title: 'Word Root Decoders (Solve Unknown GRE/IBA Vocab Fast!)',
    mnemonic: 'Bene = Good | Male = Bad | Omni = All | Poly = Many | Chron = Time | Phil = Love | Mis = Hate',
    points: [
      'Benevolent (kind) ↔ Malevolent (cruel) | Benign (harmless) ↔ Malign (harmful)',
      'Omnipotent (all-powerful) | Omniscient (all-knowing) | Omnipresent / Ubiquitous (everywhere)',
      'Philanthropist (loves mankind) ↔ Misanthrope (hates mankind) | Polyglot (many languages)',
      'Chronological (time order) | Ephemeral (short-lived) | Posthumous (post = after death)'
    ],
    quickRule: 'Prefix "in-/im-/un-/ir-" flips meaning: Plausible ↔ Implausible, Corrigible ↔ Incorrigible!'
  },
  {
    subject: 'Math', badge: 'Super Speed Hacks',
    title: 'Exam-Hall 5-Second Math Shortcuts (CP=SP, Leak, Speed Ratio)',
    mnemonic: 'CP of x = SP of y → Profit% = [(x − y) / y] × 100%!',
    points: [
      'Speed becomes a/b → Time becomes b/a (Speed 3/4 → extra 1/3 time = late minutes → Usual = 3 × late!)',
      'Consecutive odd/even AP average = EXACT MIDDLE number!',
      'Half-yearly CI: Rate ÷ 2, Time × 2 | Quarterly CI: Rate ÷ 4, Time × 4',
      'Opposite-direction trains: ADD speeds | Same-direction trains: SUBTRACT speeds'
    ],
    quickRule: 'Primes count to memorize: 1–50 has 15 primes; 1–100 has 25 primes!'
  },
  {
    subject: 'GK', badge: 'Petrobangla Map',
    title: 'All 6 Gas Distributors + BD Power Plants 1-Glance Map',
    mnemonic: 'Titas(Dhaka) • Bakhrabad(Cumilla) • Jalalabad(Sylhet) • Karnaphuli(Ctg) • PGCL(Raj/Rang) • Sundarban(Khulna/Bar)',
    points: [
      'Production: BGFCL (Titas/Habiganj/Bakhrabad) & SGFL (Haripur/Rashidpur/Kailashtila)',
      'Exploration = BAPEX | Transmission = GTCL | LNG/CNG = RPGCL | Coal = BCMCL | Granite = MGMCL',
      'Power Plants: Rooppur Nuclear (Pabna 2400MW), Payra (Patuakhali 1320MW), Rampal (Bagerhat), Kaptai Hydro (Rangamati 230MW)',
      'Gas Leak Safety Chemical added to odorless Methane (CH₄) = Ethyl Mercaptan!'
    ],
    quickRule: 'Sundarban Gas (SGCL) covers Khulna — golden GK link for BOTH Petrobangla AND KUET!'
  },
  {
    subject: 'GK', badge: 'Liberation War & BD',
    title: 'Mujibnagar Govt, Operation Jackpot & BD Mega Projects',
    mnemonic: 'Mujibnagar: Formed 10 Apr, Oath 17 Apr 1971 | PM: Tajuddin Ahmad | C-in-C: Gen. Osmani',
    points: [
      'Operation Jackpot (15 Aug 1971) = Sector 10 Naval Commandos sank ships at Ctg/Mongla ports',
      'Only Foreign Bir Protik = W.A.S. Ouderland | Total Gallantry Awards = 676 (7+68+175+426)',
      'Padma Bridge = 6.15 km | Karnaphuli Underwater Tunnel = 3.32 km | Dhaka MRT-6 = 20.1 km',
      'Rivers meet: Padma+Jamuna = Goalundo | Padma+Meghna = Chandpur | Largest Dist = Rangamati, Smallest = Narayanganj'
    ],
    quickRule: 'SAARC was FOUNDED in Dhaka (1985) with HQ in Kathmandu; BIMSTEC HQ is right in Dhaka!'
  }
);

// ==================== +15 EXTRA REAL BOARD VIVA Q&As (Total 46 Viva Q&As) ====================
VIVA_PRACTICAL_DATA.vivaCategories.push({
  id: 'viva-scenarios',
  title: '🚨 Real-World IT Troubleshooting, System Design & Tricky HR Viva (15 Questions)',
  questions: [
    { q: 'Suppose our official website suddenly shows "502 Bad Gateway". How will you fix it?', a: '502 means the reverse proxy (Nginx/Apache) cannot reach the upstream backend app server. I would check if the backend service crashed (`systemctl status app`), inspect recent error logs (`journalctl` / app logs), check server RAM/CPU (`free -m`, `top`), verify port binding (`ss -tuln`), and restart or roll back the bad release.' },
    { q: 'A user reports "The internet works on IP 8.8.8.8, but websites won\'t load by domain name." What is the cause?', a: 'That is a classic DNS resolution failure! Layer 3 IP connectivity works, so I would verify DNS settings (`/etc/resolv.conf` or Windows adapter DNS), test with `nslookup`, flush DNS cache (`ipconfig /flushdns`), and point to healthy internal or public DNS (8.8.8.8 / 1.1.1.1).' },
    { q: 'How would you back up a critical Petrobangla or KUET database safely (3-2-1 Backup Rule)?', a: 'Follow the 3-2-1 rule: keep 3 copies of data, on 2 different storage media (local SAN + NAS/cloud), with 1 encrypted copy stored off-site (e.g., Tier-IV National Data Center at Kaliakoir). Automate daily incremental + weekly full backups and regularly TEST restore drills!' },
    { q: 'What is Database Indexing, and can TOO MANY indexes hurt performance?', a: 'Indexes (B+ Trees) dramatically speed up SELECT/WHERE/JOIN lookups. However, every INSERT, UPDATE, and DELETE must also update all indexes — so too many unnecessary indexes slow down write operations and waste disk/RAM.' },
    { q: 'What is N+1 Query Problem in web applications and how do you solve it?', a: 'Fetching 100 parent records (1 query) and then looping to run 100 separate SQL queries for child records (total 101 queries!). Fix it using SQL JOINs or ORM eager loading (`IN (...)`) to fetch everything in 1–2 queries.' },
    { q: 'How do you protect an API from Brute-Force Login attacks and DDoS?', a: 'Implement Rate Limiting (HTTP 429 Too Many Requests), exponential account lockout / CAPTCHA after 5 failed attempts, strong password policies + MFA/OTP, WAF/Cloudflare CDN edge filtering, and log monitoring for suspicious IP spikes.' },
    { q: 'What is SCADA and why is it important for Petrobangla/GTCL?', a: 'SCADA (Supervisory Control and Data Acquisition) is an industrial control system that monitors real-time gas pressure, flow rates, valve states, and pipeline leak alerts across transmission grids remotely, requiring strict network segmentation (air-gapped/firewall-isolated OT network) for cybersecurity.' },
    { q: 'What is e-GP and how might an Assistant Programmer assist with it?', a: 'e-GP (Electronic Government Procurement) is Bangladesh\'s national online tendering platform managed by BPPA. An Assistant Programmer helps maintain internal IT procurement specs, troubleshoots tender portal uploads/browser/digital-signature issues, and prepares technical evaluation reports for IT hardware/software tenders.' },
    { q: 'Explain HTTPS / SSL-TLS Handshake in simple terms for a non-technical board member.', a: 'When you visit an HTTPS site, the server first shows a verified digital ID card (SSL Certificate signed by a trusted authority). Once verified, the browser and server securely agree on a secret shared key so all passwords and data travel inside a locked encrypted tunnel nobody on Wi-Fi/ISP can read.' },
    { q: 'What is the difference between Horizontal Scaling and Vertical Scaling?', a: 'Vertical Scaling (Scale Up) means adding more CPU/RAM to ONE existing server (simpler, but hits hardware limits & single point of failure). Horizontal Scaling (Scale Out) means adding MORE servers behind a Load Balancer (higher availability & near-infinite scale).' },
    { q: 'If two departments argue over conflicting feature priorities for an internal ERP, how will you handle it?', a: 'Stay objective and collaborative: document both requirements clearly, evaluate business urgency, security impact, and effort, then present a transparent phased roadmap (Phase 1 critical items first, Phase 2 next) to the supervising authority for formal approval.' },
    { q: 'What is your biggest weakness, and how are you improving it? (Classic HR Question)', a: 'Give a genuine, controlled answer with active growth: "Earlier I sometimes spent too long perfecting small code details before testing end-to-end. Now I use time-boxed milestones and iterative testing so I deliver clean, working features on schedule."' },
    { q: 'Are you willing to be posted anywhere in Bangladesh (e.g., Sylhet, Chattogram, Khulna, Dinajpur)?', a: 'Always answer positively and enthusiastically: "Yes Sir, absolutely! Serving at any regional subsidiary or campus location is a great opportunity to understand field operations firsthand and contribute wherever the organization needs me most."' },
    { q: 'How do you stay updated with modern cybersecurity and software technologies?', a: 'I regularly read official docs (MDN, OWASP Top 10, PostgreSQL/MySQL release notes), practice SQL & algorithms on HackerRank/GeeksforGeeks, follow BGD e-GOV CIRT security advisories, and build small practical web/automation projects on GitHub.' },
    { q: 'Do you have any questions for the Viva Board?', a: 'Never say a flat "No" awkwardly — ask one thoughtful, respectful question if invited: "Thank you Sir. If selected, which current IT modernization or ERP/automation project should I focus on learning first to add value quickly?"' }
  ]
});
