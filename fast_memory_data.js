// Fast-Memory Interactive Flashcards (75 Cards) & Free Online Study Links (No Physical Books Needed!)
// Organized into 5 Clean Subject Modules for Petrobangla & KUET Assistant Programmer (CSE)

const SUBJECT_MODULES = [
  {
    id: 'CSE',
    name: 'CSE Subjective (Core)',
    icon: '💻',
    color: 'blue',
    weightTag: 'KUET 75% • Petrobangla 45%',
    desc: 'C/C++/OOP, DSA, DBMS/SQL, Networks/Subnetting, OS, DLD/COA, 8086, SE, Web, Security, TOC & Compiler'
  },
  {
    id: 'Bangla',
    name: 'বাংলা (ব্যাকরণ ও সাহিত্য)',
    icon: '📖',
    color: 'green',
    weightTag: 'Petrobangla 15% • Written',
    desc: 'ধ্বনি, সন্ধি, সমাস, কারক, উপসর্গ, বাক্য, বাচ্য, বিরাম চিহ্ন, বানান শুদ্ধি, বাগধারা, সাহিত্য ও অনুবাদ'
  },
  {
    id: 'English',
    name: 'English (Grammar & Written)',
    icon: '✍️',
    color: 'purple',
    weightTag: 'Both Exams 15–20%',
    desc: 'SVA, Conditionals, Subjunctive, Error Detection, Prepositions, Voice, Narration, Vocab & Focus Writing'
  },
  {
    id: 'Math',
    name: 'Math & Analytical Ability',
    icon: '🧮',
    color: 'amber',
    weightTag: 'Petrobangla 20% • KUET 10%',
    desc: 'Percentage, Profit-Loss, Time-Work, Speed/Boat, Algebra, Geometry, Probability & IBA Analytical'
  },
  {
    id: 'GK',
    name: 'GK (BD, Petrobangla & KUET)',
    icon: '🌍',
    color: 'teal',
    weightTag: 'Petrobangla 15% • Viva Edge',
    desc: '১৯৫২–১৯৭১ মুক্তিযুদ্ধ, সংবিধান, পেট্রোবাংলার ১৩ কোম্পানি ও গ্যাসক্ষেত্র, কুয়েট, আন্তর্জাতিক ও ICT GK'
  }
];

