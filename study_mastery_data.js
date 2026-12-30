// Deep Exam Analysis, Topic-Wise Shortcuts & Memory Hacks, and Viva + Practical Mastery
// Tailored for Petrobangla & KUET Assistant Programmer (CSE)

const EXAM_ANALYSIS = {
  overviewStats: [
    {
      exam: 'Petrobangla (Assistant Programmer)',
      pattern: 'BUET / IBA / MIST Standard (100 Marks, 60–90 min)',
      cutOff: 'Safe Target: 72–78+ / 100',
      breakdown: [
        { area: 'CSE Departmental (Written + Core MCQ)', marks: '40–50 Marks', roi: 'Very High', note: 'Code tracing, SQL JOIN/Subquery, IPv4 Subnetting, OS/DBMS/OOP short notes' },
        { area: 'English (Grammar, Error, Vocab, Trans.)', marks: '15–20 Marks', roi: 'Very High', note: 'IBA/BUET pinpoint error, Prepositions, Synonyms/Antonyms' },
        { area: 'Math & Analytical Ability', marks: '15–20 Marks', roi: 'High', note: 'Percentage, Profit-Loss, Time-Work, Ratio, Probability, Analytical Puzzles' },
        { area: 'বাংলা (ব্যাকরণ ও সাহিত্য)', marks: '10–15 Marks', roi: 'High', note: 'সন্ধি, সমাস, কারক, বানান শুদ্ধি, বাগধারা, মুক্তিযুদ্ধের সাহিত্য' },
        { area: 'General Knowledge (BD, Intl, Energy, ICT)', marks: '10–15 Marks', roi: 'High', note: '1952–71, Constitution, Petrobangla/Gas fields, Recent Current Affairs' }
      ]
    },
    {
      exam: 'KUET (Assistant Programmer)',
      pattern: 'University Engineering Committee (100 Marks, 90–120 min + Practical/Viva)',
      cutOff: 'Safe Target: 70–75+ / 100 (Written) + Strong Practical',
      breakdown: [
        { area: 'Programming (C/C++/OOP) & DSA', marks: '25–30 Marks', roi: 'Highest', note: 'Handwritten C/C++ code, Pointer tracing, Trees/Graphs, Big-O, Sorting' },
        { area: 'DBMS & SQL', marks: '15–20 Marks', roi: 'Highest', note: 'Complex SQL queries, ER Diagram, Normalization (1NF–BCNF), ACID' },
        { area: 'Computer Networks & Security', marks: '15 Marks', roi: 'Very High', note: 'Subnetting/VLSM math, OSI/TCP-IP, Routing, Cryptography/Web Security' },
        { area: 'OS, DLD, COA, SE & Web Tech', marks: '20–25 Marks', roi: 'High', note: 'CPU Scheduling Gantt, Banker\'s Algo, Paging, K-Map, UML, HTTP/REST' },
        { area: 'Non-Dept (English, Analytical, ICT/BD GK)', marks: '15–20 Marks', roi: 'Medium-High', note: 'English grammar/translation, logical math, KUET/ICT & BD basics' }
      ]
    }
  ],
  guaranteedTopics: [
    { rank: 1, topic: 'SQL Queries (JOIN, GROUP BY, 2nd Highest Salary, Subquery)', freq: '98% Exams', target: 'Both (Written)', marks: '5–10 Marks' },
    { rank: 2, topic: 'IPv4 Subnetting / CIDR / VLSM Numerical Math', freq: '95% Exams', target: 'Both (Written)', marks: '5–8 Marks' },
    { rank: 3, topic: 'C Pointer, Loop & Recursion Output Tracing + Handwritten Code', freq: '95% Exams', target: 'Both', marks: '8–15 Marks' },
    { rank: 4, topic: 'OOP Pillars, Virtual Function, Abstract Class vs Interface', freq: '90% Exams', target: 'Both', marks: '4–8 Marks' },
    { rank: 5, topic: 'Normalization (1NF–BCNF) & ER Diagram to Table Mapping', freq: '88% Exams', target: 'Both (Written)', marks: '5–8 Marks' },
    { rank: 6, topic: 'OS CPU Scheduling (Gantt Chart) / Page Fault / Banker\'s Algo', freq: '85% Exams', target: 'Both (Written)', marks: '5–8 Marks' },
    { rank: 7, topic: 'DSA Complexity Table, Tree Traversal & Graph (BFS/DFS/Dijkstra)', freq: '85% Exams', target: 'Both', marks: '5–10 Marks' },
    { rank: 8, topic: 'English Subject-Verb Agreement, Prepositions & Error Detection', freq: '95% Exams', target: 'Petrobangla + KUET', marks: '6–10 Marks' },
    { rank: 9, topic: 'Math: Percentage, Profit-Loss, Time-Work, Ratio & Probability', freq: '92% Exams', target: 'Petrobangla', marks: '8–12 Marks' },
    { rank: 10, topic: 'বাংলা: সন্ধি, সমাস, কারক, বানান শুদ্ধি ও মুক্তিযুদ্ধ GK', freq: '90% Exams', target: 'Petrobangla', marks: '8–12 Marks' }
  ],
  killerInsights: [
    'Petrobangla-te selection depend kore BALANCE-er upor: onek CSE student Non-Dept (Bangla/GK/Math speed) ignore kore fail kore, abar onno-ra CSE written-e code/SQL vul kore.',
    'KUET-e selection depend kore DEPTH & NEATNESS-er upor: error-free handwritten C/C++ code, clean ER/Gantt/Tree diagrams, ar Practical exam-e fast SQL/coding execution.',
    'Negative Marking Rule: MCQ-te 0.25 ba 0.50 negative thakle 50/50 sure na hole skip koro. 80ta attempt kore 74 correct > 100ta attempt kore 70 correct!',
    'Written Answer Presentation Trick: Short note-e paragraph na likhe Definition (1 line) → Key Bullet Points (3–4) → Small Diagram/Example dao. Examiner 5 sec-e full marks dibe!'
  ],
  hourAllocation: [
    { area: 'Programming (C/C++/OOP) + Handwritten Coding', hours: '40 hrs', pct: '15%', goal: 'Zero syntax error on paper + fast pointer/recursion trace' },
    { area: 'DBMS & SQL (Joins, Subquery, ER, Normalization)', hours: '35 hrs', pct: '13%', goal: '100% score on SQL queries & 1NF–BCNF questions' },
    { area: 'Computer Networks & Cyber Security', hours: '30 hrs', pct: '11%', goal: 'Master VLSM Subnetting in <3 mins + OSI/Ports/OWASP' },
    { area: 'DSA, OS, DLD/COA, SE & Web Tech', hours: '45 hrs', pct: '17%', goal: 'Sorting table, Graph dry runs, Gantt/Banker/Paging, K-Map, REST' },
    { area: 'English (Grammar, Vocab, Translation, Focus)', hours: '30 hrs', pct: '11%', goal: '15–18/20 in Petrobangla & strong written clarity for KUET' },
    { area: 'Math & Analytical Ability (Speed + Written)', hours: '30 hrs', pct: '11%', goal: 'Solve 15–18 arithmetic/analytical Qs in 15–20 mins' },
    { area: 'বাংলা (ব্যাকরণ, সাহিত্য ও লিখিত) + GK (BD/Energy/KUET)', hours: '30 hrs', pct: '11%', goal: 'Lock easy 20–25 Non-Dept marks in Petrobangla' },
    { area: 'Past Papers, Full Mocks, Practical Lab & Viva', hours: '30 hrs', pct: '11%', goal: '4 full timed mocks + Live SQL/C coding + Viva confidence' }
  ],
  perfectSuggestions: [
    {
      title: '🚀 Starting From Zero? Follow the "3-Layer Method"',
      body: '1st Pass (Days 1–40): Read the chapter in "Deep Study Notes" → memorize its card in "Shortcuts & Memory" → immediately solve its MCQs in "Q&A Bank". Never read passively without testing yourself! 2nd Pass (Days 41–52): Close notes and write C code, SQL, Subnetting & Math on blank paper. 3rd Pass (Days 53–60): Drill ONLY Wrong MCQs + Starred Topics + 4 Timed Mocks.'
    },
    {
      title: '⛽ How to Score 80+ in Petrobangla (Hybrid Pattern)',
      body: 'Petrobangla is won on SPEED + ZERO SILLY MISTAKES. Finish Non-Dept (Bangla, GK, English) first in 20–25 minutes (freeing 40+ mins for CSE Written + Math). Make sure you know Petrobangla\'s 13 subsidiaries, gas fields & energy GK — it gives easy bonus marks in both MCQ and Viva!'
    },
    {
      title: '🎓 How to Rank Top 3 in KUET (Written + Practical)',
      body: 'KUET examiners are Engineering University Professors — they reward clean algorithms, exact Big-O complexity, error-free C/C++ code, properly normalized ER/SQL schemas, and neat diagrams (Gantt chart, K-Map, Tree, OSI). Practice coding & MySQL queries without Google/ChatGPT before Practical Day!'
    },
    {
      title: '⚠️ 5 Deadly Mistakes That Fail 85% of CSE Candidates',
      body: '(1) Studying ONLY CSE and failing Non-Dept cut-off in Petrobangla. (2) Coding only in VS Code/IDE and freezing when writing C/SQL on paper. (3) Ignoring IPv4 Subnetting & OS numerical math (guaranteed 10–15 marks!). (4) Reading 5 big books instead of mastering 1 structured syllabus + past papers. (5) Blindly guessing MCQs with 0.25/0.50 negative marking.'
    }
  ]
};

