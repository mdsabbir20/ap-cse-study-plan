// ============================================================================
// CSE EASY LEARN (সহজে বুঝো) — ZERO-JARGON STEP-BY-STEP VISUAL LESSONS
// Real-life analogies + 3-step tiny examples + 1-line exam shortcuts + trap alerts
// Covers all 14 core CSE chapters for Assistant Programmer (Petrobangla & KUET)
// ============================================================================

const CSE_EASY_LEARN = [
  {
    id: 'ez-c-pointers',
    chapter: 'C Programming',
    icon: '👉',
    level: 'Must Know #1',
    title: 'C Pointers (* ও &) — ১ মিনিটে পরিষ্কার ধারণা',
    plain: 'সাধারণ variable-এ মান (value) থাকে। আর Pointer variable-এ থাকে অন্য variable-এর মেমোরি ঠিকানা (address)।',
    analogy: '🏠 ধরো তোমার বাসায় টাকা আছে (x = 50)। আর একটা কাগজে তোমার বাসার ঠিকানা লেখা আছে (p = &x)। কাগজটা হলো Pointer! ঠিকানায় গিয়ে বাসার ভেতর থেকে টাকা বের করে আনাই হলো *p (dereference)।',
    steps:
`int x = 50;        // x-এর মান 50 (ধরো ঠিকানা 1000)
int *p = &x;       // &x = ঠিকানা (1000), তাই p = 1000
printf("%d", *p);  // *p = 1000 ঠিকানার ভেতরের মান = 50!
*p = 90;           // এখন x-এর মানও বদলে 90 হয়ে যাবে!`,
    shortcut: '& = ঠিকানা দাও (Address of) | * = ঠিকানার ভেতরের মান দাও (Value at) | ++x = আগে বাড়াও পরে বসাও | x++ = আগে বসাও পরে বাড়াও।',
    trap: 'sizeof(p) সবসময় 4 byte (32-bit) বা 8 byte (64-bit) — সেটা int* হোক বা char* হোক!'
  },
  {
    id: 'ez-c-memory',
    chapter: 'C Programming',
    icon: '🧱',
    level: 'High Yield',
    title: 'Storage Classes (auto/static/extern) ও Dynamic Memory (malloc/calloc)',
    plain: 'ভেরিয়েবল কোথায় থাকবে, কতক্ষণ বাঁচবে — এটাই Storage Class। আর রানটাইমে Heap থেকে মেমোরি নেওয়াই Dynamic Memory (<stdlib.h>)।',
    analogy: '🏠 auto = হোটেলের ১ রাতের রুম (ফাংশন শেষ তো শেষ)। register = CPU পকেটে দ্রুত রাখা (তাই & ঠিকানা নেওয়া যায় না)। static = স্থায়ী ভাড়াটিয়া (মান মনে রাখে!)। extern = পাশের বাসার (অন্য ফাইলের) ভেরিয়েবল ধার করা।',
    steps:
`1) Storage Classes (এক নজরে):
• auto     → Stack  | Default: Garbage | ফাংশন শেষ হলে মুছে যায়
• register → CPU    | Default: Garbage | '&x' ব্যবহার করা যায় না!
• static   → Data   | Default: 0       | ১ বার initialize হয়, মান ধরে রাখে
• extern   → Global | Default: 0       | অন্য ফাইলের variable ডিক্লেয়ার করে

2) Dynamic Memory (Heap):
• malloc(n)       → n বাইট দেয় (ভেতরে Garbage থাকে)
• calloc(k, size) → k*size বাইট দেয় + সব 0 করে দেয়
• realloc(p, new) → সাইজ বাড়ায়/কমায় (p==NULL হলে malloc-এর মতো)
• free(p); p=NULL → মেমোরি ফেরত দেয়`,
    shortcut: 'static local = মান ধরে রাখে (1, 2, 3...) | static global = শুধু নিজের ফাইলেই প্রাইভেট | calloc = Clean (0) করে দেয়।',
    trap: 'free(p) করার পর p = NULL না করলে Dangling Pointer হয়; আর free() করার আগেই pointer হারিয়ে ফেললে Memory Leak হয়!'
  },
  {
    id: 'ez-c-struct-union',
    chapter: 'C Programming',
    icon: '📦',
    level: 'Must Know #1',
    title: 'Struct Padding, Alignment বনাম Union — ১ মিনিটে সাইজ হিসাব',
    plain: 'CPU দ্রুত পড়ার জন্য Struct-এর মাঝে ফাঁকা জায়গা (Padding) রাখে। আর Union-এ সব মেম্বার একই জায়গা (Offset 0) শেয়ার করে!',
    analogy: '🏠 Struct = হোটেলের ৩টা আলাদা রুম (সবাই একসাথে থাকতে পারে)। Union = ১টাই বড় রুম (একসময়ে শুধু ১ জনই থাকতে পারবে — নতুন জন ঢুকলে আগের জনের মান মুছে যায়!)।',
    steps:
`❌ খারাপ অর্ডার: struct Bad { char a; int b; char c; };
Offset: [ a ][pad][pad][pad][   b (4B)   ][ c ][pad][pad][pad] = 12 Bytes!
        0    1   2   3      4..7          8    9  10  11

✅ ভালো অর্ডার (বড় → ছোট): struct Good { int b; char a; char c; };
Offset: [   b (4B)   ][ a ][ c ][pad][pad] = 8 Bytes! (৪ বাইট বাঁচলো!)
        0..3           4    5    6   7

🔁 Union: union U { char arr[9]; int x; };
সবচেয়ে বড় মেম্বার = 9B, সবচেয়ে বড় alignment = 4B (int)
9 কে 4-এর গুণিতক করলে → sizeof(U) = 12 Bytes!`,
    shortcut: 'নিয়ম ১: প্রতিটা মেম্বার নিজের সাইজের গুণিতক অ্যাড্রেসে বসবে। নিয়ম ২: মোট সাইজ সবচেয়ে বড় টাইপের গুণিতক হবে (Tail Padding)।',
    trap: '{char, int, char}-এর সাইজ 1+4+1 = 6 বা 9 নয়, Tail Padding সহ ১২ বাইট! বড় থেকে ছোট (double→int→short→char) সাজালে Padding কমে।'
  },
  {
    id: 'ez-dsa-complexity',
    chapter: 'DSA',
    icon: '⏱️',
    level: 'Must Know #1',
    title: 'Time Complexity (Big-O) — দেখে চেনার জাদু ট্রিক',
    plain: 'ডেটা (n) বাড়লে কোড চলতে কত গুণ বেশি সময় নেবে — তার সহজ মাপকাঠি হলো Big-O।',
    analogy: '🏠 O(1) = বইয়ের সূচিপত্র ছাড়াই সোজা ৫০ নং পাতা খোলা। O(log n) = ডিকশনারি মাঝখান থেকে অর্ধেক করে খোঁজা। O(n) = ১ থেকে শেষ পাতা পর্যন্ত পড়া। O(n²) = ক্লাসের প্রতিজনকে সবার সাথে হাত মেলানো।',
    steps:
`• 1টা লাইন / array[i]          → O(1)      (সবচেয়ে দ্রুত)
• প্রতি ধাপে n অর্ধেক (n = n/2) → O(log n)  (Binary Search)
• 1টা লুপ (0 থেকে n)           → O(n)      (Linear Search)
• লুপের ভেতর অর্ধেক লুপ        → O(n log n)(Merge / Heap Sort)
• লুপের ভেতর লুপ (nested)       → O(n²)     (Bubble / Insertion)`,
    shortcut: 'দ্রুত থেকে ধীর ক্রম: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)।',
    trap: 'Quick Sort গড়ে O(n log n), কিন্তু আগে থেকেই sorted array হলে Worst Case = O(n²)! Merge Sort সবসময় O(n log n)।'
  },
  {
    id: 'ez-dsa-stack-queue',
    chapter: 'DSA',
    icon: '🥞',
    level: 'Easy Marks',
    title: 'Stack, Queue, Linked List ও Tree Traversal',
    plain: 'ডেটা কীভাবে সাজিয়ে রাখলে দ্রুত ঢোকানো (insert) ও বের করা (delete) যায় — এটাই Data Structure।',
    analogy: '🏠 Stack = বিয়েবাড়ির প্লেটের স্তূপ (শেষে যেটা রাখবে, আগে সেটাই তুলবে — LIFO)। Queue = ব্যাংকের লাইন (আগে যে দাঁড়াবে, আগে সেই সার্ভিস পাবে — FIFO)।',
    steps:
`Tree Traversal মনে রাখার ১ সেকেন্ডের ট্রিক (Root কোথায়?):
• Pre-order  → Root আগে   (Root → Left → Right)
• In-order   → Root মাঝে  (Left → Root → Right) [BST-তে Sorted দেয়!]
• Post-order → Root শেষে  (Left → Right → Root)`,
    shortcut: 'Recursion / Function Call / Undo = Stack | BFS / Printer / CPU Queue = Queue | DFS = Stack।',
    trap: 'BST-এর Inorder Traversal সবসময় ছোট থেকে বড় (Ascending Sorted) মান দেয় — এটা পরীক্ষায় ১০০% কমন!'
  },
  {
    id: 'ez-dsa-graph',
    chapter: 'DSA',
    icon: '🕸️',
    level: 'High Yield',
    title: 'BFS, DFS, Dijkstra ও MST (Prim / Kruskal)',
    plain: 'শহর আর রাস্তার মতো নেটওয়ার্ককে Graph বলে। সবচেয়ে কম খরচে বা কম ধাপে যাওয়ার নিয়মই Graph Algorithm।',
    analogy: '🏠 BFS = পানিতে ঢিল ফেললে ঢেউ যেমন চারপাশে লেভেল বাই লেভেল ছড়ায়। DFS = গোলকধাঁধায় একটা রাস্তা শেষ পর্যন্ত গিয়ে ফেরত আসা। MST = সব শহরে কম খরচে বিদ্যুৎ লাইন টানা (কোনো লুপ ছাড়া)।',
    steps:
`• Unweighted Shortest Path  → BFS (Queue ব্যবহার করে)
• Weighted (+ve) Shortest   → Dijkstra (Priority Queue / Min-Heap)
• Negative Edge থাকলে       → Bellman-Ford (Dijkstra ফেল করে!)
• Minimum Spanning Tree     → Prim / Kruskal (n নোডে n−1 টা edge)`,
    shortcut: 'Build-Heap = O(n) | Heap Sort = O(n log n) ও O(1) extra space | Planar Graph: V − E + F = 2।',
    trap: 'Dijkstra অ্যালগরিদম Negative Weight Edge-এ কাজ করে না — তখন Bellman-Ford ব্যবহার করতে হয়!'
  },
  {
    id: 'ez-dbms-norm',
    chapter: 'DBMS',
    icon: '🗂️',
    level: 'Must Know #1',
    title: 'Database Normalization (1NF → 2NF → 3NF → BCNF)',
    plain: 'একই তথ্য বারবার লিখে ডেটাবেস ভারী ও ভুলভ্রান্তি হওয়া (Redundancy/Anomaly) ঠেকাতে বড় টেবিল ভেঙে ছোট ক্লিন টেবিল বানানোই Normalization।',
    analogy: '🏠 ধরো প্রতিটা অর্ডার রসিদে কাস্টমারের নাম, ফোন, ঠিকানা বারবার লিখছো। ঠিকানা বদলালে ১০০টা রসিদ কাটতে হবে! সমাধান: Customer আলাদা খাতায় রাখো, অর্ডার খাতায় শুধু Customer_ID লেখো!',
    steps:
`• 1NF: প্রতি ঘরে মাত্র ১টা মান (No comma-separated list!)
• 2NF: 1NF + আংশিক নির্ভরতা নেই (Composite Key-এর অর্ধেক দিয়ে অন্য কলাম বের করা যাবে না)
• 3NF: 2NF + ঘুরপথে নির্ভরতা নেই (Non-key → Non-key নিষিদ্ধ! যেমন: Roll → Dept → HOD)
• BCNF: প্রতিটি তীরের বাম পাশ (LHS) অবশ্যই Superkey হতে হবে।`,
    shortcut: '1NF = Atomic | 2NF = No Partial Dep | 3NF = No Transitive Dep | BCNF = Every LHS is Superkey।',
    trap: 'Primary Key কখনো NULL হতে পারে না ও Duplicate হতে পারে না। Unique Key-তে NULL থাকতে পারে।'
  },
  {
    id: 'ez-dbms-sql',
    chapter: 'DBMS & SQL',
    icon: '🔍',
    level: 'Must Know #1',
    title: 'SQL Queries, JOIN ও 2nd Highest Salary (সহজ ট্রিক)',
    plain: 'ডেটাবেস থেকে ডেটা খুঁজে আনা (SELECT), গ্রুপ করা (GROUP BY) ও দুই টেবিল জোড়া লাগানো (JOIN)-ই হলো SQL।',
    analogy: '🏠 WHERE = ক্লাসে ঢোকার আগেই ফিল্টার (ব্যক্তিগত শর্ত)। GROUP BY = ডিপার্টমেন্ট অনুযায়ী দল বানানো। HAVING = দল বানানোর পর ফিল্টার (দলের গড়/মোট শর্ত)।',
    steps:
`-- SQL লেখার ও কাজ করার অর্ডার:
FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT

-- ২য় সর্বোচ্চ বেতন (সবচেয়ে সহজ SQL):
SELECT MAX(salary) FROM emp
WHERE salary < (SELECT MAX(salary) FROM emp);`,
    shortcut: 'WHERE = row ফিল্টার (SUM/COUNT দেওয়া যাবে না) | HAVING = group ফিল্টার (SUM/AVG/COUNT দেওয়া যায়)।',
    trap: 'COUNT(*) সব row গোনে (NULL সহ), কিন্তু COUNT(col) NULL বাদ দেয়! আর NULL = NULL কখনো TRUE হয় না — IS NULL লিখতে হয়!'
  },
  {
    id: 'ez-dbms-acid',
    chapter: 'DBMS',
    icon: '🏦',
    level: 'High Yield',
    title: 'ACID Properties — বিকাশ/ব্যাংক ট্রান্সফার দিয়ে বোঝো',
    plain: 'ব্যাংক থেকে টাকা পাঠানোর সময় যেন মাঝপথে কারেন্ট চলে গেলেও টাকা হারিয়ে না যায় — সেই গ্যারান্টিই হলো ACID।',
    analogy: '🏠 তুমি বন্ধুকে ৫০০ টাকা পাঠালে: তোমার থেকে ৫০০ কাটা + বন্ধুর অ্যাকাউন্টে ৫০০ যোগ। দুটোই একসাথে হতে হবে, নইলে কোনোটাও হবে না!',
    steps:
`• A (Atomicity)   = All or Nothing (হয় পুরোটাই হবে, নইলে কিছুই না)
• C (Consistency) = মোট টাকা আগে ও পরে সমান থাকবে (নিয়ম ভাঙবে না)
• I (Isolation)   = ২ জন একসাথে টাকা তুললেও একে অপরকে ঝামেলা করবে না
• D (Durability)  = একবার Success হলে কারেন্ট গেলেও ডেটা মুছবে না`,
    shortcut: 'A = All/Nothing | C = Valid State | I = No Interference | D = Permanent after Commit।',
    trap: 'DELETE = Rollback করা যায় (DML), TRUNCATE = সব row একবারে মুছে দেয়, Rollback করা যায় না (DDL), DROP = পুরো টেবিলই গায়েব (DDL)!'
  },
  {
    id: 'ez-os-cpu',
    chapter: 'Operating Systems',
    icon: '⚙️',
    level: 'Must Know #1',
    title: 'Process vs Thread ও CPU Scheduling (FCFS, SJF, RR)',
    plain: 'চালু থাকা প্রোগ্রামকে Process বলে। আর একটা Process-এর ভেতর ছোট ছোট কর্মীকে Thread বলে। কোন কাজ আগে CPU পাবে তা ঠিক করে Scheduling।',
    analogy: '🏠 Process = একটি রেস্টুরেন্ট (নিজস্ব রান্নাঘর/মেমোরি আছে)। Thread = ওই রেস্টুরেন্টের ওয়েটাররা (তারা একই রান্নাঘর/মেমোরি শেয়ার করে, তাই দ্রুত কাজ করে!)।',
    steps:
`• Turnaround Time (TAT) = Completion Time (CT) − Arrival Time (AT)
• Waiting Time (WT)     = TAT − Burst Time (BT)
• FCFS = আগে আসলে আগে পাবে (Convoy Effect হয়!)
• SJF  = সবচেয়ে ছোট কাজ আগে (গড় Waiting Time সর্বনিম্ন!)
• Round Robin = সবাই সমান সময় (Time Quantum q) পালা করে পায়`,
    shortcut: 'Thread শেয়ার করে: Code, Data, Heap, Files | শেয়ার করে না: নিজের Stack ও Registers।',
    trap: 'এক প্রোগ্রামে n বার fork() কল করলে মোট প্রসেস = 2ⁿ এবং নতুন Child প্রসেস = 2ⁿ − 1।'
  },
  {
    id: 'ez-os-deadlock',
    chapter: 'Operating Systems',
    icon: '🚦',
    level: 'High Yield',
    title: 'Deadlock (৪ শর্ত) ও Page Replacement (FIFO/LRU)',
    plain: 'দুই প্রসেস একে অপরের দখল করা জিনিসের জন্য অনন্তকাল অপেক্ষা করে আটকে থাকাই Deadlock।',
    analogy: '🏠 সরু এক-লেনের ব্রিজে দুই দিক থেকে দুইটা গাড়ি মুখোমুখি এসে দাঁড়ালো — কেউ পিছু হটবে না, কেউ এগোতেও পারবে না! এটাই Deadlock।',
    steps:
`Deadlock হওয়ার ৪ শর্ত (১টা ভাঙলেই Deadlock হবে না):
1. Mutual Exclusion (১ জনই ব্যবহার করতে পারবে)
2. Hold & Wait (একটা ধরে রেখে আরেকটার জন্য অপেক্ষা)
3. No Preemption (জোর করে কেড়ে নেওয়া যাবে না)
4. Circular Wait (চক্রাকারে অপেক্ষা: P1→P2→P1)`,
    shortcut: 'Deadlock ছাড়া মিনিমাম রিসোর্স = P(M − 1) + 1 | Belady\'s Anomaly শুধু FIFO-তে হয় (LRU/Optimal-এ হয় না)!',
    trap: 'Banker\'s Algorithm = Deadlock Avoidance (Prevent নয়!)। Paging-এ Internal Fragmentation হয়, External হয় না।'
  },
  {
    id: 'ez-net-subnet',
    chapter: 'Computer Networks',
    icon: '🌐',
    level: 'Must Know #1',
    title: 'IPv4 Subnetting — ৩ ধাপে যেকোনো অঙ্ক সমাধান!',
    plain: 'একটি বড় নেটওয়ার্ককে ছোট ছোট নিরাপদ সাব-নেটওয়ার্কে ভাগ করাই Subnetting।',
    analogy: '🏠 একটা ৩২ তলার বিল্ডিংয়ে প্রথম p তলা = নেটওয়ার্কের নাম, আর বাকি (32 − p) তলা = হোস্ট (কম্পিউটার) রাখার রুম! প্রথম রুম (Network ID) ও শেষ রুম (Broadcast) বাদে বাকিগুলোতে কম্পিউটার বসে।',
    steps:
`উদাহরণ: 192.168.10.0/26 এর জন্য:
ধাপ ১ (Host বিট): 32 − 26 = 6 বিট
ধাপ ২ (ব্যবহারযোগ্য Host): 2⁶ − 2 = 64 − 2 = 62টি
ধাপ ৩ (Block Size): 2⁶ = 64 ⇒ নেটওয়ার্কগুলো শুরু হবে: .0, .64, .128, .192
• ১ম Subnet: Net=.0 | Usable=.1–.62 | Broadcast=.63`,
    shortcut: '/25=128 | /26=64 | /27=32 | /28=16 | /29=8 | /30=4 (মনে রাখো: প্রতি +1 বিটে ব্লক অর্ধেক হয়!)।',
    trap: 'Private IP রেঞ্জ (ইন্টারনেটে রাউট হয় না): 10.x.x.x | 172.16–31.x.x | 192.168.x.x। Loopback = 127.0.0.1।'
  },
  {
    id: 'ez-net-osi',
    chapter: 'Computer Networks',
    icon: '📡',
    level: 'Easy Marks',
    title: 'OSI 7 Layers, TCP vs UDP ও Top Port Numbers',
    plain: 'এক কম্পিউটার থেকে আরেক কম্পিউটারে ডেটা যাওয়ার ৭টি ধাপ হলো OSI Model।',
    analogy: '🏠 মনে রাখার বাংলা ছড়া (নিচ থেকে উপরে L1→L7): "পাখি ডালে নেচে টুপ করে সাদা পাতা আনলো" = Physical, Data Link, Network, Transport, Session, Presentation, Application!',
    steps:
`• L1 Physical   → Bits    (Hub, Repeater)
• L2 Data Link  → Frame   (Switch, Bridge — MAC Address)
• L3 Network    → Packet  (Router — IP Address)
• L4 Transport  → Segment (TCP/UDP — Port Number)
• TCP = ফোন কল (নির্ভরযোগ্য, 3-Way Handshake: SYN → SYN-ACK → ACK)
• UDP = চিঠি ছুড়ে দেওয়া (খুব দ্রুত, ভিডিও/গেম/DNS-এ চলে)`,
    shortcut: 'Top Ports: FTP 20/21 • SSH 22 • Telnet 23 • SMTP 25 • DNS 53 • HTTP 80 • HTTPS 443 • MySQL 3306।',
    trap: 'ARP = IP থেকে MAC বের করে | DNS = ডোমেইন নাম থেকে IP বের করে | DHCP = অটোমেটিক IP দেয়।'
  },
  {
    id: 'ez-dld-gates',
    chapter: 'DLD',
    icon: '🔌',
    level: 'Easy Marks',
    title: 'Logic Gates, 2\'s Complement ও Flip-Flop',
    plain: 'কম্পিউটারের ভেতরে সব কাজ হয় 0 (OFF) আর 1 (ON) দিয়ে। Logic Gate হলো সেই 0-1 এর সুইচ।',
    analogy: '🏠 AND গেট = সিরিজ সুইচ (সবগুলো ON হলেই লাইট জ্বলবে)। OR গেট = প্যারালাল সুইচ (যেকোনো ১টা ON হলেই জ্বলবে)। XOR = দুটো ভিন্ন হলে 1, একই হলে 0!',
    steps:
`• Universal Gates: NAND ও NOR (এগুলো দিয়ে সব গেট বানানো যায়!)
• 2's Complement (নেগেটিভ সংখ্যা বানানো):
  ডান দিক থেকে ১ম '1' পর্যন্ত যা আছে তাই রাখো, বাকি বামের সব বিট উল্টে দাও!
  যেমন: 010100 → ডানের 100 ঠিক থাকবে, বামের 010 উল্টে 101 ⇒ 101100!`,
    shortcut: 'XOR বানাতে লাগে: 4টি NAND বা 5টি NOR | Full Adder = 2 Half Adder + 1 OR | n-bit Ripple Counter = 2ⁿ states।',
    trap: 'De Morgan\'s Law: (A + B)\' = A\' · B\' এবং (A · B)\' = A\' + B\' ("লাইন ভাঙো, চিহ্ন বদলাও!")।'
  },
  {
    id: 'ez-coa-pipe',
    chapter: 'COA',
    icon: '🖥️',
    level: 'High Yield',
    title: 'Cache Memory, Pipelining ও RISC vs CISC',
    plain: 'CPU অনেক দ্রুত, কিন্তু RAM ধীর — তাই মাঝে ছোট অতি-দ্রুত মেমোরি থাকে যার নাম Cache। আর একসাথে অনেক কাজ লাইন ধরে করাই Pipelining।',
    analogy: '🏠 Cache = পড়ার টেবিলের ওপর রাখা নোটবুক (আলমারি/RAM থেকে বারবার আনতে হয় না)। Pipelining = লন্ড্রিতে ১ম কাপড় শুকানোর সময়ই ২য় কাপড় ধোয়া শুরু করা!',
    steps:
`• Speed ক্রম: Register > L1 Cache > L2 Cache > RAM > SSD > HDD
• Cache AMAT (গড় সময়) = Tc + (1 − h) × Tm   [h = Hit rate]
• k-stage Pipeline-এ n টি নির্দেশের সময় = (k + n − 1) cycles
• যেমন: 5-stage pipeline-এ 10টি নির্দেশ = 5 + 10 − 1 = 14 cycles!`,
    shortcut: 'RISC = সহজ ও ফিক্সড-সাইজ নির্দেশ, বেশি Register, পাইপলাইনিং সহজ | CISC = জটিল ও ভিন্ন সাইজের নির্দেশ।',
    trap: 'Temporal Locality = একই ডেটা আবার লাগবে (লুপ) | Spatial Locality = পাশের ডেটা লাগবে (Array)।'
  },
  {
    id: 'ez-oop-core',
    chapter: 'OOP',
    icon: '🧩',
    level: 'Easy Marks',
    title: 'OOP-এর ৪ স্তম্ভ (Encapsulation, Inheritance, Polymorphism, Abstraction)',
    plain: 'বাস্তব জগতের বস্তুর মতো কোড সাজানোর নিয়মই Object-Oriented Programming (OOP)।',
    analogy: '🏠 Class = বাড়ির নকশা (Blueprint)। Object = আসল বাড়ি। ১টা নকশা দিয়ে ১০০টা বাড়ি বানানো যায়!',
    steps:
`• Encapsulation = ক্যাপসুলের ভেতর ওষুধ লুকানো (private ডেটা + public getter/setter)
• Abstraction   = গাড়ির স্টিয়ারিং দেখানো, ইঞ্জিনের জটিলতা লুকানো (Interface/Abstract class)
• Inheritance   = বাবার সম্পত্তি ছেলের পাওয়া (Code reuse: extends)
• Polymorphism  = একই নামের ভিন্ন আচরণ:
  - Overloading (Compile-time): একই ক্লাসে, ভিন্ন parameter
  - Overriding  (Run-time): Child ক্লাসে, একই signature!`,
    shortcut: 'Overloading = Compile-time (Static) | Overriding = Run-time (Dynamic) — পরীক্ষায় সবচেয়ে বেশি আসে!',
    trap: 'Java-তে Multiple Inheritance ক্লাস দিয়ে করা যায় না (Diamond Problem), কিন্তু Interface দিয়ে করা যায়!'
  },
  {
    id: 'ez-se-testing',
    chapter: 'Software Engg',
    icon: '🛠️',
    level: 'Easy Marks',
    title: 'SDLC (Waterfall vs Agile), Cohesion/Coupling ও Testing',
    plain: 'সফটওয়্যার বানানোর ধাপগুলোকে SDLC বলে। আর সফটওয়্যার ভালো কি না তা যাচাই করাই Testing।',
    analogy: '🏠 ভালো ডিজাইন = High Cohesion (নিজের টিমের ভেতর মিল বেশি) + Low Coupling (অন্য টিমের ওপর নির্ভরতা কম)!',
    steps:
`• Waterfall = ধাপে ধাপে (Requirement বদলানো কঠিন)
• Agile/Scrum = ২–৪ সপ্তাহের ছোট Sprint (Requirement বদলানো সহজ)
• Black-Box Testing = ভেতরের কোড না দেখে শুধু Input/Output চেক
• White-Box Testing = ভেতরের কোড/লজিক/লাইন দেখে চেক
• Regression Testing = নতুন কোড যোগ করার পর পুরোনো ফিচার ভাঙলো কি না চেক!`,
    shortcut: 'Good Software Design = HIGH Cohesion + LOW Coupling (সবসময় মনে রাখো!)।',
    trap: 'Verification = "আমরা কি ঠিকভাবে বানাচ্ছি?" (Review/Static) | Validation = "আমরা কি সঠিক জিনিসটা বানাচ্ছি?" (Testing/Dynamic)।'
  },
  {
    id: 'ez-sec-crypto',
    chapter: 'Cyber Security',
    icon: '🔐',
    level: 'High Yield',
    title: 'Symmetric vs Asymmetric, Hashing, Digital Signature ও SQLi',
    plain: 'হ্যাকারের হাত থেকে ডেটা লুকানো (Encryption) এবং আসল প্রেরক চেনার (Signature) প্রযুক্তিই Cyber Security।',
    analogy: '🏠 Symmetric (AES) = একই চাবি দিয়ে তালা মারা ও খোলা। Asymmetric (RSA) = তালা (Public Key) সবাইকে দেওয়া, কিন্তু চাবি (Private Key) শুধু তোমার কাছে!',
    steps:
`• Confidentiality (গোপনীয়তা): Receiver-এর Public Key দিয়ে encrypt
• Digital Signature (সত্যতা): Sender-এর PRIVATE Key দিয়ে hash encrypt → Receiver Sender-এর PUBLIC Key দিয়ে verify করে!
• Hashing (SHA-256): একমুখী (One-way) — কখনো ডিক্রিপ্ট করা যায় না!
• SQL Injection (' OR 1=1 --) ঠেকানোর সেরা উপায় = Prepared Statements / Parameterized Queries`,
    shortcut: 'Symmetric = AES/DES (দ্রুত) | Asymmetric = RSA/ECC (নিরাপদ চাবি আদান-প্রদান) | Hash = SHA-256 (একমুখী)।',
    trap: 'HTTP 401 = লগইন করা নেই (Unauthorized/Unauthenticated) | HTTP 403 = লগইন আছে কিন্তু পারমিশন নেই (Forbidden)!'
  },
  {
    id: 'ez-web-api',
    chapter: 'Web & Cloud',
    icon: '☁️',
    level: 'Easy Marks',
    title: 'HTTP Methods, Status Codes, REST vs SOAP ও Cookie vs JWT',
    plain: 'ব্রাউজার আর সার্ভার কীভাবে কথা বলে — তার নিয়ম হলো HTTP ও REST API।',
    analogy: '🏠 REST API = রেস্টুরেন্টের ওয়েটার। তুমি অর্ডার (Request) দাও, ওয়েটার রান্নাঘর (Server) থেকে খাবার (JSON Response) এনে দেয়!',
    steps:
`• GET = ডেটা আনা (Read) | POST = নতুন তৈরি (Create) | PUT = পুরো আপডেট | PATCH = আংশিক আপডেট | DELETE = মুছে ফেলা
• Status Codes: 200 OK • 201 Created • 301 Redirect • 400 Bad Request • 401 Unauthorized • 403 Forbidden • 404 Not Found • 500 Server Error
• Idempotent Methods (বারবার চালালেও একই ফল): GET, PUT, DELETE (POST নয়!)`,
    shortcut: 'REST = হালকা JSON, Stateless, দ্রুত | SOAP = ভারী XML | JWT = Stateless Token (Header.Payload.Signature)।',
    trap: 'Session সার্ভারের মেমোরিতে থাকে, Cookie ব্রাউজারে থাকে, আর JWT (JSON Web Token) সম্পূর্ণ Stateless!'
  }
];