// Verified Free Online Study Links — Study 100% Online Without Buying Any Physical Books!
const FREE_ONLINE_LINKS = {
  CSE: [
    { title: 'GeeksforGeeks — Core CS Subjects (OS, DBMS, CN, DSA)', url: 'https://www.geeksforgeeks.org/computer-science-fundamentals/', tag: 'Free Notes', desc: 'Best free online textbook replacement for OS, DBMS, Networking, COA & Algorithms.' },
    { title: 'SQLZoo — Interactive SQL Practice (Live Browser)', url: 'https://sqlzoo.net/', tag: 'Live SQL', desc: 'Practice SELECT, JOIN, GROUP BY, HAVING & Subqueries directly in your browser.' },
    { title: 'HackerRank — SQL & C/C++ Problem Solving', url: 'https://www.hackerrank.com/domains/sql', tag: 'Coding + SQL', desc: 'Exam-style SQL queries and C/C++ coding challenges with instant grading.' },
    { title: 'SubnettingPractice.com — Unlimited IPv4 Subnetting Drills', url: 'https://subnettingpractice.com/', tag: 'Subnetting', desc: 'Practice CIDR, Broadcast IP, Usable Hosts & VLSM until you solve in 30 seconds.' },
    { title: 'Sanfoundry — 1000+ Topic-Wise CSE MCQs', url: 'https://www.sanfoundry.com/computer-science-questions-answers/', tag: 'MCQ Bank', desc: 'Massive chapter-wise MCQs with explanations for C, DSA, OS, DBMS, CN, DLD & TOC.' },
    { title: 'VisuAlgo — Visual Data Structures & Graph Algorithms', url: 'https://visualgo.net/en', tag: 'Visual Learn', desc: 'Watch BST, AVL rotations, Heap, Sorting, BFS/DFS & Dijkstra animate step-by-step!' },
    { title: 'W3Schools — HTML, CSS, JS, SQL, Python, Git', url: 'https://www.w3schools.com/', tag: 'Web + SQL', desc: 'Fast syntax refreshers & interactive try-it-yourself editors for Practical exam.' },
    { title: 'MDN Web Docs — HTTP Status Codes & Web Security', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status', tag: 'Web Reference', desc: 'Official reference for HTTP methods, status codes, CORS, Cookies & JWT/Auth.' }
  ],
  Bangla: [
    { title: 'NCTB Official e-Book Portal (Class 9–10 বাংলা ব্যাকরণ PDF)', url: 'https://nctb.gov.bd/', tag: 'Official Free Book', desc: 'Download free official নবম-দশম শ্রেণির বাংলা ভাষার ব্যাকরণ ও নির্মিতি PDF — 90% grammar comes directly from this!' },
    { title: 'Banglapedia (বাংলাপিডিয়া — বাংলা সাহিত্য ও ইতিহাস)', url: 'https://bn.banglapedia.org/', tag: 'Encyclopedia', desc: 'Authentic articles on চর্যাপদ, মঙ্গলকাব্য, রবীন্দ্রনাথ, নজরুল, বঙ্কিম ও মুক্তিযুদ্ধ সাহিত্য।' },
    { title: 'বাংলা একাডেমি (প্রমিত বাংলা বানানের নিয়ম)', url: 'https://banglaacademy.gov.bd/', tag: 'Official Standard', desc: 'Official Bangla Academy spelling rules & terminology reference.' },
    { title: 'e-Bangla Library — Free Classic Bangla Literature', url: 'https://www.ebanglalibrary.com/', tag: 'Free Reading', desc: 'Quick reference for major Bangla authors, poems, novels & literary summaries.' }
  ],
  English: [
    { title: 'Examveda — Competitive English Grammar & Error Detection', url: 'https://www.examveda.com/mcq-question-on-competitive-english/', tag: 'MCQ Practice', desc: 'Topic-wise SVA, Prepositions, Idioms, Synonyms, Antonyms, Voice & Narration MCQs.' },
    { title: 'IndiaBIX — Verbal Ability & Sentence Correction', url: 'https://www.indiabix.com/verbal-ability/questions-and-answers/', tag: 'IBA/BUET Style', desc: 'Spotting errors, sentence improvement, ordering of sentences & comprehension.' },
    { title: 'EnglishGrammar.org — Crisp Grammar Rules & Exercises', url: 'https://www.englishgrammar.org/', tag: 'Free Lessons', desc: 'Clear explanations of Conditionals, Subjunctive, Clauses, Modifiers & Parallelism.' },
    { title: 'Vocabulary.com — High-Yield Word Lists & Roots', url: 'https://www.vocabulary.com/', tag: 'Vocabulary', desc: 'Fast memorization of GRE/IBA/Bank competitive synonyms and antonyms.' }
  ],
  Math: [
    { title: 'IndiaBIX — Quantitative Aptitude (All Job Math Topics)', url: 'https://www.indiabix.com/aptitude/questions-and-answers/', tag: 'Math + Formulas', desc: 'Formula sheet + solved MCQs for Percentage, Profit-Loss, Time-Work, Trains, Boats, CI/SI & Probability.' },
    { title: 'Examveda — Arithmetic, Algebra & Analytical Reasoning', url: 'https://www.examveda.com/mcq-question-on-arithmetic-ability/', tag: 'Shortcut Solutions', desc: 'Step-by-step shortcut solutions for every Petrobangla & Bank math chapter.' },
    { title: 'IndiaBIX — Logical & Analytical Reasoning Puzzles', url: 'https://www.indiabix.com/logical-reasoning/questions-and-answers/', tag: 'IBA Analytical', desc: 'Number series, Blood Relation, Direction, Clock, Calendar, Syllogism & Seating puzzles.' },
    { title: 'Khan Academy — Algebra, Geometry & Probability Basics', url: 'https://www.khanacademy.org/math', tag: 'Concept Builder', desc: '100% free video & practice exercises if any math concept feels rusty.' }
  ],
  GK: [
    { title: 'Petrobangla Official Website (13 Companies, Gas Fields & Annual Report)', url: 'https://www.petrobangla.org.bd/', tag: 'Petrobangla Official', desc: 'Read directly about Petrobangla mission, 13 subsidiaries, gas reserves & current projects for MCQ + Viva!' },
    { title: 'KUET Official Website (History, Faculties, IT Cell & Notices)', url: 'https://www.kuet.ac.bd/', tag: 'KUET Official', desc: 'Verify current KUET VC, departments, Central Computer Center & campus initiatives before Viva.' },
    { title: 'Laws of Bangladesh — Official Constitution (সংবিধান)', url: 'https://bdlaws.minlaw.gov.bd/', tag: 'Official Constitution', desc: 'Read the authentic text of all 153 Articles of the Constitution of Bangladesh.' },
    { title: 'Banglapedia (English) — Liberation War, Rivers & Energy', url: 'https://en.banglapedia.org/', tag: 'Bangladesh GK', desc: 'National Encyclopedia of Bangladesh — Liberation War sectors, Bir Sreshtho, economy & geography.' },
    { title: 'Ministry of Power, Energy & Mineral Resources (MPEMR)', url: 'https://mpemr.gov.bd/', tag: 'Energy Sector GK', desc: 'Latest power generation capacity, LNG & national energy statistics for Petrobangla exam & Viva.' }
  ]
};

// 75 Ultra-High-Yield Fast-Memory Flip Flashcards (Front = Trigger/Question, Back = Instant Memory Shortcut)
const FAST_FLASHCARDS = [
  // ==================== CSE FLASHCARDS (30) ====================
  { id: 'fc-cse-1', subject: 'CSE', topic: 'C Programming', front: 'C Memory Segments (Low → High) & Default Value of static/global vs auto?', back: 'Text → Data (init) → BSS (uninit = 0) → Heap (malloc) → Stack (auto = Garbage).\nRemember: static & global ALWAYS start at 0!' },
  { id: 'fc-cse-2', subject: 'CSE', topic: 'C Pointers', front: 'Difference between int (*p)[5] vs int *p[5] & Dangling Pointer fix?', back: 'int (*p)[5] = Pointer to array of 5 ints.\nint *p[5] = Array of 5 int pointers.\nDangling pointer = points to freed memory → Fix: ptr = NULL; after free(ptr);' },
  { id: 'fc-cse-3', subject: 'CSE', topic: 'C Programming', front: 'malloc() vs calloc() & sizeof("KUET") vs strlen("KUET")?', back: 'malloc() = garbage bytes | calloc(n, sz) = zero-initialized.\nsizeof("KUET") = 5 (includes \'\\0\') | strlen("KUET") = 4.' },
  { id: 'fc-cse-4', subject: 'CSE', topic: 'C Bitwise', front: 'Fast Bitwise Tricks: Power of 2 check, Even/Odd, Multiply/Divide by 2^k?', back: 'Power of 2: (n > 0) && ((n & (n - 1)) == 0)\nEven: (n & 1) == 0 | ×2^k: n << k | ÷2^k: n >> k | ~0 = −1.' },
  { id: 'fc-cse-5', subject: 'CSE', topic: 'OOP', front: '4 OOP Pillars + Compile-time vs Runtime Polymorphism?', back: 'Encapsulation (data hiding), Abstraction (hide complexity), Inheritance (reuse), Polymorphism (many forms).\nCompile-time = Overloading | Runtime = Overriding (virtual + vtable).' },
  { id: 'fc-cse-6', subject: 'CSE', topic: 'OOP', front: 'Abstract Class vs Interface (3 Key Differences)?', back: 'Abstract Class: abstract + concrete methods, has constructors, single inheritance (extends).\nInterface: pure contract/methods, NO constructors, multiple inheritance (implements).' },
  { id: 'fc-cse-7', subject: 'CSE', topic: 'OOP', front: 'SOLID Principles 5-Word Memory Map + Coupling/Cohesion rule?', back: 'S: Single Responsibility | O: Open/Closed | L: Liskov Sub | I: Interface Segregation | D: Dependency Inversion.\nAlways aim for: HIGH Cohesion + LOW Coupling!' },
  { id: 'fc-cse-8', subject: 'CSE', topic: 'OOP', front: '3 Classic GoF Design Patterns: Singleton, Factory, Observer?', back: 'Singleton = 1 global instance (DB Pool).\nFactory = creates objects without hardcoding "new".\nObserver = 1-to-Many pub/sub event notification.' },
  { id: 'fc-cse-9', subject: 'CSE', topic: 'DSA', front: 'Sorting Worst-Case & Stability: Merge vs Quick vs Heap vs Insertion?', back: 'Merge: O(n log n), Space O(n), Stable.\nQuick: Avg O(n log n), Worst O(n²), Unstable.\nHeap: O(n log n), Space O(1), Unstable.\nInsertion: Best O(n), Stable.' },
  { id: 'fc-cse-10', subject: 'CSE', topic: 'DSA', front: 'Master Theorem for T(n) = aT(n/b) + n^d (Compare c = log_b(a) vs d)?', back: 'c > d → Θ(n^c)\nc = d → Θ(n^d log n)  [Merge Sort!]\nc < d → Θ(n^d)' },
  { id: 'fc-cse-11', subject: 'CSE', topic: 'DSA', front: 'Tree Facts: BST Inorder, AVL Balance Factor, Build-Heap time?', back: 'BST Inorder = ALWAYS Sorted Ascending!\nAVL Balance Factor = −1, 0, +1 (LL, RR, LR, RL rotations).\nBottom-up Build Heap = O(n)!' },
  { id: 'fc-cse-12', subject: 'CSE', topic: 'DSA', front: 'Graph Shortest Path & MST Algorithm Complexities?', back: 'BFS/DFS = O(V+E) | Dijkstra (no neg edge) = O((V+E) log V)\nBellman-Ford (handles neg edges) = O(VE) | Floyd-Warshall = O(V³)\nMST (V−1 edges): Prim & Kruskal (Union-Find).' },
  { id: 'fc-cse-13', subject: 'CSE', topic: 'DBMS & SQL', front: 'SQL Query Execution Order Mnemonic (8 Steps)?', back: '"From Where Group Having Select Distinct Order Limit":\nFROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.' },
  { id: 'fc-cse-14', subject: 'CSE', topic: 'DBMS & SQL', front: 'Normalization 1NF → 2NF → 3NF → BCNF in 4 Short Lines?', back: '1NF: Atomic values.\n2NF: No Partial Dependency (composite PK).\n3NF: No Transitive Dependency (non-key → non-key).\nBCNF: Every determinant is a Super Key.' },
  { id: 'fc-cse-15', subject: 'CSE', topic: 'DBMS & SQL', front: 'DELETE vs TRUNCATE vs DROP & ER M:N Mapping Rule?', back: 'DELETE (DML, WHERE, Rollback OK) | TRUNCATE (DDL, fast all rows, no rollback) | DROP (deletes table).\nER 1:N → FK on N side | M:N → NEW Junction Table!' },
  { id: 'fc-cse-16', subject: 'CSE', topic: 'DBMS & SQL', front: 'ACID Properties, 2PL, Precedence Graph & Clustered Index?', back: 'ACID: Atomicity, Consistency, Isolation, Durability.\nConflict Serializable ⇔ Precedence Graph has NO CYCLE.\nClustered Index = max 1 per table (physical sort); B+ Tree = best for range queries.' },
  { id: 'fc-cse-17', subject: 'CSE', topic: 'Computer Networks', front: 'OSI 7 Layers Mnemonic (1→7) + PDUs (4→1) + Devices?', back: '"Please Do Not Throw Sausage Pizza Away": Physical(Bits/Hub) → Data Link(Frame/Switch) → Network(Packet/Router) → Transport(Segment/TCP-UDP) → Session → Presentation(TLS) → Application(HTTP/DNS).' },
  { id: 'fc-cse-18', subject: 'CSE', topic: 'Computer Networks', front: 'IPv4 CIDR Magic Table: /24 to /30 (Mask & Usable Hosts)?', back: '/24: .0 (254) | /25: .128 (126) | /26: .192 (62) | /27: .224 (30) | /28: .240 (14) | /29: .248 (6) | /30: .252 (2).\nBlock Size = 256 − Mask | Usable = 2^h − 2.' },
  { id: 'fc-cse-19', subject: 'CSE', topic: 'Computer Networks', front: 'Must-Memorize Port Numbers (FTP, SSH, Telnet, SMTP, DNS, HTTP, HTTPS, POP3, IMAP)?', back: 'FTP 20/21 | SSH 22 | Telnet 23 | SMTP 25 | DNS 53 | DHCP 67/68 | HTTP 80 | POP3 110 | IMAP 143 | HTTPS 443 | MySQL 3306.' },
  { id: 'fc-cse-20', subject: 'CSE', topic: 'Computer Networks', front: 'DHCP DORA, ARP, APIPA, Routing (RIP vs OSPF vs BGP)?', back: 'DHCP: Discover→Offer→Request→Ack | ARP: IP→MAC | APIPA: 169.254.0.0/16.\nRIP = Distance Vector (hops≤15) | OSPF = Link State (Dijkstra) | BGP = Internet Path Vector.' },
  { id: 'fc-cse-21', subject: 'CSE', topic: 'Cyber Security', front: 'Symmetric vs Asymmetric, Digital Signature & OWASP Fixes?', back: 'Symmetric (AES, 1 key, fast) | Asymmetric (RSA, Pub/Priv).\nDigital Signature = Sign hash with SENDER PRIVATE key.\nSQLi → Prepared Statements | XSS → Output Escape/CSP | CSRF → Token/SameSite | Passwords → bcrypt/Argon2.' },
  { id: 'fc-cse-22', subject: 'CSE', topic: 'Operating Systems', front: 'OS Formulas: fork(), TAT, WT, Deadlock 4 Conditions & Banker\'s?', back: 'n fork() → 2ⁿ total processes (2ⁿ−1 children).\nTAT = CT − AT | WT = TAT − BT.\nDeadlock "M-H-N-C": Mutual Exclusion, Hold&Wait, No Preemption, Circular Wait.\nBanker\'s: Need = Max − Alloc ≤ Available.' },
  { id: 'fc-cse-23', subject: 'CSE', topic: 'Operating Systems', front: 'Belady\'s Anomaly, Thrashing, Fragmentation & Linux chmod 755?', back: 'Belady\'s Anomaly = FIFO ONLY (never LRU/Optimal).\nThrashing = constant paging > execution.\nPaging eliminates External Fragmentation.\nchmod 755 = rwxr-xr-x (r=4, w=2, x=1).' },
  { id: 'fc-cse-24', subject: 'CSE', topic: 'DLD', front: '2\'s Complement Shortcut, 8-bit Range, Universal Gates & JK (1,1)?', back: '2\'s Comp: Keep right bits up to 1st "1", flip left bits! 8-bit range: −128 to +127.\nUniversal Gates: NAND & NOR.\nJK Flip-Flop (J=1, K=1) = TOGGLE (Q\').' },
  { id: 'fc-cse-25', subject: 'CSE', topic: 'COA & 8086', front: 'Cache EMAT Formula, 3 Pipeline Hazards & 8086 Physical Address?', back: 'EMAT = h·Tc + (1−h)(Tc + Tm).\nHazards: Structural, Data (fix: Forwarding), Control (fix: Branch Prediction).\n8086: 16-bit data, 20-bit addr (1MB) → Phys = (Seg × 16) + Offset!' },
  { id: 'fc-cse-26', subject: 'CSE', topic: 'Software Engg', front: 'Verification vs Validation, Regression Testing & Cyclomatic Complexity?', back: 'Verification = building product RIGHT (spec) | Validation = building RIGHT product (user need).\nRegression = re-test after changes.\nCyclomatic Complexity V(G) = E − N + 2.' },
  { id: 'fc-cse-27', subject: 'CSE', topic: 'Web & Cloud', front: 'HTTP Status Codes (201, 401 vs 403, 502, 503) & Cloud IaaS/PaaS/SaaS?', back: '201 Created | 401 Unauthorized (login) | 403 Forbidden (no role) | 502 Bad Gateway | 503 Unavailable.\nIaaS (EC2) | PaaS (Heroku/Vercel) | SaaS (Gmail) | Docker shares Host OS kernel.' },
  { id: 'fc-cse-28', subject: 'CSE', topic: 'Discrete Math', front: 'Handshaking Lemma, Euler Circuit & Implication Equivalence?', back: 'Handshaking: Σ deg(v) = 2|E| (even count of odd-degree vertices).\nEuler Circuit ⇔ connected + ALL vertices EVEN degree.\n(p → q) ≡ (¬p ∨ q) ≡ Contrapositive (¬q → ¬p).' },
  { id: 'fc-cse-29', subject: 'CSE', topic: 'TOC & Compiler', front: 'Chomsky Hierarchy (Type 3→0) & 6 Compiler Phases Order?', back: 'Type 3 Regular→DFA | Type 2 CFG→PDA | Type 1→LBA | Type 0→Turing Machine.\nCompiler: 1.Lexical → 2.Syntax → 3.Semantic → 4.IR → 5.Optimization → 6.Code Gen.' },
  { id: 'fc-cse-30', subject: 'CSE', topic: 'Python & Java', front: 'Python Mutable vs Immutable & Java String vs StringBuilder vs StringBuffer?', back: 'Python Mutable: list, dict, set | Immutable: tuple, str, int, frozenset.\nJava: String (immutable), StringBuilder (mutable, fastest), StringBuffer (mutable, thread-safe).' },

  // ==================== বাংলা FLASHCARDS (15) ====================
  { id: 'fc-bn-1', subject: 'Bangla', topic: 'কারক', front: '৬টি কারক চেনার ৩-সেকেন্ডের প্রশ্ন কী কী?', back: 'কর্তৃ (কে) | কর্ম (কী/কাকে) | করণ (কী দ্বারা) | সম্প্রদান (স্বত্ব ত্যাগে দান কাকে) | অপাদান (কোথা হতে/উৎপন্ন/ভীত) | অধিকরণ (কোথায়/কখন/বিষয়ে)।' },
  { id: 'fc-bn-2', subject: 'Bangla', topic: 'সমাস', front: '৬ প্রকার সমাস চেনার ১-লাইনের চাবিকাঠি?', back: 'দ্বন্দ্ব (ও/এবং) | দ্বিগু (সংখ্যা+সমাহার) | কর্মধারয় (যে/ন্যায়/রূপ) | তৎপুরুষ (বিভক্তি লোপ) | বহুব্রীহি (নতুন ৩য় অর্থ: দশানন) | অব্যয়ীভাব (শুরুতে উপসর্গ: উপকূল)।' },
  { id: 'fc-bn-3', subject: 'Bangla', topic: 'ণ-ত্ব বিধান', front: 'ণ-ত্ব বিধানের মূল সূত্র, স্বভাবতই ণ ও ব্যতিক্রম?', back: 'ঋ, র, ষ-এর পর সর্বদা ‘ণ’ হয়।\nস্বভাবতই ণ: লবণ, বাণী, পুণ্য, পাণি, গণ, নিপুণ, বাণিজ্য।\nব্যতিক্রম (ণ হয় না): সমাসবদ্ধ (ত্রিনয়ন, দুর্নাম) ও বিদেশি শব্দ (কোরান, গভর্নর)।' },
  { id: 'fc-bn-4', subject: 'Bangla', topic: 'সন্ধি', front: 'সবচেয়ে বেশি আসা ৬টি নিপাতনে সিদ্ধ সন্ধি?', back: 'গবাক্ষ (গো+অক্ষ) | কুলটা (কুল+অটা) | প্রৌঢ় (প্র+ঊঢ়) | বনস্পতি (বন+পতি) | বৃহস্পতি (বৃহৎ+পতি) | পরস্পর (পর+পর)।' },
  { id: 'fc-bn-5', subject: 'Bangla', topic: 'উপসর্গ ও বর্ণমালা', front: 'উপসর্গের সংখ্যা, কমন ৪ উপসর্গ এবং বর্ণমালার মাত্রা সংখ্যা?', back: 'বাংলা উপসর্গ ২১টি, তৎসম ২০টি; উভয় কমন ৪টি: "আসু বিনি" (আ, সু, বি, নি)।\nমোট বর্ণ ৫০: পূর্ণমাত্রা ৩২ + অর্ধমাত্রা ৮ + মাত্রাহীন ১০ | মৌলিক স্বরধ্বনি ৭টি।' },
  { id: 'fc-bn-6', subject: 'Bangla', topic: 'বানান শুদ্ধি', front: 'পরীক্ষায় ১০০% কমন ৮টি শুদ্ধ বানান?', back: 'মুমূর্ষু (উ-ঊ-উ), পিপীলিকা (ই-ঈ-ই), বিভীষিকা, মরীচিকা, সান্ত্বনা, স্বায়ত্তশাসন, সমীচীন, শারীরিক, গীতাঞ্জলি, দারিদ্র্য।' },
  { id: 'fc-bn-7', subject: 'Bangla', topic: 'ধ্বনির পরিবর্তন', front: 'অপিনিহিতি, অভিশ্রুতি ও ধ্বনি বিপর্যয়ের পার্থক্য উদাহরণসহ?', back: 'অপিনিহিতি (ই আগে আসা): আজি→আইজ।\nঅভিশ্রুতি (পরবর্তী রূপ): আইজ→আজ।\nধ্বনি বিপর্যয় (স্থান বদল): বাক্স→বাস্ক, রিক্সা→রিস্কা।' },
  { id: 'fc-bn-8', subject: 'Bangla', topic: 'বিদেশি শব্দ', front: 'পর্তুগিজ, জাপানি ও ওলন্দাজ শব্দের দ্রুত ছন্দ?', back: 'পর্তুগিজ: আনারস, আলমারি, চাবি, বালতি, জানালা, সাবান, গির্জা, পাউরুটি।\nজাপানি: রিকশা, সুনামি, হারিকিরি।\nওলন্দাজ (তাস): ইস্কাবন, টেক্কা, তুরুপ, হরতন।' },
  { id: 'fc-bn-9', subject: 'Bangla', topic: 'বিরাম চিহ্ন', front: 'বিরাম চিহ্নের প্রবর্তক কে এবং কমা, সেমিকোলন ও দাঁড়ির বিরতিকাল?', back: 'প্রবর্তক: ঈশ্বরচন্দ্র বিদ্যাসাগর (১৮৪৭, বেতালপঞ্চবিংশতি)।\nকমা = ১ বলতে যে সময় | সেমিকোলন = দ্বিগুণ | দাঁড়ি/কোলন/ড্যাস = ১ সেকেন্ড | হাইফেন/বন্ধনী = ০।' },
  { id: 'fc-bn-10', subject: 'Bangla', topic: 'বাক্য ও বাচ্য', front: 'সার্থক বাক্যের ৩ গুণ ও কর্মকর্তৃবাচ্যের উদাহরণ?', back: '৩ গুণ: আকাঙ্ক্ষা, আসত্তি, যোগ্যতা।\nকর্মকর্তৃবাচ্য (কর্মই কর্তা): "বাঁশি বাজে", "শাঁখ বাজে" | ভাববাচ্য: "আমার যাওয়া হবে না"।।' },
  { id: 'fc-bn-11', subject: 'Bangla', topic: 'বাগধারা', front: 'শীর্ষ ৬ বাগধারা: উনপাঁজুরে, একাদশে বৃহস্পতি, তামার বিষ, ডুমুরের ফুল?', back: 'উনপাঁজুরে = হতভাগ্য | একাদশে বৃহস্পতি = সৌভাগ্যের বিষয় | তামার বিষ = অর্থের কুপ্রভাব | ডুমুরের ফুল = অদৃশ্য বস্তু | ভূষণ্ডীর কাক = দীর্ঘকালের অভিজ্ঞ।' },
  { id: 'fc-bn-12', subject: 'Bangla', topic: 'সমার্থক ও বিপরীত', front: 'সূর্য ও সমুদ্রের ৩টি করে সমার্থক এবং অর্বাচীন ও খাতকের বিপরীত?', back: 'সূর্য: অর্ক, মার্তণ্ড, সবিতা | সমুদ্র: অম্বুধি, পারাবার, রত্নাকর।\nঅর্বাচীন ↔ প্রাচীন | খাতক ↔ মহাজন | তিমির ↔ আলোক।' },
  { id: 'fc-bn-13', subject: 'Bangla', topic: 'বাংলা সাহিত্য', front: 'চর্যাপদ আবিষ্কার, মোট পদ, আদি কবি ও সর্বাধিক পদ রচয়িতা?', back: 'আবিষ্কার: ১৯০৭, হরপ্রসাদ শাস্ত্রী (নেপাল); প্রকাশ: ১৯১৬।\nমোট পদ ৫১টি (পাওয়া ৪৬.৫টি); আদি কবি: লুইপা; সর্বাধিক পদ: কাহ্নপা (১৩টি); বাঙালি কবি: ভুসুকুপা।' },
  { id: 'fc-bn-14', subject: 'Bangla', topic: 'বাংলা সাহিত্য', front: 'বাংলা সাহিত্যের ১ম উপন্যাস, ১ম মহাকাব্য, ১ম নাটক ও ১ম মুসলিম কবি?', back: '১ম উপন্যাস: দুর্গেশনন্দিনী (বঙ্কিম, ১৮৬৫) | ১ম মহাকাব্য: মেঘনাদবধ (মধুসূদন, ১৮৬১) | ১ম নাটক: শর্মিষ্ঠা | ১ম মুসলিম কবি: শাহ মুহম্মদ সগীর (ইউসুফ-জুলেখা)।' },
  { id: 'fc-bn-15', subject: 'Bangla', topic: 'মুক্তিযুদ্ধ সাহিত্য', front: '৫টি বিখ্যাত মুক্তিযুদ্ধভিত্তিক গ্রন্থ ও লেখক?', back: 'রাইফেল রোটি আওরাত (আনোয়ার পাশা) | একাত্তরের দিনগুলি (জাহানারা ইমাম) | জাহান্নাম হইতে বিদায় (শওকত ওসমান) | হাঙর নদী গ্রেনেড (সেলিনা হোসেন) | পায়ের আওয়াজ পাওয়া যায় (সৈয়দ শামসুল হক)।' },

  // ==================== ENGLISH FLASHCARDS (10) ====================
  { id: 'fc-en-1', subject: 'English', topic: 'Subject-Verb Agreement', front: 'SVA Shortcuts: Along with vs Neither...nor vs The number of vs One of?', back: 'Along with/As well as → 1st Subject.\nEither...or / Neither...nor → Nearest Subject.\nThe number of / One of + Plural Noun → SINGULAR Verb! ("A number of" → Plural).' },
  { id: 'fc-en-2', subject: 'English', topic: 'Conditionals & Subjunctive', front: '3 Conditionals + Subjunctive (insist/suggest + that) + It is high time?', back: '1st: V1→will | 2nd: V2/were→would | 3rd: had+V3→would have+V3.\nSubjunctive (insist/demand + that) → ALWAYS Base Verb (V1)!\nIt is high time + Subj → Past Indefinite (V2).' },
  { id: 'fc-en-3', subject: 'English', topic: 'Correlatives & Gerund', front: 'No sooner vs Hardly/Scarcely, Lest, and Look forward to?', back: 'No sooner had...THAN | Hardly/Scarcely had...WHEN.\nLest → ALWAYS "should/might + V1" (no "not"!).\nLook forward to / With a view to / Used to → Verb+ing!' },
  { id: 'fc-en-4', subject: 'English', topic: 'Causative Verbs', front: 'Causative Formula: Make / Have / Get with Person vs Thing?', back: 'Make/Let/Have + Person + V1 ("had him fix").\nGet + Person + to V1 ("got him to fix").\nHave/Get + Thing + V3 ("got the server audited").' },
  { id: 'fc-en-5', subject: 'English', topic: 'Prepositions', front: 'Top 8 Preposition Traps (Senior, Prefer, Die, Acquitted, Abide, Adept)?', back: 'Senior/Junior/Prefer + TO (never than!) | Acquitted OF | Abide BY | Abstain FROM | Adept IN/AT | Devoid OF | Die OF (disease) / FROM (overwork) / FOR (country).' },
  { id: 'fc-en-6', subject: 'English', topic: 'Error Detection', front: 'Top 6 Redundancy & Uncountable Traps?', back: 'NO: return back, discuss about, comprise of, cope up with, repeat again.\nUncountable (NO plural -s): advice, information, equipment, furniture, news, luggage.' },
  { id: 'fc-en-7', subject: 'English', topic: 'Clauses & Voice', front: '3-Second Clause Test + Quasi-Passive Voice Rule?', back: 'Answers WHAT to verb = Noun Clause | Modifies Noun = Adjective Clause | When/Where/Why = Adverb Clause.\nQuasi-passive: "Honey tastes sweet" → "Honey is sweet when it is tasted."' },
  { id: 'fc-en-8', subject: 'English', topic: 'Phrasal Verbs & Idioms', front: 'Call off, Put off, Put up with, Look into, Burn midnight oil, White elephant?', back: 'Call off = cancel | Put off = postpone | Put up with = tolerate | Look into = investigate.\nBurn midnight oil = study late | White elephant = costly useless burden.' },
  { id: 'fc-en-9', subject: 'English', topic: 'Vocabulary', front: 'High-Yield Vocab: Pragmatic, Ephemeral, Mitigate, Frugal, Ubiquitous, Verbose?', back: 'Pragmatic = Practical | Ephemeral = Short-lived (↔Permanent) | Mitigate = Lessen (↔Aggravate) | Frugal = Economical (↔Extravagant) | Ubiquitous = Everywhere | Verbose = Wordy (↔Concise).' },
  { id: 'fc-en-10', subject: 'English', topic: 'Spelling & One-Word', front: 'Double-Letter Spellings + Panacea, Polyglot, Extempore?', back: 'Ac-co-mmo-da-tion (2C,2M) | Mi-lle-nnium (2L,2N) | Co-mmi-ttee (2M,2T,2E).\nPanacea = cure-all | Polyglot = knows many languages | Extempore = speech without prep.' },

  // ==================== MATH & ANALYTICAL FLASHCARDS (10) ====================
  { id: 'fc-mt-1', subject: 'Math', topic: 'Percentage', front: 'Successive % Formula + Price Up Consumption Cut Formula?', back: 'Successive % = x + y + (xy / 100).\nPrice up r% → Cut consumption by [r / (100 + r)] × 100% (e.g., +25% → cut 20%!).' },
  { id: 'fc-mt-2', subject: 'Math', topic: 'Profit & Loss', front: 'Same Selling Price with +x% profit & −x% loss + 2-Yr (CI − SI)?', back: 'Same SP (+x%, −x%) → ALWAYS LOSS = (x² / 100)%! (e.g., ±20% → 4% loss).\n2-Year (CI − SI) = P × (r / 100)².' },
  { id: 'fc-mt-3', subject: 'Math', topic: 'Time & Work', front: 'Together Work Formula, Chain Rule & Mixture Alligation?', back: 'Together = xy / (x + y) [or LCM method].\nChain Rule: M₁D₁H₁/W₁ = M₂D₂H₂/W₂.\nAlligation: Cheap : Dear = (Dear − Mean) : (Mean − Cheap).' },
  { id: 'fc-mt-4', subject: 'Math', topic: 'Speed & Boat', front: 'km/h ↔ m/s, Average Speed (same dist) & Boat-Stream?', back: 'km/h → m/s: ×(5/18) | Avg Speed = 2xy / (x + y).\nBoat speed b = (D + U)/2 | Stream speed s = (D − U)/2.' },
  { id: 'fc-mt-5', subject: 'Math', topic: 'Algebra', front: 'If x + 1/x = k (or x − 1/x = k) + Quadratic Roots Sum/Product?', back: 'x + 1/x = k → x² + 1/x² = k² − 2 | x³ + 1/x³ = k³ − 3k.\nax²+bx+c=0 → Sum = −b/a, Product = c/a.' },
  { id: 'fc-mt-6', subject: 'Math', topic: 'Series & Polygon', front: 'Sum of n Odd Numbers, Polygon Interior Angles & Diagonals?', back: 'Sum of first n odds = n² | First n naturals = n(n+1)/2.\nInterior Angles = (n−2)×180° | Diagonals = n(n−3)/2 | Handshakes = n(n−1)/2.' },
  { id: 'fc-mt-7', subject: 'Math', topic: 'Venn & Probability', front: 'Venn Total Formula & "At Least One" Probability Trick?', back: 'Total = A + B − Both + Neither.\nP(At least one) = 1 − P(None) (e.g., 3 coins at least 1 Head = 1 − 1/8 = 7/8!).' },
  { id: 'fc-mt-8', subject: 'Math', topic: 'Clock & Calendar', front: 'Clock Angle, Mirror Clock Time & Calendar Odd Days?', back: 'Angle = |30H − 5.5M|° | Mirror Time = 11:60 − Given Time.\nRight angle (90°) = 44 times/24h.\nOrdinary year = +1 odd day; Leap year = +2 odd days.' },
  { id: 'fc-mt-9', subject: 'Math', topic: 'Number System', front: 'Divisibility by 9 & 11 + Unit Digit Cycle Rule?', back: '÷9: sum of digits ÷9 | ÷11: |(odd sum) − (even sum)| = 0 or 11k.\nUnit Digit of a^n: divide power n by 4 → remainder gives cycle position (rem 0 → power 4).' },
  { id: 'fc-mt-10', subject: 'Math', topic: 'Geometry', front: 'Top 4 Pythagorean Triples + Circle Radius +x% Area Increase?', back: 'Triples: (3,4,5), (5,12,13), (8,15,17), (7,24,25).\nRadius +x% → Area increases by (2x + x²/100)% (e.g., +50% → +125%!).' },

  // ==================== GK FLASHCARDS (10) ====================
  { id: 'fc-gk-1', subject: 'GK', topic: 'Liberation War', front: '1952–1971 Milestone Years & 1971 5 Key Dates?', back: '52 (ভাষা) → 54 (যুক্তফ্রন্ট) → 66 (৬ দফা) → 69 (গণঅভ্যুত্থান) → 70 (নির্বাচন) → 71 (মুক্তিযুদ্ধ).\n1971: 7 Mar (Speech) | 26 Mar (Indep.) | 10 Apr (Mujibnagar formed) | 17 Apr (Oath) | 16 Dec (Victory).' },
  { id: 'fc-gk-2', subject: 'GK', topic: 'Liberation War', front: 'Sector 10, 1st & Youngest Bir Sreshtho, 1st Recognizing Country?', back: 'Sector 10 = Naval Commandos (no regular commander).\n1st Martyr Bir Sreshtho = Munshi Abdur Rouf | Youngest = Hamidur Rahman.\n1st Country to recognize BD = Bhutan (6 Dec 1971, India same day).' },
  { id: 'fc-gk-3', subject: 'GK', topic: 'Constitution', front: 'Constitution Effective Date, Structure & Top 6 Articles?', back: 'Adopted: 4 Nov 1972 | Effective: 16 Dec 1972 | 11 Parts, 153 Articles.\nArt 7 (Supremacy) | 27 (Equality) | 39 (Free Speech) | 70 (Floor crossing) | 118 (EC) | 137 (BPSC).' },
  { id: 'fc-gk-4', subject: 'GK', topic: 'Petrobangla Special', front: 'Petrobangla Est. Date, HQ, Ministry & Total Subsidiaries?', back: 'Est: 26 March 1972 | HQ: Petrocenter, 3 Kawran Bazar, Dhaka.\nMinistry: Ministry of Power, Energy & Mineral Resources.\nTotal Subsidiary Companies: 13.' },
  { id: 'fc-gk-5', subject: 'GK', topic: 'Petrobangla Special', front: 'Petrobangla Key Subsidiaries by Role (Exploration, Transmission, Mining, LNG)?', back: 'Exploration: BAPEX | Production: BGFCL & SGFL | Transmission: GTCL | CNG/LNG: RPGCL | Coal: BCMCL (Barapukuria) | Granite: MGMCL (Maddhapara) | Distribution (6): Titas, Bakhrabad, Jalalabad, Karnaphuli, Pashchimanchal, Sundarban (Khulna!).' },
  { id: 'fc-gk-6', subject: 'GK', topic: 'Petrobangla Special', front: '1st Gas Field, Largest Reserve, Highest Producer, LNG & Gas Chemistry?', back: '1st: Haripur (Sylhet, 1955) | Largest Reserve: Titas | Highest Producer: Bibiyana | Bhola: Shahbazpur/Ilisha | LNG FSRU: Moheshkhali.\nNatural Gas = Methane (CH₄) | LPG = Propane + Butane.' },
  { id: 'fc-gk-7', subject: 'GK', topic: 'KUET Special', front: 'KUET Evolution Years, Location & CSE Faculty?', back: '1967 (Khulna Engg College) → 1986 (BIT Khulna) → 1 Sept 2003 (KUET).\nLocation: Fulbarigate, Khulna | CSE belongs to Faculty of EEE.' },
  { id: 'fc-gk-8', subject: 'GK', topic: 'Bangladesh Affairs', front: 'Padma Bridge, Karnaphuli Tunnel, Rooppur Nuclear & River Confluences?', back: 'Padma Bridge: 6.15 km | Karnaphuli Tunnel: 3.32 km (Chattogram) | Rooppur Nuclear: Ishwardi, Pabna (2400 MW).\nPadma+Jamuna = Goalundo | Padma+Meghna = Chandpur.' },
  { id: 'fc-gk-9', subject: 'GK', topic: 'International', front: 'International HQs: Geneva, Vienna, Washington, The Hague, Dhaka, Manila?', back: 'Geneva: WHO, WTO, ILO, UNHCR | Vienna: OPEC, IAEA | Washington: IMF, World Bank | The Hague: ICJ | Dhaka: BIMSTEC! | Kathmandu: SAARC | Manila: ADB.' },
  { id: 'fc-gk-10', subject: 'GK', topic: 'ICT GK', front: 'BD Submarine Cables, Bangabandhu-1 Slot, Helplines & Optical Fiber Physics?', back: 'SEA-ME-WE 4 (Cox\'s Bazar) & SEA-ME-WE 5 (Kuakata) | Bangabandhu-1: 119.1°E (11 May 2018).\nHelplines: 999 (Emergency), 333 (Info) | Optical Fiber: Total Internal Reflection (TIR).' }
];
