// Expanded High-Yield Question & Answer Bank (+110 MCQs & +15 Written Model Answers)
// Automatically extends MCQ_BANK (→ 214 MCQs) and WRITTEN_QA_BANK (→ 35 Written Solutions)

MCQ_BANK.push(
  // ==================== EXTRA CSE MCQs (40 → Total 80 CSE MCQs) ====================
  {
    id: 'mcq-cse-41', subject: 'CSE', topic: 'C Programming', exam: 'Both',
    q: 'What is the output of: printf("%d", printf("CSE")); in C?',
    options: ['3CSE', 'CSE3', 'CSE4', 'Compilation error'],
    ans: 1,
    exp: 'Inner printf("CSE") prints "CSE" and returns the number of characters printed (3). Outer printf then prints 3 → "CSE3".'
  },
  {
    id: 'mcq-cse-42', subject: 'CSE', topic: 'C Programming', exam: 'Both',
    q: 'In C, what does the expression (n > 0) && ((n & (n - 1)) == 0) test for a positive integer n?',
    options: ['Whether n is even', 'Whether n is a prime number', 'Whether n is a power of 2', 'Whether n is odd'],
    ans: 2,
    exp: 'Powers of 2 have exactly one set bit (e.g. 8 = 1000₂). n-1 flips all trailing bits (7 = 0111₂), so n & (n-1) == 0.'
  },
  {
    id: 'mcq-cse-43', subject: 'CSE', topic: 'C Pointers', exam: 'KUET',
    q: 'Which C declaration defines p as a pointer to an array of 5 integers?',
    options: ['int *p[5];', 'int (*p)[5];', 'int p*[5];', 'int *(p[5]);'],
    ans: 1,
    exp: 'Parentheses bind * to p first: int (*p)[5] is a pointer to an array of 5 ints. int *p[5] is an array of 5 int pointers.'
  },
  {
    id: 'mcq-cse-44', subject: 'CSE', topic: 'C Storage Classes', exam: 'Both',
    q: 'Which C storage class variable CANNOT have its memory address taken with the & operator?',
    options: ['auto', 'static', 'extern', 'register'],
    ans: 3,
    exp: 'A register variable is suggested to live in a CPU register rather than RAM, so taking its address (&var) is illegal in C.'
  },
  {
    id: 'mcq-cse-45', subject: 'CSE', topic: 'C Short-Circuit', exam: 'Both',
    q: 'What are the values of a and b after: int a = 0, b = 5; if (a && ++b) {} ?',
    options: ['a=0, b=6', 'a=0, b=5', 'a=1, b=6', 'a=1, b=5'],
    ans: 1,
    exp: 'Logical AND (&&) short-circuits: because a is 0 (false), ++b is NEVER evaluated! So b remains 5.'
  },
  {
    id: 'mcq-cse-46', subject: 'CSE', topic: 'OOP', exam: 'Both',
    q: 'Why should a base class destructor in C++ be declared virtual when using polymorphism?',
    options: ['To make object creation faster', 'To ensure the derived class destructor runs when deleting via a base pointer', 'To allow multiple inheritance', 'To prevent constructor execution'],
    ans: 1,
    exp: 'Without a virtual destructor, delete basePtr only invokes the base destructor, leaking resources allocated in the derived class.'
  },
  {
    id: 'mcq-cse-47', subject: 'CSE', topic: 'OOP', exam: 'KUET',
    q: 'In SOLID design principles, what does the "O" (Open/Closed Principle) state?',
    options: ['Open for deletion, closed for creation', 'Open for extension, closed for modification', 'Open for public fields, closed for private methods', 'Open for inheritance only'],
    ans: 1,
    exp: 'Software entities should be open for extension (adding new behavior via polymorphism/interfaces) but closed for modifying existing stable code.'
  },
  {
    id: 'mcq-cse-48', subject: 'CSE', topic: 'OOP', exam: 'Both',
    q: 'A good modular software design aims for:',
    options: ['High Coupling and Low Cohesion', 'Low Coupling and High Cohesion', 'High Coupling and High Cohesion', 'Low Coupling and Low Cohesion'],
    ans: 1,
    exp: 'High Cohesion = each module does one focused job well; Low Coupling = modules have minimal interdependence, making code easy to maintain.'
  },
  {
    id: 'mcq-cse-49', subject: 'CSE', topic: 'OOP', exam: 'Both',
    q: 'What is the main risk of a Shallow Copy when a class contains a dynamic heap pointer?',
    options: ['Compilation error', 'Both objects share the same memory address causing double-free / unintended mutation', 'Extra memory consumption', 'Slower runtime'],
    ans: 1,
    exp: 'Shallow copy duplicates only the pointer address; modifying or freeing one object corrupts or crashes the other. Deep copy allocates fresh memory.'
  },
  {
    id: 'mcq-cse-50', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'What is the maximum number of nodes in a binary tree of height h (root at height 0)?',
    options: ['2^h', '2^(h+1) − 1', '2^h − 1', 'h²'],
    ans: 1,
    exp: 'A perfect binary tree of height h (levels 0..h) has 1 + 2 + 4 + ... + 2^h = 2^(h+1) − 1 nodes.'
  },
  {
    id: 'mcq-cse-51', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'What is the time complexity of building a Binary Heap from an unsorted array of n elements (bottom-up Heapify)?',
    options: ['O(n log n)', 'O(n)', 'O(log n)', 'O(n²)'],
    ans: 1,
    exp: 'Bottom-up Build-Heap runs in tight linear time O(n), even though inserting n elements one-by-one takes O(n log n).'
  },
  {
    id: 'mcq-cse-52', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'Which sorting algorithm is ALWAYS O(n log n) in best, average, and worst cases AND uses O(1) auxiliary space?',
    options: ['Merge Sort', 'Quick Sort', 'Heap Sort', 'Insertion Sort'],
    ans: 2,
    exp: 'Heap Sort guarantees O(n log n) worst-case time and O(1) extra space (in-place). Merge Sort requires O(n) extra space.'
  },
  {
    id: 'mcq-cse-53', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: 'Which sorting algorithm achieves O(n) best-case time on an already sorted or nearly sorted array?',
    options: ['Selection Sort', 'Insertion Sort', 'Merge Sort', 'Heap Sort'],
    ans: 1,
    exp: 'Insertion Sort performs only n−1 comparisons when the array is already sorted → O(n) best-case.'
  },
  {
    id: 'mcq-cse-54', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'How many edges does a Minimum Spanning Tree (MST) of a connected undirected graph with V vertices always have?',
    options: ['V', 'V − 1', 'V + 1', 'V(V−1)/2'],
    ans: 1,
    exp: 'Any spanning tree of a connected graph with V vertices is acyclic and connected, so it has exactly V − 1 edges.'
  },
  {
    id: 'mcq-cse-55', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: 'Which data structure is primarily used in Kruskal\'s MST algorithm to efficiently detect cycles?',
    options: ['Stack', 'Priority Queue only', 'Disjoint Set Union (Union-Find)', 'Hash Map'],
    ans: 2,
    exp: 'Kruskal\'s sorts edges by weight and uses Disjoint Set Union (Find/Union with path compression) to check if two vertices are already connected.'
  },
  {
    id: 'mcq-cse-56', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'In a Circular Queue of capacity N implemented with an array, how is the rear index advanced?',
    options: ['rear = rear + 1', 'rear = (rear + 1) % N', 'rear = rear % (N + 1)', 'rear = (rear − 1) % N'],
    ans: 1,
    exp: 'Modulo arithmetic (rear + 1) % N wraps rear back to index 0 after reaching N − 1.'
  },
  {
    id: 'mcq-cse-57', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: 'Which problem is solved optimally by Greedy algorithm, whereas its 0/1 variant requires Dynamic Programming?',
    options: ['Shortest Path', 'Fractional Knapsack', 'Matrix Multiplication', 'Longest Common Subsequence'],
    ans: 1,
    exp: 'Fractional Knapsack allows taking fractions sorted by value/weight ratio (Greedy). 0/1 Knapsack requires DP.'
  },
  {
    id: 'mcq-cse-58', subject: 'CSE', topic: 'DBMS', exam: 'Both',
    q: 'How should a Many-to-Many (M:N) relationship in an ER diagram be converted into relational tables?',
    options: ['Add a foreign key to either table', 'Merge both entities into one table', 'Create a separate junction/bridge table with both primary keys as foreign keys', 'Use a multivalued column'],
    ans: 2,
    exp: 'An M:N relationship (e.g., Student ↔ Course) always requires a new junction table (Enrollment(stu_id, course_id)).'
  },
  {
    id: 'mcq-cse-59', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Both',
    q: 'What is the difference between UNION and UNION ALL in SQL?',
    options: ['UNION ALL removes duplicates, UNION keeps them', 'UNION removes duplicate rows (slower); UNION ALL keeps all rows including duplicates (faster)', 'They are identical', 'UNION joins columns horizontally'],
    ans: 1,
    exp: 'UNION performs an implicit DISTINCT sort to remove duplicates; UNION ALL simply concatenates both result sets.'
  },
  {
    id: 'mcq-cse-60', subject: 'CSE', topic: 'DBMS', exam: 'Both',
    q: 'Reading data that was modified by another concurrent transaction which later rolls back is known as:',
    options: ['Phantom Read', 'Dirty Read', 'Non-Repeatable Read', 'Lost Update'],
    ans: 1,
    exp: 'A Dirty Read occurs when a transaction reads uncommitted data from another transaction that subsequently aborts/rolls back.'
  },
  {
    id: 'mcq-cse-61', subject: 'CSE', topic: 'DBMS', exam: 'KUET',
    q: 'A schedule is Conflict Serializable if and only if its Precedence (Serialization) Graph:',
    options: ['Is a complete graph', 'Contains at least one cycle', 'Is acyclic (a DAG — contains no cycle)', 'Has weighted edges'],
    ans: 2,
    exp: 'If the precedence graph has no cycles, a topological sort gives an equivalent serial schedule → Conflict Serializable!'
  },
  {
    id: 'mcq-cse-62', subject: 'CSE', topic: 'DBMS', exam: 'Both',
    q: 'How many Clustered Indexes can a single SQL table have at most?',
    options: ['Unlimited', '1', '2', 'One per column'],
    ans: 1,
    exp: 'A clustered index dictates the physical storage order of rows on disk; rows can only be physically sorted in ONE order → max 1 per table.'
  },
  {
    id: 'mcq-cse-63', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Both',
    q: 'Which SQL window function assigns ranks 1, 2, 2, 3 (no gap after ties) for equal salaries?',
    options: ['RANK()', 'DENSE_RANK()', 'ROW_NUMBER()', 'COUNT()'],
    ans: 1,
    exp: 'RANK() gives 1, 2, 2, 4 (skips 3); DENSE_RANK() gives 1, 2, 2, 3 (no gaps); ROW_NUMBER() gives 1, 2, 3, 4.'
  },
  {
    id: 'mcq-cse-64', subject: 'CSE', topic: 'Computer Networks', exam: 'Both',
    q: 'What is the Broadcast Address of the IPv4 subnet 192.168.5.64/26?',
    options: ['192.168.5.126', '192.168.5.127', '192.168.5.128', '192.168.5.255'],
    ans: 1,
    exp: '/26 has block size 64. Subnets: .0, .64, .128, .192. For .64 subnet, next subnet starts at .128, so broadcast is .127!'
  },
  {
    id: 'mcq-cse-65', subject: 'CSE', topic: 'Computer Networks', exam: 'Both',
    q: 'Which IPv4 address block is reserved for APIPA (Automatic Private IP Addressing) when DHCP fails?',
    options: ['127.0.0.0/8', '169.254.0.0/16', '172.16.0.0/12', '192.168.0.0/16'],
    ans: 1,
    exp: 'When a host cannot reach a DHCP server, OS self-assigns an APIPA link-local IP in 169.254.0.1 – 169.254.255.254.'
  },
  {
    id: 'mcq-cse-66', subject: 'CSE', topic: 'Computer Networks', exam: 'Both',
    q: 'Which routing protocol uses Link-State (Dijkstra\'s algorithm) and supports VLSM?',
    options: ['RIP v1', 'OSPF', 'ARP', 'ICMP'],
    ans: 1,
    exp: 'OSPF (Open Shortest Path First) builds a full link-state topology map and runs Dijkstra\'s algorithm to find minimum-cost paths.'
  },
  {
    id: 'mcq-cse-67', subject: 'CSE', topic: 'Computer Networks', exam: 'Both',
    q: 'In DHCP IP assignment, what is the correct DORA message sequence?',
    options: ['Discover → Offer → Request → Acknowledge', 'Detect → Open → Reply → Assign', 'Discover → Order → Reserve → Accept', 'Data → Offer → Route → Ack'],
    ans: 0,
    exp: 'DHCP DORA: Client broadcasts Discover → Server sends Offer → Client broadcasts Request → Server sends Acknowledge (ACK).'
  },
  {
    id: 'mcq-cse-68', subject: 'CSE', topic: 'Cyber Security', exam: 'Both',
    q: 'In a Digital Signature, which key does the SENDER use to sign the message hash?',
    options: ['Receiver\'s Public Key', 'Sender\'s Private Key', 'Sender\'s Public Key', 'Shared AES Key'],
    ans: 1,
    exp: 'Sender encrypts the hash with Sender\'s PRIVATE key (proving authenticity & non-repudiation); anyone can verify with Sender\'s PUBLIC key.'
  },
  {
    id: 'mcq-cse-69', subject: 'CSE', topic: 'Cyber Security', exam: 'Both',
    q: 'Injecting malicious JavaScript into a website so it executes in another user\'s browser to steal cookies/tokens is:',
    options: ['SQL Injection', 'Cross-Site Scripting (XSS)', 'ARP Spoofing', 'Buffer Overflow'],
    ans: 1,
    exp: 'XSS injects client-side scripts into trusted pages. Defend using HTML output encoding, Content Security Policy (CSP), and HttpOnly cookies.'
  },
  {
    id: 'mcq-cse-70', subject: 'CSE', topic: 'Operating Systems', exam: 'Both',
    q: 'If a C program executes fork(); fork(); fork(); sequentially without errors, how many TOTAL processes exist?',
    options: ['3', '4', '6', '8'],
    ans: 3,
    exp: 'Each fork() doubles the number of processes: 2ⁿ = 2³ = 8 total processes (1 original parent + 7 newly created child processes).'
  },
  {
    id: 'mcq-cse-71', subject: 'CSE', topic: 'Operating Systems', exam: 'Both',
    q: 'A logical address space has 64 pages of 1024 bytes each. How many bits are required for a logical address?',
    options: ['10 bits', '16 bits', '14 bits', '12 bits'],
    ans: 1,
    exp: '64 = 2⁶ (6 page bits) + 1024 = 2¹⁰ (10 offset bits) → Total logical address size = 6 + 10 = 16 bits.'
  },
  {
    id: 'mcq-cse-72', subject: 'CSE', topic: 'Operating Systems', exam: 'Both',
    q: 'Which CPU scheduling problem occurs in FCFS when one long CPU-bound process blocks many short processes behind it?',
    options: ['Thrashing', 'Convoy Effect', 'Belady\'s Anomaly', 'Deadlock'],
    ans: 1,
    exp: 'In FCFS, short jobs stuck waiting behind one huge CPU burst degrade overall throughput & waiting time — called the Convoy Effect.'
  },
  {
    id: 'mcq-cse-73', subject: 'CSE', topic: 'Operating Systems', exam: 'KUET',
    q: 'Which technique prevents Starvation in Priority Scheduling by gradually increasing the priority of long-waiting processes?',
    options: ['Paging', 'Aging', 'Swapping', 'Spooling'],
    ans: 1,
    exp: 'Aging gradually boosts the priority of processes waiting in the ready queue so no low-priority process starves forever.'
  },
  {
    id: 'mcq-cse-74', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: 'What is the output of a JK Flip-Flop on a clock edge when J = 1 and K = 1?',
    options: ['Set (1)', 'Reset (0)', 'No change', 'Toggle (complements previous state Q\')'],
    ans: 3,
    exp: 'JK Flip-Flop resolves SR\'s invalid state (1,1) by toggling its output (Q_next = Q\').'
  },
  {
    id: 'mcq-cse-75', subject: 'CSE', topic: 'DLD', exam: 'Both',
    q: 'What is the Gray Code equivalent of the 4-bit binary number 1011?',
    options: ['1110', '1100', '1010', '1101'],
    ans: 0,
    exp: 'Keep MSB=1, then XOR adjacent bits: 1⊕0=1, 0⊕1=1, 1⊕1=0 → Gray Code = 1110.'
  },
  {
    id: 'mcq-cse-76', subject: 'CSE', topic: 'COA', exam: 'KUET',
    q: 'Which pipeline hazard occurs when an instruction depends on the result of a previous instruction still in the pipeline?',
    options: ['Structural Hazard', 'Data Hazard', 'Control Hazard', 'Memory Hazard'],
    ans: 1,
    exp: 'Data Hazard (e.g., RAW — Read After Write) is mitigated using Data Forwarding (bypassing) or inserting pipeline stalls (bubbles).'
  },
  {
    id: 'mcq-cse-77', subject: 'CSE', topic: 'Software Engg', exam: 'Both',
    q: 'In Software Testing, "Are we building the RIGHT product (meets user needs)?" refers to:',
    options: ['Verification', 'Validation', 'Unit Testing', 'Static Analysis'],
    ans: 1,
    exp: 'Verification = building the product right (matches spec); Validation = building the right product (satisfies real customer needs).'
  },
  {
    id: 'mcq-cse-78', subject: 'CSE', topic: 'Web & Cloud', exam: 'Both',
    q: 'Which HTTP method is NOT idempotent (calling it twice may create two duplicate resources)?',
    options: ['GET', 'PUT', 'POST', 'DELETE'],
    ans: 2,
    exp: 'GET, PUT, and DELETE are idempotent (repeating has same server state effect), whereas POST creates a new resource each time.'
  },
  {
    id: 'mcq-cse-79', subject: 'CSE', topic: 'TOC', exam: 'KUET',
    q: 'In the Chomsky Hierarchy, which automaton recognizes Context-Free Languages (Type 2)?',
    options: ['Finite Automaton (DFA)', 'Pushdown Automaton (PDA)', 'Linear Bounded Automaton', 'Turing Machine only'],
    ans: 1,
    exp: 'Regular → DFA/NFA; Context-Free → Pushdown Automaton (has a Stack); Context-Sensitive → LBA; Recursively Enumerable → Turing Machine.'
  },
  {
    id: 'mcq-cse-80', subject: 'CSE', topic: 'Compiler', exam: 'KUET',
    q: 'Which phase of a compiler breaks source code into meaningful units called Tokens?',
    options: ['Syntax Analysis', 'Lexical Analysis', 'Semantic Analysis', 'Code Optimization'],
    ans: 1,
    exp: 'Lexical Analyzer (Scanner) is Phase 1: converts character stream into tokens (keywords, identifiers, literals, operators).'
  },

  // ==================== EXTRA বাংলা MCQs (18 → Total 34 বাংলা MCQs) ====================
  {
    id: 'mcq-bn-17', subject: 'Bangla', topic: 'ধ্বনির পরিবর্তন', exam: 'Petrobangla',
    q: '‘আজি > আইজ > আজ’ — এটি ধ্বনির কোন ধরনের পরিবর্তনের উদাহরণ?',
    options: ['স্বরভক্তি', 'অপিনিহিতি ও অভিশ্রুতি', 'ধ্বনি বিপর্যয়', 'সমীভবন'],
    ans: 1,
    exp: 'আজি > আইজ হলো অপিনিহিতি (ই-কার আগে আসা), আর আইজ > আজ হলো অভিশ্রুতি।'
  },
  {
    id: 'mcq-bn-18', subject: 'Bangla', topic: 'ধ্বনির পরিবর্তন', exam: 'Petrobangla',
    q: '‘রিক্সা > রিস্কা’ বা ‘বাক্স > বাস্ক’ — এটি কিসের উদাহরণ?',
    options: ['বিষমীভবন', 'ধ্বনি বিপর্যয়', 'স্বরসংগতি', 'অন্তর্হতি'],
    ans: 1,
    exp: 'শব্দের মধ্যবর্তী দুটি ব্যঞ্জনধ্বনির পরস্পর স্থান পরিবর্তনকে ধ্বনি বিপর্যয় বলে।'
  },
  {
    id: 'mcq-bn-19', subject: 'Bangla', topic: 'উপসর্গ', exam: 'Petrobangla',
    q: 'কোন চারটি উপসর্গ বাংলা ও তৎসম (সংস্কৃত) উভয় ক্ষেত্রেই ব্যবহৃত হয়?',
    options: ['আ, সু, বি, নি', 'অ, অনা, কু, হা', 'প্র, পরা, অপ, সম', 'উপ, অনু, প্রতি, অতি'],
    ans: 0,
    exp: 'শর্টকাট: "আসু বিনি" (আ, সু, বি, নি) — এই ৪টি উপসর্গ খাঁটি বাংলা এবং তৎসম উভয় তালিকাতেই আছে!'
  },
  {
    id: 'mcq-bn-20', subject: 'Bangla', topic: 'সন্ধি', exam: 'Petrobangla',
    q: '‘গবেষণা’ শব্দের সঠিক সন্ধি বিচ্ছেদ কোনটি?',
    options: ['গব + এষণা', 'গো + এষণা', 'গৌ + এষণা', 'গবে + ষণা'],
    ans: 1,
    exp: 'ও + এ = অব + এ → গো + এষণা = গবেষণা। অত্যন্ত গুরুত্বপূর্ণ স্বরসন্ধি।'
  },
  {
    id: 'mcq-bn-21', subject: 'Bangla', topic: 'সন্ধি', exam: 'Petrobangla',
    q: '‘তন্ময়’ শব্দের সঠিক সন্ধি বিচ্ছেদ কোনটি?',
    options: ['তন + ময়', 'তৎ + ময়', 'তম্ + ময়', 'তদ + ময়'],
    ans: 1,
    exp: 'ত্/দ্-এর পর ম থাকলে ত্/দ্ স্থানে ন্ হয়: তৎ + ময় = তন্ময় (একইভাবে মৃৎ+ময় = মৃন্ময়)।'
  },
  {
    id: 'mcq-bn-22', subject: 'Bangla', topic: 'সমাস', exam: 'Petrobangla',
    q: '‘উপকূল’ কোন সমাসের উদাহরণ?',
    options: ['তৎপুরুষ', 'বহুব্রীহি', 'অব্যয়ীভাব', 'দ্বন্দ্ব'],
    ans: 2,
    exp: 'কূলের সমীপে = উপকূল। শুরুতে ‘উপ’ অব্যয় সামীপ্য অর্থে বসেছে → অব্যয়ীভাব সমাস।'
  },
  {
    id: 'mcq-bn-23', subject: 'Bangla', topic: 'সমাস', exam: 'Petrobangla',
    q: '‘সিংহাসন’ শব্দের ব্যাসবাক্য ও সমাস কোনটি?',
    options: ['সিংহ চিহ্নিত আসন — মধ্যপদলোপী কর্মধারয়', 'সিংহের আসন — ষষ্ঠী তৎপুরুষ', 'সিংহ ও আসন — দ্বন্দ্ব', 'সিংহ রূপ আসন — রূপক কর্মধারয়'],
    ans: 0,
    exp: 'মাঝখানের ‘চিহ্নিত’ পদ লোপ পেয়েছে → মধ্যপদলোপী কর্মধারয় (একইভাবে: স্মৃতিসৌধ, সাহিত্যসভা)।'
  },
  {
    id: 'mcq-bn-24', subject: 'Bangla', topic: 'কারক', exam: 'Petrobangla',
    q: '‘তিলে তৈল হয়’ — এখানে ‘তিলে’ কোন কারকে কোন বিভক্তি?',
    options: ['অধিকরণে ৭মী', 'অপাদানে ৭মী', 'করণে ৭মী', 'কর্মে ৭মী'],
    ans: 1,
    exp: 'তিল থেকে তৈল উৎপন্ন হয় → অপাদানে ৭মী। (সতর্কতা: ‘তিলে তৈল আছে’ বললে অধিকরণে ৭মী হবে!)'
  },
  {
    id: 'mcq-bn-25', subject: 'Bangla', topic: 'কারক', exam: 'Petrobangla',
    q: '‘জিজ্ঞাসিব জনে জনে’ — এখানে ‘জনে জনে’ কোন কারকে কোন বিভক্তি?',
    options: ['অধিকরণে ৭মী', 'কর্মে ৭মী', 'করণে ৭মী', 'কর্তায় ৭মী'],
    ans: 1,
    exp: 'কাকে জিজ্ঞাসিব? জনে জনে → কর্ম কারকে ৭মী বিভক্তি। বারবার পরীক্ষায় আসে!'
  },
  {
    id: 'mcq-bn-26', subject: 'Bangla', topic: 'বর্ণমালা', exam: 'Petrobangla',
    q: 'বাংলা বর্ণমালায় পূর্ণমাত্রা, অর্ধমাত্রা ও মাত্রাহীন বর্ণের সংখ্যা যথাক্রমে কতটি?',
    options: ['৩২, ৮, ১০', '৩০, ১০, ১০', '৩৪, ৬, ১০', '৩২, ৯, ৯'],
    ans: 0,
    exp: 'পূর্ণমাত্রা = ৩২টি, অর্ধমাত্রা = ৮টি, মাত্রাহীন = ১০টি (মোট ৫০টি বর্ণ)।'
  },
  {
    id: 'mcq-bn-27', subject: 'Bangla', topic: 'বানান শুদ্ধি', exam: 'Petrobangla',
    q: 'নিচের কোন বানানটি শুদ্ধ?',
    options: ['সান্তনা', 'সান্ত্বনা', 'শান্তনা', 'সান্ত্বণা'],
    ans: 1,
    exp: 'শুদ্ধ বানান: সান্ত্বনা (দন্ত্য স + ন্ত্ব + ন + আ)। একইভাবে শুদ্ধ: স্বায়ত্তশাসন, সমীচীন, শারীরিক।'
  },
  {
    id: 'mcq-bn-28', subject: 'Bangla', topic: 'বাগধারা', exam: 'Petrobangla',
    q: '‘একাদশে বৃহস্পতি’ বাগধারাটির অর্থ কী?',
    options: ['দুর্ভাগ্য', 'সৌভাগ্যের বিষয়', 'অসম্ভব ঘটনা', 'বিপদের লক্ষণ'],
    ans: 1,
    exp: '‘একাদশে বৃহস্পতি’ অর্থ সৌভাগ্যের বিষয় বা সুসময়।'
  },
  {
    id: 'mcq-bn-29', subject: 'Bangla', topic: 'বিপরীত শব্দ', exam: 'Petrobangla',
    q: '‘অর্বাচীন’ শব্দের বিপরীত শব্দ কোনটি?',
    options: ['নবীন', 'প্রাচীন', 'অজ্ঞ', 'আধুনিক'],
    ans: 1,
    exp: 'অর্বাচীন (নতুন/অপরিচিত/মূর্খ) এর বিপরীত শব্দ প্রাচীন।'
  },
  {
    id: 'mcq-bn-30', subject: 'Bangla', topic: 'পারিভাষিক শব্দ', exam: 'Petrobangla',
    q: '‘Deed’ শব্দের সঠিক বাংলা পরিভাষা কোনটি?',
    options: ['দলিল', 'সংবিধি', 'বিজ্ঞপ্তি', 'খসড়া'],
    ans: 0,
    exp: 'Deed = দলিল | Statute = সংবিধি | Gazette = বিজ্ঞপ্তি/গেজেট | Draft = খসড়া।'
  },
  {
    id: 'mcq-bn-31', subject: 'Bangla', topic: 'বাংলা সাহিত্য', exam: 'Petrobangla',
    q: 'বাংলা সাহিত্যের প্রথম সার্থক উপন্যাস ‘দুর্গেশনন্দিনী’ (১৮৬৫)-র রচয়িতা কে?',
    options: ['ঈশ্বরচন্দ্র বিদ্যাসাগর', 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়', 'প্যারীচাঁদ মিত্র', 'শরৎচন্দ্র চট্টোপাধ্যায়'],
    ans: 1,
    exp: 'সাহিত্যসম্রাট বঙ্কিমচন্দ্র চট্টোপাধ্যায় ১৮৬৫ সালে বাংলা সাহিত্যের প্রথম সার্থক উপন্যাস ‘দুর্গেশনন্দিনী’ রচনা করেন।'
  },
  {
    id: 'mcq-bn-32', subject: 'Bangla', topic: 'বাংলা সাহিত্য', exam: 'Petrobangla',
    q: '‘মেঘনাদবধ কাব্য’ কোন ছন্দে রচিত?',
    options: ['অক্ষরবৃত্ত (অমিত্রাক্ষর ছন্দ)', 'মাত্রাবৃত্ত', 'স্বরবৃত্ত', 'পয়ার ছন্দ'],
    ans: 0,
    exp: 'মাইকেল মধুসূদন দত্ত ১৮৬১ সালে অমিত্রাক্ষর ছন্দে (অক্ষরবৃত্তের নব রূপ) বাংলা সাহিত্যের প্রথম সার্থক মহাকাব্য ‘মেঘনাদবধ কাব্য’ রচনা করেন।'
  },
  {
    id: 'mcq-bn-33', subject: 'Bangla', topic: 'বাংলা সাহিত্য', exam: 'Petrobangla',
    q: 'মুক্তিযুদ্ধভিত্তিক গ্রন্থ ‘একাত্তরের দিনগুলি’-র লেখক কে?',
    options: ['সুফিয়া কামাল', 'জাহানারা ইমাম', 'সেলিনা হোসেন', 'নীলিমা ইব্রাহিম'],
    ans: 1,
    exp: 'শহীদ জননী জাহানারা ইমাম রচিত মুক্তিযুদ্ধের দিনলিপি ‘একাত্তরের দিনগুলি’।'
  },
  {
    id: 'mcq-bn-34', subject: 'Bangla', topic: 'প্রত্যয়', exam: 'Petrobangla',
    q: '‘দোলনা’ শব্দের সঠিক প্রকৃতি-প্রত্যয় কোনটি?',
    options: ['দোল + না', '√দুল্ + অনা', 'দোল্ + আনা', '√দোল + না'],
    ans: 1,
    exp: '√দুল্ + অনা = দোলনা (কৃত্ প্রত্যয় — উ-কার গুণে ও-কার হয়েছে)।'
  },

  // ==================== EXTRA ENGLISH MCQs (18 → Total 34 English MCQs) ====================
  {
    id: 'mcq-en-17', subject: 'English', topic: 'Parallelism', exam: 'Both',
    q: 'Choose the sentence with correct Parallelism:',
    options: [
      'An assistant programmer must be good at coding, debugging, and to optimize SQL.',
      'An assistant programmer must be good at coding, debugging, and optimizing SQL.',
      'An assistant programmer must be good at code, debugging, and optimizing SQL.',
      'An assistant programmer must be good at coding, debug, and optimize SQL.'
    ],
    ans: 1,
    exp: 'All items in the list must share the same gerund form: coding, debugging, and optimizing.'
  },
  {
    id: 'mcq-en-18', subject: 'English', topic: 'Dangling Modifier', exam: 'Both',
    q: 'Identify the sentence WITHOUT a dangling modifier:',
    options: [
      'Running quickly, the bus was missed by Rahim.',
      'Having finished the SQL query, the results appeared on screen.',
      'Having finished the SQL query, Rahim verified the output carefully.',
      'While debugging the server, a power outage occurred.'
    ],
    ans: 2,
    exp: 'The doer of "Having finished the SQL query" MUST immediately follow the comma ("Rahim").'
  },
  {
    id: 'mcq-en-19', subject: 'English', topic: 'Causative Verbs', exam: 'Both',
    q: 'The IT head had the technician ____ the faulty fiber cable immediately.',
    options: ['to replace', 'replace', 'replaced', 'replacing'],
    ans: 1,
    exp: 'Causative "have + PERSON + Base Verb (V1)" → "had the technician replace". (For a THING: "had the cable replaced").'
  },
  {
    id: 'mcq-en-20', subject: 'English', topic: 'Causative Verbs', exam: 'Both',
    q: 'We need to get our university portal ____ before admission starts.',
    options: ['audit', 'to audit', 'audited', 'auditing'],
    ans: 2,
    exp: 'Causative "get + THING + V3 (past participle)" → "get our university portal audited".'
  },
  {
    id: 'mcq-en-21', subject: 'English', topic: 'Uncountable Nouns', exam: 'Both',
    q: 'Which sentence is grammatically CORRECT?',
    options: [
      'He gave me many useful advices and informations.',
      'He gave me an useful advice.',
      'He gave me a lot of useful advice and information.',
      'The equipments in the lab are brand new.'
    ],
    ans: 2,
    exp: 'Advice, information, equipment, furniture, news are uncountable — never take plural "-s" or "a/an" directly.'
  },
  {
    id: 'mcq-en-22', subject: 'English', topic: 'Comparison Error', exam: 'Both',
    q: 'The summer climate of Khulna is much warmer than ____.',
    options: ['Sylhet', 'that of Sylhet', 'those of Sylhet', 'Sylhet\'s one'],
    ans: 1,
    exp: 'Compare climate with climate (singular) → "that of Sylhet" (use "those of" for plural nouns).'
  },
  {
    id: 'mcq-en-23', subject: 'English', topic: 'Prepositions', exam: 'Both',
    q: 'Good engineers always abide ____ ethical standards and abstain ____ shortcuts.',
    options: ['with, to', 'by, from', 'to, of', 'on, from'],
    ans: 1,
    exp: 'Fixed appropriate prepositions: "abide BY" (rules/standards) and "abstain FROM".'
  },
  {
    id: 'mcq-en-24', subject: 'English', topic: 'Prepositions', exam: 'Both',
    q: 'This software update is compatible ____ Linux, and it consists ____ three core modules.',
    options: ['to, in', 'with, of', 'for, with', 'with, in'],
    ans: 1,
    exp: '"Compatible WITH" and "consist OF" (meaning comprised of).'
  },
  {
    id: 'mcq-en-25', subject: 'English', topic: 'Phrasal Verbs', exam: 'Both',
    q: 'Due to heavy cyclone warnings, the authority decided to "put off" the field inspection. "Put off" means:',
    options: ['Cancel permanently', 'Postpone / delay', 'Extinguish', 'Tolerate'],
    ans: 1,
    exp: 'Put off = postpone; Call off = cancel; Put out = extinguish; Put up with = tolerate.'
  },
  {
    id: 'mcq-en-26', subject: 'English', topic: 'Phrasal Verbs', exam: 'Both',
    q: 'The committee promised to "look into" the network security breach immediately. "Look into" means:',
    options: ['Ignore', 'Investigate', 'Take care of', 'Search a dictionary'],
    ans: 1,
    exp: 'Look into = investigate; Look after = take care of; Look up = search in reference; Look down upon = despise.'
  },
  {
    id: 'mcq-en-27', subject: 'English', topic: 'Idioms', exam: 'Both',
    q: 'What does the idiom "Once in a blue moon" mean?',
    options: ['Every month', 'Very rarely', 'At midnight', 'Unexpectedly lucky'],
    ans: 1,
    exp: '"Once in a blue moon" means something that happens very rarely.'
  },
  {
    id: 'mcq-en-28', subject: 'English', topic: 'Vocabulary', exam: 'Both',
    q: 'Choose the closest synonym of "MITIGATE":',
    options: ['Aggravate', 'Alleviate / Lessen', 'Multiply', 'Ignore'],
    ans: 1,
    exp: 'Mitigate means to make something less severe or painful (alleviate, reduce). Antonym: Aggravate.'
  },
  {
    id: 'mcq-en-29', subject: 'English', topic: 'Vocabulary', exam: 'Both',
    q: 'Choose the antonym of "FRUGAL":',
    options: ['Thrifty', 'Economical', 'Extravagant', 'Careful'],
    ans: 2,
    exp: 'Frugal = thrifty/economical with money or resources. Antonym: Extravagant / Lavish.'
  },
  {
    id: 'mcq-en-30', subject: 'English', topic: 'Vocabulary', exam: 'Both',
    q: 'Choose the closest synonym of "UBIQUITOUS":',
    options: ['Rare', 'Omnipresent / Found everywhere', 'Hidden', 'Outdated'],
    ans: 1,
    exp: 'Ubiquitous means present, appearing, or found everywhere (e.g., smartphones are ubiquitous today).'
  },
  {
    id: 'mcq-en-31', subject: 'English', topic: 'Analogy', exam: 'Petrobangla',
    q: 'COMPILER : CODE :: EDITOR : ____',
    options: ['Bookshop', 'Manuscript', 'Reader', 'Library'],
    ans: 1,
    exp: 'A Compiler checks and transforms Code; an Editor checks and refines a Manuscript.'
  },
  {
    id: 'mcq-en-32', subject: 'English', topic: 'Subject-Verb Agreement', exam: 'Both',
    q: 'The number of applicants this year ____ increased, while a number of seats ____ still vacant.',
    options: ['have, is', 'has, are', 'has, is', 'have, are'],
    ans: 1,
    exp: '"The number of" takes a SINGULAR verb (has); "A number of" (= several/many) takes a PLURAL verb (are).'
  },
  {
    id: 'mcq-en-33', subject: 'English', topic: 'Few vs Little', exam: 'Both',
    q: 'There is ____ hope of recovering the corrupted unbacked-up drive.',
    options: ['few', 'a few', 'little', 'many'],
    ans: 2,
    exp: '"Hope" is uncountable (so little, not few). Context implies almost no hope (negative) → "little" (without "a").'
  },
  {
    id: 'mcq-en-34', subject: 'English', topic: 'Redundancy', exam: 'Both',
    q: 'Which sentence is free from redundancy errors?',
    options: [
      'Please return back the router by Monday.',
      'We discussed about the Petrobangla architecture.',
      'The team comprises twelve skilled engineers.',
      'He cannot cope up with the tight schedule.'
    ],
    ans: 2,
    exp: '"Comprise" means "consist of" (no "of" needed). Return back, discuss about, and cope up with are all classic redundancy errors!'
  },

  // ==================== EXTRA MATH & ANALYTICAL MCQs (18 → Total 34 Math MCQs) ====================
  {
    id: 'mcq-mt-17', subject: 'Math', topic: 'Boat & Stream', exam: 'Petrobangla',
    q: 'A boat travels 24 km downstream in 2 hours and 24 km upstream in 3 hours. What is the speed of the stream?',
    options: ['10 km/h', '2 km/h', '4 km/h', '1 km/h'],
    ans: 1,
    exp: 'Downstream D = 24/2 = 12 km/h; Upstream U = 24/3 = 8 km/h. Stream speed s = (D − U)/2 = (12 − 8)/2 = 2 km/h.'
  },
  {
    id: 'mcq-mt-18', subject: 'Math', topic: 'Chain Rule', exam: 'Petrobangla',
    q: 'If 12 programmers write 24 modules in 8 days, how many days will 16 programmers take to write 48 modules?',
    options: ['10 days', '12 days', '14 days', '16 days'],
    ans: 1,
    exp: 'M₁D₁/W₁ = M₂D₂/W₂ → (12 × 8)/24 = (16 × D₂)/48 → 4 = D₂/3 → D₂ = 12 days!'
  },
  {
    id: 'mcq-mt-19', subject: 'Math', topic: 'LCM & HCF', exam: 'Both',
    q: 'The HCF and LCM of two numbers are 12 and 144 respectively. If one number is 36, what is the other number?',
    options: ['48', '36', '60', '72'],
    ans: 0,
    exp: 'Product of two numbers = HCF × LCM → 36 × x = 12 × 144 → x = 1728 / 36 = 48.'
  },
  {
    id: 'mcq-mt-20', subject: 'Math', topic: 'Average', exam: 'Petrobangla',
    q: 'The average age of 5 engineers is 28 years. When their manager joins, the average becomes 30 years. Manager\'s age?',
    options: ['36 years', '38 years', '40 years', '42 years'],
    ans: 2,
    exp: 'Shortcut: New Avg + (Old Count × Increase) = 30 + (5 × 2) = 40 years! (Check: 6×30 − 5×28 = 180 − 140 = 40).'
  },
  {
    id: 'mcq-mt-21', subject: 'Math', topic: 'Partnership', exam: 'Petrobangla',
    q: 'A invests Tk. 40,000 for 12 months and B invests Tk. 60,000 for 8 months. What is their profit-sharing ratio A : B?',
    options: ['2 : 3', '1 : 1', '3 : 2', '4 : 3'],
    ans: 1,
    exp: 'Profit ratio = (Capital × Time): A = 40,000 × 12 = 480,000; B = 60,000 × 8 = 480,000 → Ratio = 1 : 1!'
  },
  {
    id: 'mcq-mt-22', subject: 'Math', topic: 'Simple Interest', exam: 'Petrobangla',
    q: 'At what annual simple interest rate will a sum of money double itself in 8 years?',
    options: ['10%', '12.5%', '15%', '8%'],
    ans: 1,
    exp: 'Doubling means SI = P → P = (P × r × 8)/100 → r = 100 / 8 = 12.5%.'
  },
  {
    id: 'mcq-mt-23', subject: 'Math', topic: 'Algebra', exam: 'Both',
    q: 'If x − 1/x = 4, what is the value of x² + 1/x²?',
    options: ['14', '16', '18', '20'],
    ans: 2,
    exp: '(x − 1/x)² = x² + 1/x² − 2 → x² + 1/x² = 4² + 2 = 18.'
  },
  {
    id: 'mcq-mt-24', subject: 'Math', topic: 'Quadratic Roots', exam: 'Both',
    q: 'What is the sum and product of the roots of 2x² − 10x + 12 = 0?',
    options: ['Sum = 5, Product = 6', 'Sum = −5, Product = 6', 'Sum = 10, Product = 12', 'Sum = 6, Product = 5'],
    ans: 0,
    exp: 'For ax² + bx + c = 0: Sum = −b/a = −(−10)/2 = 5; Product = c/a = 12/2 = 6.'
  },
  {
    id: 'mcq-mt-25', subject: 'Math', topic: 'Series (AP)', exam: 'Both',
    q: 'What is the sum of the first 20 odd positive integers (1 + 3 + 5 + ... + 39)?',
    options: ['200', '380', '400', '420'],
    ans: 2,
    exp: 'Shortcut: Sum of first n odd numbers = n² = 20² = 400!'
  },
  {
    id: 'mcq-mt-26', subject: 'Math', topic: 'Geometry', exam: 'Both',
    q: 'How many diagonals does a regular octagon (8-sided polygon) have?',
    options: ['16', '20', '24', '28'],
    ans: 1,
    exp: 'Formula: n(n − 3)/2 = 8 × (8 − 3)/2 = 40 / 2 = 20 diagonals.'
  },
  {
    id: 'mcq-mt-27', subject: 'Math', topic: 'Geometry', exam: 'Both',
    q: 'If the radius of a circle is increased by 50%, by what percentage does its area increase?',
    options: ['50%', '100%', '125%', '150%'],
    ans: 2,
    exp: 'Area ∝ r². Successive % formula: 50 + 50 + (50 × 50)/100 = 100 + 25 = 125%!'
  },
  {
    id: 'mcq-mt-28', subject: 'Math', topic: 'Permutation', exam: 'Both',
    q: 'In how many distinct ways can the letters of the word "DATA" be arranged?',
    options: ['24', '12', '6', '16'],
    ans: 1,
    exp: '4 letters with "A" repeated 2 times → 4! / 2! = 24 / 2 = 12 ways.'
  },
  {
    id: 'mcq-mt-29', subject: 'Math', topic: 'Probability', exam: 'Both',
    q: 'Three fair coins are tossed together. What is the probability of getting AT LEAST ONE head?',
    options: ['1/8', '3/8', '7/8', '1/2'],
    ans: 2,
    exp: 'Shortcut: P(At least 1 Head) = 1 − P(All Tails) = 1 − (1/2)³ = 1 − 1/8 = 7/8.'
  },
  {
    id: 'mcq-mt-30', subject: 'Math', topic: 'Analytical (Direction)', exam: 'Both',
    q: 'Sabbir walks 6 km North, then turns right and walks 8 km East. How far is he from his starting point?',
    options: ['14 km', '10 km', '12 km', '9 km'],
    ans: 1,
    exp: 'Right triangle legs 6 and 8 → Hypotenuse = √(6² + 8²) = √(36 + 64) = √100 = 10 km (3-4-5 triple!).'
  },
  {
    id: 'mcq-mt-31', subject: 'Math', topic: 'Analytical (Mirror Clock)', exam: 'Both',
    q: 'If a clock shows 4:20, what time will appear in its mirror reflection?',
    options: ['7:40', '8:40', '7:20', '8:20'],
    ans: 0,
    exp: 'Mirror Clock Shortcut: Subtract from 11:60 → 11:60 − 4:20 = 7:40!'
  },
  {
    id: 'mcq-mt-32', subject: 'Math', topic: 'Analytical (Blood Relation)', exam: 'Both',
    q: 'Pointing to a man, Rina said, "He is the only son of my grandfather\'s only son." How is the man related to Rina?',
    options: ['Father', 'Uncle', 'Brother', 'Cousin'],
    ans: 2,
    exp: 'Grandfather\'s only son = Rina\'s Father. Father\'s only son = Rina\'s Brother!'
  },
  {
    id: 'mcq-mt-33', subject: 'Math', topic: 'Analytical (Calendar)', exam: 'Both',
    q: 'If 1 January 2025 was a Wednesday, what day of the week was 1 January 2026?',
    options: ['Wednesday', 'Thursday', 'Friday', 'Tuesday'],
    ans: 1,
    exp: '2025 is an ordinary year (365 days = 52 weeks + 1 odd day), so 1 Jan shifts forward by +1 day → Thursday!'
  },
  {
    id: 'mcq-mt-34', subject: 'Math', topic: 'Number System', exam: 'Petrobangla',
    q: 'What is the unit (last) digit of 7⁴³?',
    options: ['1', '3', '7', '9'],
    ans: 1,
    exp: 'Powers of 7 repeat unit digits in a cycle of 4: 7¹=7, 7²=9, 7³=3, 7⁴=1. 43 ÷ 4 leaves remainder 3 → 3rd in cycle = 3!'
  },

  // ==================== EXTRA GK MCQs (16 → Total 32 GK MCQs) ====================
  {
    id: 'mcq-gk-17', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'Which is the largest natural gas-producing field in Bangladesh (operated under Chevron PSC)?',
    options: ['Titas', 'Bibiyana (Habiganj)', 'Haripur', 'Bakhrabad'],
    ans: 1,
    exp: 'Bibiyana (Habiganj) is Bangladesh\'s highest daily gas-producing field; Titas (Brahmanbaria) has the largest total gas reserve.'
  },
  {
    id: 'mcq-gk-18', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'Where are Bangladesh\'s Floating Storage and Regasification Units (FSRU / LNG Terminals) located?',
    options: ['Mongla, Bagerhat', 'Moheshkhali, Cox\'s Bazar', 'Payra, Patuakhali', 'Kuakata'],
    ans: 1,
    exp: 'Bangladesh\'s operational LNG FSRU terminals are located off Moheshkhali Island in Cox\'s Bazar.'
  },
  {
    id: 'mcq-gk-19', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'Which Petrobangla subsidiary distributes natural gas in the Khulna & Barishal divisions?',
    options: ['Titas Gas', 'Karnaphuli Gas', 'Sundarban Gas Company Limited (SGCL)', 'Jalalabad Gas'],
    ans: 2,
    exp: 'Sundarban Gas (SGCL) serves Khulna/Barishal (great GK for BOTH Petrobangla & KUET in Khulna!).'
  },
  {
    id: 'mcq-gk-20', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'Maddhapara Granite Mining Company Limited (MGMCL), a Petrobangla subsidiary, is located in which district?',
    options: ['Sylhet', 'Dinajpur', 'Chattogram', 'Brahmanbaria'],
    ans: 1,
    exp: 'Both Maddhapara Hard Rock (Granite) Mine and Barapukuria Coal Mine are in Parbatipur, Dinajpur.'
  },
  {
    id: 'mcq-gk-21', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'Which Petrobangla subsidiary is dedicated to oil & gas exploration in Bangladesh?',
    options: ['GTCL', 'BAPEX', 'RPGCL', 'BGFCL'],
    ans: 1,
    exp: 'BAPEX = Bangladesh Petroleum Exploration and Production Company Limited (national exploration arm).'
  },
  {
    id: 'mcq-gk-22', subject: 'GK', topic: 'KUET Special', exam: 'KUET',
    q: 'In which area of Khulna is the KUET campus located?',
    options: ['Sonadanga', 'Fulbarigate', 'Khalishpur', 'Rupsha'],
    ans: 1,
    exp: 'KUET is located at Fulbarigate, Khulna (about 12 km north of Khulna city center).'
  },
  {
    id: 'mcq-gk-23', subject: 'GK', topic: 'Liberation War', exam: 'Both',
    q: 'Who was the FIRST Bir Sreshtho to be martyred during the 1971 Liberation War?',
    options: ['Hamidur Rahman', 'Munshi Abdur Rouf', 'Matiur Rahman', 'Mohiuddin Jahangir'],
    ans: 1,
    exp: 'Lance Naik Munshi Abdur Rouf (EPR) was martyred on 8 April 1971 (first Bir Sreshtho martyr); Hamidur Rahman was the youngest.'
  },
  {
    id: 'mcq-gk-24', subject: 'GK', topic: 'Liberation War', exam: 'Both',
    q: 'Which country was the FIRST to recognize independent Bangladesh on 6 December 1971?',
    options: ['Soviet Union', 'Bhutan', 'Nepal', 'Poland'],
    ans: 1,
    exp: 'Bhutan recognized Bangladesh first on 6 December 1971 (followed hours later on the same day by India).'
  },
  {
    id: 'mcq-gk-25', subject: 'GK', topic: 'Constitution', exam: 'Petrobangla',
    q: 'How many total Articles and Parts are in the Constitution of Bangladesh?',
    options: ['11 Parts, 153 Articles', '10 Parts, 140 Articles', '12 Parts, 160 Articles', '9 Parts, 150 Articles'],
    ans: 0,
    exp: 'The Constitution of Bangladesh consists of 1 Preamble, 11 Parts, 153 Articles, and 7 Schedules.'
  },
  {
    id: 'mcq-gk-26', subject: 'GK', topic: 'Constitution', exam: 'Petrobangla',
    q: 'Which Article of the Bangladesh Constitution guarantees "Freedom of Thought, Conscience and Speech"?',
    options: ['Article 27', 'Article 32', 'Article 39', 'Article 44'],
    ans: 2,
    exp: 'Article 39 guarantees Freedom of Thought, Conscience, Speech, and Press.'
  },
  {
    id: 'mcq-gk-27', subject: 'GK', topic: 'Bangladesh Affairs', exam: 'Both',
    q: 'Where is Bangladesh\'s first nuclear power plant (Rooppur, 2400 MW) located?',
    options: ['Rampal, Bagerhat', 'Ishwardi, Pabna', 'Matarbari, Cox\'s Bazar', 'Payra, Patuakhali'],
    ans: 1,
    exp: 'Rooppur Nuclear Power Plant (2×1200 MW VVER-1200 reactors with Russia) is located at Ishwardi, Pabna.'
  },
  {
    id: 'mcq-gk-28', subject: 'GK', topic: 'International', exam: 'Petrobangla',
    q: 'Where is the permanent Secretariat of BIMSTEC located?',
    options: ['Kathmandu', 'Dhaka', 'Bangkok', 'New Delhi'],
    ans: 1,
    exp: 'BIMSTEC Secretariat is located in Dhaka, Bangladesh! (SAARC Secretariat is in Kathmandu, Nepal).'
  },
  {
    id: 'mcq-gk-29', subject: 'GK', topic: 'International', exam: 'Petrobangla',
    q: 'Where are the headquarters of both the IMF and the World Bank located?',
    options: ['New York', 'Geneva', 'Washington, D.C.', 'London'],
    ans: 2,
    exp: 'Both Bretton Woods institutions (IMF and World Bank) are headquartered in Washington, D.C., USA.'
  },
  {
    id: 'mcq-gk-30', subject: 'GK', topic: 'ICT GK', exam: 'Both',
    q: 'Where are the landing stations for Bangladesh\'s 1st (SEA-ME-WE 4) and 2nd (SEA-ME-WE 5) submarine cables located?',
    options: ['Dhaka and Khulna', 'Cox\'s Bazar and Kuakata (Patuakhali)', 'Chattogram and Mongla', 'Sylhet and Cox\'s Bazar'],
    ans: 1,
    exp: 'SEA-ME-WE 4 lands at Cox\'s Bazar (2006) and SEA-ME-WE 5 lands at Kuakata, Patuakhali (2017).'
  },
  {
    id: 'mcq-gk-31', subject: 'GK', topic: 'ICT GK', exam: 'Both',
    q: 'What is the orbital slot of Bangladesh\'s first communications satellite, Bangabandhu-1 (launched 11 May 2018)?',
    options: ['90.5° East', '119.1° East', '105.0° East', '75.5° East'],
    ans: 1,
    exp: 'Bangabandhu-1 operates at 119.1° East geostationary orbital slot (built by Thales Alenia Space, launched by SpaceX Falcon 9).'
  },
  {
    id: 'mcq-gk-32', subject: 'GK', topic: 'ICT GK', exam: 'Both',
    q: 'Who is known as the world\'s first computer programmer?',
    options: ['Grace Hopper', 'Ada Lovelace', 'Alan Turing', 'John von Neumann'],
    ans: 1,
    exp: 'Ada Lovelace wrote the first published algorithm intended for Charles Babbage\'s Analytical Engine.'
  }
);

// ==================== EXTRA WRITTEN MODEL Q&As (+15 → Total 35 Full Solutions) ====================
WRITTEN_QA_BANK.push(
  {
    id: 'wr-cse-13', subject: 'CSE', badge: 'C Recursion & Pointer Trace', exam: 'Both',
    q: 'Trace the exact output of the following C code step-by-step:\n\nvoid fun(int n) {\n    if (n <= 0) return;\n    fun(n - 1);\n    printf("%d ", n);\n    fun(n - 2);\n}\nint main() { fun(3); }',
    ans: `Recursion Call Tree Trace for fun(3):
1. fun(3) calls fun(2):
   - fun(2) calls fun(1):
     - fun(1) calls fun(0) [returns]
     - prints 1
     - calls fun(-1) [returns]
   - prints 2
   - calls fun(0) [returns]
2. prints 3
3. calls fun(1):
   - fun(1) calls fun(0) [returns]
   - prints 1
   - calls fun(-1) [returns]

Exact Output: 1 2 3 1

Exam Tip: Always draw the small indented tree like above on rough margin — guarantees 0 trace mistakes!`
  },
  {
    id: 'wr-cse-14', subject: 'CSE', badge: 'DSA Handwritten Code', exam: 'KUET',
    q: 'Write a clean C/C++ function to reverse a Singly Linked List iteratively in O(n) time and O(1) space.',
    ans: `struct Node {
    int data;
    struct Node* next;
};

struct Node* reverseList(struct Node* head) {
    struct Node *prev = NULL, *curr = head, *nextNode = NULL;
    while (curr != NULL) {
        nextNode = curr->next;  // 1. Save next
        curr->next = prev;      // 2. Reverse link
        prev = curr;            // 3. Move prev forward
        curr = nextNode;        // 4. Move curr forward
    }
    return prev; // New head
}
/* Complexity: Time O(n), Auxiliary Space O(1). */`
  },
  {
    id: 'wr-cse-15', subject: 'CSE', badge: 'DSA Graph (Dijkstra)', exam: 'KUET',
    q: 'Run Dijkstra\'s Shortest Path Algorithm from Source A on directed graph:\nA→B(4), A→C(2), C→B(1), B→D(5), C→D(8), C→E(10), D→E(2). Show distance table.',
    ans: `Initialization: dist = { A:0, B:∞, C:∞, D:∞, E:∞ }, Visited = {}

Step 1: Pick A (0) → Relax B=4, C=2.
  dist = { A:0, B:4, C:2, D:∞, E:∞ } | Visited = {A}

Step 2: Pick C (2) → Relax B: min(4, 2+1)=3; D: 2+8=10; E: 2+10=12.
  dist = { A:0, B:3, C:2, D:10, E:12 } | Visited = {A, C}

Step 3: Pick B (3) → Relax D: min(10, 3+5)=8.
  dist = { A:0, B:3, C:2, D:8, E:12 } | Visited = {A, C, B}

Step 4: Pick D (8) → Relax E: min(12, 8+2)=10.
  dist = { A:0, B:3, C:2, D:8, E:10 } | Visited = {A, C, B, D}

Step 5: Pick E (10) → Done!
Final Shortest Distances from A: A=0, B=3 (A→C→B), C=2, D=8 (A→C→B→D), E=10 (A→C→B→D→E).`
  },
  {
    id: 'wr-cse-16', subject: 'CSE', badge: 'DBMS ER-to-Schema', exam: 'Both',
    q: 'Design a normalized Relational Schema (with PK & FK) for a Petrobangla Smart Gas Billing System (Customers, Meters, Monthly Bills, Payments).',
    ans: `1. Customer(customer_id [PK], full_name, nid UNIQUE, phone, address, zone_id [FK])
2. GasMeter(meter_id [PK], serial_no UNIQUE, customer_id [FK], meter_type, install_date, status)
3. MonthlyBill(bill_id [PK], meter_id [FK], billing_month, prev_reading, curr_reading, units_used, amount_bdt, due_date, bill_status)
   -- Note: UNIQUE(meter_id, billing_month) prevents duplicate billing!
4. Payment(payment_id [PK], bill_id [FK], paid_amount, paid_at, channel, trx_id UNIQUE)

Relationships:
• Customer (1) ── (N) GasMeter (one customer can own multiple connections)
• GasMeter (1) ── (N) MonthlyBill
• MonthlyBill (1) ── (N) Payment (supports partial/installment payments if needed)
• Fully in 3NF — zero redundancy & audit-ready!`
  },
  {
    id: 'wr-cse-17', subject: 'CSE', badge: 'SQL Advanced Queries', exam: 'Both',
    q: 'Using Orders(order_id, cust_id, amount, order_date) and Customers(cust_id, name, city). Write SQL to:\n(a) Find customers who NEVER placed an order\n(b) Top 3 customers by total spend\n(c) Delete duplicate emails keeping lowest id.',
    ans: `-- (a) Customers who NEVER placed an order (LEFT JOIN + IS NULL)
SELECT c.cust_id, c.name
FROM Customers c
LEFT JOIN Orders o ON c.cust_id = o.cust_id
WHERE o.order_id IS NULL;

-- (b) Top 3 customers by total spend
SELECT c.name, SUM(o.amount) AS total_spent
FROM Customers c
JOIN Orders o ON c.cust_id = o.cust_id
GROUP BY c.cust_id, c.name
ORDER BY total_spent DESC
LIMIT 3;

-- (c) Delete duplicate emails keeping lowest id (Users(id, email))
DELETE u1 FROM Users u1
JOIN Users u2
  ON u1.email = u2.email AND u1.id > u2.id;`
  },
  {
    id: 'wr-cse-18', subject: 'CSE', badge: 'OS Banker\'s Algorithm', exam: 'Both',
    q: 'Given 3 processes & 3 resource types (A, B, C). Available = [3, 3, 2].\nAllocation: P0=[0,1,0], P1=[2,0,0], P2=[3,0,2]\nMax:        P0=[7,5,3], P1=[3,2,2], P2=[9,0,2]\nFind Need matrix and check if the system is in a Safe State.',
    ans: `Step 1: Compute Need = Max − Allocation
• P0: [7,5,3] − [0,1,0] = [7, 4, 3]
• P1: [3,2,2] − [2,0,0] = [1, 2, 2]
• P2: [9,0,2] − [3,0,2] = [6, 0, 0]

Step 2: Find Safe Sequence (Work = Available = [3, 3, 2]):
1. Check P1: Need [1,2,2] ≤ Work [3,3,2] ✓ → Run P1!
   New Work = [3,3,2] + Alloc(P1)[2,0,0] = [5, 3, 2]
2. Check P0: Need [7,4,3] ≤ [5,3,2] ✗ (wait)
3. Check P2: Need [6,0,0] ≤ [5,3,2] ✗ (wait)

Result: Neither P0 nor P2 can proceed after P1!
System is in an UNSAFE STATE (deadlock possible if P0 & P2 request their full max).`
  },
  {
    id: 'wr-cse-19', subject: 'CSE', badge: 'DLD K-Map Simplification', exam: 'KUET',
    q: 'Simplify the 4-variable Boolean function F(A, B, C, D) = Σm(0, 1, 2, 5, 8, 9, 10) using K-Map.',
    ans: `4-Variable K-Map (AB rows: 00,01,11,10 | CD cols: 00,01,11,10):
      CD: 00  01  11  10
AB 00:    1   1   0   1    (m0, m1, m2)
AB 01:    0   1   0   0    (m5)
AB 11:    0   0   0   0
AB 10:    1   1   0   1    (m8, m9, m10)

Optimal Prime Implicant Groups:
1. Quad (m0, m1, m8, m9)  → B'C'
2. Quad (m0, m2, m8, m10) → B'D' (corner wrap-around!)
3. Pair (m1, m5)          → A'C'D

Minimal SOP Expression:
F(A, B, C, D) = B'C' + B'D' + A'C'D`
  },
  {
    id: 'wr-cse-20', subject: 'CSE', badge: 'Networking Handshake & DNS', exam: 'Both',
    q: 'Explain TCP 3-Way Handshake and trace what happens when a user visits https://kuet.ac.bd in a browser.',
    ans: `Part A — TCP 3-Way Handshake:
1. Client → Server: SYN (seq = x)  [Client requests connection]
2. Server → Client: SYN-ACK (seq = y, ack = x + 1)  [Server accepts & syncs]
3. Client → Server: ACK (ack = y + 1)  [Connection ESTABLISHED]

Part B — Visiting https://kuet.ac.bd:
1. DNS Resolution: Browser checks cache → OS → ISP Recursive Resolver → Root → .bd TLD → Authoritative NS → returns KUET server IP.
2. TCP 3-Way Handshake on Port 443.
3. TLS Handshake: Server sends SSL Certificate (verified by CA), both agree on symmetric session key (AES) via ECDHE/RSA.
4. Encrypted HTTP GET "/" request sent; Server returns HTTP 200 OK + HTML/CSS/JS.
5. Browser builds DOM + CSSOM → Render Tree → Paints KUET homepage.`
  },
  {
    id: 'wr-cse-21', subject: 'CSE', badge: 'Software Engg (UML)', exam: 'Both',
    q: 'Sketch the Use Case Actors & Class Diagram blueprint for an Online University Admission System (KUET).',
    ans: `Use Case Diagram Actors & Key Use Cases:
• Applicant: Register Account, Fill Form, Pay Fee, Download Admit Card, Check Result.
• Admin / Admission Officer: Publish Circular, Verify Applications, Generate Seat Plan, Publish Merit List.
• Payment Gateway (External System): Process Fee, Send Confirmation Callback.

Core Classes (Class Diagram):
1. Applicant { -id, -name, -hscRoll, -gpa | +apply(), +downloadAdmit() }
2. Application { -appId, -status, -submittedAt | +verify(), +assignRoll() }
3. Payment { -trxId, -amount, -paidAt | +verifyPayment() }
4. ExamResult { -rollNo, -score, -meritPos | +publish() }

Relationships:
Applicant (1) ── (1..*) Application (1) ── (1) Payment
Application (1) ── (0..1) ExamResult`
  },
  {
    id: 'wr-cse-22', subject: 'CSE', badge: 'System & Linux Troubleshooting', exam: 'KUET',
    q: 'A campus lab PC cannot open any website even though Wi-Fi/LAN shows connected. Write a structured diagnostic checklist using CLI commands.',
    ans: `Step-by-Step Troubleshooting Flow (Bottom-Up OSI):
1. Check Local IP & Gateway:
   > ipconfig /all (Windows)  or  ip a && ip route (Linux)
   - If IP starts with 169.254.x.x → DHCP server failed! Run: ipconfig /release && ipconfig /renew.
2. Test Local Stack & Gateway (Layer 3):
   > ping 127.0.0.1 (NIC/TCP stack OK?)
   > ping <default-gateway-ip> (Local LAN OK?)
3. Test External Internet Connectivity:
   > ping 8.8.8.8 (If succeeds, internet works — problem is DNS!)
4. Test DNS Resolution:
   > nslookup kuet.ac.bd (If fails → switch DNS to 8.8.8.8 / 1.1.1.1 or ipconfig /flushdns)
5. Trace Route / Firewall / Port Check:
   > tracert kuet.ac.bd  |  netstat -ano  |  Check Proxy & Firewall rules on port 80/443.`
  },
  {
    id: 'wr-bn-3', subject: 'Bangla', badge: 'বাংলা ব্যাকরণ লিখিত সেট', exam: 'Petrobangla',
    q: 'এককথায় উত্তর দিন (সন্ধি, সমাস, কারক ও এককথায় প্রকাশ — Petrobangla Written Format):\n১. সন্ধি বিচ্ছেদ করুন: নাবিক, নিরোগ\n২. ব্যাসবাক্যসহ সমাস নির্ণয়: ত্রিফলা, বেতার\n৩. এককথায় প্রকাশ: যিনি বেশি কথা বলেন, যা পূর্বে ছিল এখন নেই',
    ans: `উত্তরমালা:
১. সন্ধি বিচ্ছেদ:
   • নাবিক = নৌ + ইক (স্বরসন্ধি)
   • নিরোগ = নিঃ + রোগ (বিসর্গ সন্ধি)

২. ব্যাসবাক্যসহ সমাস:
   • ত্রিফলা = ত্রি (তিন) ফলের সমাহার — দ্বিগু সমাস
   • বেতার = নেই (বে) তার যার — নঞ্ বহুব্রীহি সমাস

৩. এককথায় প্রকাশ:
   • যিনি বেশি কথা বলেন = বাচাল
   • যা পূর্বে ছিল এখন নেই = ভূতপূর্ব`
  },
  {
    id: 'wr-bn-4', subject: 'Bangla', badge: 'বাংলা অনুচ্ছেদ (Written)', exam: 'Petrobangla',
    q: 'সংক্ষিপ্ত অনুচ্ছেদ লিখুন: "ডিজিটাল বাংলাদেশ ও সাইবার নিরাপত্তা" (১০–১২ বাক্যে পরীক্ষা উপযোগী মডেল)।',
    ans: `ডিজিটাল বাংলাদেশ ও সাইবার নিরাপত্তা:
তথ্যপ্রযুক্তির ব্যাপক প্রসারের ফলে বর্তমানে বাংলাদেশের ব্যাংকিং, জ্বালানি, শিক্ষা, স্বাস্থ্য ও সরকারি সেবা দ্রুত ডিজিটালাইজড হচ্ছে। ঘরে বসেই অনলাইন বিল পরিশোধ, ই-টেন্ডারিং ও স্মার্ট সেবা পাওয়া এখন বাস্তবতা। তবে এই ডিজিটাল রূপান্তরের সাথে সাথে সাইবার অপরাধ, ডেটা চুরি, র‍্যানসমওয়্যার এবং ফিশিং আক্রমণের ঝুঁকিও বহুগুণ বেড়েছে। বিশেষ করে রাষ্ট্রীয় গুরুত্বপূর্ণ তথ্য পরিকাঠামো যেমন— জ্বালানি খাত (পেট্রোবাংলা), ব্যাংকিং ও বিশ্ববিদ্যালয় ডেটাবেজ সুরক্ষিত রাখা এখন জাতীয় নিরাপত্তার অংশ। সাইবার নিরাপত্তা নিশ্চিত করতে শক্তিশালী এনক্রিপশন, নিয়মিত সিকিউরিটি অডিট, মাল্টি-ফ্যাক্টর অথেনটিকেশন এবং দক্ষ আইটি জনবল গড়ে তোলা জরুরি। পাশাপাশি সাধারণ নাগরিকদের ডিজিটাল সচেতনতা বৃদ্ধি ও যুগোপযোগী সাইবার আইনের সঠিক প্রয়োগ নিশ্চিত করতে হবে। নিরাপদ সাইবার স্পেসই টেকসই ও স্মার্ট বাংলাদেশের ভিত্তি সুদৃঢ় করবে।`
  },
  {
    id: 'wr-en-4', subject: 'English', badge: 'Focus Writing (KUET)', exam: 'KUET',
    q: 'Write a crisp Focus Essay (150–180 words) on: "Digital Automation and ERP Systems in Public Engineering Universities".',
    ans: `Digital Automation and ERP Systems in Public Engineering Universities

Modern engineering universities like KUET serve thousands of students, researchers, and faculty members every day. Manual paper-based workflows for admission, course registration, examination grading, and hostel administration are slow, error-prone, and difficult to audit. Implementing an integrated Enterprise Resource Planning (ERP) system transforms campus governance into a fast, transparent, and data-driven ecosystem.

Through centralized digital portals, students can seamlessly complete online registration, fee payments, library access, and instant transcript verification. Faculty and administrators gain automated attendance analytics, real-time inventory tracking, and tamper-proof result processing backed by role-based access control (RBAC) and audit logs. Furthermore, automated backups, high-availability load balancing during admission peaks, and robust cybersecurity (TLS encryption, parameterized queries, and multi-factor authentication) ensure uninterrupted reliability.

In conclusion, smart ERP automation not only eliminates bureaucratic bottlenecks but also empowers engineering universities to focus their full energy on academic excellence and cutting-edge research.`
  },
  {
    id: 'wr-mt-4', subject: 'Math', badge: 'Written Mixture & Boat', exam: 'Petrobangla',
    q: 'A vessel contains 80 liters of milk and water in the ratio 3:1. How many liters of water must be added to reverse the ratio to 1:3?',
    ans: `Step-by-step Written Solution:
• Total mixture = 80 liters
• Initial Ratio (Milk : Water) = 3 : 1  (Total parts = 3 + 1 = 4)
• Initial Milk = (3/4) × 80 = 60 liters
• Initial Water = (1/4) × 80 = 20 liters

Let x liters of water be added. Milk remains unchanged (60 liters).
According to condition:
  60 / (20 + x) = 1 / 3
  ⇒ 20 + x = 180
  ⇒ x = 180 − 20 = 160 liters.

Answer: 160 liters of water must be added.`
  },
  {
    id: 'wr-mt-5', subject: 'Math', badge: 'Written Algebra & AP', exam: 'Both',
    q: 'The sum of three consecutive terms of an Arithmetic Progression (AP) is 27, and their product is 648. Find the three numbers.',
    ans: `Step-by-step Written Solution:
• Let the three consecutive AP terms be (a − d), a, and (a + d).
• Sum: (a − d) + a + (a + d) = 27
  ⇒ 3a = 27  ⇒ a = 9.

• Product: (9 − d) × 9 × (9 + d) = 648
  ⇒ (81 − d²) × 9 = 648
  ⇒ 81 − d² = 648 / 9 = 72
  ⇒ d² = 81 − 72 = 9
  ⇒ d = ±3.

• Therefore, the three numbers are: 9 − 3, 9, 9 + 3 = 6, 9, and 12.
(Check: 6 + 9 + 12 = 27 ✓ | 6 × 9 × 12 = 648 ✓)`
  }
);
