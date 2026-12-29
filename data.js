// Complete Study Plan Data for Petrobangla & KUET Assistant Programmer (CSE)
// 60-Day Plan | 4-5 Hours/Day | English + Bangla Mix

const EXAM_PROFILES = [
  {
    id: 'petrobangla',
    name: 'Petrobangla — Assistant Programmer',
    grade: 'Grade-9 (National Pay Scale)',
    agency: 'Usually BUET / IBA / MIST Pattern',
    format: 'Hybrid (MCQ + Written) or MCQ Screening → Written → Viva',
    marksSplit: [
      { label: 'Non-Departmental (Bangla, English, Math, Analytical, GK)', share: '~50–60%' },
      { label: 'Departmental CSE (Written Code, SQL, Subnetting, Core CSE)', share: '~40–50%' }
    ],
    keyFocus: [
      'Speed & accuracy in Non-Departmental MCQ (Bangla, English, Math, GK)',
      'Handwritten C/C++ output tracing, SQL JOIN/Subquery, IPv4 Subnetting',
      'Petrobangla, Gas/Energy Sector & Bangladesh Affairs GK for MCQ & Viva'
    ]
  },
  {
    id: 'kuet',
    name: 'KUET — Assistant Programmer',
    grade: 'Grade-9 (Engineering University)',
    agency: 'University Technical Selection Committee',
    format: 'Core CSE Written (+ MCQ if high applicants) → Practical / Viva',
    marksSplit: [
      { label: 'Departmental CSE (Coding, DSA, DBMS, Networks, OS, DLD/COA)', share: '~70–85%' },
      { label: 'Non-Departmental (English, Analytical Math, ICT & BD GK)', share: '~15–30%' }
    ],
    keyFocus: [
      'Clean syntax-free handwritten code (C/C++/OOP) & dry-run tracing',
      'Deep CSE problem solving: DSA complexity, ER/Normalization, OS math, K-Map',
      'University IT systems, Web tech (HTML/CSS/JS/Backend) & Practical/Viva readiness'
    ]
  }
];

