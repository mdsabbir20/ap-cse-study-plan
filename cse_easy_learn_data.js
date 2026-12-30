// ============================================================================
// CSE EASY LEARN (সহজে বুঝো) — ZERO-JARGON VISUAL STEP-BY-STEP LESSONS
// Inline SVG Diagrams + Real-life Bangla Analogies + Step-by-step Examples + Shortcuts
// Covers all 14 core CSE chapters across the 30-Day Roadmap (Petrobangla & KUET)
// ============================================================================

const CSE_EASY_LEARN = [
  {
    id: 'ez-c-pointers',
    chapter: 'C Pointers',
    altChapters: ['C Programming'],
    icon: '👉',
    level: 'Must Know #1',
    title: 'C Pointers (* ও &) — ১ মিনিটে পরিষ্কার ধারণা',
    plain: 'সাধারণ variable-এ মান (value) থাকে। আর Pointer variable-এ থাকে অন্য variable-এর মেমোরি ঠিকানা (address)।',
    analogy: '🏠 ধরো তোমার বাসায় টাকা আছে (x = 50)। আর একটা কাগজে তোমার বাসার ঠিকানা লেখা আছে (p = &x)। কাগজটা হলো Pointer! ঠিকানায় গিয়ে বাসার ভেতর থেকে টাকা বের করে আনাই হলো *p (dereference)।',
    diagram: `<svg viewBox="0 0 540 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="C Pointer Memory Diagram">
      <rect x="12" y="24" width="150" height="82" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
      <text x="87" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#312e81">Pointer: int *p</text>
      <rect x="34" y="56" width="106" height="32" rx="6" fill="#4f46e5"/>
      <text x="87" y="77" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">1000 (&amp;x)</text>
      <text x="87" y="120" text-anchor="middle" font-size="11" fill="#64748b">ঠিকানা: 2040</text>
      <line x1="164" y1="72" x2="346" y2="72" stroke="#10b981" stroke-width="3" stroke-dasharray="6,4"/>
      <polygon points="346,65 362,72 346,79" fill="#10b981"/>
      <text x="260" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">*p = ঠিকানার ভেতরের মান</text>
      <rect x="366" y="24" width="160" height="82" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
      <text x="446" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#065f46">Variable: int x</text>
      <rect x="394" y="56" width="104" height="32" rx="6" fill="#10b981"/>
      <text x="446" y="77" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">50</text>
      <text x="446" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">ঠিকানা (&amp;x): 1000</text>
    </svg>`,
    steps:
`ধাপ ১: int x = 50;        // x-এর মান 50 (ধরো ঠিকানা 1000)
ধাপ ২: int *p = &x;       // &x = ঠিকানা (1000), তাই p = 1000
ধাপ ৩: printf("%d", *p);  // *p = 1000 ঠিকানার ভেতরের মান = 50!
ধাপ ৪: *p = 90;           // এখন x-এর মানও বদলে 90 হয়ে যাবে!`,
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
    diagram: `<svg viewBox="0 0 540 145" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="C Memory Segments Diagram">
      <rect x="10" y="16" width="122" height="112" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="71" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">Stack</text>
      <text x="71" y="60" text-anchor="middle" font-size="11" fill="#78350f">auto (local)</text>
      <text x="71" y="79" text-anchor="middle" font-size="11" fill="#78350f">Default: Garbage</text>
      <text x="71" y="98" text-anchor="middle" font-size="10" fill="#b45309">ফাংশন শেষ → মুছে যায়</text>

      <rect x="142" y="16" width="126" height="112" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <text x="205" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">Heap (Dynamic)</text>
      <text x="205" y="60" text-anchor="middle" font-size="11" fill="#1e3a8a">malloc / calloc</text>
      <text x="205" y="79" text-anchor="middle" font-size="11" fill="#1e3a8a">realloc / free()</text>
      <text x="205" y="98" text-anchor="middle" font-size="10" fill="#1d4ed8">free না করলে Leak!</text>

      <rect x="278" y="16" width="126" height="112" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="341" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">Data / BSS</text>
      <text x="341" y="60" text-anchor="middle" font-size="11" fill="#14532d">static &amp; extern</text>
      <text x="341" y="79" text-anchor="middle" font-size="11" fill="#14532d">Default: 0 (Zero)</text>
      <text x="341" y="98" text-anchor="middle" font-size="10" fill="#15803d">পুরো প্রোগ্রাম বাঁচে</text>

      <rect x="414" y="16" width="116" height="112" rx="9" fill="#f3e8ff" stroke="#9333ea" stroke-width="2"/>
      <text x="472" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#6b21a8">CPU Register</text>
      <text x="472" y="60" text-anchor="middle" font-size="11" fill="#581c87">register int i</text>
      <text x="472" y="79" text-anchor="middle" font-size="11" fill="#581c87">সবচেয়ে দ্রুত</text>
      <text x="472" y="98" text-anchor="middle" font-size="10" fill="#7e22ce">&amp;i নেওয়া যায় না!</text>
    </svg>`,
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
    diagram: `<svg viewBox="0 0 540 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Struct Padding vs Union Memory Layout">
      <text x="10" y="20" font-size="12" font-weight="700" fill="#dc2626">❌ Bad Struct { char a; int b; char c; } = 12 Bytes (6B নষ্ট!)</text>
      <rect x="10" y="28" width="42" height="30" rx="4" fill="#3b82f6"/><text x="31" y="47" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">a(0)</text>
      <rect x="54" y="28" width="126" height="30" rx="4" fill="#fee2e2" stroke="#ef4444" stroke-dasharray="3,2"/><text x="117" y="47" text-anchor="middle" font-size="11" fill="#b91c1c">pad (1..3)</text>
      <rect x="182" y="28" width="168" height="30" rx="4" fill="#10b981"/><text x="266" y="47" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">int b (4..7)</text>
      <rect x="352" y="28" width="42" height="30" rx="4" fill="#3b82f6"/><text x="373" y="47" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">c(8)</text>
      <rect x="396" y="28" width="126" height="30" rx="4" fill="#fee2e2" stroke="#ef4444" stroke-dasharray="3,2"/><text x="459" y="47" text-anchor="middle" font-size="11" fill="#b91c1c">tail pad (9..11)</text>

      <text x="10" y="84" font-size="12" font-weight="700" fill="#059669">✅ Good Struct { int b; char a; char c; } = 8 Bytes (৪ বাইট বাঁচলো!)</text>
      <rect x="10" y="92" width="168" height="30" rx="4" fill="#10b981"/><text x="94" y="111" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">int b (0..3)</text>
      <rect x="180" y="92" width="42" height="30" rx="4" fill="#3b82f6"/><text x="201" y="111" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">a(4)</text>
      <rect x="224" y="92" width="42" height="30" rx="4" fill="#3b82f6"/><text x="245" y="111" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">c(5)</text>
      <rect x="268" y="92" width="84" height="30" rx="4" fill="#fef3c7" stroke="#d97706" stroke-dasharray="3,2"/><text x="310" y="111" text-anchor="middle" font-size="11" fill="#92400e">pad (6..7)</text>

      <text x="10" y="148" font-size="12" font-weight="700" fill="#7c3aed">🔁 Union { int i; double d; char c; } → সবাই একই Offset 0 শেয়ার করে = 8 Bytes!</text>
    </svg>`,
    steps:
`নিয়ম ১: প্রতিটা মেম্বার নিজের সাইজের গুণিতক অ্যাড্রেসে বসবে (int → 0,4,8; double → 0,8,16)।
নিয়ম ২: মোট সাইজ সবচেয়ে বড় মেম্বারের সাইজ দিয়ে ভাগ যেতে হবে (Tail Padding)।

উদাহরণ (Union): union U { char arr[9]; int x; };
• সবচেয়ে বড় মেম্বার = arr[9] (9B), সবচেয়ে বড় alignment = int (4B)
• 9 কে 4-এর গুণিতক করলে → sizeof(U) = 12 Bytes!`,
    shortcut: 'বড় থেকে ছোট সাজাও (double → int → short → char) = সবচেয়ে কম Padding! Union = বড় মেম্বার রাউন্ড-আপ।',
    trap: '{char, int, char}-এর সাইজ 1+4+1 = 6 বা 9 নয়, Tail Padding সহ ১২ বাইট!'
  },
  {
    id: 'ez-dsa-complexity',
    chapter: 'DSA',
    icon: '⏱️',
    level: 'Must Know #1',
    title: 'Time Complexity (Big-O) — দেখে চেনার জাদু ট্রিক',
    plain: 'ডেটা (n) বাড়লে কোড চলতে কত গুণ বেশি সময় নেবে — তার সহজ মাপকাঠি হলো Big-O।',
    analogy: '🏠 O(1) = বইয়ের সূচিপত্র ছাড়াই সোজা ৫০ নং পাতা খোলা। O(log n) = ডিকশনারি মাঝখান থেকে অর্ধেক করে খোঁজা। O(n) = ১ থেকে শেষ পাতা পর্যন্ত পড়া। O(n²) = ক্লাসের প্রতিজনকে সবার সাথে হাত মেলানো।',
    diagram: `<svg viewBox="0 0 540 135" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Big-O Speed Comparison">
      <text x="12" y="22" font-size="12" font-weight="700" fill="#1e293b">দ্রুততম (সেরা) ─────────────────────────► ধীরতম (খারাপ)</text>
      <rect x="12" y="34" width="76" height="44" rx="8" fill="#10b981"/><text x="50" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">O(1)</text><text x="50" y="70" text-anchor="middle" font-size="9" fill="#ecfdf5">Array[i]</text>
      <rect x="98" y="34" width="84" height="44" rx="8" fill="#22c55e"/><text x="140" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">O(log n)</text><text x="140" y="70" text-anchor="middle" font-size="9" fill="#f0fdf4">Binary Search</text>
      <rect x="192" y="34" width="76" height="44" rx="8" fill="#eab308"/><text x="230" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">O(n)</text><text x="230" y="70" text-anchor="middle" font-size="9" fill="#fefce8">1 Loop</text>
      <rect x="278" y="34" width="90" height="44" rx="8" fill="#f97316"/><text x="323" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">O(n log n)</text><text x="323" y="70" text-anchor="middle" font-size="9" fill="#fff7ed">Merge Sort</text>
      <rect x="378" y="34" width="74" height="44" rx="8" fill="#ef4444"/><text x="415" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">O(n²)</text><text x="415" y="70" text-anchor="middle" font-size="9" fill="#fef2f2">2 Loops</text>
      <rect x="462" y="34" width="66" height="44" rx="8" fill="#991b1b"/><text x="495" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">O(2ⁿ)</text><text x="495" y="70" text-anchor="middle" font-size="9" fill="#fef2f2">Rec Fib</text>
      <text x="12" y="106" font-size="11" fill="#475569">⚡ Master Theorem: T(n) = aT(n/b) + f(n) → তুলনা করো f(n) বনাম n^(log_b a)</text>
      <text x="12" y="124" font-size="11" fill="#059669">উদাহরণ: Merge Sort T(n) = 2T(n/2) + n → সমান (Case 2) → Θ(n log n)</text>
    </svg>`,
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
    diagram: `<svg viewBox="0 0 540 135" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stack Queue and BST Diagram">
      <rect x="10" y="14" width="140" height="108" rx="9" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
      <text x="80" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#312e81">Stack (LIFO)</text>
      <rect x="35" y="42" width="90" height="20" rx="4" fill="#4f46e5"/><text x="80" y="56" text-anchor="middle" font-size="10" fill="#fff">TOP: 30 (আগে বের)</text>
      <rect x="35" y="66" width="90" height="20" rx="4" fill="#818cf8"/><text x="80" y="80" text-anchor="middle" font-size="10" fill="#fff">20</text>
      <rect x="35" y="90" width="90" height="20" rx="4" fill="#a5b4fc"/><text x="80" y="104" text-anchor="middle" font-size="10" fill="#1e1b4b">10</text>

      <rect x="166" y="14" width="166" height="108" rx="9" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
      <text x="249" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">Queue (FIFO)</text>
      <rect x="180" y="54" width="42" height="30" rx="5" fill="#10b981"/><text x="201" y="73" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">10</text>
      <rect x="228" y="54" width="42" height="30" rx="5" fill="#34d399"/><text x="249" y="73" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">20</text>
      <rect x="276" y="54" width="42" height="30" rx="5" fill="#6ee7b7"/><text x="297" y="73" text-anchor="middle" font-size="11" fill="#065f46" font-weight="700">30</text>
      <text x="201" y="104" text-anchor="middle" font-size="10" fill="#059669">← Front (বের)</text>
      <text x="297" y="104" text-anchor="middle" font-size="10" fill="#059669">Rear (ঢোকে) ←</text>

      <rect x="348" y="14" width="182" height="108" rx="9" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>
      <text x="439" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="#854d0e">BST (Inorder = Sorted!)</text>
      <circle cx="439" cy="54" r="14" fill="#eab308"/><text x="439" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">20</text>
      <line x1="428" y1="64" x2="398" y2="86" stroke="#a16207" stroke-width="2"/>
      <line x1="450" y1="64" x2="480" y2="86" stroke="#a16207" stroke-width="2"/>
      <circle cx="394" cy="96" r="14" fill="#f59e0b"/><text x="394" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">10</text>
      <circle cx="484" cy="96" r="14" fill="#f59e0b"/><text x="484" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">30</text>
    </svg>`,
    steps:
`Tree Traversal মনে রাখার ১ সেকেন্ডের ট্রিক (Root কোথায়?):
• Pre-order  → Root আগে   (20 → 10 → 30)
• In-order   → Root মাঝে  (10 → 20 → 30) [BST-তে Sorted দেয়!]
• Post-order → Root শেষে  (10 → 30 → 20)`,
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
    diagram: `<svg viewBox="0 0 540 135" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="BFS vs DFS and Shortest Path Graph">
      <line x1="90" y1="30" x2="45" y2="75" stroke="#64748b" stroke-width="2.5"/>
      <line x1="90" y1="30" x2="135" y2="75" stroke="#64748b" stroke-width="2.5"/>
      <line x1="45" y1="75" x2="25" y2="115" stroke="#64748b" stroke-width="2.5"/>
      <line x1="45" y1="75" x2="72" y2="115" stroke="#64748b" stroke-width="2.5"/>
      <line x1="135" y1="75" x2="155" y2="115" stroke="#64748b" stroke-width="2.5"/>
      <circle cx="90" cy="30" r="15" fill="#2563eb"/><text x="90" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">A</text>
      <circle cx="45" cy="75" r="15" fill="#10b981"/><text x="45" y="79" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">B</text>
      <circle cx="135" cy="75" r="15" fill="#10b981"/><text x="135" y="79" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">C</text>
      <circle cx="25" cy="115" r="14" fill="#f59e0b"/><text x="25" y="119" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">D</text>
      <circle cx="72" cy="115" r="14" fill="#f59e0b"/><text x="72" y="119" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">E</text>
      <circle cx="155" cy="115" r="14" fill="#f59e0b"/><text x="155" y="119" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">F</text>

      <rect x="195" y="14" width="335" height="34" rx="7" fill="#dbeafe" stroke="#2563eb"/>
      <text x="207" y="35" font-size="11" font-weight="700" fill="#1e40af">BFS (Queue • লেভেল বাই লেভেল): A → B → C → D → E → F</text>
      <rect x="195" y="54" width="335" height="34" rx="7" fill="#dcfce7" stroke="#16a34a"/>
      <text x="207" y="75" font-size="11" font-weight="700" fill="#166534">DFS (Stack • গভীরে যাও): A → B → D → E → C → F</text>
      <rect x="195" y="94" width="335" height="32" rx="7" fill="#fef3c7" stroke="#d97706"/>
      <text x="207" y="114" font-size="11" font-weight="700" fill="#92400e">MST (Prim/Kruskal): ৬টি নোডে ঠিক (6−1) = ৫টি Edge!</text>
    </svg>`,
    steps:
`• Unweighted Shortest Path  → BFS (Queue ব্যবহার করে)
• Weighted (+ve) Shortest   → Dijkstra (Priority Queue / Min-Heap)
• Negative Edge থাকলে       → Bellman-Ford (Dijkstra ফেল করে!)
• Minimum Spanning Tree     → Prim / Kruskal (n নোডে n−1 টা edge)

📝 উদাহরণ (Kruskal MST):
Edges (ওজনসহ): (A-B: 1), (B-C: 2), (A-C: 5), (C-D: 3)
ধাপ ১: সবচেয়ে ছোট Edge (A-B: 1) নাও
ধাপ ২: পরের ছোট (B-C: 2) নাও
ধাপ ৩: (C-D: 3) নাও → ৪টি নোডই যুক্ত! (A-C: 5 নিলে সাইকেল হবে, বাদ!)
মোট MST ওজন = 1 + 2 + 3 = 6!`,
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
    diagram: `<svg viewBox="0 0 540 105" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Normalization Pipeline">
      <rect x="8" y="20" width="112" height="66" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <text x="64" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">1NF</text>
      <text x="64" y="60" text-anchor="middle" font-size="10" fill="#1e3a8a">১ ঘরে ১ মান</text>
      <text x="64" y="75" text-anchor="middle" font-size="9" fill="#3b82f6">(Atomic)</text>
      <text x="131" y="57" text-anchor="middle" font-size="16" font-weight="700" fill="#64748b">→</text>

      <rect x="144" y="20" width="116" height="66" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
      <text x="202" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#3730a3">2NF</text>
      <text x="202" y="60" text-anchor="middle" font-size="10" fill="#312e81">No Partial Dep</text>
      <text x="202" y="75" text-anchor="middle" font-size="9" fill="#4f46e5">(পুরো Key লাগবে)</text>
      <text x="271" y="57" text-anchor="middle" font-size="16" font-weight="700" fill="#64748b">→</text>

      <rect x="284" y="20" width="116" height="66" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="342" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">3NF</text>
      <text x="342" y="60" text-anchor="middle" font-size="10" fill="#14532d">No Transitive</text>
      <text x="342" y="75" text-anchor="middle" font-size="9" fill="#16a34a">(A→B→C নিষিদ্ধ)</text>
      <text x="411" y="57" text-anchor="middle" font-size="16" font-weight="700" fill="#64748b">→</text>

      <rect x="424" y="20" width="108" height="66" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="478" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">BCNF</text>
      <text x="478" y="60" text-anchor="middle" font-size="10" fill="#78350f">সব বাম পাশ</text>
      <text x="478" y="75" text-anchor="middle" font-size="9" fill="#b45309">(Superkey)</text>
    </svg>`,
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
    diagram: `<svg viewBox="0 0 540 95" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SQL Execution Order">
      <text x="10" y="20" font-size="12" font-weight="700" fill="#1e293b">SQL ভেতরে যে অর্ডারে কাজ করে (পরীক্ষায় ১০০% আসে!):</text>
      <rect x="8" y="34" width="66" height="36" rx="7" fill="#3b82f6"/><text x="41" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">1. FROM</text>
      <rect x="82" y="34" width="72" height="36" rx="7" fill="#6366f1"/><text x="118" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">2. WHERE</text>
      <rect x="162" y="34" width="84" height="36" rx="7" fill="#8b5cf6"/><text x="204" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">3. GROUP BY</text>
      <rect x="254" y="34" width="78" height="36" rx="7" fill="#ec4899"/><text x="293" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">4. HAVING</text>
      <rect x="340" y="34" width="76" height="36" rx="7" fill="#10b981"/><text x="378" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">5. SELECT</text>
      <rect x="424" y="34" width="108" height="36" rx="7" fill="#f59e0b"/><text x="478" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">6. ORDER/LIMIT</text>
    </svg>`,
    steps:
`-- ২য় সর্বোচ্চ বেতন (সবচেয়ে সহজ SQL):
SELECT MAX(salary) FROM emp
WHERE salary < (SELECT MAX(salary) FROM emp);

-- ডিপার্টমেন্ট অনুযায়ী গড় বেতন > 50000:
SELECT dept, AVG(salary) FROM emp
GROUP BY dept HAVING AVG(salary) > 50000;`,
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
    diagram: `<svg viewBox="0 0 540 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ACID Bank Transfer Diagram">
      <rect x="12" y="14" width="130" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <text x="77" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">তুমি (A): 1000৳</text>
      <text x="77" y="50" text-anchor="middle" font-size="10" fill="#dc2626">- 500৳ → 500৳</text>
      <line x1="146" y1="36" x2="386" y2="36" stroke="#10b981" stroke-width="3"/>
      <polygon points="386,30 398,36 386,42" fill="#10b981"/>
      <text x="270" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">Transaction: 500৳ ট্রান্সফার (মোট = 1500৳ স্থির)</text>
      <rect x="402" y="14" width="126" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="465" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">বন্ধু (B): 500৳</text>
      <text x="465" y="50" text-anchor="middle" font-size="10" fill="#059669">+ 500৳ → 1000৳</text>

      <rect x="12" y="74" width="122" height="44" rx="7" fill="#fef3c7" stroke="#d97706"/>
      <text x="73" y="93" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">A: Atomicity</text>
      <text x="73" y="109" text-anchor="middle" font-size="9.5" fill="#78350f">সব হবে, নইলে Rollback</text>
      <rect x="144" y="74" width="122" height="44" rx="7" fill="#e0e7ff" stroke="#4f46e5"/>
      <text x="205" y="93" text-anchor="middle" font-size="11" font-weight="700" fill="#3730a3">C: Consistency</text>
      <text x="205" y="109" text-anchor="middle" font-size="9.5" fill="#312e81">আগে ও পরে মোট 1500৳</text>
      <rect x="276" y="74" width="122" height="44" rx="7" fill="#f3e8ff" stroke="#9333ea"/>
      <text x="337" y="93" text-anchor="middle" font-size="11" font-weight="700" fill="#6b21a8">I: Isolation</text>
      <text x="337" y="109" text-anchor="middle" font-size="9.5" fill="#581c87">অন্যরা মাঝপথে দেখবে না</text>
      <rect x="408" y="74" width="120" height="44" rx="7" fill="#dcfce7" stroke="#16a34a"/>
      <text x="468" y="93" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">D: Durability</text>
      <text x="468" y="109" text-anchor="middle" font-size="9.5" fill="#14532d">Commit হলে স্থায়ী সেভ</text>
    </svg>`,
    steps:
`📝 উদাহরণ (ধাপ বাই ধাপ):
ধাপ ১: A থেকে 500৳ কাটা হলো (A = 500৳)
ধাপ ২: হঠাৎ সার্ভার ক্র্যাশ! B-তে টাকা যোগ হলো না!
→ Atomicity-র কারণে Rollback হবে: A আবার 1000৳ ফেরত পাবে!
ধাপ ৩: দুটোই সফল হয়ে COMMIT হলে → Durability নিশ্চিত করবে ডেটা ডিস্কে স্থায়ী সেভ হয়েছে।`,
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
    diagram: `<svg viewBox="0 0 540 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CPU Scheduling Gantt Chart">
      <text x="10" y="20" font-size="12" font-weight="700" fill="#1e293b">Gantt Chart উদাহরণ (SJF: P2=2ms, P1=4ms, P3=6ms):</text>
      <rect x="10" y="34" width="90" height="36" fill="#10b981" stroke="#fff" stroke-width="2"/><text x="55" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">P2 (2)</text>
      <rect x="100" y="34" width="170" height="36" fill="#3b82f6" stroke="#fff" stroke-width="2"/><text x="185" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">P1 (4)</text>
      <rect x="270" y="34" width="250" height="36" fill="#8b5cf6" stroke="#fff" stroke-width="2"/><text x="395" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">P3 (6)</text>
      <text x="10" y="88" font-size="11" font-weight="700" fill="#475569">0</text>
      <text x="96" y="88" font-size="11" font-weight="700" fill="#475569">2</text>
      <text x="266" y="88" font-size="11" font-weight="700" fill="#475569">6</text>
      <text x="508" y="88" font-size="11" font-weight="700" fill="#475569">12</text>
      <text x="10" y="110" font-size="11" fill="#059669">Waiting Time: P2=0, P1=2, P3=6 → Avg WT = (0+2+6)/3 = 2.67 ms!</text>
    </svg>`,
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
    diagram: `<svg viewBox="0 0 540 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Deadlock Circular Wait">
      <circle cx="130" cy="60" r="28" fill="#3b82f6"/><text x="130" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">P1</text>
      <circle cx="410" cy="60" r="28" fill="#8b5cf6"/><text x="410" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">P2</text>
      <rect x="235" y="10" width="70" height="30" rx="6" fill="#f59e0b"/><text x="270" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">Printer</text>
      <rect x="235" y="80" width="70" height="30" rx="6" fill="#10b981"/><text x="270" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">Scanner</text>
      <line x1="158" y1="48" x2="233" y2="28" stroke="#ef4444" stroke-width="2.5"/><text x="190" y="26" font-size="10" fill="#dc2626" font-weight="700">চায় →</text>
      <line x1="305" y1="28" x2="382" y2="48" stroke="#16a34a" stroke-width="2.5"/><text x="348" y="26" font-size="10" fill="#15803d" font-weight="700">ধরে আছে</text>
      <line x1="382" y1="72" x2="305" y2="92" stroke="#ef4444" stroke-width="2.5"/><text x="348" y="104" font-size="10" fill="#dc2626" font-weight="700">← চায়</text>
      <line x1="233" y1="92" x2="158" y2="72" stroke="#16a34a" stroke-width="2.5"/><text x="180" y="104" font-size="10" fill="#15803d" font-weight="700">ধরে আছে</text>
    </svg>`,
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
    diagram: `<svg viewBox="0 0 540 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IPv4 /26 Subnetting Diagram">
      <text x="10" y="20" font-size="12" font-weight="700" fill="#1e293b">192.168.10.0/26 → ৩২ বিটের ভাগ (Network: 26 bit | Host: 6 bit):</text>
      <rect x="10" y="30" width="360" height="32" rx="6" fill="#2563eb"/><text x="190" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">Network Bits = 26</text>
      <rect x="374" y="30" width="154" height="32" rx="6" fill="#10b981"/><text x="451" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">Host = 6 (2⁶ = 64)</text>
      <rect x="10" y="76" width="124" height="32" rx="6" fill="#dbeafe" stroke="#2563eb"/><text x="72" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">.0 – .63 (Net 1)</text>
      <rect x="142" y="76" width="124" height="32" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="204" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">.64 – .127 (Net 2)</text>
      <rect x="274" y="76" width="124" height="32" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="336" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">.128 – .191 (Net 3)</text>
      <rect x="406" y="76" width="122" height="32" rx="6" fill="#f3e8ff" stroke="#9333ea"/><text x="467" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#6b21a8">.192 – .255 (Net 4)</text>
    </svg>`,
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
    diagram: `<svg viewBox="0 0 540 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OSI 7 Layers and TCP 3-Way Handshake">
      <rect x="8" y="8" width="250" height="20" rx="4" fill="#6366f1"/><text x="133" y="22" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">L7 Application (HTTP, DNS, SMTP)</text>
      <rect x="8" y="30" width="250" height="20" rx="4" fill="#8b5cf6"/><text x="133" y="44" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">L6 Presentation (SSL/TLS, Encrypt)</text>
      <rect x="8" y="52" width="250" height="20" rx="4" fill="#a855f7"/><text x="133" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">L5 Session (Login Session)</text>
      <rect x="8" y="74" width="250" height="20" rx="4" fill="#ec4899"/><text x="133" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">L4 Transport → Segment (TCP/UDP)</text>
      <rect x="8" y="96" width="250" height="20" rx="4" fill="#f59e0b"/><text x="133" y="110" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">L3 Network → Packet (Router, IP)</text>
      <rect x="8" y="118" width="250" height="20" rx="4" fill="#10b981"/><text x="133" y="132" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">L2 Data Link → Frame (Switch, MAC)</text>
      <rect x="8" y="140" width="250" height="20" rx="4" fill="#3b82f6"/><text x="133" y="154" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">L1 Physical → Bits (Hub, Cable)</text>

      <rect x="274" y="10" width="256" height="148" rx="9" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="402" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">TCP 3-Way Handshake</text>
      <rect x="288" y="42" width="60" height="24" rx="5" fill="#2563eb"/><text x="318" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">Client</text>
      <rect x="456" y="42" width="60" height="24" rx="5" fill="#10b981"/><text x="486" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">Server</text>
      <line x1="350" y1="80" x2="452" y2="80" stroke="#2563eb" stroke-width="2"/><text x="401" y="75" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">1. SYN →</text>
      <line x1="452" y1="108" x2="350" y2="108" stroke="#10b981" stroke-width="2"/><text x="401" y="103" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">← 2. SYN-ACK</text>
      <line x1="350" y1="136" x2="452" y2="136" stroke="#7c3aed" stroke-width="2"/><text x="401" y="131" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">3. ACK → (Connected!)</text>
    </svg>`,
    steps:
`📝 উদাহরণ (পরীক্ষার প্রশ্ন):
প্রশ্ন: Switch কোন লেয়ারে কাজ করে এবং কোন অ্যাড্রেস দেখে?
উত্তর: L2 (Data Link Layer) → MAC Address দেখে Frame পাঠায়!
প্রশ্ন: Router কোন লেয়ারে? → L3 (Network Layer) → IP Address দেখে Packet পাঠায়!
• TCP = ফোন কল (নির্ভরযোগ্য, ক্রম ঠিক থাকে) | UDP = দ্রুত (ভিডিও/গেম/DNS)`,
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
    diagram: `<svg viewBox="0 0 540 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Logic Gates and 2s Complement Trick">
      <rect x="10" y="10" width="122" height="50" rx="8" fill="#dbeafe" stroke="#2563eb"/>
      <text x="71" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">AND (A·B)</text>
      <text x="71" y="48" text-anchor="middle" font-size="10" fill="#1e3a8a">দুটোই 1 হলে → 1</text>
      <rect x="142" y="10" width="122" height="50" rx="8" fill="#dcfce7" stroke="#16a34a"/>
      <text x="203" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">OR (A+B)</text>
      <text x="203" y="48" text-anchor="middle" font-size="10" fill="#14532d">যেকোনো 1 হলে → 1</text>
      <rect x="274" y="10" width="122" height="50" rx="8" fill="#fef3c7" stroke="#d97706"/>
      <text x="335" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">XOR (A⊕B)</text>
      <text x="335" y="48" text-anchor="middle" font-size="10" fill="#78350f">ভিন্ন হলে 1, সমান 0</text>
      <rect x="406" y="10" width="124" height="50" rx="8" fill="#f3e8ff" stroke="#9333ea"/>
      <text x="468" y="30" text-anchor="middle" font-size="11.5" font-weight="700" fill="#6b21a8">Universal Gates</text>
      <text x="468" y="48" text-anchor="middle" font-size="10" fill="#581c87">NAND এবং NOR!</text>

      <rect x="10" y="72" width="520" height="48" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="22" y="92" font-size="11.5" font-weight="700" fill="#0f172a">⚡ 2's Complement ১-সেকেন্ড শর্টকাট (উদাহরণ: 010100):</text>
      <text x="22" y="110" font-size="11" fill="#dc2626" font-weight="700">বামের 010 উল্টে → 101</text>
      <text x="175" y="110" font-size="11" fill="#059669" font-weight="700">| ডানের ১ম '1' পর্যন্ত (100) অপরিবর্তিত → উত্তর: 101100!</text>
    </svg>`,
    steps:
`📝 উদাহরণ (De Morgan ও 2's Complement):
1) (-6) কে 4-bit 2's Complement-এ লেখো:
   • +6 = 0110
   • ডানের ১ম '1' (10) রেখে বামের 01 উল্টে দাও → 1010 = -6!
2) K-Map: ২টি, ৪টি বা ৮টি পাশাপাশি '1' মিলে গ্রুপ হয় (2ⁿ আকারে)।`,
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
    diagram: `<svg viewBox="0 0 540 135" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Memory Hierarchy and 5-Stage Pipeline">
      <text x="12" y="20" font-size="11.5" font-weight="700" fill="#1e293b">মেমোরি স্পিড ক্রম (দ্রুততম → ধীরতম):</text>
      <rect x="10" y="28" width="94" height="32" rx="6" fill="#10b981"/><text x="57" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">Register</text>
      <rect x="114" y="28" width="94" height="32" rx="6" fill="#22c55e"/><text x="161" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">L1/L2 Cache</text>
      <rect x="218" y="28" width="94" height="32" rx="6" fill="#3b82f6"/><text x="265" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">RAM</text>
      <rect x="322" y="28" width="94" height="32" rx="6" fill="#f59e0b"/><text x="369" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">SSD</text>
      <rect x="426" y="28" width="104" height="32" rx="6" fill="#ef4444"/><text x="478" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">HDD (সবচেয়ে বড়)</text>

      <text x="12" y="84" font-size="11.5" font-weight="700" fill="#1e293b">5-Stage Pipeline (IF → ID → EX → MEM → WB):</text>
      <rect x="10" y="92" width="70" height="28" rx="5" fill="#6366f1"/><text x="45" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">I1: IF</text>
      <rect x="84" y="92" width="70" height="28" rx="5" fill="#8b5cf6"/><text x="119" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">I1:ID | I2:IF</text>
      <rect x="158" y="92" width="84" height="28" rx="5" fill="#ec4899"/><text x="200" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">I1:EX | I2:ID</text>
      <rect x="246" y="92" width="284" height="28" rx="5" fill="#dcfce7" stroke="#16a34a"/>
      <text x="388" y="110" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">মোট সময় = (k + n − 1) = (5 + 10 − 1) = 14 cycles!</text>
    </svg>`,
    steps:
`📝 উদাহরণ (Cache AMAT অঙ্ক):
ধরো Cache Hit Rate h = 90% (0.9), Cache সময় Tc = 2ns, RAM সময় Tm = 20ns।
• সূত্র: AMAT = Tc + (1 − h) × Tm
• হিসাব: 2 + (1 − 0.9) × 20 = 2 + 0.1 × 20 = 2 + 2 = 4 ns!`,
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
    diagram: `<svg viewBox="0 0 540 125" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OOP 4 Pillars Diagram">
      <rect x="10" y="12" width="122" height="100" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <text x="71" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">Encapsulation</text>
      <text x="71" y="56" text-anchor="middle" font-size="10" fill="#1e3a8a">💊 ক্যাপসুল</text>
      <text x="71" y="76" text-anchor="middle" font-size="9.5" fill="#1e3a8a">private data +</text>
      <text x="71" y="92" text-anchor="middle" font-size="9.5" fill="#1e3a8a">getter/setter</text>

      <rect x="142" y="12" width="122" height="100" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="203" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">Inheritance</text>
      <text x="203" y="56" text-anchor="middle" font-size="10" fill="#14532d">🌳 Parent → Child</text>
      <text x="203" y="76" text-anchor="middle" font-size="9.5" fill="#14532d">extends দিয়ে</text>
      <text x="203" y="92" text-anchor="middle" font-size="9.5" fill="#14532d">Code Reuse</text>

      <rect x="274" y="12" width="124" height="100" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="336" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">Polymorphism</text>
      <text x="336" y="56" text-anchor="middle" font-size="10" fill="#78350f">🎭 এক নাম বহু রূপ</text>
      <text x="336" y="76" text-anchor="middle" font-size="9.5" fill="#78350f">Overload (Compile)</text>
      <text x="336" y="92" text-anchor="middle" font-size="9.5" fill="#78350f">Override (Run)</text>

      <rect x="408" y="12" width="122" height="100" rx="9" fill="#f3e8ff" stroke="#9333ea" stroke-width="2"/>
      <text x="469" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#6b21a8">Abstraction</text>
      <text x="469" y="56" text-anchor="middle" font-size="10" fill="#581c87">🚗 স্টিয়ারিং দেখানো</text>
      <text x="469" y="76" text-anchor="middle" font-size="9.5" fill="#581c87">ভেতরের জটিলতা</text>
      <text x="469" y="92" text-anchor="middle" font-size="9.5" fill="#581c87">লুকানো (Interface)</text>
    </svg>`,
    steps:
`📝 কোড উদাহরণ (Overloading বনাম Overriding):
// Overloading (একই ক্লাসে, ভিন্ন Parameter → Compile-time):
int add(int a, int b) { return a + b; }
int add(int a, int b, int c) { return a + b + c; }

// Overriding (Child ক্লাসে, একই Signature → Run-time):
class Dog extends Animal { void sound() { print("Bark"); } }`,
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
    diagram: `<svg viewBox="0 0 540 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Good Software Design and Testing Pyramid">
      <rect x="10" y="14" width="252" height="92" rx="9" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
      <text x="136" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">✅ সেরা ডিজাইন সূত্র</text>
      <rect x="24" y="48" width="106" height="44" rx="6" fill="#10b981"/><text x="77" y="67" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">HIGH Cohesion</text><text x="77" y="83" text-anchor="middle" font-size="9" fill="#ecfdf5">নিজের ভেতর একতা</text>
      <rect x="142" y="48" width="106" height="44" rx="6" fill="#2563eb"/><text x="195" y="67" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">LOW Coupling</text><text x="195" y="83" text-anchor="middle" font-size="9" fill="#dbeafe">অন্যের ওপর কম নির্ভর</text>

      <rect x="278" y="14" width="252" height="92" rx="9" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
      <text x="404" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="#312e81">🧪 Testing ধরন</text>
      <text x="292" y="58" font-size="10.5" font-weight="700" fill="#1e293b">• Black-Box: কোড না দেখে Input/Output</text>
      <text x="292" y="76" font-size="10.5" font-weight="700" fill="#1e293b">• White-Box: কোডের ভেতরের লজিক চেক</text>
      <text x="292" y="94" font-size="10.5" font-weight="700" fill="#4f46e5">• Regression: নতুন ফিচারে পুরনো ভাঙলো?</text>
    </svg>`,
    steps:
`📝 উদাহরণ (পরীক্ষার কমন প্রশ্ন):
• Requirement বারবার বদলালে কোন মডেল ভালো? → Agile / Scrum (২-৪ সপ্তাহের Sprint)!
• Requirement একদম স্থির থাকলে? → Waterfall Model!
• Unit Testing → Integration Testing → System Testing → Acceptance (UAT) Testing।`,
    shortcut: 'Good Software Design = HIGH Cohesion + LOW Coupling (সবসময় মনে রাখো!)।',
    trap: 'Verification = "আমরা কি ঠিকভাবে বানাচ্ছি?" (Review/Static) | Validation = "আমরা কি সঠিক জিনিসটা বানাচ্ছি?" (Testing/Dynamic)।'
  },
  {
    id: 'ez-toc-chomsky',
    chapter: 'TOC',
    icon: '🤖',
    level: 'High Yield',
    title: 'Chomsky Hierarchy, DFA/NFA, PDA ও Turing Machine',
    plain: 'কোন মেশিন কত কঠিন ভাষা (Language) বুঝতে পারে — তার ৪টি ধাপই হলো Chomsky Hierarchy।',
    analogy: '🏠 DFA = সাধারণ ভেন্ডিং মেশিন (কোনো মেমোরি নেই)। PDA = প্লেট রাখার Stack-সহ মেশিন (ব্র্যাকেট গুনতে পারে!)। Turing Machine = অসীম মেমোরি-সহ সুপার কম্পিউটার!',
    diagram: `<svg viewBox="0 0 540 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chomsky Hierarchy">
      <rect x="8" y="12" width="524" height="86" rx="12" fill="#fee2e2" stroke="#ef4444" stroke-width="2"/>
      <text x="455" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">Type 0: RE (TM)</text>
      <rect x="20" y="22" width="365" height="66" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="325" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Type 1: CSG (LBA)</text>
      <rect x="32" y="32" width="235" height="46" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <text x="206" y="59" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">Type 2: CFG (PDA)</text>
      <rect x="44" y="40" width="112" height="30" rx="6" fill="#10b981"/>
      <text x="100" y="59" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">Type 3: Regular</text>
    </svg>`,
    steps:
`• Type 3 (Regular) → Finite Automata (DFA / NFA) → উদাহরণ: a*b*
• Type 2 (Context-Free / CFG) → Pushdown Automata (PDA) → উদাহরণ: aⁿbⁿ
• Type 1 (Context-Sensitive) → Linear Bounded Automata (LBA) → উদাহরণ: aⁿbⁿcⁿ
• Type 0 (Recursively Enumerable) → Turing Machine (TM)`,
    shortcut: 'DFA ও NFA-এর ক্ষমতা সমান! কিন্তু n-state NFA → সর্বোচ্চ 2ⁿ states DFA হতে পারে।',
    trap: 'Halting Problem (প্রোগ্রাম কি থামবে না অনন্ত লুপে চলবে?) — এটি Undecidable!'
  },
  {
    id: 'ez-compiler-phases',
    chapter: 'Compiler',
    icon: '🔧',
    level: 'Easy Marks',
    title: 'Compiler-এর ৬টি ধাপ ও Parsing (LL vs LR)',
    plain: 'মানুষের লেখা C/Java কোডকে কম্পিউটারের 0-1 (Machine Code)-এ রূপান্তর করার ৬টি ধাপই Compiler Phases।',
    analogy: '🏠 Lexical = শব্দ আলাদা করা (Token)। Syntax = ব্যাকরণ/গঠন চেক (Parse Tree)। Semantic = অর্থ ঠিক আছে কি না চেক (int-এ string বসালে এরর!)।',
    diagram: `<svg viewBox="0 0 540 85" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="6 Compiler Phases">
      <rect x="6" y="22" width="80" height="40" rx="6" fill="#3b82f6"/><text x="46" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">1. Lexical</text>
      <rect x="94" y="22" width="80" height="40" rx="6" fill="#6366f1"/><text x="134" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">2. Syntax</text>
      <rect x="182" y="22" width="84" height="40" rx="6" fill="#8b5cf6"/><text x="224" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">3. Semantic</text>
      <rect x="274" y="22" width="76" height="40" rx="6" fill="#ec4899"/><text x="312" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">4. IR Gen</text>
      <rect x="358" y="22" width="84" height="40" rx="6" fill="#f59e0b"/><text x="400" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">5. Optimize</text>
      <rect x="450" y="22" width="84" height="40" rx="6" fill="#10b981"/><text x="492" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">6. CodeGen</text>
    </svg>`,
    steps:
`• Front-end (Analysis): Lexical → Syntax → Semantic → Intermediate Code
• Back-end (Synthesis): Code Optimization → Target Code Generation
• Top-Down Parser = LL(1) (Left Recursion থাকলে কাজ করে না!)
• Bottom-Up Parser = LR(0) < SLR < LALR < CLR (সবচেয়ে শক্তিশালী)`,
    shortcut: 'Symbol Table ও Error Handler ৬টি ধাপের সবার সাথে যুক্ত থাকে!',
    trap: 'LL(1) হলো Top-Down (Leftmost Derivation); LR হলো Bottom-Up (Reverse Rightmost Derivation)!'
  },
  {
    id: 'ez-discrete-math',
    chapter: 'Discrete Math',
    icon: '📐',
    level: 'Easy Marks',
    title: 'Logic, Contrapositive, Equivalence vs POSET ও Pigeonhole',
    plain: 'কম্পিউটার সায়েন্সের যুক্তি (Logic), সেট-রিলেশন ও গ্রাফ গণনার ভিত্তি হলো Discrete Math।',
    analogy: '🏠 Pigeonhole Principle = ১০টা খাঁচায় ১১টা কবুতর রাখলে অন্তত ১টা খাঁচায় ২টা কবুতর থাকতেই হবে!',
    diagram: `<svg viewBox="0 0 540 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Discrete Math Logic and Relations">
      <rect x="10" y="12" width="252" height="96" rx="9" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
      <text x="136" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#312e81">Logic Implication (p → q)</text>
      <text x="24" y="56" font-size="11" font-weight="700" fill="#059669">✅ সমান: ¬q → ¬p (Contrapositive)</text>
      <text x="24" y="76" font-size="11" font-weight="700" fill="#059669">✅ সমান: ¬p ∨ q</text>
      <text x="24" y="96" font-size="10.5" fill="#dc2626">❌ সমান নয়: q → p (Converse)</text>

      <rect x="278" y="12" width="252" height="96" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="404" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">Equivalence বনাম POSET</text>
      <text x="292" y="56" font-size="11" font-weight="700" fill="#1e40af">• Equivalence = R + S + T</text>
      <text x="292" y="74" font-size="10" fill="#475569">  (Reflexive, Symmetric, Transitive)</text>
      <text x="292" y="94" font-size="11" font-weight="700" fill="#9333ea">• POSET = R + Anti-S + T</text>
    </svg>`,
    steps:
`📝 উদাহরণ (Pigeonhole ও Euler):
1) একটি ক্লাসে কতজন ছাত্র থাকলে অন্তত ২ জনের জন্মমাস একই হবে?
   → মাস আছে ১২টি (খাঁচা)। তাই ১২ + ১ = ১৩ জন ছাত্র থাকলেই নিশ্চিত ২ জনের জন্মমাস এক!
2) একটি Planar Graph-এ V = 6, E = 9 হলে Faces (F) কত?
   → V − E + F = 2 ⇒ 6 − 9 + F = 2 ⇒ F = 5!`,
    shortcut: 'n উপাদানের সেটে: মোট Subset = 2ⁿ | মোট Relation = 2^(n²) | Complete Graph Kₙ-এ Edge = n(n−1)/2।',
    trap: 'p → q এর সমান হলো Contrapositive (¬q → ¬p), কখনোই Converse (q → p) বা Inverse (¬p → ¬q) নয়!'
  },
  {
    id: 'ez-sec-crypto',
    chapter: 'Cyber Security',
    icon: '🔐',
    level: 'High Yield',
    title: 'Symmetric vs Asymmetric, Hashing, Digital Signature ও SQLi',
    plain: 'হ্যাকারের হাত থেকে ডেটা লুকানো (Encryption) এবং আসল প্রেরক চেনার (Signature) প্রযুক্তিই Cyber Security।',
    analogy: '🏠 Symmetric (AES) = একই চাবি দিয়ে তালা মারা ও খোলা। Asymmetric (RSA) = তালা (Public Key) সবাইকে দেওয়া, কিন্তু চাবি (Private Key) শুধু তোমার কাছে!',
    diagram: `<svg viewBox="0 0 540 125" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Symmetric vs Asymmetric Encryption and Digital Signature">
      <rect x="10" y="12" width="166" height="100" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <text x="93" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">Symmetric (AES)</text>
      <text x="93" y="56" text-anchor="middle" font-size="11" fill="#1e3a8a">🔑 ১টাই গোপন চাবি</text>
      <text x="93" y="76" text-anchor="middle" font-size="10" fill="#1e3a8a">Encrypt ও Decrypt</text>
      <text x="93" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">খুব দ্রুত (বড় ফাইল)</text>

      <rect x="186" y="12" width="168" height="100" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="270" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">Asymmetric (RSA)</text>
      <text x="270" y="56" text-anchor="middle" font-size="11" fill="#14532d">🔓 Public + 🔐 Private</text>
      <text x="270" y="76" text-anchor="middle" font-size="10" fill="#14532d">গোপন মেসেজ: Receiver-এর</text>
      <text x="270" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Public Key দিয়ে Lock!</text>

      <rect x="364" y="12" width="166" height="100" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="447" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">Digital Signature</text>
      <text x="447" y="56" text-anchor="middle" font-size="10.5" fill="#78350f">✍️ Sign: Sender Private</text>
      <text x="447" y="76" text-anchor="middle" font-size="10.5" fill="#78350f">✅ Verify: Sender Public</text>
      <text x="447" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">Hash (SHA-256) একমুখী!</text>
    </svg>`,
    steps:
`📝 উদাহরণ (SQL Injection অ্যাটাক ও প্রতিরোধ):
• অ্যাটাক ইনপুট: ' OR '1'='1' --
• অনিরাপদ কোয়েরি: SELECT * FROM users WHERE pass = '' OR '1'='1' --' (পাসওয়ার্ড ছাড়াই লগইন!)
• সমাধান: Prepared Statements / Parameterized Queries ব্যবহার করা!`,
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
    diagram: `<svg viewBox="0 0 540 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="REST API Client Server Flow">
      <rect x="10" y="18" width="112" height="50" rx="8" fill="#2563eb"/><text x="66" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">Browser / App</text><text x="66" y="56" text-anchor="middle" font-size="9.5" fill="#dbeafe">(Client)</text>
      <line x1="126" y1="32" x2="408" y2="32" stroke="#10b981" stroke-width="2.5"/><polygon points="408,26 420,32 408,38" fill="#10b981"/>
      <text x="268" y="24" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669">HTTP Request: GET / POST / PUT / DELETE</text>
      <line x1="416" y1="56" x2="134" y2="56" stroke="#6366f1" stroke-width="2.5"/><polygon points="134,50 122,56 134,62" fill="#6366f1"/>
      <text x="268" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4f46e5">JSON Response + Status (200 / 201 / 401 / 404)</text>
      <rect x="422" y="18" width="108" height="50" rx="8" fill="#10b981"/><text x="476" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">REST Server</text><text x="476" y="56" text-anchor="middle" font-size="9.5" fill="#ecfdf5">(Stateless)</text>

      <rect x="10" y="84" width="520" height="28" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="270" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">2xx = OK | 3xx = Redirect | 4xx = Client ভুল (401/403/404) | 5xx = Server ভুল (500)</text>
    </svg>`,
    steps:
`📝 উদাহরণ (Idempotent বনাম Non-Idempotent):
• GET /user/5 (১০ বার কল করলেও একই ফল) → Idempotent ✅
• DELETE /user/5 বা PUT /user/5 → Idempotent ✅
• POST /order (২ বার কল করলে ২টি অর্ডার তৈরি হয়ে যাবে!) → Non-Idempotent ❌`,
    shortcut: 'REST = হালকা JSON, Stateless, দ্রুত | SOAP = ভারী XML | JWT = Stateless Token (Header.Payload.Signature)।',
    trap: 'Session সার্ভারের মেমোরিতে থাকে, Cookie ব্রাউজারে থাকে, আর JWT (JSON Web Token) সম্পূর্ণ Stateless!'
  }
];