const SHORTCUTS_DATA = [
  // ==================== CSE SHORTCUTS ====================
  {
    subject: 'CSE',
    badge: 'Networking',
    title: 'OSI 7 Layers + PDU + Devices Mnemonic',
    mnemonic: 'Bottom → Top (1 to 7): "Please Do Not Throw Sausage Pizza Away"',
    points: [
      '1. Physical (Bits) — Hub, Repeater, Cables',
      '2. Data Link (Frame) — Switch, Bridge, MAC, ARP',
      '3. Network (Packet) — Router, IP, ICMP, OSPF',
      '4. Transport (Segment/Datagram) — TCP, UDP, Ports',
      '5. Session (Data) — NetBIOS, RPC, Session sync',
      '6. Presentation (Data) — SSL/TLS, Encryption, Compression',
      '7. Application (Data) — HTTP, DNS, FTP, SMTP, DHCP'
    ],
    quickRule: 'PDU shortcut (Layer 4→1): "Some People Fear Birthdays" (Segment, Packet, Frame, Bits).'
  },
  {
    subject: 'CSE',
    badge: 'Networking',
    title: 'IPv4 Subnetting 10-Second Magic Formula',
    mnemonic: 'Block Size = 256 − Interesting Octet | Usable Hosts = 2^h − 2',
    points: [
      '/24 = 255.255.255.0 (Block 256, 254 hosts) | /25 = .128 (Block 128, 126 hosts)',
      '/26 = .192 (Block 64, 62 hosts) | /27 = .224 (Block 32, 30 hosts)',
      '/28 = .240 (Block 16, 14 hosts) | /29 = .248 (Block 8, 6 hosts) | /30 = .252 (Block 4, 2 hosts)',
      'Private IP Ranges: 10.0.0.0/8 | 172.16.0.0 – 172.31.255.255 | 192.168.0.0/16',
      'VLSM Rule: Always allocate LARGEST host requirement subnet FIRST!'
    ],
    quickRule: 'Example: 192.168.1.70/26 → Block = 64 → Subnets: 0, 64, 128, 192 → Network: .64, First: .65, Last: .126, Broadcast: .127!'
  },
  {
    subject: 'CSE',
    badge: 'Networking',
    title: 'Well-Known Port Numbers Memory Pack',
    mnemonic: 'Exam-e 100% common ports — ek najore mukhosto:',
    points: [
      'FTP: 20 (Data), 21 (Control) | SSH: 22 | Telnet: 23 | SMTP: 25',
      'DNS: 53 (UDP/TCP) | DHCP: 67/68 | HTTP: 80 | POP3: 110 | IMAP: 143',
      'HTTPS: 443 | MySQL: 3306 | RDP: 3389 | PostgreSQL: 5432'
    ],
    quickRule: 'Email Sending = SMTP (25); Receiving = POP3 (110) / IMAP (143).'
  },
  {
    subject: 'CSE',
    badge: 'DBMS & SQL',
    title: 'SQL Execution Order & Normalization Cheat Code',
    mnemonic: 'Execution Order: "From Where Group Having Select Distinct Order Limit"',
    points: [
      '1. FROM/JOIN → 2. WHERE (row filter) → 3. GROUP BY → 4. HAVING (group filter) → 5. SELECT → 6. DISTINCT → 7. ORDER BY → 8. LIMIT',
      '1NF: Atomic values (no multivalued cells) | 2NF: 1NF + No Partial Dependency (composite key)',
      '3NF: 2NF + No Transitive Dependency (non-key → non-key) | BCNF: Every determinant is a Super Key',
      'ACID: Atomicity (All/None), Consistency (Valid state), Isolation (No interference), Durability (Permanent after commit)'
    ],
    quickRule: '2nd Highest Salary (Universal): SELECT MAX(salary) FROM emp WHERE salary < (SELECT MAX(salary) FROM emp);'
  },
  {
    subject: 'CSE',
    badge: 'DSA',
    title: 'Sorting, Searching & Graph Complexity Cheat Sheet',
    mnemonic: 'Divide & Conquer Sorts = O(n log n) | Quadratic Sorts = O(n²)',
    points: [
      'Merge Sort: Always O(n log n), Space O(n), Stable | Quick Sort: Avg O(n log n), Worst O(n²), Space O(log n), Unstable',
      'Heap Sort: Always O(n log n), Space O(1), Unstable | Insertion Sort: Best O(n) (nearly sorted), Stable',
      'Binary Search: O(log n) (sorted array) | Hash Table Lookup: Avg O(1), Worst O(n)',
      'BFS & DFS: O(V + E) | Dijkstra (Min-Heap): O((V+E) log V) | Bellman-Ford: O(VE) | Floyd-Warshall: O(V³)',
      'Master Theorem T(n)=aT(n/b)+n^d: Compare log_b(a) vs d → smaller d: n^log_b(a), equal: n^d log n, larger d: n^d'
    ],
    quickRule: 'BST Inorder Traversal ALWAYS gives elements in SORTED ascending order!'
  },
  {
    subject: 'CSE',
    badge: 'OS & COA',
    title: 'OS Deadlock, Scheduling & Cache Formulas',
    mnemonic: '4 Deadlock Conditions = "M-H-N-C" (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait)',
    points: [
      'Turnaround Time (TAT) = Completion Time (CT) − Arrival Time (AT)',
      'Waiting Time (WT) = TAT − Burst Time (BT)',
      'Belady\'s Anomaly (more frames → more page faults) happens ONLY in FIFO (never in LRU/Optimal)!',
      'Effective Memory Access Time (EMAT) = Hit_Ratio × Cache_Time + (1 − Hit_Ratio) × (Cache_Time + Main_Mem_Time)',
      'Speedup in k-stage Pipeline (ideal) ≈ k; with n tasks = (n × k) / (k + n − 1)'
    ],
    quickRule: 'Banker\'s Algo: Need[i] = Max[i] − Allocation[i]. Pick process where Need ≤ Available, then Available += Allocation!'
  },
  {
    subject: 'CSE',
    badge: 'C / OOP / DLD',
    title: 'C Pointers, OOP & Binary/K-Map Quick Hacks',
    mnemonic: '2\'s Complement Shortcut: Right theke 1st "1" porjonto same rakho, tar bamer shob bit flip koro!',
    points: [
      'In C: ++i increments FIRST then uses value; i++ uses value FIRST then increments',
      'Struct size = sum of members (+ padding alignment); Union size = size of LARGEST member only',
      'Overloading = Compile-time polymorphism (same class, diff params); Overriding = Runtime polymorphism (subclass, virtual)',
      'Universal Gates: NAND & NOR (je kono gate banano jay) | XOR = odd 1s detector',
      'De Morgan\'s Law: (A + B)\' = A\' · B\'  |  (A · B)\' = A\' + B\' ("Break the line, change the sign")'
    ],
    quickRule: 'Binary ↔ Hex: 4-bit group (8-4-2-1 code) | Binary ↔ Octal: 3-bit group (4-2-1 code).'
  },

  // ==================== BANGLA SHORTCUTS ====================
  {
    subject: 'Bangla',
    badge: 'ব্যাকরণ',
    title: '৬টি কারক চেনার ৩-সেকেন্ডের প্রশ্ন টেকনিক',
    mnemonic: 'ক্রিয়াকে প্রশ্ন করো: কে? কী/কাকে? কী দ্বারা? কাকে দান? কোথা হতে? কোথায়/কখন?',
    points: [
      'কর্তৃ কারক: "কে / কারা" (রহিম বই পড়ে → রহিম)',
      'কর্ম কারক: "কী / কাকে" (রহিম বই পড়ে → বই)',
      'করণ কারক: "কী দ্বারা / কী উপায়ে" (কলম দিয়ে লিখি → কলম)',
      'সম্প্রদান কারক: "স্বত্ব ত্যাগ করে কাকে" (ভিক্ষুককে ভিক্ষা দাও → ভিক্ষুককে)',
      'অপাদান কারক: "কোথা হতে / বিচ্যুত / ভীত / উৎপন্ন" (গাছ থেকে পাতা পড়ে → গাছ থেকে)',
      'অধিকরণ কারক: "কোথায় / কখন / কোন বিষয়ে" (রহিম অঙ্কে কাঁচা → অঙ্কে)'
    ],
    quickRule: 'সতর্কতা: ধোপাকে কাপড় দাও = কর্ম কারক (ফেরত নেবে), কিন্তু ভিখারিকে টাকা দাও = সম্প্রদান (স্বত্ব ত্যাগ)!'
  },
  {
    subject: 'Bangla',
    badge: 'ব্যাকরণ',
    title: 'সমাস চেনার ম্যাজিক শর্টকাট',
    mnemonic: 'দ্বন্দ্ব (উভয়), তৎপুরুষ/কর্মধারয়/দ্বিগু (পরপদ), অব্যয়ীভাব (পূর্বপদ), বহুব্রীহি (নতুন তৃতীয় অর্থ)',
    points: [
      'দ্বন্দ্ব: মাঝখানে "ও / এবং / আর" (মা-বাবা, দা-কুমড়া)',
      'দ্বিগু: শুরুতে সংখ্যা + সমাহার (ত্রিফলা, শতাব্দী, চৌরাস্তা)',
      'কর্মধারয়: "যে / যিনি / ন্যায় / রূপ" (নীল যে পদ্ম = নীলপদ্ম, মনরূপ মাঝি = মনমাঝি)',
      'তৎপুরুষ: পূর্বপদের বিভক্তি লোপ (বিপদকে আপন্ন = বিপদাপন্ন, গাছ থেকে পাকা = গাছপাকা)',
      'বহুব্রীহি: কোনো পদের অর্থ না বুঝিয়ে নতুন কিছু বোঝায় (দশানন = রাবণ, বীণাপাণি = সরস্বতী)',
      'অব্যয়ীভাব: শুরুতে অব্যয়/উপসর্গ — আ, উপ, প্রতি, অনু, নির, যথা (উপকূল, প্রতিদিন, আমরণ)'
    ],
    quickRule: 'সংখ্যা থাকলেই দ্বিগু না! "দশানন" (রাবণ) = বহুব্রীহি, কিন্তু "ত্রিভুজ" (তিন ভুজের সমাহার) = দ্বিগু।'
  },
  {
    subject: 'Bangla',
    badge: 'ব্যাকরণ',
    title: 'ণ-ত্ব বিধান, সন্ধি ও বিদেশি শব্দের ছন্দ',
    mnemonic: 'ণ-ত্ব: ঋ, র, ষ-এর পরে সর্বদা "ণ" হয়! (কিন্তু সমাসবদ্ধ ও বিদেশি শব্দে ণ হয় না)',
    points: [
      'স্বভাবতই ণ ছন্দ: চাণক্য মাণিক্য গণ, বাণিজ্য লবণ মণ, বেণু বীণা কঙ্কণ কণিকা... (লবণ, বাণী, পুণ্য, পাণি, গণ, নিপুণ)',
      'নিপাতনে সিদ্ধ সন্ধি (বারবার আসে): কুল+অটা=কুলটা, গো+অক্ষ=গবাক্ষ, প্র+ঊঢ়=প্রৌঢ়, অন্যান্য=অন্য+অন্য, বন+পতি=বনস্পতি, বৃহৎ+পতি=বৃহস্পতি',
      'পর্তুগিজ শব্দ ছন্দ: আনারস, আলপিন, আলমারি, গির্জা, গুদাম, চাবি, পাউরুটি, পাদ্রি, বালতি, সাবান, জানালা, ফিতা',
      'অপিনিহিতি বনাম অভিশ্রুতি: আজি→আইজ (অপিনিহিতি — ই আগে আসে) → আজ (অভিশ্রুতি)'
    ],
    quickRule: 'বানান শুদ্ধি হ্যাক: "অঞ্জলি" দিয়ে গঠিত সব শব্দে হ্রস্ব ই-কার (গীতাঞ্জলি, শ্রদ্ধাঞ্জলি), "আবলি"-তে হ্রস্ব ই-কার (গ্রন্থাবলি)।'
  },

  // ==================== ENGLISH SHORTCUTS ====================
  {
    subject: 'English',
    badge: 'Grammar',
    title: 'Subject-Verb Agreement Golden Rules',
    mnemonic: 'Together with / Along with / As well as → Verb follows FIRST subject!',
    points: [
      'Either...or / Neither...nor / Not only...but also → Verb follows NEAREST (2nd) subject',
      'Each, Every, Everyone, Nobody, One of the + Plural Noun → ALWAYS Singular Verb! (One of the boys IS absent)',
      'The number of + Plural Noun → Singular Verb | A number of + Plural Noun → Plural Verb',
      'No sooner had...than | Hardly had...when | Scarcely had...when (NEVER use "then"!)',
      'It is high time / It is time + Subject + Past Indefinite (V2)! (It is high time we CHANGED our habit)'
    ],
    quickRule: 'Look forward to, With a view to, Accustomed to, Used to, Object to → ALWAYS takes Verb+ing!'
  },
  {
    subject: 'English',
    badge: 'Grammar',
    title: 'Conditionals, Subjunctive & Causative 5-Sec Formula',
    mnemonic: 'Conditionals: (V1 → will+V1) | (V2/were → would+V1) | (had+V3 → would have+V3)',
    points: [
      '1st Conditional: If + Present → Future (will/can/may + V1)',
      '2nd Conditional: If + Past (were) → would/could/might + V1',
      '3rd Conditional: If + had + V3 → would have + V3 (Shortcut inversion: Had I known, I would have gone)',
      'Subjunctive Verbs (suggest, insist, demand, recommend, require + that) → ALWAYS Base Verb (V1) regardless of tense/subject! (He insisted that she BE present)',
      'Causative: Make/Let/Have + Person + V1 | Get + Person + to V1 | Have/Get + Thing + V3'
    ],
    quickRule: 'Lest is ALWAYS followed by "should / might + V1" (Walk fast lest you should miss the train).'
  },
  {
    subject: 'English',
    badge: 'Prepositions',
    title: 'High-Frequency Appropriate Prepositions Hack',
    mnemonic: 'Die OF (disease), Die FROM (overwork/wound), Die BY (accident/poison), Die FOR (country)',
    points: [
      'Abide BY (rule) | Abstain FROM | Accused OF | Acquitted OF | Adhere TO | Afraid OF',
      'Agree WITH (person) / TO (proposal) / ON (point) | Angry WITH (person) / AT (behavior)',
      'Blind OF (one eye) / TO (faults) | Compare WITH (similar) / TO (dissimilar)',
      'Consist OF (comprise) / IN (lie in) | Deal IN (business) / WITH (person/problem)',
      'Prefer A TO B (never "than"!) | Senior/Junior/Inferior/Superior + TO (never "than"!)'
    ],
    quickRule: 'Since = Point of time (since 2020, since Monday) | For = Period of time (for 5 years, for 2 hours).'
  },

  // ==================== MATH & ANALYTICAL SHORTCUTS ====================
  {
    subject: 'Math',
    badge: 'Arithmetic',
    title: 'Percentage, Profit-Loss & Successive Change Hacks',
    mnemonic: 'Successive % Change = x + y + (xy / 100)  [Use − for decrease/discount]',
    points: [
      'Price up by r%, consumption cut to keep cost same = [r / (100 + r)] × 100%',
      'Price down by r%, consumption increase = [r / (100 − r)] × 100%',
      'Same SP for two items, one +x% profit & one −x% loss → ALWAYS Loss = (x² / 100)%!',
      'Quick Fractions: 1/3=33.33%, 1/6=16.67%, 1/7=14.28%, 1/8=12.5%, 1/9=11.11%, 1/12=8.33%',
      'Compound Interest (2 yrs) − Simple Interest (2 yrs) = P × (r / 100)²'
    ],
    quickRule: 'Always calculate Profit% and Loss% on COST PRICE (CP) unless explicitly told otherwise!'
  },
  {
    subject: 'Math',
    badge: 'Arithmetic',
    title: 'Time-Work, Pipes, Trains & Boat Shortcuts',
    mnemonic: 'LCM Method: Total Work = LCM(days) → Efficiency = Total Work / Days!',
    points: [
      'A does in x days, B in y days → Together = (xy) / (x + y) days',
      'M₁ D₁ H₁ / W₁ = M₂ D₂ H₂ / W₂ (Chain Rule — solves 80% work problems in 15 sec!)',
      'Speed Convert: km/h → m/s multiply by (5/18) | m/s → km/h multiply by (18/5)',
      'Average Speed (same distance going x, returning y) = (2xy) / (x + y) [NOT (x+y)/2!]',
      'Boat: Downstream (D) = b + s, Upstream (U) = b − s → Boat speed b = (D+U)/2, Stream s = (D−U)/2'
    ],
    quickRule: 'Train crossing pole = Length of train only; crossing platform/bridge = Train length + Platform length.'
  },
  {
    subject: 'Math',
    badge: 'Algebra & Prob.',
    title: 'Algebra, Series, Venn & Probability Shortcuts',
    mnemonic: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B) | Total = A + B − Both + Neither',
    points: [
      'Sum of first n naturals = n(n+1)/2 | Sum of first n odd numbers = n² | Even = n(n+1)',
      'AP nth term = a + (n−1)d | Sum = (n/2)[2a + (n−1)d] | GP Sum (r>1) = a(r^n − 1)/(r − 1)',
      'Permutation (Order matters): ⁿPᵣ = n!/(n−r)! | Combination (Selection): ⁿCᵣ = n!/[r!(n−r)!]',
      'Handshakes among n people = n(n−1)/2 | Diagonals in n-sided polygon = n(n−3)/2',
      'Probability "At least one" = 1 − P(None) — saves huge calculation time!'
    ],
    quickRule: 'Clock Angle Formula: Angle = |30H − 5.5M| degrees (if >180°, subtract from 360°).'
  },

  // ==================== GK SHORTCUTS ====================
  {
    subject: 'GK',
    badge: 'Bangladesh',
    title: '1952–1971 Timeline & Constitution Key Articles',
    mnemonic: '52 (ভাষা) → 54 (যুক্তফ্রন্ট) → 62 (শিক্ষা) → 66 (৬ দফা) → 69 (গণঅভ্যুত্থান) → 70 (নির্বাচন) → 71 (মুক্তিযুদ্ধ)',
    points: [
      'মুক্তিযুদ্ধ: ৭ মার্চ (ভাষণ), ২৬ মার্চ (স্বাধীনতা), ১০ এপ্রিল (মুজিবনগর সরকার গঠন), ১৭ এপ্রিল (শপথ), ১৬ ডিসেম্বর (বিজয়)',
      '১১টি সেক্টর (১০নং নৌ-সেক্টরে নিয়মিত সেক্টর কমান্ডার ছিল না) | বীরশ্রেষ্ঠ ৭ জন (১ম শহীদ: মুন্সী আব্দুর রউফ, সর্বকনিষ্ঠ: হামিদুর রহমান)',
      'সংবিধানের মূল অনুচ্ছেদ: ৭ (সংবিধানের প্রাধান্য), ১১ (গণতন্ত্র), ২৭ (আইনের দৃষ্টিতে সমতা), ৩৯ (বাক-স্বাধীনতা), ৭০ (ফ্লোর ক্রসিং), ১১৮ (নির্বাচন কমিশন), ১৩৭ (PSC)',
      'সংবিধান কার্যকর: ১৬ ডিসেম্বর ১৯৭২ | মূলনীতি ৪টি | ভাগ ১১টি | অনুচ্ছেদ ১৫৩টি'
    ],
    quickRule: 'মুক্তিযুদ্ধের সময় বাংলাদেশ স্বীকৃতি দানকারী ১ম দেশ: ভুটান (৬ ডিসেম্বর ১৯৭১, একই দিনে ভারতও)।'
  },
  {
    subject: 'GK',
    badge: 'Petrobangla & KUET',
    title: 'Petrobangla & KUET Special GK Memory Sheet',
    mnemonic: 'Petrobangla = Bangladesh Oil, Gas and Mineral Corporation (Est: 26 March 1972)',
    points: [
      'Ministry: Ministry of Power, Energy and Mineral Resources (Energy & Mineral Resources Division)',
      'HQ: Petrocenter, 3 Kawran Bazar, Dhaka | Has 13 Subsidiary Companies (Exploration, Production, Transmission, Distribution, Mining)',
      'Key Subsidiaries: BAPEX (Exploration), BGFCL & SGFL (Gas Prod.), GTCL (Transmission), Titas/Bakhrabad/Jalalabad/Karnaphuli/Pashchimanchal/Sundarban (Distribution), BCMCL (Barapukuria Coal), MGMCL (Maddhapara Granite), RPGCL (CNG/LNG)',
      'First Gas Field: Haripur, Sylhet (1955) | Largest Gas Field: Titas (Brahmanbaria) | Largest Producing: Bibiyana (Habiganj) | Offshore: Sangu',
      'KUET: Khulna University of Engineering & Technology — Est. 1967 (Khulna Engg College) → BIT Khulna (1986) → KUET (1 Sept 2003), Location: Fulbarigate, Khulna'
    ],
    quickRule: 'Both Petrobangla & KUET Viva boards LOVE when you know their establishment year, core mission & IT modernization needs!'
  },
  // ==================== EXTRA HIGH-YIELD SHORTCUTS (+6 → Total 24 Cards) ====================
  {
    subject: 'CSE',
    badge: 'Web & Git',
    title: 'HTTP Status Codes & Essential Git Commands Pocket Sheet',
    mnemonic: '2xx = OK | 3xx = Redirect | 4xx = Client Error (Your fault) | 5xx = Server Error (Our fault)',
    points: [
      '200 OK | 201 Created | 204 No Content | 301 Permanent Redirect | 304 Not Modified',
      '400 Bad Request | 401 Unauthorized (Login) | 403 Forbidden (No Permission) | 404 Not Found | 429 Rate Limited',
      '500 Internal Server Error | 502 Bad Gateway | 503 Service Unavailable | 504 Gateway Timeout',
      'Git Flow: git status → git add . → git commit -m "msg" → git pull --rebase → git push | git checkout -b feat'
    ],
    quickRule: 'Remember: 401 = Who are you? (Authentication) | 403 = I know who you are, but NO! (Authorization).'
  },
  {
    subject: 'CSE',
    badge: 'DBMS & SQL',
    title: 'SQL Joins, Window Functions & ER Mapping 5-Sec Rules',
    mnemonic: '1:N → FK goes to the "N" (Many) side! | M:N → ALWAYS create a NEW Junction Table!',
    points: [
      'INNER JOIN: Only overlap | LEFT JOIN: All Left + Matching Right | Find non-matching: LEFT JOIN ... WHERE right.id IS NULL',
      'RANK() = 1,2,2,4 (skips) | DENSE_RANK() = 1,2,2,3 (no skip) | ROW_NUMBER() = 1,2,3,4 (unique)',
      'UNION removes duplicates (slower) | UNION ALL keeps duplicates (faster)',
      'ACID vs BASE: RDBMS = ACID (Strong Consistency); NoSQL = BASE (Eventual Consistency, High Availability)'
    ],
    quickRule: 'COUNT(*) counts ALL rows (including NULLs); COUNT(col) ignores NULL values!'
  },
  {
    subject: 'Bangla',
    badge: 'ব্যাকরণ',
    title: 'উপসর্গ ("আসু বিনি"), বর্ণমালা ও বাংলা সাহিত্যের সুপার শর্টকাট',
    mnemonic: 'বাংলা + তৎসম উভয় উপসর্গ (৪টি): "আসু বিনি" (আ, সু, বি, নি) | মাত্রা: ৩২ (পূর্ণ) + ৮ (অর্ধ) + ১০ (হীন) = ৫০',
    points: [
      'খাঁটি বাংলা উপসর্গ ২১টি | তৎসম/সংস্কৃত উপসর্গ ২০টি | মৌলিক স্বরধ্বনি ৭টি (অ, আ, ই, উ, এ, ও, অ্যা)',
      'বানান হ্যাক (উ-ঊ-উ): মুমূর্ষু | (ই-ঈ-ই): পিপীলিকা, বিভীষিকা, মরীচিকা, নিশীথিনী',
      '১ম উপন্যাস: দুর্গেশনন্দিনী (বঙ্কিম, ১৮৬৫) | ১ম মহাকাব্য: মেঘনাদবধ (মধুসূদন, ১৮৬১) | ১ম নাটক: শর্মিষ্ঠা',
      'চর্যাপদ আবিষ্কার: ১৯০৭ (হরপ্রসাদ শাস্ত্রী, নেপাল); মোট পদ ৫১টি, সর্বাধিক পদ: কাহ্নপা (১৩টি)'
    ],
    quickRule: '‘তিলে তৈল হয়’ = অপাদানে ৭মী (উৎপন্ন), কিন্তু ‘তিলে তৈল আছে’ = অধিকরণে ৭মী (আধার)!'
  },
  {
    subject: 'English',
    badge: 'Error Detection',
    title: '10 Zero-Fail Redundancy & Comparison Traps (BUET/IBA)',
    mnemonic: 'NEVER say: return back, repeat again, discuss about, comprise of, cope up with, enter into (room)!',
    points: [
      'Uncountable (NO plural -s): advice, information, equipment, furniture, luggage, news, scenery, poetry',
      'Compare like with like: "The roads of Dhaka are wider than THOSE OF Khulna" (singular → THAT OF)',
      'Between = 2 items | Among = 3+ items | Few = Countable | Little = Uncountable',
      'Parallelism: "not only + X + but also + X" — both sides MUST be same part of speech!'
    ],
    quickRule: 'Spelling double-letter trap: Ac-co-mmo-da-tion (2 C, 2 M), Co-mmi-ttee (2 M, 2 T, 2 E), Mi-lle-nnium (2 L, 2 N).'
  },
  {
    subject: 'Math',
    badge: 'Quick Tricks',
    title: 'Divisibility (2–11), Unit Digit Cycle & Mirror Clock Hack',
    mnemonic: 'Mirror Clock Time = 11:60 − Given Time! (e.g. 4:20 → 11:60 − 4:20 = 7:40)',
    points: [
      'Divisible by 11: |(Sum of odd positions) − (Sum of even positions)| = 0 or multiple of 11',
      'Unit Digit of a^n: Divide power n by 4 → Remainder 1,2,3,0 (if 0, use power 4!)',
      'Average Age/Weight change: New Member = New Avg + (Old Count × Change)',
      'Cube/Circle Scaling: If side/radius grows by x%, Area grows by (2x + x²/100)%'
    ],
    quickRule: '3-4-5, 5-12-13, 8-15-17, 7-24-25 Pythagorean Triples solve 90% Direction & Geometry questions in 5 seconds!'
  },
  {
    subject: 'GK',
    badge: 'International',
    title: 'International Headquarters 1-Line Memory Map',
    mnemonic: 'Geneva = WHO, WTO, ILO, WIPO, UNHCR, WEF | Vienna = OPEC, IAEA | Washington = IMF, World Bank',
    points: [
      'New York: UN HQ, UNICEF, UNDP, UNFPA | The Hague (Netherlands): ICJ (World Court)',
      'Paris: UNESCO, OECD | Rome: FAO, WFP | London: Commonwealth, Amnesty International',
      'Dhaka: BIMSTEC Secretariat! | Kathmandu: SAARC Secretariat | Manila: ADB | Jeddah: OIC',
      'Submarine Cables of BD: SEA-ME-WE 4 (Cox\'s Bazar) & SEA-ME-WE 5 (Kuakata) | Satellite: Bangabandhu-1 (119.1°E)'
    ],
    quickRule: 'Shortcut: Anything starting with "World" or ending in "Organization" in health/trade/labor is almost always Geneva!'
  }
];