const SYLLABUS = [
  // ==================== PART A: DEPARTMENTAL (CSE) ====================
  {
    id: 'cse-prog',
    track: 'departmental',
    title: '1. Programming & OOP (C, C++, Java/Python)',
    icon: '💻',
    weight: 'Very High',
    desc: 'Handwritten coding, output tracing & OOP concepts — #1 priority for both KUET & Petrobangla.',
    topics: [
      {
        id: 'prog-1',
        title: 'C Fundamentals, Operators & Output Tracing',
        subtopics: 'Data types, storage classes (static, extern, auto, register), operator precedence, pre/post increment, bitwise operators, printf/scanf traps',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 1–2',
        tip: 'Paper-e loop ar pointer trace kore output ber korar daily 10ta MCQ practice koro.'
      },
      {
        id: 'prog-2',
        title: 'Control Flow, Functions & Recursion',
        subtopics: 'Switch-case fallthrough, nested loops, call by value vs reference, recursion stack trace, tail recursion',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 2–3',
        tip: 'Recursive function (factorial, Fibonacci, Tower of Hanoi) trace tree akte shikho.'
      },
      {
        id: 'prog-3',
        title: 'Pointers, Arrays, Strings & Dynamic Memory',
        subtopics: 'Pointer arithmetic, array of pointers vs pointer to array, string library functions, malloc/calloc/realloc/free, memory leak & dangling pointer',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 4–5',
        tip: 'Pointer + 2D array output tracing BUET ar KUET-er favorite question.'
      },
      {
        id: 'prog-4',
        title: 'Structures, Unions, Enums & File I/O',
        subtopics: 'Struct vs Union memory size & padding, typedef, bit fields, fopen/fread/fwrite/fprintf modes',
        format: 'MCQ',
        exam: 'Both',
        priority: 'Medium',
        days: 'Day 6',
        tip: 'Struct vs Union size calculation MCQ-te bar bar ashe.'
      },
      {
        id: 'prog-5',
        title: 'OOP Core Pillars & Design Principles',
        subtopics: 'Encapsulation, Inheritance (types & diamond problem), Polymorphism (compile-time vs runtime), Abstraction, Coupling vs Cohesion',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 7–8',
        tip: 'Protiti pillar-er real-world example + choto C++/Java code likhe practice koro.'
      },
      {
        id: 'prog-6',
        title: 'C++ / Java / Python OOP Mechanics',
        subtopics: 'Constructors/Destructors, access specifiers, virtual function & vtable, abstract class vs interface, overloading vs overriding, exception handling, static/final',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 9–10',
        tip: 'Abstract class vs Interface, Overloading vs Overriding table kore mukhosto rakho.'
      },
      {
        id: 'prog-7',
        title: 'Handwritten Coding Problems (Written Special)',
        subtopics: 'Prime/Sieve, GCD/LCM, Palindrome, Anagram, Frequency count, String reverse without library, Matrix transpose/multiply, Pattern printing, Second largest element',
        format: 'Written',
        exam: 'Both',
        priority: 'High',
        days: 'Day 41–43',
        tip: 'IDE chara khata-kolome error-free C/C++ code likhar obhyash koro.'
      }
    ]
  },
  {
    id: 'cse-dsa',
    track: 'departmental',
    title: '2. Data Structures & Algorithms (DSA)',
    icon: '🌳',
    weight: 'Very High',
    desc: 'Core problem-solving, complexity analysis, tree/graph traversals & sorting dry runs.',
    topics: [
      {
        id: 'dsa-1',
        title: 'Asymptotic Analysis & Recurrence Relations',
        subtopics: 'Big-O, Omega, Theta notations, Master Theorem, best/average/worst case complexity of nested loops & recursive functions',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 11',
        tip: 'Master Theorem-er 3ta case + loop complexity shortcut formula chart banay rakho.'
      },
      {
        id: 'dsa-2',
        title: 'Arrays, Linked Lists, Stacks & Queues',
        subtopics: 'Singly/Doubly/Circular LL insertion & deletion, Stack applications (Infix to Postfix/Prefix conversion & evaluation), Circular Queue, Deque, Priority Queue',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 12–13',
        tip: 'Infix → Postfix step-by-step table written-e khub common.'
      },
      {
        id: 'dsa-3',
        title: 'Trees: Binary Tree, BST, AVL & Heap',
        subtopics: 'Inorder/Preorder/Postorder traversal, tree reconstruction from traversals, BST insertion/deletion, AVL rotations (LL/RR/LR/RL), Min/Max Heap & Heapify',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 14–15',
        tip: 'Preorder + Inorder theke Binary Tree draw kora ar BST delete kora practice koro.'
      },
      {
        id: 'dsa-4',
        title: 'Hashing & Collision Resolution',
        subtopics: 'Hash functions, load factor, separate chaining, open addressing (linear probing, quadratic probing, double hashing)',
        format: 'Both',
        exam: 'Both',
        priority: 'Medium',
        days: 'Day 16',
        tip: 'Hash table insertion with linear probing numerical problem solve koro.'
      },
      {
        id: 'dsa-5',
        title: 'Searching & Sorting Algorithms',
        subtopics: 'Linear vs Binary Search, Bubble, Selection, Insertion, Merge Sort, Quick Sort (partitioning), Heap Sort, Counting/Radix Sort — stability, in-place & complexities',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 21–22',
        tip: 'Shob sorting algo-r Best/Avg/Worst Time, Space, Stable kina ekta table-e mukhosto rakho.'
      },
      {
        id: 'dsa-6',
        title: 'Graph Algorithms (BFS, DFS, MST, Shortest Path)',
        subtopics: 'Adjacency matrix vs list, BFS & DFS traversal, Cycle detection, Topological Sort, Prim\'s & Kruskal\'s MST, Dijkstra, Bellman-Ford, Floyd-Warshall',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 23–25',
        tip: 'Graph deya thakle Dijkstra ar Prim/Kruskal step-by-step khata-e solve koro.'
      },
      {
        id: 'dsa-7',
        title: 'Algorithm Paradigms: Greedy, Divide & Conquer, DP',
        subtopics: 'Fractional vs 0/1 Knapsack, Huffman Coding, Activity Selection, LCS, LIS, Coin Change, Matrix Chain Multiplication, Backtracking (N-Queens basics)',
        format: 'Written',
        exam: 'KUET',
        priority: 'Medium',
        days: 'Day 26–27',
        tip: 'Greedy vs DP difference ar Huffman Tree construction KUET written-e ashte pare.'
      }
    ]
  },
  {
    id: 'cse-dbms',
    track: 'departmental',
    title: '3. Database Management Systems (DBMS & SQL)',
    icon: '🗄️',
    weight: 'Very High',
    desc: 'SQL queries, ER diagrams, normalization & ACID — guaranteed marks in every IT exam.',
    topics: [
      {
        id: 'dbms-1',
        title: 'DBMS Architecture, Keys & Relational Model',
        subtopics: '3-Schema architecture, Data independence, Super/Candidate/Primary/Foreign/Composite/Alternate keys, Referential integrity constraints',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 17',
        tip: 'Candidate key ber korar attribute closure method shikhe rakhba.'
      },
      {
        id: 'dbms-2',
        title: 'ER & EER Diagram Design and Schema Mapping',
        subtopics: 'Entities, Weak entities, Attributes (multivalued, derived), Cardinality (1:1, 1:N, M:N), Generalization/Specialization, Converting ER diagram to SQL tables',
        format: 'Written',
        exam: 'Both',
        priority: 'High',
        days: 'Day 18',
        tip: 'Hospital / University / Gas Billing system-er ER diagram draw kore practice koro.'
      },
      {
        id: 'dbms-3',
        title: 'Functional Dependencies & Normalization',
        subtopics: 'Anomalies (insert/update/delete), 1NF, 2NF, 3NF, BCNF, 4NF, Lossless join & dependency preservation',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 19',
        tip: 'Unnormalized table-ke 1NF → 2NF → 3NF-e break kora written-e khub common.'
      },
      {
        id: 'dbms-4',
        title: 'SQL Queries: DDL, DML, Grouping & Aggregates',
        subtopics: 'CREATE/ALTER/DROP, INSERT/UPDATE/DELETE, TRUNCATE vs DELETE vs DROP, WHERE vs HAVING, GROUP BY, COUNT/SUM/AVG/MAX/MIN, LIKE, BETWEEN, DISTINCT',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 20',
        tip: 'WHERE vs HAVING ar DELETE vs TRUNCATE vs DROP viva + written duitatei ashe.'
      },
      {
        id: 'dbms-5',
        title: 'Advanced SQL: Joins, Subqueries, Views & Triggers',
        subtopics: 'INNER, LEFT, RIGHT, FULL OUTER, SELF JOIN, Correlated Subqueries, 2nd/Nth Highest Salary query, UNION vs UNION ALL, Views, Triggers, Stored Procedures',
        format: 'Written',
        exam: 'Both',
        priority: 'High',
        days: 'Day 28–29',
        tip: '2nd highest salary, dept-wise max salary, ar 3-table JOIN query chokh bondho kore likhte parba!'
      },
      {
        id: 'dbms-6',
        title: 'Transactions, ACID, Concurrency & Indexing',
        subtopics: 'ACID properties, Transaction states, Dirty/Non-repeatable/Phantom reads, Conflict serializability, 2-Phase Locking (2PL), B-Tree vs B+ Tree indexing, Clustered vs Non-clustered index',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 30',
        tip: 'ACID short note ar Precedence Graph diye serializability check kora practice koro.'
      },
      {
        id: 'dbms-7',
        title: 'Relational Algebra & NoSQL Basics',
        subtopics: 'Selection (σ), Projection (π), Rename, Join, Division operators; SQL vs NoSQL (CAP Theorem, MongoDB document model)',
        format: 'MCQ',
        exam: 'KUET',
        priority: 'Medium',
        days: 'Day 31',
        tip: 'Basic Relational Algebra symbols ar CAP theorem MCQ-er jonno dekhe rakho.'
      }
    ]
  },
  {
    id: 'cse-net',
    track: 'departmental',
    title: '4. Computer Networks & Cyber Security',
    icon: '🌐',
    weight: 'Very High',
    desc: 'OSI/TCP-IP, IPv4 Subnetting/VLSM math, routing protocols & network security.',
    topics: [
      {
        id: 'net-1',
        title: 'OSI 7-Layer & TCP/IP Reference Models',
        subtopics: 'Functions of each layer, PDU names (Bits, Frame, Packet, Segment), Devices per layer (Repeater, Hub, Bridge, Switch, Router, Gateway), Encapsulation',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 32',
        tip: 'Layer → PDU → Device → Protocol ekta master chart banay dekho.'
      },
      {
        id: 'net-2',
        title: 'IPv4 Addressing, Subnetting, CIDR & VLSM Math',
        subtopics: 'Class A/B/C/D/E ranges, Private vs Public IP, Loopback, Network/Broadcast address, Usable hosts, Subnet mask, CIDR notation, VLSM allocation math',
        format: 'Written',
        exam: 'Both',
        priority: 'High',
        days: 'Day 33–34',
        tip: 'Guaranteed written math! Protidin 3-4ta subnetting/VLSM problem solve koro.'
      },
      {
        id: 'net-3',
        title: 'IPv6, NAT, ARP, DHCP & DNS',
        subtopics: 'IPv4 vs IPv6 (128-bit, header simplification), NAT/PAT, ARP vs RARP, DHCP DORA process, DNS recursive vs iterative query',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 35',
        tip: 'DHCP DORA ar DNS lookup flow short note hisebe ashte pare.'
      },
      {
        id: 'net-4',
        title: 'Transport Layer: TCP vs UDP & Congestion Control',
        subtopics: 'TCP 3-way handshake, 4-way termination, Flow control (Sliding Window), Congestion control (Slow Start, AIMD), Error detection (CRC, Checksum, Parity)',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 36',
        tip: 'TCP vs UDP comparison ar 3-way handshake diagram-shoho practice koro.'
      },
      {
        id: 'net-5',
        title: 'Routing Protocols, Switching & Port Numbers',
        subtopics: 'Static vs Dynamic routing, Distance Vector (RIP) vs Link State (OSPF), BGP, CSMA/CD vs CSMA/CA, VLAN, Well-known ports (HTTP 80, HTTPS 443, FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53, POP3 110, IMAP 143)',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 37',
        tip: 'Well-known port numbers list MCQ-te 100% common.'
      },
      {
        id: 'net-6',
        title: 'Network & Cyber Security Fundamentals',
        subtopics: 'CIA Triad, Symmetric (AES/DES) vs Asymmetric (RSA) encryption, Hashing (SHA-256), Digital Signature, SSL/TLS, Firewall, IDS/IPS, VPN tunneling, Common attacks (Phishing, DDoS, MITM, SQLi, XSS, CSRF)',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 38',
        tip: 'SQL Injection, XSS, Symmetric vs Asymmetric & VPN short note ready rakho.'
      }
    ]
  },
  {
    id: 'cse-os',
    track: 'departmental',
    title: '5. Operating Systems (OS)',
    icon: '⚙️',
    weight: 'High',
    desc: 'CPU scheduling math, deadlocks, synchronization & virtual memory paging.',
    topics: [
      {
        id: 'os-1',
        title: 'OS Concepts, Processes, Threads & System Calls',
        subtopics: 'Kernel vs User mode, Process 5-state diagram, PCB, Context Switching, Process vs Thread, User-level vs Kernel-level threads, Fork() output tracing',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 21',
        tip: 'Process state diagram ar Process vs Thread table bhalo kore dekho.'
      },
      {
        id: 'os-2',
        title: 'CPU Scheduling & Gantt Chart Calculations',
        subtopics: 'FCFS, SJF (Preemptive/Non-preemptive), Priority Scheduling, Round Robin (Time Quantum), Calculating Avg Waiting Time & Turnaround Time',
        format: 'Written',
        exam: 'Both',
        priority: 'High',
        days: 'Day 22–23',
        tip: 'Gantt chart ake Avg Waiting Time & Turnaround Time ber kora written-e khub ashe.'
      },
      {
        id: 'os-3',
        title: 'Process Synchronization & Deadlocks',
        subtopics: 'Race condition, Critical section, Semaphore vs Mutex, 4 Coffman conditions for Deadlock, Prevention/Avoidance/Detection, Banker\'s Algorithm safe sequence',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 24–25',
        tip: 'Banker\'s Algorithm diye Safe Sequence check kora 2-3 bar solve kore rakho.'
      },
      {
        id: 'os-4',
        title: 'Memory Management, Paging & Virtual Memory',
        subtopics: 'Internal vs External fragmentation, First/Best/Worst Fit, Paging vs Segmentation, Logical to Physical address translation, TLB, Demand Paging, Thrashing',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 26',
        tip: 'Paging address bits math (page size, frame size, page table size) practice koro.'
      },
      {
        id: 'os-5',
        title: 'Page Replacement & Disk Scheduling Math',
        subtopics: 'FIFO (Belady\'s Anomaly), LRU, Optimal page fault counting; Disk scheduling: FCFS, SSTF, SCAN, C-SCAN, LOOK; File allocation methods & Linux basic commands',
        format: 'Written',
        exam: 'Both',
        priority: 'High',
        days: 'Day 27',
        tip: 'Reference string theke FIFO/LRU/Optimal page fault count kora easy & high-scoring.'
      }
    ]
  },
  {
    id: 'cse-dld',
    track: 'departmental',
    title: '6. Digital Logic Design (DLD) & Computer Architecture',
    icon: '🔌',
    weight: 'High (KUET)',
    desc: 'Number conversions, Boolean/K-Map, Flip-Flops, Cache memory & Pipelining.',
    topics: [
      {
        id: 'dld-1',
        title: 'Number Systems & Binary Arithmetic',
        subtopics: 'Binary/Octal/Decimal/Hex conversions, 1\'s & 2\'s complement subtraction, BCD, Gray Code, Excess-3, IEEE 754 Floating point basics',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 14',
        tip: '2\'s complement subtraction ar fractional binary conversion khub druto korte shikho.'
      },
      {
        id: 'dld-2',
        title: 'Boolean Algebra, Logic Gates & K-Map',
        subtopics: 'De Morgan\'s laws, SOP/POS, Universal gates (NAND/NOR implementation), 3-variable & 4-variable K-Map simplification with Don\'t Care',
        format: 'Both',
        exam: 'KUET',
        priority: 'High',
        days: 'Day 15–16',
        tip: '4-variable K-Map minimize kore NAND gate diye circuit draw kora practice koro.'
      },
      {
        id: 'dld-3',
        title: 'Combinational & Sequential Circuits',
        subtopics: 'Half/Full Adder, Ripple vs Carry Look-ahead Adder, Decoder, Encoder, MUX/DEMUX, Latches vs Flip-Flops (SR, JK, D, T), Counters & Shift Registers',
        format: 'Both',
        exam: 'KUET',
        priority: 'Medium',
        days: 'Day 39',
        tip: 'MUX diye Boolean function implement kora ar Flip-Flop truth tables dekho.'
      },
      {
        id: 'dld-4',
        title: 'Computer Organization, Cache & Pipelining',
        subtopics: 'Von Neumann vs Harvard, Fetch-Decode-Execute cycle, Addressing modes, RISC vs CISC, Cache mapping (Direct, Associative, Set-Associative), EMAT math, Pipelining & Hazards (Structural, Data, Control)',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 40',
        tip: 'Cache vs Virtual Memory difference ar RISC vs CISC table ready rakho.'
      }
    ]
  },
  {
    id: 'cse-se',
    track: 'departmental',
    title: '7. Software Engineering, Web Tech & System Basics',
    icon: '🛠️',
    weight: 'High',
    desc: 'SDLC, Agile, UML diagrams, SQA testing, HTML/CSS/JS/REST API & Git.',
    topics: [
      {
        id: 'se-1',
        title: 'SDLC Models, Agile/Scrum & Requirements',
        subtopics: 'Waterfall, Iterative, Spiral, V-Model, Agile Manifesto, Scrum roles/ceremonies, Functional vs Non-functional requirements, SRS, Feasibility study',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 28',
        tip: 'Waterfall vs Agile ar Verification vs Validation khub common question.'
      },
      {
        id: 'se-2',
        title: 'UML Diagrams & Software Architecture',
        subtopics: 'Use Case, Class, Sequence, Activity, State diagrams, DFD (Level 0/1), MVC / 3-Tier / Microservices vs Monolithic architecture, Basic Design Patterns (Singleton, Factory, Observer)',
        format: 'Written',
        exam: 'Both',
        priority: 'High',
        days: 'Day 29',
        tip: 'Online Exam / Library / Billing system-er Use Case & Class diagram draw korte shikho.'
      },
      {
        id: 'se-3',
        title: 'Software Testing & SQA',
        subtopics: 'Black-box (Equivalence Partitioning, Boundary Value Analysis) vs White-box (Cyclomatic Complexity), Unit/Integration/System/UAT/Regression Testing, Alpha vs Beta testing',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 30',
        tip: 'Black-box vs White-box ar Regression testing-er short note ready rakho.'
      },
      {
        id: 'se-4',
        title: 'Web Technologies, REST API & Auth Basics',
        subtopics: 'HTML5 semantic tags, CSS Box Model/Flexbox, JS (DOM, var/let/const, async/await, event loop), HTTP methods (GET/POST/PUT/PATCH/DELETE), Status codes (200/201/400/401/403/404/500), REST vs SOAP, Cookies vs Session vs JWT',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 31–32',
        tip: 'HTTP status codes, GET vs POST, Cookie vs Session vs JWT viva + written duitatei ashe.'
      },
      {
        id: 'se-5',
        title: 'Git, Cloud Computing & AI/Emerging Tech Basics',
        subtopics: 'Git workflow (clone, commit, branch, merge, rebase, pull request), Cloud models (IaaS, PaaS, SaaS), Virtualization vs Docker/Containers, Basic AI/ML terminology',
        format: 'MCQ',
        exam: 'Both',
        priority: 'Medium',
        days: 'Day 39',
        tip: 'IaaS/PaaS/SaaS examples ar VM vs Container difference dekhe rakho.'
      }
    ]
  },
  {
    id: 'cse-theory',
    track: 'departmental',
    title: '8. Discrete Math, Compiler & TOC (Bonus Edge)',
    icon: '📐',
    weight: 'Medium (KUET)',
    desc: 'Discrete math proofs, Automata/DFA, Compiler phases — great edge for KUET & BUET exams.',
    topics: [
      {
        id: 'th-1',
        title: 'Discrete Mathematics Core',
        subtopics: 'Propositional logic (Tautology, Contrapositive), Set theory, Relations (Equivalence, Partial Order), Functions, Pigeonhole Principle, Graph properties (Euler/Hamiltonian, Handshaking Lemma)',
        format: 'Both',
        exam: 'KUET',
        priority: 'Medium',
        days: 'Day 37',
        tip: 'Handshaking lemma ar Truth table equivalence quick MCQ-te ashe.'
      },
      {
        id: 'th-2',
        title: 'Theory of Computation & Compiler Phases',
        subtopics: 'DFA vs NFA, Regular Expressions, Context-Free Grammar (CFG), Chomsky Hierarchy, Turing Machine; Compiler 6 phases (Lexical, Syntax, Semantic, IR, Optimization, Code Gen), Interpreter vs Compiler',
        format: 'MCQ',
        exam: 'KUET',
        priority: 'Medium',
        days: 'Day 38',
        tip: 'Simple binary string accept korar DFA draw kora ar Compiler phases order mone rakho.'
      }
    ]
  },

  // ==================== PART B: NON-DEPARTMENTAL ====================
  {
    id: 'non-bangla',
    track: 'non-departmental',
    title: '9. বাংলা (ব্যাকরণ, সাহিত্য ও লিখিত)',
    icon: '📖',
    weight: 'High (Petrobangla)',
    desc: 'নবম-দশম শ্রেণির বাংলা ব্যাকরণ, গুরুত্বপূর্ণ সাহিত্যিক ও লিখিত অংশ।',
    topics: [
      {
        id: 'bn-1',
        title: 'ধ্বনি, বর্ণ, ধ্বনির পরিবর্তন ও ণ-ত্ব / ষ-ত্ব বিধান',
        subtopics: 'স্বরধ্বনি ও ব্যঞ্জনধ্বনির শ্রেণিবিভাগ, যুক্তবর্ণ বিশ্লেষণ, অপিনিহিতি/অভিশ্রুতি/সমীভবন, ণ-ত্ব ও ষ-ত্ব বিধানের নিয়ম ও ব্যতিক্রম',
        format: 'MCQ',
        exam: 'Petrobangla',
        priority: 'High',
        days: 'Day 1–3',
        tip: 'NCTB Class 9-10 Bangla Grammar boi theke rules + examples poro.'
      },
      {
        id: 'bn-2',
        title: 'সন্ধি, সমাস, প্রকৃতি-প্রত্যয় ও উপসর্গ',
        subtopics: 'স্বরসন্ধি, ব্যঞ্জনসন্ধি, নিপাতনে সিদ্ধ সন্ধি; দ্বন্দ্ব, কর্মধারয়, তৎপুরুষ, বহুব্রীহি, দ্বিগু, অব্যয়ীভাব সমাস; বাংলা/তৎসম/বিদেশি উপসর্গ ও কৃত্/তদ্ধিত প্রত্যয়',
        format: 'Both',
        exam: 'Petrobangla',
        priority: 'High',
        days: 'Day 4–8',
        tip: 'বিগত বিসিএস ও পিএসসি-তে আসা সন্ধি-সমাসগুলো আলাদা করে রিভিশন দাও।'
      },
      {
        id: 'bn-3',
        title: 'পদ প্রকরণ, কারক-বিভক্তি, বাক্য ও বাচ্য',
        subtopics: 'বিশেষ্য-বিশেষণ-অব্যয়, ৬ প্রকার কারক নির্ণয়, সরল-জটিল-যৌগিক বাক্য রূপান্তর, কর্তৃবাচ্য-কর্মবাচ্য-ভাববাচ্য, বিরাম চিহ্ন',
        format: 'Both',
        exam: 'Petrobangla',
        priority: 'High',
        days: 'Day 9–12',
        tip: 'কারক নির্ণয়ের সহজ প্রশ্নবোধক টেকনিক (কে/কী/কাকে/দ্বারা/হতে/কোথায়) অনুশীলন করো।'
      },
      {
        id: 'bn-4',
        title: 'বানান ও বাক্য শুদ্ধি, বাগধারা, এককথায় প্রকাশ ও শব্দার্থ',
        subtopics: 'প্রমিত বাংলা বানানের নিয়ম, প্রায় সমোচ্চারিত ভিন্নার্থক শব্দ, পারিভাষিক শব্দ, সমার্থক ও বিপরীত শব্দ, দেশি-বিদেশি শব্দ (আরবি, ফারসি, পর্তুগিজ)',
        format: 'Both',
        exam: 'Petrobangla',
        priority: 'High',
        days: 'Day 13–17',
        tip: 'Protidin 20ta করে বানান শুদ্ধি, বাগধারা ও পারিভাষিক শব্দ পড়ো।'
      },
      {
        id: 'bn-5',
        title: 'বাংলা সাহিত্য (প্রাচীন, মধ্য ও আধুনিক যুগ)',
        subtopics: 'চর্যাপদ, শ্রীকৃষ্ণকীর্তন, মঙ্গলকাব্য, বাংলা গদ্যের বিকাশ, রবীন্দ্রনাথ, কাজী নজরুল, মাইকেল মধুসূদন, বঙ্কিমচন্দ্র, জসীমউদ্‌দীন, বেগম রোকেয়া, মুক্তিযুদ্ধভিত্তিক উপন্যাস ও কবিতা',
        format: 'MCQ',
        exam: 'Petrobangla',
        priority: 'Medium',
        days: 'Day 18–22',
        tip: 'প্রধান ১০ জন সাহিত্যিকের ছদ্মনাম, প্রথম রচনা ও বিখ্যাত গ্রন্থ মুখস্থ রাখো।'
      },
      {
        id: 'bn-6',
        title: 'বাংলা লিখিত অনুশীলন (অনুবাদ, অনুচ্ছেদ / ভাবসম্প্রসারণ)',
        subtopics: 'ইংরেজি থেকে বাংলা বঙ্গানুবাদ, সমসাময়িক বিষয়ে অনুচ্ছেদ (জ্বালানি নিরাপত্তা, স্মার্ট বাংলাদেশ, সাইবার নিরাপত্তা), পত্র বা আবেদনপত্র লিখন',
        format: 'Written',
        exam: 'Petrobangla',
        priority: 'Medium',
        days: 'Day 44–46',
        tip: 'সপ্তাহে অন্তত ২টা ইংরেজি প্যাসেজ বাংলায় অনুবাদ করে হাত চালু রাখো।'
      }
    ]
  },
  {
    id: 'non-english',
    track: 'non-departmental',
    title: '10. English (Grammar, Vocabulary & Written)',
    icon: '✍️',
    weight: 'Very High',
    desc: 'BUET/IBA style grammar, error detection, vocabulary & translation for both exams.',
    topics: [
      {
        id: 'en-1',
        title: 'Parts of Speech, Determiners & Subject-Verb Agreement',
        subtopics: 'Identifying parts of speech in context, Countable/Uncountable nouns, Collective nouns, Neither/Nor, Each/Every, Complex subject-verb rules',
        format: 'MCQ',
        exam: 'Both',
        priority: 'High',
        days: 'Day 1–4',
        tip: 'Cliffs TOEFL / Master English theke Subject-Verb Agreement rules solve koro.'
      },
      {
        id: 'en-2',
        title: 'Tense, Right Form of Verbs, Conditionals & Subjunctive',
        subtopics: 'Sequence of tenses, 0/1st/2nd/3rd/Mixed conditionals, Causative verbs (make/have/get), Subjunctive mood, Inversion & Parallelism',
        format: 'MCQ',
        exam: 'Both',
        priority: 'High',
        days: 'Day 5–9',
        tip: 'Parallelism, Dangling Modifier ar Subjunctive IBA/BUET pattern-e khub ashe.'
      },
      {
        id: 'en-3',
        title: 'Voice, Narration, Clauses & Sentence Correction',
        subtopics: 'Active/Passive (interrogative, imperative, quasi-passive), Direct/Indirect speech, Noun/Adjective/Adverb clauses, Pinpoint Error Detection',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 10–14',
        tip: 'Protidin 15ta Pinpoint Error Detection MCQ solve koro.'
      },
      {
        id: 'en-4',
        title: 'Appropriate Prepositions, Group Verbs & Idioms',
        subtopics: 'High-frequency BCS/Bank/IBA prepositions, Phrasal verbs (put, call, break, look, turn, bring), Common Idioms & Phrases',
        format: 'MCQ',
        exam: 'Both',
        priority: 'High',
        days: 'Day 15–25',
        tip: 'Daily 15-20ta kore preposition & idioms flashcards/notes theke revise koro.'
      },
      {
        id: 'en-5',
        title: 'Vocabulary: Synonyms, Antonyms, Spelling & Analogy',
        subtopics: 'High-frequency GRE/IBA/BCS words, Word roots/prefixes, Commonly misspelled words, One-word substitution, Verbal Analogy',
        format: 'MCQ',
        exam: 'Both',
        priority: 'High',
        days: 'Day 26–36',
        tip: 'Previous 10 years BCS + Bank + IBA vocabulary list age shesh koro.'
      },
      {
        id: 'en-6',
        title: 'English Written: Translation, Comprehension & Focus Writing',
        subtopics: 'Bangla → English & English → Bangla translation, Reading Comprehension, Precis writing, Short Essays (AI in Bangladesh, Energy Crisis & Petrobangla, Cybersecurity, Digital Transformation)',
        format: 'Written',
        exam: 'Both',
        priority: 'High',
        days: 'Day 45–48',
        tip: 'Clear grammar + structured 3-paragraph format (Intro, Key Points/Data, Conclusion) maintain koro.'
      }
    ]
  },
  {
    id: 'non-math',
    track: 'non-departmental',
    title: '11. Mathematics & Analytical Ability',
    icon: '🧮',
    weight: 'High (Petrobangla)',
    desc: 'Quantitative aptitude, written arithmetic/algebra & IBA/BUET analytical puzzles.',
    topics: [
      {
        id: 'mt-1',
        title: 'Number System, Divisibility, LCM/HCF & Simplification',
        subtopics: 'Prime numbers, remainder theorem, unit digit, fractions, decimals, square/cube roots, surds',
        format: 'MCQ',
        exam: 'Both',
        priority: 'High',
        days: 'Day 3–6',
        tip: 'Mental calculation speed barano MCQ-te time bachabe.'
      },
      {
        id: 'mt-2',
        title: 'Percentage, Profit-Loss & Interest (Simple/Compound)',
        subtopics: 'Successive percentage change, markup/discount, cost/selling price tricks, SI vs CI formulas & installment basics',
        format: 'Both',
        exam: 'Petrobangla',
        priority: 'High',
        days: 'Day 7–11',
        tip: 'Khairul\'s Basic Math / Saifur\'s Math theke type-wise solve koro.'
      },
      {
        id: 'mt-3',
        title: 'Ratio, Mixture, Partnership, Average & Age Problems',
        subtopics: 'Alligation rule for mixtures, weighted average, ratio distribution, age equation shortcuts',
        format: 'Both',
        exam: 'Petrobangla',
        priority: 'High',
        days: 'Day 12–16',
        tip: 'Mixture & Alligation ar Ratio problems Petrobangla/Bank math-e regular ashe.'
      },
      {
        id: 'mt-4',
        title: 'Time-Work, Pipes & Time-Speed-Distance',
        subtopics: 'Efficiency method for Time & Work, Pipes & Cisterns, Relative speed, Train crossing platform/pole, Boat & Stream',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 17–21',
        tip: 'LCM method use kore Time & Work ar Pipes math 30 second-e solve koro.'
      },
      {
        id: 'mt-5',
        title: 'Algebra: Equations, Exponents, Logs & Series',
        subtopics: 'Linear/Quadratic equations, Algebraic identities, Inequalities, Indices & Logarithms, Arithmetic & Geometric Progression (AP/GP)',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 22–27',
        tip: 'Logarithm & AP/GP series CSE ar Non-Dept duitatei kaje lagbe.'
      },
      {
        id: 'mt-6',
        title: 'Geometry, Mensuration & Permutation/Probability',
        subtopics: 'Lines, angles, triangles (Pythagoras, similarity), circles, quadrilaterals, area & volume; Set/Venn Diagram, Permutation, Combination & Probability',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 28–33',
        tip: 'Venn Diagram, Permutation/Combination & Probability BUET/IBA-r khub favorite.'
      },
      {
        id: 'mt-7',
        title: 'Analytical & Mental Ability (IBA/BCS Style)',
        subtopics: 'Number & letter series, Blood relations, Direction sense, Coding-decoding, Clock/Calendar, Seating arrangement puzzles, Data Sufficiency & Syllogism',
        format: 'MCQ',
        exam: 'Both',
        priority: 'High',
        days: 'Day 34–38',
        tip: 'IBA Analytical Puzzle + BCS Mental Ability past questions practice koro.'
      }
    ]
  },
  {
    id: 'non-gk',
    track: 'non-departmental',
    title: '12. General Knowledge (BD, Intl, Energy & ICT)',
    icon: '🌍',
    weight: 'High (Petrobangla)',
    desc: 'Bangladesh affairs, Constitution, Petrobangla Energy sector, International & ICT GK.',
    topics: [
      {
        id: 'gk-1',
        title: 'বাংলাদেশের ইতিহাস: ১৯৫২ থেকে ১৯৭১ মুক্তিযুদ্ধ',
        subtopics: 'ভাষা আন্দোলন (1952), যুক্তফ্রন্ট (1954), ৬ দফা (1966), গণঅভ্যুত্থান (1969), ৭ মার্চের ভাষণ, মুজিবনগর সরকার, ১১টি সেক্টর, বীরশ্রেষ্ঠ, মুক্তিযুদ্ধের খেতাব ও চূড়ান্ত বিজয়',
        format: 'MCQ',
        exam: 'Both',
        priority: 'High',
        days: 'Day 5–10',
        tip: 'Liberation War theke protita govt exam-e 2-4ta MCQ thakei.'
      },
      {
        id: 'gk-2',
        title: 'বাংলাদেশের সংবিধান, ভূগোল ও অর্থনৈতিক সমীক্ষা',
        subtopics: 'সংবিধানের প্রধান অনুচ্ছেদসমূহ (মৌলিক অধিকার, নির্বাহী/আইন/বিচার বিভাগ), সংশোধনী, নদ-নদী, জাতীয় বাজেট, GDP, মেগা প্রজেক্ট ও সাম্প্রতিক বাংলাদেশ',
        format: 'MCQ',
        exam: 'Petrobangla',
        priority: 'High',
        days: 'Day 11–18',
        tip: 'Constitution-er key articles (7, 11, 27, 28, 39, 70, 118, 137) ar latest budget highlights dekho.'
      },
      {
        id: 'gk-3',
        title: 'Petrobangla, Energy Sector & KUET Specific GK (Secret Weapon!)',
        subtopics: 'Petrobangla history & 13 subsidiary companies (Titas, BAPEX, GTCL, SGFL, BGFCL, Bakhrabad etc.), Major gas fields in BD (Titas, Bibiyana, Rashidpur, Bhola), LNG terminals, Power generation capacity, Ministry of Power, Energy & Mineral Resources; KUET history, VC, UGC & Engineering education in BD',
        format: 'Both',
        exam: 'Both',
        priority: 'High',
        days: 'Day 39–40',
        tip: 'MCQ + Viva-te nijer target organization (Petrobangla & KUET) somporke jana HUGE advantage!'
      },
      {
        id: 'gk-4',
        title: 'International Affairs & Recent Current Affairs',
        subtopics: 'UN & specialized agencies (headquarters, chiefs), World Bank, IMF, WTO, BRICS, SAARC, ASEAN, Major geopolitical events, Treaties, Capitals/Currencies, Nobel Prizes & Sports',
        format: 'MCQ',
        exam: 'Petrobangla',
        priority: 'Medium',
        days: 'Day 25–34',
        tip: 'Exam-er ager 6 mash-er Current Affairs monthly digest dekhe rakhba.'
      },
      {
        id: 'gk-5',
        title: 'Basic ICT GK & General Science',
        subtopics: 'Computer generations, inventors, storage units (KB to YB), Number shortcuts, MS Office shortcuts, E-Governance & Bangladesh Cyber Security Act, Everyday Science basics',
        format: 'MCQ',
        exam: 'Both',
        priority: 'Medium',
        days: 'Day 35–38',
        tip: 'CSE student hisebe ICT GK easy marks — 1 bar quick scan kore 100% score lock koro.'
      }
    ]
  }
];