const VIVA_PRACTICAL_DATA = {
  practicalSections: [
    {
      title: '1. Live Programming Task (C / C++ / Python / Java)',
      freq: 'Very High (KUET & Govt IT Lab)',
      tasks: [
        'Write a program to check Prime / Palindrome / Armstrong / Factorial (Iterative & Recursive)',
        'String operations without built-in functions: Reverse string, Count vowels/words, Frequency of characters',
        'Array & Matrix tasks: Find 2nd largest, Remove duplicates, Sort array (Bubble/Merge), Matrix multiplication/transpose',
        'File handling task: Read student/employee records from a text/CSV file and compute summary stats'
      ],
      tip: 'Code compile & run korar por edge cases (empty input, 0, negative number, duplicate values) test kore dekhaba!'
    },
    {
      title: '2. Live Database & SQL Lab Test (MySQL / PostgreSQL / Oracle)',
      freq: 'Very High (Both KUET & Petrobangla)',
      tasks: [
        'Create 2–3 normalized tables with PRIMARY KEY, FOREIGN KEY, NOT NULL, CHECK constraints',
        'Insert sample records and write INNER JOIN, LEFT JOIN, GROUP BY + HAVING queries',
        'Find Nth highest salary, department-wise average/max salary, employees earning more than their manager',
        'Create a SQL VIEW, INDEX, or simple TRIGGER / Stored Procedure and export/import SQL dump'
      ],
      tip: 'MySQL Workbench / CLI duitaitei CREATE TABLE + SELECT JOIN fast likhar practice kore jao.'
    },
    {
      title: '3. Networking, Linux & System Troubleshooting CLI',
      freq: 'High (KUET / University IT Practical)',
      tasks: [
        'Windows/Linux Network Diagnostics: ipconfig / ifconfig / ip a, ping, tracert / traceroute, nslookup / dig, netstat -ano / ss -tuln, arp -a',
        'Linux Basics: ls -la, cd, mkdir, cp, mv, rm, chmod 755, chown, grep, find, ps aux, kill, top, df -h, free -m, systemctl status',
        'Static IP & Subnet configuration check, DNS resolution test, Firewall port check',
        'Git basics: git init, status, add, commit, branch, merge, log'
      ],
      tip: 'Exam-e "server reachable kina check koro" bolle sequence: ipconfig → ping gateway → ping 8.8.8.8 → nslookup domain.'
    },
    {
      title: '4. Web Development Mini-Task & Office Productivity',
      freq: 'Medium-High',
      tasks: [
        'Build a clean responsive HTML/CSS/JS form with client-side validation (Email, Phone, Required fields)',
        'Simple CRUD concept or Fetch API JSON display (HTML + JS or PHP/Laravel/Node/Django)',
        'MS Excel formulas (VLOOKUP/XLOOKUP, SUMIF, COUNTIF, Pivot Table) & MS Word Mail Merge / Bangla Bijoy-Unicode typing (sometimes tested in govt practicals)'
      ],
      tip: 'Bangla typing (Avro/Bijoy basic speed) ar Excel basic formulas 1 din dekhe gele safe thakba!'
    }
  ],
  vivaCategories: [
    {
      id: 'viva-intro',
      title: '🎯 General, HR & Thesis/Project Defense Viva',
      questions: [
        {
          q: 'Introduce yourself briefly (English / Bangla).',
          a: 'Keep it 60–90 seconds: Name → B.Sc. in CSE (University & Year) → Core Technical Strengths (Programming, DBMS/SQL, Networking, Web/Software Dev) → Key Project/Thesis (1–2 lines with impact) → Why you are excited to serve as Assistant Programmer in Petrobangla/KUET.'
        },
        {
          q: 'Tell us about your Final Year Thesis / Best Software Project.',
          a: 'Explain in 4 crisp steps: (1) Problem statement, (2) Tech stack & Architecture (Frontend, Backend, DB), (3) Your exact contribution & database schema/algorithm used, (4) Challenges faced & how you solved them (security, performance, testing).'
        },
        {
          q: 'Why do you want a Govt / Autonomous IT job instead of a private software firm?',
          a: 'Focus on national impact & stability: "As a CSE graduate, I want to apply my software engineering, database, and security skills to mission-critical national infrastructure (energy sector digitalization at Petrobangla / academic & research IT systems at KUET) where reliability, long-term service, and public impact truly matter."'
        },
        {
          q: 'What are the core responsibilities of an Assistant Programmer?',
          a: 'Software design & development, database administration & query optimization, ERP/MIS maintenance, web portal & automation support, cybersecurity & backup management, troubleshooting hardware/network issues, and preparing technical documentation/tenders.'
        }
      ]
    },
    {
      id: 'viva-petro',
      title: '⛽ Petrobangla-Specific Board Viva Q&A',
      questions: [
        {
          q: 'What do you know about Petrobangla and its subsidiaries?',
          a: 'Petrobangla (Bangladesh Oil, Gas and Mineral Corporation), established in 1972 under the Ministry of Power, Energy and Mineral Resources, oversees oil, gas, and mineral exploration, production, transmission, and distribution through 13 subsidiary companies including BAPEX, BGFCL, SGFL, GTCL, Titas Gas, Bakhrabad, Jalalabad, Karnaphuli, RPGCL, BCMCL, and MGMCL.'
        },
        {
          q: 'How can an Assistant Programmer add value to Petrobangla\'s operations?',
          a: 'Mention 4 concrete areas: (1) Prepaid Smart Gas Meter & Online Billing Automation, (2) Enterprise ERP / HR / Inventory / E-GP Tender Systems, (3) Real-time Pipeline Telemetry/SCADA Data Analytics & Leakage Monitoring Dashboards, (4) Strong Cybersecurity, Data Backup & Disaster Recovery for critical national energy data.'
        },
        {
          q: 'What are Bangladesh\'s major gas fields and current energy challenges?',
          a: 'Major fields: Titas (largest reserve), Bibiyana (highest production), Rashidpur, Habiganj, Kailashtila, Bhola (Shahbazpur/Ilisha), Bakhrabad. Challenges: declining domestic reserves, balancing LNG imports with cost, system loss reduction, and expanding exploration (onshore/offshore) with BAPEX.'
        },
        {
          q: 'Suppose Petrobangla\'s billing database becomes very slow at month-end. How would you diagnose & fix it?',
          a: 'Step-by-step: (1) Check slow query logs & EXPLAIN plan, (2) Add proper indexes on WHERE/JOIN columns (customer_id, billing_month), (3) Optimize N+1 queries / avoid SELECT *, (4) Check DB server CPU/RAM/locks, (5) Use connection pooling, read replicas, or table partitioning by year/month.'
        }
      ]
    },
    {
      id: 'viva-kuet',
      title: '🎓 KUET-Specific Board Viva Q&A',
      questions: [
        {
          q: 'What do you know about KUET and its ICT / Computing needs?',
          a: 'Khulna University of Engineering & Technology (KUET), located at Fulbarigate, Khulna, evolved from Khulna Engineering College (1967) → BIT Khulna (1986) → KUET (1 September 2003). As a premier engineering university, its IT Cell manages the university website, Academic/Result ERP, Online Admission, Hall/Library Management, Campus Fiber/Wi-Fi Network, Institutional Email, and Research Servers.'
        },
        {
          q: 'How would you design a secure Online Result & Registration Portal for a university like KUET?',
          a: 'Use Role-Based Access Control (Student, Faculty, Exam Controller, Admin), normalized relational DB (MySQL/PostgreSQL), HTTPS/TLS encryption, parameterized SQL queries (prevent SQLi), hashed passwords (bcrypt/Argon2), audit logs for every grade edit, automated daily encrypted off-site backups, and load testing before admission/result publish peaks.'
        },
        {
          q: 'How do you handle a sudden traffic spike during KUET Admission Result publication?',
          a: 'Use static caching / CDN for result lookup pages, read-only database replicas, indexed roll-number queries, Nginx reverse proxy with rate limiting, and horizontal scaling / lightweight static JSON/HTML fallback so the server never crashes under 50,000+ concurrent hits.'
        }
      ]
    },
    {
      id: 'viva-cse',
      title: '💻 CSE Rapid-Fire Technical Viva (Most Asked 14 Questions)',
      questions: [
        { q: 'Difference between Process and Thread?', a: 'Process is an independent program in execution with its own memory space (heavyweight). Thread is a lightweight unit inside a process that shares code, data, and heap with sibling threads but has its own stack & registers.' },
        { q: 'Difference between Primary Key, Unique Key, and Foreign Key?', a: 'Primary Key uniquely identifies a row (only 1 per table, NO NULL). Unique Key also enforces uniqueness (multiple per table, allows NULL). Foreign Key links a column to another table\'s Primary Key for referential integrity.' },
        { q: 'DELETE vs TRUNCATE vs DROP in SQL?', a: 'DELETE (DML): removes specific rows with WHERE, slower, can ROLLBACK. TRUNCATE (DDL): removes ALL rows quickly, resets identity, usually cannot rollback. DROP (DDL): deletes the entire table structure + data permanently.' },
        { q: 'TCP vs UDP — when to use which?', a: 'TCP is connection-oriented, reliable, ordered (3-way handshake) — used for HTTP, Email, Banking, File Transfer. UDP is connectionless, fast, no delivery guarantee — used for DNS, Video Streaming, VoIP, Online Gaming.' },
        { q: 'What happens step-by-step when you type a URL in the browser?', a: '1) DNS lookup resolves domain → IP, 2) TCP 3-way handshake (+ TLS handshake for HTTPS), 3) Browser sends HTTP GET request, 4) Server processes & returns HTTP response (HTML/CSS/JS), 5) Browser parses DOM/CSSOM and renders the page.' },
        { q: 'Abstract Class vs Interface?', a: 'Abstract class can have both abstract & concrete methods, constructors, and instance fields (single inheritance). Interface defines a contract of methods (multiple inheritance supported); classes implement interfaces to achieve loose coupling.' },
        { q: 'Authentication vs Authorization?', a: 'Authentication verifies WHO you are (Login with password/OTP/biometric — HTTP 401 if failed). Authorization verifies WHAT you are allowed to access (Admin vs Student role — HTTP 403 if forbidden).' },
        { q: 'SQL Injection & XSS — how to prevent them?', a: 'SQLi: injecting malicious SQL via input → Prevent with Parameterized Queries / Prepared Statements & ORM. XSS: injecting malicious JS into web pages → Prevent with Output Escaping/Encoding, Input Sanitization & Content Security Policy (CSP).' },
        { q: 'GET vs POST vs PUT vs PATCH in REST API?', a: 'GET reads data (idempotent, query params). POST creates new resource (body, not idempotent). PUT replaces entire resource (idempotent). PATCH partially updates a resource.' },
        { q: 'What is Normalization and why might we Denormalize?', a: 'Normalization organizes tables (1NF→3NF/BCNF) to eliminate data redundancy and update/insert/delete anomalies. We sometimes denormalize in read-heavy reporting/analytics systems to reduce expensive JOINs and boost read speed.' },
        { q: 'Symmetric vs Asymmetric Encryption?', a: 'Symmetric (AES, DES) uses ONE shared secret key — very fast, used for bulk data. Asymmetric (RSA, ECC) uses Public + Private key pair — slower, used for secure key exchange (TLS) and Digital Signatures.' },
        { q: 'Stack vs Heap Memory?', a: 'Stack stores local variables & function call frames (LIFO, fast, auto-managed, fixed small size). Heap stores dynamically allocated objects (`malloc`/`new`, larger, manual `free` or Garbage Collected).' },
        { q: 'What is Deadlock and how do you prevent it?', a: 'Deadlock occurs when processes wait indefinitely for resources held by each other. Prevent by breaking any of the 4 Coffman conditions (e.g., impose resource ordering to break Circular Wait, or use Banker\'s Algorithm for avoidance).' },
        { q: 'Cookie vs Session vs JWT?', a: 'Cookie stores small data in the browser. Session stores user state on the server and puts only a Session ID in a cookie. JWT (JSON Web Token) is stateless — signed user claims travel inside the token itself, great for REST APIs & microservices.' },
        { q: 'What is ACID vs CAP Theorem?', a: 'ACID ensures reliable transactions in relational DBs (Atomicity, Consistency, Isolation, Durability). CAP Theorem for distributed systems states you can guarantee at most 2 of 3 during a network Partition: Consistency (C), Availability (A), Partition Tolerance (P).' },
        { q: 'What is a Reverse Proxy & Load Balancer (e.g., Nginx)?', a: 'A Reverse Proxy sits in front of backend servers to handle HTTPS termination, caching, security filtering, and Load Balancing — distributing incoming requests across multiple servers so one server never crashes under heavy traffic.' },
        { q: 'Difference between Monolithic and Microservices Architecture?', a: 'Monolith packages all features in one codebase/deployment (simpler to start, harder to scale individual modules). Microservices split features into independent small services communicating via APIs (independent scaling & deployment, higher DevOps complexity).' },
        { q: 'What is Virtual Memory and Paging?', a: 'Virtual Memory lets programs use more memory than physically available RAM by keeping active pages in RAM and inactive pages on Disk. Paging divides logical memory into fixed-size pages and physical RAM into equal frames, eliminating external fragmentation.' },
        { q: 'How do you secure user passwords in a production database?', a: 'NEVER store plaintext or raw MD5/SHA1 hashes! Always hash passwords with a strong slow salted key-derivation algorithm like bcrypt, scrypt, or Argon2id so even a leaked database cannot be reversed with rainbow tables.' },
        { q: 'What is CI/CD and why use Git in a government/university IT team?', a: 'Git provides version history, branching, code review, and instant rollback if a bug reaches production. CI/CD (Continuous Integration / Deployment) automatically runs tests, security checks, and deployments on every push, preventing human errors.' }
      ]
    }
  ],
  checklist: [
    'Original Academic Certificates, Transcripts, NID, Admit Card & 2 sets attested photocopies',
    'Updated 1–2 page clean CV highlighting CSE projects, SQL/Networking skills & Thesis',
    'Clean formal attire (Light shirt, dark trousers, tie/blazer or neat modest formal wear)',
    'Know exact details of your Final Year Project/Thesis (be ready to draw its ER/Architecture diagram)',
    'Revise Petrobangla (13 subsidiaries, gas fields) & KUET (history, IT cell, current VC) latest news',
    'Practice speaking calmly — if you don\'t know an answer, politely say "Sorry Sir, I\'m not certain right now, I will look it up" instead of bluffing!'
  ]
};