// 60-Day Structured Study Schedule (4-5 Hours/Day)
// Split: 2.5h CSE Departmental + 1.5h Non-Departmental + 0.5-1h Practice & Revision
const SIXTY_DAY_PLAN = [
  // PHASE 1: DAYS 1-20 (Foundation)
  { day: 1, phase: 1, cse: 'C Fundamentals, Data Types, Storage Classes & Operators', nonDept: 'বাংলা: ধ্বনি ও বর্ণ + English: Parts of Speech', practice: '20 C output-tracing MCQs (Sanfoundry/GFG)' },
  { day: 2, phase: 1, cse: 'C Operator Precedence, Bitwise Ops & Control Flow', nonDept: 'বাংলা: ধ্বনির পরিবর্তন + English: Determiners & Nouns', practice: 'Dry-run 15 loop & switch-case snippets on paper' },
  { day: 3, phase: 1, cse: 'Functions, Call by Value/Ref & Recursion Tracing', nonDept: 'বাংলা: ণ-ত্ব ও ষ-ত্ব বিধান + Math: Number System & Divisibility', practice: 'Trace 5 recursive functions + 15 Number System MCQs' },
  { day: 4, phase: 1, cse: 'Pointers Basics, Pointer Arithmetic & 1D/2D Arrays', nonDept: 'বাংলা: স্বর ও ব্যঞ্জনসন্ধি + English: Subject-Verb Agreement', practice: '15 Pointer output problems + 20 SVA MCQs' },
  { day: 5, phase: 1, cse: 'Strings in C & Dynamic Memory (malloc/calloc/free)', nonDept: 'GK: ভাষা আন্দোলন ১৯৫২ – ৬ দফা + English: Tenses', practice: 'Write strlen, strcpy, strrev manually on paper' },
  { day: 6, phase: 1, cse: 'Structures, Unions, Padding, Enum & File I/O', nonDept: 'বাংলা: সন্ধি রিভিশন + Math: LCM, HCF & Fractions', practice: 'Struct/Union size MCQs + 20 Math problems' },
  { day: 7, phase: 1, cse: 'OOP Pillars: Encapsulation & Inheritance (C++/Java)', nonDept: 'বাংলা: সমাস (দ্বন্দ্ব, কর্মধারয়, তৎপুরুষ) + Math: Percentage', practice: 'Write OOP inheritance example + 15 Percentage problems' },
  { day: 8, phase: 1, cse: 'OOP Pillars: Polymorphism & Abstraction', nonDept: 'বাংলা: সমাস (বহুব্রীহি, দ্বিগু, অব্যয়ীভাব) + English: Right Form of Verbs', practice: 'Weekly Revision: C + OOP + Bangla Sandhi/Samas' },
  { day: 9, phase: 1, cse: 'Constructors, Destructors, Virtual Functions & Vtable', nonDept: 'English: Conditionals & Subjunctive + Math: Profit & Loss', practice: '15 C++/Java OOP MCQs + 15 Profit-Loss problems' },
  { day: 10, phase: 1, cse: 'Abstract Class vs Interface, Exception Handling, Static/Final', nonDept: 'GK: ১৯৬৯ গণঅভ্যুত্থান – ১৯৭১ মুক্তিযুদ্ধ + বাংলা: প্রকৃতি-প্রত্যয়', practice: 'Write comparison notes (Abstract vs Interface, Overload vs Override)' },
  { day: 11, phase: 1, cse: 'DSA: Time/Space Complexity, Big-O & Master Theorem', nonDept: 'Math: Simple & Compound Interest + English: Voice Change', practice: 'Solve 15 complexity & recurrence relation problems' },
  { day: 12, phase: 1, cse: 'DSA: Arrays & Linked Lists (Singly, Doubly, Circular)', nonDept: 'বাংলা: কারক ও বিভক্তি + English: Narration', practice: 'Write LL insert/delete/reverse pseudocode on paper' },
  { day: 13, phase: 1, cse: 'DSA: Stacks (Infix/Postfix) & Queues (Circular/Priority)', nonDept: 'Math: Ratio, Proportion & Partnership + বাংলা: বানান শুদ্ধি', practice: 'Convert 5 Infix expressions to Postfix/Prefix by hand' },
  { day: 14, phase: 1, cse: 'DLD: Number Systems (Bin/Oct/Hex) & 1\'s/2\'s Complement + Trees intro', nonDept: 'English: Clauses & Error Detection + GK: বাংলাদেশের সংবিধান (Part 1)', practice: '20 Number conversion + 2\'s complement problems' },
  { day: 15, phase: 1, cse: 'DSA: Binary Trees, Traversals (In/Pre/Post) & BST + DLD Logic Gates', nonDept: 'Math: Mixture & Average + English: Appropriate Prepositions (Set 1)', practice: 'Reconstruct 3 trees from Pre+Inorder traversals' },
  { day: 16, phase: 1, cse: 'DSA: AVL Rotations, Heap, Hashing + DLD K-Map (3 & 4 var)', nonDept: 'Math: Age Problems + বাংলা: এককথায় প্রকাশ ও বাগধারা', practice: 'Solve 4 K-Map problems + 2 Hashing probing tables' },
  { day: 17, phase: 1, cse: 'DBMS: Architecture, Relational Model & Keys (Candidate/FK)', nonDept: 'Math: Time & Work + GK: বাংলাদেশের সংবিধান (Part 2)', practice: 'Find Candidate Keys from 5 Functional Dependency sets' },
  { day: 18, phase: 1, cse: 'DBMS: ER / EER Diagrams & Relational Schema Mapping', nonDept: 'বাংলা: সাহিত্য (প্রাচীন ও মধ্যযুগ) + Math: Pipes & Cisterns', practice: 'Draw ER diagrams for University & Gas Billing systems' },
  { day: 19, phase: 1, cse: 'DBMS: Normalization (1NF, 2NF, 3NF, BCNF) & Anomalies', nonDept: 'English: Prepositions (Set 2) & Group Verbs + GK: নদ-নদী ও ভূগোল', practice: 'Normalize 2 complex unnormalized tables to 3NF/BCNF' },
  { day: 20, phase: 1, cse: 'DBMS: SQL DDL/DML, WHERE vs HAVING, GROUP BY & Aggregates', nonDept: 'Math: Time, Speed & Distance + Phase 1 Mini Review', practice: 'Solve 15 SQL queries (SQLZoo / HackerRank) + Phase 1 self-test' },

  // PHASE 2: DAYS 21-40 (Systems, Networks & Core Mastery)
  { day: 21, phase: 2, cse: 'OS: Process States, PCB, Threads + DSA: Elementary Sorting', nonDept: 'Math: Train, Boat & Stream + বাংলা: আধুনিক সাহিত্য (রবীন্দ্র-নজরুল)', practice: 'Compare Bubble/Selection/Insertion sort + 15 Math problems' },
  { day: 22, phase: 2, cse: 'OS: CPU Scheduling (FCFS, SJF, SRTF) + DSA: Merge & Quick Sort', nonDept: 'Math: Algebra Linear & Quadratic Eq + বাংলা: আধুনিক সাহিত্য (Part 2)', practice: 'Draw Gantt charts & compute Avg WT/TAT for 3 OS problems' },
  { day: 23, phase: 2, cse: 'OS: Priority & Round Robin Scheduling + DSA: Graph BFS & DFS', nonDept: 'English: Idioms & Phrases (Set 1) + Math: Algebraic Identities', practice: 'Solve 2 Round Robin math + BFS/DFS dry run on graph' },
  { day: 24, phase: 2, cse: 'OS: Synchronization (Mutex/Semaphore) + DSA: MST (Prim & Kruskal)', nonDept: 'Math: Inequalities & Exponents + English: Idioms (Set 2)', practice: 'Run Prim\'s & Kruskal\'s step-by-step on weighted graphs' },
  { day: 25, phase: 2, cse: 'OS: Deadlock & Banker\'s Algorithm + DSA: Dijkstra & Bellman-Ford', nonDept: 'GK: International Orgs (UN, WB, IMF) + Math: Logarithms', practice: 'Solve 2 Banker\'s Algorithm + 2 Dijkstra shortest-path tables' },
  { day: 26, phase: 2, cse: 'OS: Memory Management, Paging, Segmentation & Virtual Memory', nonDept: 'English: Vocabulary (Synonyms/Antonyms Set 1) + Math: AP/GP Series', practice: 'Solve 5 Paging logical-to-physical address translation problems' },
  { day: 27, phase: 2, cse: 'OS: Page Replacement (FIFO/LRU/Opt) & Disk Sched + DSA: Greedy/DP', nonDept: 'GK: International Treaties & Geopolitics + English: Vocab (Set 2)', practice: 'Count page faults for 3 reference strings + 0/1 Knapsack trace' },
  { day: 28, phase: 2, cse: 'DBMS: SQL Joins (Inner/Left/Right/Self) + SE: SDLC & Agile/Scrum', nonDept: 'Math: Geometry (Lines, Angles, Triangles) + English: Spelling & One-Word', practice: 'Write 10 multi-table SQL JOIN queries on paper' },
  { day: 29, phase: 2, cse: 'DBMS: Subqueries, Nth Max Salary, Views/Triggers + SE: UML Diagrams', nonDept: 'Math: Geometry (Circles & Quadrilaterals) + GK: Capital/Currency/Events', practice: 'Write 2nd/3rd highest salary queries + draw 1 Use Case & Class diagram' },
  { day: 30, phase: 2, cse: 'DBMS: Transactions, ACID, 2PL, Indexing + SE: Software Testing (SQA)', nonDept: 'Math: Mensuration (Area & Volume) + English: Vocab (Set 3)', practice: 'Test serializability with precedence graph + Testing MCQs' },
  { day: 31, phase: 2, cse: 'Web Tech: HTML5, CSS3, JS Basics & DOM + DBMS: Relational Algebra/NoSQL', nonDept: 'Math: Set Theory & Venn Diagrams + English: Analogy', practice: '25 Web + DBMS mixed MCQs + 15 Venn Diagram math' },
  { day: 32, phase: 2, cse: 'Networks: OSI & TCP/IP Layers + Web: HTTP Methods, Status Codes, REST, JWT', nonDept: 'Math: Permutation & Combination + GK: Budget & Economy', practice: 'Memorize OSI layer chart & HTTP status codes (2xx/4xx/5xx)' },
  { day: 33, phase: 2, cse: 'Networks: IPv4 Classes, Private IP, Subnet Mask & Basic Subnetting', nonDept: 'Math: Probability + English: Vocab (Set 4)', practice: 'Solve 8 IPv4 subnetting numerical problems by hand' },
  { day: 34, phase: 2, cse: 'Networks: CIDR, Supernetting & VLSM Allocation Problems', nonDept: 'Analytical: Number/Letter Series & Coding-Decoding + GK: Current Affairs', practice: 'Solve 5 full VLSM subnet design problems (BUET/KUET favorite!)' },
  { day: 35, phase: 2, cse: 'Networks: IPv6, NAT, ARP, DHCP (DORA) & DNS Resolution', nonDept: 'Analytical: Blood Relation & Direction Sense + ICT GK Basics', practice: '20 Networking MCQs + 20 Mental Ability questions' },
  { day: 36, phase: 2, cse: 'Networks: TCP vs UDP, 3-Way Handshake, Flow/Congestion Control & CRC', nonDept: 'Analytical: Seating & Logic Puzzles + English: Error Detection Drill', practice: 'Draw TCP 3-way handshake + solve 3 IBA analytical puzzles' },
  { day: 37, phase: 2, cse: 'Networks: Routing (RIP/OSPF/BGP), Ports + Discrete Math Core', nonDept: 'Analytical: Data Sufficiency & Syllogism + ICT Shortcuts/Units', practice: 'Memorize all 15 well-known port numbers + Discrete Math MCQs' },
  { day: 38, phase: 2, cse: 'Cyber Security: Cryptography, SSL/TLS, Firewall, VPN, SQLi/XSS + TOC/Compiler', nonDept: 'Analytical: Clock, Calendar & Mixed Drill + General Science Basics', practice: 'Write short notes on RSA, VPN, SQLi/XSS + Compiler 6 phases' },
  { day: 39, phase: 2, cse: 'DLD: Adders, MUX, Flip-Flops, Counters + Git, Cloud (IaaS/PaaS/SaaS) & Docker', nonDept: 'Special GK: Petrobangla, 13 Companies, BD Gas Fields & Energy Sector', practice: 'Review Flip-Flop tables + Petrobangla fact sheet notes' },
  { day: 40, phase: 2, cse: 'COA: Instruction Cycle, Addressing Modes, Cache Mapping, EMAT & Pipelining', nonDept: 'Special GK: KUET History, UGC, Smart BD & Cyber Security Act', practice: 'Solve 3 Cache mapping/EMAT problems + Phase 2 full checkpoint' },

  // PHASE 3: DAYS 41-52 (Written Mastery & Past Question Bank Blitz)
  { day: 41, phase: 3, cse: 'Written Coding Blitz #1: Prime, Sieve, GCD, Palindrome, Armstrong, Pattern', nonDept: 'Non-Dept Past Paper: 2 Previous Petrobangla/Energy MCQ Sets', practice: 'Write 6 clean C/C++ programs on paper without looking' },
  { day: 42, phase: 3, cse: 'Written Coding Blitz #2: String manipulation, Frequency, Anagram, Matrix Ops', nonDept: 'Non-Dept Past Paper: 2 Previous Bank/BUET Non-Dept Sets', practice: 'Write 6 clean C/C++ programs + trace 10 tricky pointer snippets' },
  { day: 43, phase: 3, cse: 'Written Coding Blitz #3: Linked List, Stack/Queue, Binary Search & Recursion', nonDept: 'Math Written Drill: 10 Full-Step Arithmetic & Algebra Problems', practice: 'Code BST search/insert & Merge/Quick sort logic on paper' },
  { day: 44, phase: 3, cse: 'Written DBMS Blitz: Complex SQL Queries (Joins, Group By, Subqueries) + ER', nonDept: 'বাংলা লিখিত: ২টি বঙ্গানুবাদ ও ১টি অনুচ্ছেদ (জ্বালানি/প্রযুক্তি)', practice: 'Solve 15 real BD Govt Assistant Programmer SQL written questions' },
  { day: 45, phase: 3, cse: 'Written Networks Blitz: Subnetting, VLSM, Routing, Security Short Notes', nonDept: 'English Written: 2 Translations (Bn↔En) + Reading Comprehension', practice: 'Timed 45-min Networking written mini-test' },
  { day: 46, phase: 3, cse: 'Written OS & COA Blitz: Scheduling Gantt, Banker\'s, Paging, Cache & K-Map', nonDept: 'বাংলা লিখিত: ভাবসম্প্রসারণ / শুদ্ধিকরণ + Non-Dept Math Written', practice: 'Timed 45-min OS + DLD/COA numerical written test' },
  { day: 47, phase: 3, cse: 'Past CSE Paper #1: Petrobangla / Titas / BAPEX / GTCL Asst. Programmer', nonDept: 'English Written: Focus Writing (AI, Cybersecurity, BD Energy Sector)', practice: 'Analyze every wrong answer & log weak areas in Notes' },
  { day: 48, phase: 3, cse: 'Past CSE Paper #2: PGCB / BPDB / DESCO / BREB (BUET Pattern)', nonDept: 'English Written: Precis Writing + Vocab/Preposition Rapid Review', practice: 'Rewrite any CSE written answer you got stuck on' },
  { day: 49, phase: 3, cse: 'Past CSE Paper #3: KUET / RUET / CUET / BUET University IT Papers', nonDept: 'Bangla Grammar Master Revision (সন্ধি, সমাস, কারক, বানান)', practice: 'Focus deeply on KUET-style coding & theoretical explanations' },
  { day: 50, phase: 3, cse: 'Past CSE Paper #4: Bangladesh Bank Asst. Programmer / AD (ICT)', nonDept: 'Math & Analytical Speed Test (40 Questions in 30 Minutes)', practice: 'Review tricky DBMS, DSA & Security questions from BB papers' },
  { day: 51, phase: 3, cse: 'Past CSE Paper #5: BPSC Non-Cadre Assistant Programmer (MCQ + Written)', nonDept: 'GK Master Revision (BD 1952-71, Constitution, Energy, Current Affairs)', practice: 'Compile personal 1-page Formula & Port/Complexity Cheat Sheet' },
  { day: 52, phase: 3, cse: 'Written Short Notes Drill: OOP, ACID, UML, SQA, REST, JWT, Cloud, Git', nonDept: 'Mixed Non-Dept 60-Mark Timed MCQ Test (35 Minutes)', practice: 'Practice writing crisp 5-6 line bullet-point answers with diagrams' },

  // PHASE 4: DAYS 53-60 (Full Mocks, Weak Areas & Viva Prep)
  { day: 53, phase: 4, cse: 'FULL MOCK TEST #1 — Petrobangla Hybrid Pattern (100 Marks, 60-90 Min)', nonDept: 'Included inside Full Mock #1 (60 Non-Dept + 40 CSE Written)', practice: 'Deep Error Analysis: list top 5 weak topics from Mock #1' },
  { day: 54, phase: 4, cse: 'Weak Area Patch Day #1 (Fix mistakes from Mock #1 + Starred CSE Topics)', nonDept: 'Weak Area Patch: Missed Grammar, Math & GK topics', practice: 'Re-solve every single missed question from Mock #1' },
  { day: 55, phase: 4, cse: 'FULL MOCK TEST #2 — KUET CSE Written Pattern (100 Marks, 90-120 Min)', nonDept: 'Included inside Full Mock #2 (80 Core CSE + 20 English/Analytical)', practice: 'Self-grade code syntax, SQL accuracy, diagrams & neatness' },
  { day: 56, phase: 4, cse: 'Weak Area Patch Day #2 (Fix mistakes from Mock #2 + Starred Topics)', nonDept: 'Quick Revision: Bangla Literature, Prepositions & Current Affairs', practice: 'Practice 5 tricky SQL + 3 VLSM + 3 Coding problems' },
  { day: 57, phase: 4, cse: 'FULL MOCK TEST #3 — Petrobangla Pattern (Strict Time Limit)', nonDept: 'Included inside Full Mock #3', practice: 'Evaluate speed: aim to finish Non-Dept MCQ in ≤25 mins' },
  { day: 58, phase: 4, cse: 'FULL MOCK TEST #4 — KUET Pattern (Strict Time Limit)', nonDept: 'Included inside Full Mock #4', practice: 'Final check on handwriting speed & diagram clarity' },
  { day: 59, phase: 4, cse: 'Viva & Practical Readiness: Final Year Thesis/Projects, GitHub, Live SQL/Coding', nonDept: 'Viva Readiness: Introduce Yourself, Why Petrobangla/KUET, BD Energy & IT Vision', practice: 'Revise all Starred topics + Formula/Complexity/Port Cheat Sheet' },
  { day: 60, phase: 4, cse: 'Light Revision Only — Cheat Sheets, Key Formulas & Calm Mindset', nonDept: 'Quick scan of Petrobangla/KUET facts & Recent Current Affairs', practice: 'Pack Admit Card, NID, Pens; sleep 8 hours. You are READY!' }
];

const RESOURCES = {
  books: [
    { category: 'CSE Question Bank (Must Have)', name: 'Compact IT Job Solution / Tech Job Solution (BD)', desc: 'BUET, Petrobangla, BPSC, Bangladesh Bank, PGCB, KUET/RUET/CUET past MCQ + Written solutions.' },
    { category: 'Programming & OOP', name: 'Let Us C (Kanetkar) + GeeksforGeeks C++/OOP', desc: 'C pointers/output tracing ar clean OOP concepts + written code practice.' },
    { category: 'DSA & DBMS', name: 'Karumanchi (DSA) / Silberschatz (DBMS) + SQLZoo', desc: 'Tree/Graph dry runs, ER-to-Table, Normalization & complex SQL query drills.' },
    { category: 'Networking & OS', name: 'Kurose & Ross / Forouzan + Galvin (OS)', desc: 'Subnetting/VLSM, OSI layers, CPU Scheduling, Banker\'s Algo & Paging math.' },
    { category: 'Bangla (Non-Dept)', name: 'নবম-দশম শ্রেণির বাংলা ব্যাকরণ (NCTB) + MP3 বাংলা', desc: 'Petrobangla & Govt exam-er ৯০% বাংলা ব্যাকরণ এই বই থেকে কমন আসে।' },
    { category: 'English (Non-Dept)', name: 'English for Competitive Exams / Master + Cliffs TOEFL', desc: 'Grammar rules, Pinpoint Error Detection, Prepositions & Vocabulary.' },
    { category: 'Math & Analytical', name: 'Khairul\'s Basic Math + Mentors\' / Saifur\'s IBA Analytical', desc: 'Arithmetic/Algebra shortcuts + BUET/IBA analytical reasoning puzzles.' },
    { category: 'GK & Current Affairs', name: 'MP3 Bangladesh & Intl + Monthly Current Affairs', desc: 'Liberation War, Constitution, Recent Affairs + Petrobangla/KUET official websites.' }
  ],
  websites: [
    { name: 'GeeksforGeeks (GFG)', use: 'Core CSE notes, OS/DBMS/CN/DSA quick revision & C output tracing' },
    { name: 'Sanfoundry / Examveda / IndiaBIX', use: '1000+ topic-wise CSE & Quantitative Aptitude MCQs' },
    { name: 'SQLZoo / HackerRank SQL', use: 'Interactive SQL JOIN, Subquery & Aggregation practice' },
    { name: 'SubnettingPractice.com', use: 'Daily unlimited IPv4 Subnetting & CIDR drills' },
    { name: 'petrobangla.org.bd & kuet.ac.bd', use: 'Official info on subsidiary companies, gas fields, IT cell & notices' }
  ],
  tips: [
    { title: 'Petrobangla Exam Hall Strategy', text: 'Hybrid (MCQ + Written) 60-90 min exam-e Non-Dept MCQ 25-30 minute-er moddhe shesh kore baki full time CSE Written (Code, SQL, Subnetting)-e dao. Negative marking thakle blind guess korba na!' },
    { title: 'KUET Written Exam Strategy', text: 'Handwritten code-e clean indentation, edge-case handling ar brief comment dao. Diagram (ER, OSI, Gantt, Tree, K-Map) clean kore akle full marks paoa onek shohoj hoy.' },
    { title: 'Daily 4.5-Hour Golden Rule', text: '2.5 hrs CSE (Morning/Fresh mind) + 1.5 hrs Non-Dept (Afternoon/Evening) + 0.5–1 hr Paper Practice & Revision (Night). Consistency > 12-hour burnout!' },
    { title: 'Written-er Jonno Khata-Kolom', text: 'Exam hall-e laptop/IDE thakbe na! Tai shoptaho-e ontoto 4 din khata-e hat diye C/C++ code, SQL query ar Subnetting math likho.' }
  ]
};