// ==================== DEDICATED CSE VIVA & PRACTICAL Q&A BANK (WITH FULL ANSWERS & CODE) ====================
const CSE_VIVA_PRACTICAL_BANK = [
  // ---------- 1. LIVE CODING PRACTICAL (6) ----------
  {
    id: 'cse-vp-code-1',
    cat: 'coding',
    type: 'Practical Lab',
    badge: '💻 Live Coding',
    freq: 'Very High',
    q: 'Write a program to check Prime Number, Palindrome Number, and Armstrong Number (handle edge cases).',
    answer: 'Prime check-এ √n পর্যন্ত loop চালালেই O(√n) সময় লাগে (n <= 1 হলে Prime নয়)। Palindrome-এ সংখ্যাটি reverse করে original-এর সাথে তুলনা করতে হয়।',
    code: `// C / C++ — O(sqrt(n)) Prime + Palindrome Check
#include <stdio.h>
#include <stdbool.h>

bool isPrime(int n) {
    if (n <= 1) return false;
    for (int i = 2; i * i <= n; i++)
        if (n % i == 0) return false;
    return true;
}

bool isPalindrome(int n) {
    if (n < 0) return false;
    int orig = n, rev = 0;
    while (n > 0) {
        rev = rev * 10 + (n % 10);
        n /= 10;
    }
    return orig == rev;
}
// Edge cases to test in lab: n = -5, 0, 1, 2, 121, 97`,
    tip: 'Board/Examiner জিজ্ঞেস করতে পারে: "Loop কেন n/2 নয়, √n পর্যন্ত?" উত্তর: কোনো factor √n এর বড় হলে তার pair factor √n এর ছোট হবেই।'
  },
  {
    id: 'cse-vp-code-2',
    cat: 'coding',
    type: 'Practical Lab',
    badge: '💻 Live Coding',
    freq: 'Very High',
    q: 'Reverse a string and count character frequency WITHOUT using built-in reverse functions.',
    answer: 'Two-pointer technique (left=0, right=len-1 swap) ব্যবহার করলে O(n) time ও O(1) extra space-এ string reverse হয়। Frequency-র জন্য 256-size ASCII array সবচেয়ে fast।',
    code: `# Python / C-style Two-Pointer Reverse + Frequency
def reverse_str(s):
    arr = list(s)
    l, r = 0, len(arr) - 1
    while l < r:
        arr[l], arr[r] = arr[r], arr[l]
        l += 1
        r -= 1
    return ''.join(arr)

def char_freq(s):
    freq = {}
    for ch in s:
        freq[ch] = freq.get(ch, 0) + 1
    return freq

print(reverse_str("Petrobangla"))  # algnaborteP
print(char_freq("KUETCSE"))        # {'K':1,'U':1,'E':2,'T':1,'C':1,'S':1}`,
    tip: 'C-তে string reverse করলে অবশ্যই শেষে null terminator `\\0` অক্ষুণ্ণ রাখতে হবে।'
  },
  {
    id: 'cse-vp-code-3',
    cat: 'coding',
    type: 'Practical Lab',
    badge: '💻 Live Coding',
    freq: 'Very High',
    q: 'Find the 2nd Largest Element in an array in a SINGLE pass O(n) without sorting.',
    answer: 'দুটি variable (`first`, `second`) রেখে এক লুপে আপডেট করতে হয়। Duplicate maximum value থাকলে `x != first` শর্তটা অবশ্যই দিতে হবে!',
    code: `// JavaScript / C++ Single-Pass O(n) 2nd Largest
function secondLargest(arr) {
  let first = -Infinity, second = -Infinity;
  for (const x of arr) {
    if (x > first) {
      second = first;
      first = x;
    } else if (x > second && x !== first) {
      second = x;
    }
  }
  return second === -Infinity ? null : second;
}
// Example: [10, 20, 20, 8, 15] -> returns 15 (not 20!)`,
    tip: 'Examiner প্রায়ই `[5, 5, 5]` বা `[10, 20, 20]` দিয়ে টেস্ট করে — `x !== first` না দিলে ভুল উত্তর আসে।'
  },
  {
    id: 'cse-vp-code-4',
    cat: 'coding',
    type: 'Practical Lab',
    badge: '💻 Live Coding',
    freq: 'High',
    q: 'Implement Iterative Binary Search (avoiding integer overflow) and state its time complexity.',
    answer: 'Sorted array-তে `mid = low + (high - low) / 2` ব্যবহার করলে integer overflow হয় না। Time Complexity: Best O(1), Worst/Avg O(log n), Space O(1)।',
    code: `int binarySearch(int a[], int n, int target) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == target) return mid;
        else if (a[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1; // Not found
}`,
    tip: 'Viva follow-up: "Array sorted না হলে Binary Search কাজ করবে?" উত্তর: না, আগে O(n log n)-এ sort করতে হবে অথবা unsorted হলে Linear Search O(n) ব্যবহার করতে হবে।'
  },
  {
    id: 'cse-vp-code-5',
    cat: 'coding',
    type: 'Practical Lab',
    badge: '💻 Live Coding',
    freq: 'High',
    q: 'Write code for Matrix Transpose and Matrix Multiplication (A[m×p] × B[p×n]).',
    answer: 'Transpose-এ `T[j][i] = A[i][j]`। Multiplication-এর শর্ত: A-এর column সংখ্যা = B-এর row সংখ্যা (`p`), ফলাফল matrix C[m×n], complexity O(m·n·p)।',
    code: `// Matrix Multiplication C[m][n] = A[m][p] * B[p][n]
for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++) {
        C[i][j] = 0;
        for (int k = 0; k < p; k++) {
            C[i][j] += A[i][k] * B[k][j];
        }
    }
}
// Matrix Transpose: T[j][i] = A[i][j]`,
    tip: 'C[i][j] = 0 initialize করতে ভুলবে না — না হলে garbage value যোগ হয়ে যাবে!'
  },
  {
    id: 'cse-vp-code-6',
    cat: 'coding',
    type: 'Practical Lab',
    badge: '💻 Live Coding',
    freq: 'High',
    q: 'Write Factorial & Fibonacci using Recursion vs Dynamic Programming (Memoization/Iterative).',
    answer: 'Naive recursive Fibonacci-র complexity O(2ⁿ) যা n=45 হলেই hang হয়ে যায়। Iterative বা Memoized DP ব্যবহার করলে O(n) সময়ে চলে।',
    code: `# O(n) Time, O(1) Space Iterative Fibonacci
def fib_dp(n):
    if n <= 1: return n
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b

# Recursive Factorial (Base case: n <= 1)
def fact(n):
    return 1 if n <= 1 else n * fact(n - 1)`,
    tip: 'Viva-তে জিজ্ঞেস করলে বলবে: Recursion stack memory O(n) নেয় এবং বেশি গভীর হলে Stack Overflow হতে পারে।'
  },

  // ---------- 2. SQL & DBMS PRACTICAL LAB (6) ----------
  {
    id: 'cse-vp-sql-1',
    cat: 'sql',
    type: 'Practical Lab',
    badge: '🗄️ SQL Lab',
    freq: 'Very High',
    q: 'Create two normalized tables (Departments & Employees) with PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE & CHECK constraints.',
    answer: 'Parent table (`departments`) আগে create করতে হবে, তারপর child table (`employees`)-এ `FOREIGN KEY` reference দিতে হবে।',
    code: `CREATE TABLE departments (
  dept_id INT PRIMARY KEY,
  dept_name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE employees (
  emp_id INT PRIMARY KEY,
  emp_name VARCHAR(80) NOT NULL,
  email VARCHAR(100) UNIQUE,
  salary DECIMAL(10,2) CHECK (salary > 0),
  dept_id INT,
  manager_id INT NULL,
  FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
    ON DELETE SET NULL ON UPDATE CASCADE
);`,
    tip: 'ON DELETE CASCADE vs ON DELETE SET NULL-এর পার্থক্য Viva-তে খুব কমন — parent delete হলে child row delete হবে নাকি NULL হবে!'
  },
  {
    id: 'cse-vp-sql-2',
    cat: 'sql',
    type: 'Practical Lab',
    badge: '🗄️ SQL Lab',
    freq: 'Very High',
    q: 'Write SQL queries to find the 2nd Highest and Nth Highest Salary (handling duplicate salaries).',
    answer: 'সবচেয়ে নিরাপদ ও আধুনিক উপায় হলো `DENSE_RANK()` (duplicate salary থাকলে `RANK()` বা `LIMIT` ভুল করতে পারে)।',
    code: `-- Method 1 (Best — handles duplicates): DENSE_RANK()
SELECT DISTINCT salary
FROM (
  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
  FROM employees
) t
WHERE rnk = 2;  -- Change 2 to N for Nth highest

-- Method 2 (Classic Subquery — 2nd Highest):
SELECT MAX(salary) AS second_highest
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);

-- Method 3 (MySQL/Postgres LIMIT + OFFSET):
SELECT DISTINCT salary FROM employees
ORDER BY salary DESC LIMIT 1 OFFSET 1;`,
    tip: 'Viva-তে জিজ্ঞেস করবে: `RANK()` vs `DENSE_RANK()` vs `ROW_NUMBER()` কী পার্থক্য? (Tie হলে RANK সংখ্যা skip করে 1,1,3; DENSE_RANK skip করে না 1,1,2; ROW_NUMBER unique 1,2,3 দেয়)।'
  },
  {
    id: 'cse-vp-sql-3',
    cat: 'sql',
    type: 'Practical Lab',
    badge: '🗄️ SQL Lab',
    freq: 'Very High',
    q: 'Write a SQL query to get department-wise employee count & average salary where average salary > 50,000.',
    answer: 'Aggregate function-এর ওপর শর্ত দিতে হলে `WHERE` নয়, `GROUP BY`-এর পরে `HAVING` ব্যবহার করতে হয়। সব department দেখতে চাইলে `LEFT JOIN` দিতে হয়।',
    code: `SELECT d.dept_name,
       COUNT(e.emp_id) AS emp_count,
       ROUND(AVG(e.salary), 2) AS avg_salary
FROM departments d
LEFT JOIN employees e ON d.dept_id = e.dept_id
GROUP BY d.dept_id, d.dept_name
HAVING AVG(e.salary) > 50000
ORDER BY avg_salary DESC;`,
    tip: 'SQL Execution Order মনে রাখো: FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT।'
  },
  {
    id: 'cse-vp-sql-4',
    cat: 'sql',
    type: 'Practical Lab',
    badge: '🗄️ SQL Lab',
    freq: 'High',
    q: 'Find (a) employees earning more than their manager (Self Join) and (b) duplicate emails in a table.',
    answer: 'একই টেবিলকে দুটি alias (`e` এবং `m`) দিয়ে join করাই Self Join। Duplicate খুঁজতে `GROUP BY col HAVING COUNT(*) > 1`।',
    code: `-- (a) Employees earning more than their manager (Self Join)
SELECT e.emp_name AS employee, e.salary, m.emp_name AS manager, m.salary AS mgr_salary
FROM employees e
JOIN employees m ON e.manager_id = m.emp_id
WHERE e.salary > m.salary;

-- (b) Find duplicate emails
SELECT email, COUNT(*) AS cnt
FROM employees
GROUP BY email
HAVING COUNT(*) > 1;`,
    tip: 'Petrobangla ও KUET দুটোতেই Self Join আর Duplicate Finding query খুবই জনপ্রিয়।'
  },
  {
    id: 'cse-vp-sql-5',
    cat: 'sql',
    type: 'Practical Lab',
    badge: '🗄️ SQL Lab',
    freq: 'High',
    q: 'Create a SQL VIEW, an INDEX on salary, and a TRIGGER to log salary updates.',
    answer: 'VIEW হলো saved virtual table (security ও simplicity-র জন্য), INDEX search speed বাড়ায় (B-Tree), আর TRIGGER INSERT/UPDATE/DELETE-এ অটোমেটিক ফায়ার হয়।',
    code: `-- 1. Create View
CREATE VIEW v_high_earners AS
SELECT emp_id, emp_name, salary FROM employees WHERE salary >= 60000;

-- 2. Create Index
CREATE INDEX idx_emp_dept_salary ON employees(dept_id, salary);

-- 3. Audit Trigger (MySQL)
CREATE TRIGGER trg_salary_audit
AFTER UPDATE ON employees
FOR EACH ROW
BEGIN
  IF OLD.salary <> NEW.salary THEN
    INSERT INTO salary_logs(emp_id, old_sal, new_sal, changed_at)
    VALUES (NEW.emp_id, OLD.salary, NEW.salary, NOW());
  END IF;
END;`,
    tip: 'Index বেশি দিলে SELECT ফাস্ট হয় কিন্তু INSERT/UPDATE/DELETE কিছুটা স্লো হয় — কারণ index tree আপডেট করতে হয়।'
  },
  {
    id: 'cse-vp-sql-6',
    cat: 'sql',
    type: 'Practical Lab',
    badge: '🗄️ SQL Lab',
    freq: 'High',
    q: 'Demonstrate a safe Bank/Billing SQL Transaction using BEGIN, COMMIT, and ROLLBACK.',
    answer: 'টাকা/বিল ট্রান্সফার Atomic হতে হবে — একটি UPDATE fail করলে পুরোটা `ROLLBACK` করতে হবে যাতে inconsistent state না হয়।',
    code: `START TRANSACTION;

UPDATE accounts SET balance = balance - 5000 WHERE acc_id = 101 AND balance >= 5000;
UPDATE accounts SET balance = balance + 5000 WHERE acc_id = 202;

-- If both succeed:
COMMIT;
-- If any error occurs:
-- ROLLBACK;`,
    tip: 'এটি ACID-এর Atomicity (All or Nothing) ও Consistency নিশ্চিত করে।'
  },

  // ---------- 3. NETWORKING & LINUX CLI PRACTICAL (5) ----------
  {
    id: 'cse-vp-net-1',
    cat: 'network',
    type: 'Practical Lab',
    badge: '🌐 Network & Linux',
    freq: 'Very High',
    q: 'A user says "Website/Server is not opening." Show the exact step-by-step CLI troubleshooting sequence.',
    answer: 'Layer-by-layer চেক করতে হবে: নিজের IP → Default Gateway → Public IP (8.8.8.8) → DNS Resolution → Route/Port check।',
    code: `# Step 1: Check local IP, Subnet, Gateway & DNS
ipconfig /all           # Windows
ip a && ip route        # Linux

# Step 2: Ping Default Gateway (checks LAN/Cable/Wi-Fi)
ping 192.168.1.1

# Step 3: Ping Public IP (checks Internet without DNS)
ping 8.8.8.8

# Step 4: Test DNS Resolution
nslookup petrobangla.org.bd    # or: dig petrobangla.org.bd

# Step 5: Trace hops to find where packet drops
tracert petrobangla.org.bd     # Windows | Linux: traceroute`,
    tip: 'যদি `ping 8.8.8.8` কাজ করে কিন্তু domain name না খোলে → সমস্যা **DNS server**-এ!'
  },
  {
    id: 'cse-vp-net-2',
    cat: 'network',
    type: 'Practical Lab',
    badge: '🌐 Network & Linux',
    freq: 'High',
    q: 'How do you check which process is occupying port 8080/80 and terminate a hung process in Linux & Windows?',
    answer: 'Linux-এ `ss -tulnp` বা `lsof -i :8080` এবং Windows-এ `netstat -ano | findstr :8080` দিয়ে PID বের করে kill করতে হয়।',
    code: `# Linux — Check listening ports & PID
sudo ss -tulnp | grep :8080
# or: sudo lsof -i :8080
ps aux | grep nginx
sudo kill -15 <PID>     # Graceful stop (SIGTERM)
sudo kill -9 <PID>      # Force kill (SIGKILL)

# Windows PowerShell / CMD
netstat -ano | findstr :8080
taskkill /PID <PID> /F`,
    tip: 'Viva-তে বলবে: প্রথমে `kill -15` (SIGTERM) দেওয়া ভালো; কাজ না করলে তবেই `kill -9` (SIGKILL)।'
  },
  {
    id: 'cse-vp-net-3',
    cat: 'network',
    type: 'Practical Lab',
    badge: '🌐 Network & Linux',
    freq: 'High',
    q: 'Explain Linux permissions `chmod 755` vs `chmod 644` and essential server health commands.',
    answer: 'r=4, w=2, x=1। `755` = Owner(rwx=7), Group(r-x=5), Others(r-x=5) — scripts/folders-এর জন্য। `644` = Owner(rw-=6), Group/Others(r--=4) — normal files-এর জন্য।',
    code: `# Permissions & Ownership
chmod 755 deploy.sh          # Executable script
chmod 644 index.html         # Read-only for others
chown www-data:www-data /var/www/html

# Server Health & Log Search
df -h                        # Disk usage (human-readable)
free -m                      # RAM usage in MB
top                          # Live CPU/Memory processes
grep -rn "ERROR" /var/log/   # Search text in logs
systemctl status nginx       # Check service status`,
    tip: 'কখনোই production server-এ `chmod 777` দেওয়া উচিত নয় — এতে যেকোনো user ফাইল modify/execute করতে পারবে (major security risk)!'
  },
  {
    id: 'cse-vp-net-4',
    cat: 'network',
    type: 'Practical Lab',
    badge: '🌐 Network & Linux',
    freq: 'Very High',
    q: 'Live Subnetting Problem: Given `192.168.10.75/26`, find Subnet Mask, Network ID, Broadcast Address, and Usable Host Range.',
    answer: '`/26` মানে 26টি 1-bit → শেষ octet-এ 2 bit network (128+64=192) ও 6 bit host। Block size = 256 − 192 = 64।',
    code: `IP Address    : 192.168.10.75 /26
Subnet Mask   : 255.255.255.192
Block Size    : 256 - 192 = 64  (Subnets: 0, 64, 128, 192)
Since 64 <= 75 < 128:
Network ID    : 192.168.10.64
First Usable  : 192.168.10.65
Last Usable   : 192.168.10.126
Broadcast IP  : 192.168.10.127
Usable Hosts  : 2^6 - 2 = 62 hosts per subnet`,
    tip: 'দ্রুত ফর্মুলা: Usable hosts = `2^(32 - CIDR) - 2`। `/24`=254, `/25`=126, `/26`=62, `/27`=30, `/28`=14, `/30`=2।'
  },
  {
    id: 'cse-vp-net-5',
    cat: 'network',
    type: 'Practical Lab',
    badge: '🌐 Network & Linux',
    freq: 'Medium-High',
    q: 'Show the standard Git workflow for creating a feature branch, committing, merging, and safely undoing a pushed commit.',
    answer: 'Shared branch-এ `git reset --hard` নয়, `git revert` ব্যবহার করা নিরাপদ কারণ এটি history মুছে না ফেলে নতুন undo commit তৈরি করে।',
    code: `git status
git checkout -b feat/billing-fix
git add .
git commit -m "Fix month-end billing calculation"
git checkout main
git merge feat/billing-fix

# Safe undo on a shared/pushed branch:
git revert <commit-hash>`,
    tip: 'Viva follow-up: `git fetch` শুধু remote changes ডাউনলোড করে (merge করে না), আর `git pull` = `git fetch + git merge`।'
  },

  // ---------- 4. WEB DEV, API & SECURITY PRACTICAL (4) ----------
  {
    id: 'cse-vp-web-1',
    cat: 'web',
    type: 'Practical Lab',
    badge: '🕸️ Web & Security',
    freq: 'High',
    q: 'Write a clean HTML + JavaScript form validation for Name, Email, and 11-digit BD Phone Number.',
    answer: 'Client-side validation UX ভালো করে, তবে security-র জন্য Server-side validation-ও বাধ্যতামূলক।',
    code: `<form id="regForm">
  <input id="name" required placeholder="Full Name" />
  <input id="email" type="email" required placeholder="Email" />
  <input id="phone" required placeholder="01XXXXXXXXX" />
  <button type="submit">Submit</button>
</form>
<script>
document.getElementById('regForm').addEventListener('submit', e => {
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const bdPhoneRe = /^01[3-9]\\d{8}$/;
  const emailRe = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  if (!emailRe.test(email) || !bdPhoneRe.test(phone)) {
    e.preventDefault();
    alert('Invalid Email or BD Phone Number!');
  }
});
</script>`,
    tip: 'BD মোবাইল regex: `/^01[3-9]\\d{8}$/` (মোট ১১ ডিজিট, 013–019 দিয়ে শুরু)।'
  },
  {
    id: 'cse-vp-web-2',
    cat: 'web',
    type: 'Practical Lab',
    badge: '🕸️ Web & Security',
    freq: 'High',
    q: 'Write an async/await Fetch API example to load JSON data safely with error handling.',
    answer: '`fetch()` শুধু network failure-এ reject হয়, HTTP 404/500-এ নয় — তাই সবসময় `if (!res.ok) throw new Error(...)` চেক করতে হয়!',
    code: `async function loadEmployees() {
  try {
    const res = await fetch('/api/employees');
    if (!res.ok) throw new Error('HTTP Error: ' + res.status);
    const data = await res.json();
    console.log('Loaded:', data.length);
  } catch (err) {
    console.error('Failed to load:', err.message);
  }
}`,
    tip: 'Viva-তে জিজ্ঞেস করলে বলবে: JSON parse ও DOM render-এ user data কখনোই raw `innerHTML`-এ না দিয়ে `textContent` বা HTML escaping ব্যবহার করতে হবে (XSS prevention)।'
  },
  {
    id: 'cse-vp-web-3',
    cat: 'web',
    type: 'Practical Lab',
    badge: '🕸️ Web & Security',
    freq: 'Very High',
    q: 'Show Vulnerable vs Safe code to prevent SQL Injection (SQLi) and Cross-Site Scripting (XSS).',
    answer: 'SQLi আটকাতে Parameterized Query / Prepared Statement ব্যবহার করতে হয়। XSS আটকাতে output escaping (`textContent` / HTML entities) ও Content-Security-Policy (CSP) দিতে হয়।',
    code: `-- VULNERABLE SQL (NEVER DO THIS!):
"SELECT * FROM users WHERE email = '" + userInput + "'"
-- Attacker enters: ' OR '1'='1' --

-- SAFE SQL (Parameterized / Prepared Statement):
const stmt = db.prepare("SELECT * FROM users WHERE email = ?");
const user = stmt.get(userInput);

// SAFE DOM Output (Prevents XSS):
el.textContent = userComment;   // Safe (treats <script> as text)
// Avoid: el.innerHTML = userComment;`,
    tip: 'Prepared statement-এ SQL query structure আর user data আলাদাভাবে database engine-এ যায়, তাই input কখনো SQL command হিসেবে execute হতে পারে না।'
  },
  {
    id: 'cse-vp-web-4',
    cat: 'web',
    type: 'Practical Lab',
    badge: '🕸️ Web & Security',
    freq: 'High',
    q: 'Explain how secure Password Storage (bcrypt/Argon2) and JWT Authentication work in a real backend.',
    answer: 'Password কখনো plaintext বা MD5/SHA1-এ রাখা যাবে না। Salted slow hash (`bcrypt`/`Argon2id`) ব্যবহার করতে হয়। Login সফল হলে server একটি signed JWT দেয় (`Header.Payload.Signature`)।',
    code: `// 1. Register: Hash password with per-user random salt
const hash = await bcrypt.hash(plainPassword, 12);
// Store ONLY 'hash' in DB

// 2. Login: Verify hash & issue short-lived JWT
const ok = await bcrypt.compare(plainPassword, user.passwordHash);
if (ok) {
  const token = jwt.sign({ uid: user.id, role: user.role }, SECRET, { expiresIn: '15m' });
}
// Send token in HttpOnly, Secure, SameSite=Strict Cookie!`,
    tip: 'JWT payload Base64Url encoded (encrypted নয়!) — তাই JWT payload-এ কখনো password বা secret রাখা যাবে না।'
  },

  // ---------- 5. CSE BOARD TECHNICAL VIVA Q&A (9) ----------
  {
    id: 'cse-vp-viva-1',
    cat: 'viva',
    type: 'Board Viva',
    badge: '🎙️ CSE Viva',
    freq: 'Very High',
    q: 'Explain the 4 Pillars of OOP with a real-life software example.',
    answer: '1) Encapsulation: Data ও methods এক ক্লাসে বান্ডিল করে `private` দিয়ে data hide করা (যেমন BankAccount balance)। 2) Abstraction: জটিল implementation লুকিয়ে শুধু দরকারি interface দেখানো (যেমন `pay()` method)। 3) Inheritance: Parent class-এর বৈশিষ্ট্য Child class-এ reuse করা। 4) Polymorphism: একই method-এর ভিন্ন রূপ — Compile-time (Method Overloading) ও Run-time (Method Overriding)।',
    code: `// Polymorphism Example:
// Compile-time (Overloading): add(int a, int b) vs add(double a, double b)
// Run-time (Overriding): Animal.speak() -> Dog.speak() ("Bark"), Cat.speak() ("Meow")`,
    tip: 'অনেক সময় জিজ্ঞেস করে: "Composition vs Inheritance — কোনটা better?" উত্তর: Loose coupling-এর জন্য সাধারণত Composition over Inheritance ভালো।'
  },
  {
    id: 'cse-vp-viva-2',
    cat: 'viva',
    type: 'Board Viva',
    badge: '🎙️ CSE Viva',
    freq: 'Very High',
    q: 'Explain Database Normalization (1NF, 2NF, 3NF, BCNF) in simple, crisp board-ready sentences.',
    answer: '• 1NF: প্রতিটি cell-এ atomic (single) value থাকবে, কোনো repeating group নয়।\n• 2NF: 1NF হতে হবে + কোনো Partial Dependency থাকবে না (non-key column composite key-এর অংশের ওপর নির্ভর করবে না)।\n• 3NF: 2NF হতে হবে + কোনো Transitive Dependency থাকবে না (non-key → non-key নয়)।\n• BCNF: প্রতিটি determinant (X → Y) অবশ্যই একটি Super Key হতে হবে।',
    code: `Example of Transitive Dependency (Violates 3NF):
Student(Roll, Dept_ID, Dept_Name)  -- Roll -> Dept_ID -> Dept_Name
Fix (3NF): Student(Roll, Dept_ID)  &  Department(Dept_ID, Dept_Name)`,
    tip: 'বোর্ডে বলবে: Normalization data redundancy ও Insert/Update/Delete anomaly দূর করে।'
  },
  {
    id: 'cse-vp-viva-3',
    cat: 'viva',
    type: 'Board Viva',
    badge: '🎙️ CSE Viva',
    freq: 'Very High',
    q: 'What are the 4 Coffman Conditions for Deadlock, and what is Thrashing in OS?',
    answer: 'Deadlock-এর ৪টি শর্ত (সবগুলো একসাথে ঘটলে): 1) Mutual Exclusion, 2) Hold and Wait, 3) No Preemption, 4) Circular Wait। যেকোনো ১টি ভাঙলেই Deadlock Prevent হয়।\nThrashing: যখন RAM-এ খুব বেশি process থাকায় CPU আসল কাজ করার চেয়ে Page Fault (disk swapping)-এ বেশি সময় নষ্ট করে → CPU utilization ধসে পড়ে।',
    code: `Deadlock Handling:
1. Prevention  -> Break any 1 of 4 conditions (e.g. strict resource ordering)
2. Avoidance   -> Banker's Algorithm (keep system in Safe State)
3. Detection & Recovery -> Resource Allocation Graph + kill/rollback
4. Ignorance   -> Ostrich Algorithm (used by Linux/Windows)`,
    tip: 'Thrashing কমানোর উপায়: Degree of multiprogramming কমানো, Working-Set model ব্যবহার করা, অথবা RAM বাড়ানো।'
  },
  {
    id: 'cse-vp-viva-4',
    cat: 'viva',
    type: 'Board Viva',
    badge: '🎙️ CSE Viva',
    freq: 'Very High',
    q: 'B-Tree Index vs Hash Index in DBMS — when should you use each?',
    answer: 'B-Tree / B+Tree Index (default in MySQL/PostgreSQL) sorted order-এ থাকে, তাই `=`, `<`, `>`, `BETWEEN`, `ORDER BY`, `LIKE "abc%"` সব query-তে দারুণ কাজ করে (O(log n))। Hash Index শুধু exact equality (`=`) query-তে O(1) দেয়, range query বা sorting-এ কাজ করে না।',
    code: `-- B+Tree helps:  WHERE salary BETWEEN 40000 AND 80000 ORDER BY salary
-- Hash only helps: WHERE emp_code = 'PB-1042'`,
    tip: 'Composite Index `(a, b)`-এ Leftmost Prefix Rule কাজ করে: `WHERE a=1` এবং `WHERE a=1 AND b=2` index ব্যবহার করবে, কিন্তু শুধু `WHERE b=2` করবে না!'
  },
  {
    id: 'cse-vp-viva-5',
    cat: 'viva',
    type: 'Board Viva',
    badge: '🎙️ CSE Viva',
    freq: 'High',
    q: 'What is the difference between HTTP and HTTPS? How does TLS Handshake work?',
    answer: 'HTTP (Port 80) plaintext পাঠায় (MITM sniffing সম্ভব)। HTTPS (Port 443) = HTTP + TLS encryption। TLS Handshake-এ Asymmetric encryption (RSA/ECDHE + CA Certificate) ব্যবহার করে নিরাপদে একটি shared Session Key তৈরি হয়, তারপর দ্রুত Symmetric encryption (AES-GCM) দিয়ে মূল ডাটা পাঠানো হয়।',
    code: `TLS Flow:
1. ClientHello (supported ciphers) -> Server
2. ServerHello + Digital Certificate (Public Key) -> Client
3. Client verifies Certificate via CA -> Key Exchange (ECDHE)
4. Both derive Symmetric Session Key (AES) -> Encrypted HTTP traffic!`,
    tip: 'কেন পুরো ট্রাফিক Asymmetric-এ না পাঠিয়ে Symmetric-এ পাঠানো হয়? কারণ Asymmetric (RSA) অনেক ধীর, আর Symmetric (AES) শতগুণ দ্রুত!'
  },
  {
    id: 'cse-vp-viva-6',
    cat: 'viva',
    type: 'Board Viva',
    badge: '🎙️ CSE Viva',
    freq: 'High',
    q: 'Quick Big-O Time Complexity Comparison: Array, Linked List, Hash Table, BST, Merge Sort vs Quick Sort.',
    answer: 'Array random access O(1), insert/delete middle O(n)। Linked List head insert O(1), search O(n)। Hash Table avg O(1), worst O(n)। Balanced BST (AVL/RB-Tree) O(log n)। Merge Sort সবসময় O(n log n) ও Stable (O(n) extra space)। Quick Sort avg O(n log n) in-place, worst O(n²) (bad pivot)।',
    code: `Structure / Algo  | Search   | Insert   | Space
------------------+----------+----------+--------
Array             | O(n)     | O(n)     | O(n)
Hash Table (Avg)  | O(1)     | O(1)     | O(n)
Balanced BST      | O(log n) | O(log n) | O(n)
Merge Sort        | O(nlogn) | Stable   | O(n)
Quick Sort        | O(nlogn) | Unstable | O(log n)`,
    tip: 'Binary Search + Hash Map + Merge/Quick Sort-এর complexity প্রায় প্রতিটি CSE Viva বোর্ডেই জিজ্ঞেস করা হয়।'
  },
  {
    id: 'cse-vp-viva-7',
    cat: 'viva',
    type: 'Board Viva',
    badge: '🎙️ CSE Viva',
    freq: 'High',
    q: 'Difference between Virtual Machine (VM) and Docker Container?',
    answer: 'VM প্রতিটি app-এর জন্য সম্পূর্ণ আলাদা Guest OS চালায় (Hypervisor-এর ওপর) — তাই ভারী (GBs) ও boot হতে মিনিট লাগে। Docker Container Host OS-এর Kernel share করে শুধু app ও dependencies প্যাকেজ করে — তাই হালকা (MBs), সেকেন্ডে চালু হয় এবং "works on my machine" সমস্যা দূর করে।',
    code: `VM:        App -> Libs -> Guest OS -> Hypervisor -> Host OS -> Hardware
Container: App -> Libs -> Container Engine (Docker) -> Host OS Kernel -> Hardware`,
    tip: 'Strong isolation (ভিন্ন OS যেমন Windows-এ Linux) লাগলে VM; fast microservices deployment-এর জন্য Docker Container।'
  },
  {
    id: 'cse-vp-viva-8',
    cat: 'viva',
    type: 'Board Viva',
    badge: '🎙️ CSE Viva',
    freq: 'High',
    q: 'Difference between REST API and SOAP, and common HTTP Status Codes (200, 201, 400, 401, 403, 404, 500).',
    answer: 'REST হলো lightweight architectural style (JSON/HTTP verbs, stateless, fast — modern web/mobile APIs-এ ব্যবহৃত)। SOAP হলো strict XML-based protocol (built-in WS-Security, legacy banking/enterprise-এ ব্যবহৃত)।',
    code: `200 OK                  -> Success
201 Created             -> Resource created (POST)
400 Bad Request         -> Client sent invalid input
401 Unauthorized        -> Not logged in (Authentication failed)
403 Forbidden           -> Logged in, but no permission (Authorization failed)
404 Not Found           -> Resource doesn't exist
500 Internal Server Err -> Unhandled backend crash`,
    tip: '401 vs 403 পার্থক্যটা বোর্ডে খুব ধরে — 401 = চিনি না (AuthN), 403 = চিনি কিন্তু অনুমতি নেই (AuthZ)!'
  },
  {
    id: 'cse-vp-viva-9',
    cat: 'viva',
    type: 'Board Viva',
    badge: '🎙️ CSE Viva',
    freq: 'High',
    q: 'What is ARP, DHCP, DNS, and NAT in Computer Networking?',
    answer: '• ARP (Address Resolution Protocol): IP address থেকে MAC address বের করে (LAN-এ)।\n• DHCP: ডিভাইসকে অটোমেটিক IP, Subnet Mask, Gateway ও DNS assign করে (DORA: Discover-Offer-Request-Ack)।\n• DNS (Port 53): Domain Name (google.com) → IP Address অনুবাদ করে।\n• NAT (Network Address Translation): একাধিক Private IP (192.168.x.x)-কে একটি Public IP-তে map করে ইন্টারনেট দেয়।',
    code: `Quick Port Cheat Sheet:
HTTP: 80 | HTTPS: 443 | SSH: 22 | FTP: 21 | DNS: 53
SMTP: 25 | MySQL: 3306 | PostgreSQL: 5432 | RDP: 3389`,
    tip: 'DHCP-র ৪ ধাপ মনে রাখার শর্টকাট: **DORA** (Discover, Offer, Request, Acknowledge)!'
  }
];

