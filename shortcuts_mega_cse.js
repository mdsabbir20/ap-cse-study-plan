// Mega Chapter-Wise CSE Shortcuts & Quick-Memory Expansion
// +28 Chapter-Wise CSE Shortcut Cards + 25 CSE Quick-Memory Flashcards
// Appended safely to SHORTCUTS_DATA & FAST_FLASHCARDS (preserves all existing indices!)

SHORTCUTS_DATA.push(
  // ==================== C PROGRAMMING & POINTERS ====================
  {
    subject: 'CSE', badge: 'C Programming',
    title: 'C Storage Classes (auto, register, static, extern) 4-Column Memory Table',
    mnemonic: 'A-R-S-E: Auto (Stack, Garbage) | Register (CPU, no &) | Static (Data/BSS, 0, retains value) | Extern (Global across files)',
    points: [
      'auto: local block scope, Stack, initial = Garbage, dies on function exit',
      'static local: retains value between function calls, initialized ONLY ONCE to 0',
      'static global: limits visibility to the SAME .c file (internal linkage)',
      'register: hint to store in CPU register → CANNOT apply address-of operator (&x)!'
    ],
    quickRule: 'Global & static variables NEVER hold garbage — they ALWAYS default to 0 (BSS segment)!'
  },
  {
    subject: 'CSE', badge: 'C Programming',
    title: 'C Operator Precedence, Short-Circuiting & Pre/Post-Increment Hacks',
    mnemonic: 'High → Low: () [] -> .  >  Unary (! ~ ++ -- * &)  >  * / %  >  + -  >  << >>  >  < <=  >  == !=  >  &  >  ^  >  |  >  &&  >  ||  >  ?:  >  =  >  ,',
    points: [
      'Short-circuit: (0 && ++x) NEVER runs ++x! (1 || ++x) NEVER runs ++x!',
      'TRAP: Bitwise & ^ | have LOWER precedence than == and != → ALWAYS wrap (a & 1) == 0!',
      'Comma operator (a = 1, 2, 3) assigns 1 (= beats ,), while a = (1, 2, 3) assigns 3!',
      'printf() returns total characters printed; scanf() returns count of inputs matched'
    ],
    quickRule: 'a = i++ uses old i then increments; a = ++i increments first then uses new i!'
  },
  {
    subject: 'CSE', badge: 'C Pointers',
    title: 'Pointer Arithmetic, 2D Array & Function Pointer Decoder',
    mnemonic: 'p + k moves by k × sizeof(*p) bytes  |  a[i][j] ≡ *(*(a + i) + j)',
    points: [
      'If int *p = 1000 (4-byte int): p + 3 = 1012 (NOT 1003!); ptr2 − ptr1 gives ELEMENT count, not bytes',
      'void *p (generic pointer): CANNOT be dereferenced (*p) or incremented (p++) without casting first!',
      'Function pointer: int (*fp)(int, int) = add; → call via fp(2, 3) or (*fp)(2, 3)',
      'sizeof(arr) gives full array bytes inside its scope, but decays to pointer size (4/8B) when passed to a function!'
    ],
    quickRule: 'NULL pointer = points nowhere (0) | Wild pointer = uninitialized | Dangling = points to freed memory!'
  },
  {
    subject: 'CSE', badge: 'C Programming',
    title: 'struct vs union Memory Size & Padding Alignment Shortcut',
    mnemonic: 'struct = SUM of members (+ alignment padding) | union = MAX member size (shared memory)',
    points: [
      'struct { char c; int i; } → 1 + 3(pad) + 4 = 8 bytes (NOT 5!) because int aligns to 4-byte boundary',
      'Reordering largest-to-smallest members (double, int, char) minimizes padding waste!',
      'union { char c; int i; double d; } → size = 8 bytes (largest member), only 1 member valid at a time',
      'String literal "KUET" is read-only; char s[] = "KUET" is mutable on Stack (sizeof = 5, strlen = 4)'
    ],
    quickRule: 'In struct, -> is shorthand for (*ptr).field — use dot (.) for value, arrow (->) for pointer!'
  },

  // ==================== OOP, C++, JAVA & PYTHON ====================
  {
    subject: 'CSE', badge: 'OOP',
    title: 'Constructor, Destructor & Inheritance Access Specifier Matrix',
    mnemonic: 'Construct: Base → Derived  |  Destruct: Derived → Base (Exact Reverse!)',
    points: [
      'Public inheritance: public→public, protected→protected, private→inaccessible',
      'Protected inheritance: public & protected BOTH become protected in Derived',
      'Private inheritance: public & protected BOTH become private in Derived',
      'Constructors CANNOT be virtual, static, or inherited; Destructors SHOULD be virtual in polymorphic base classes!'
    ],
    quickRule: 'Shallow Copy shares pointer (double-free bug!) | Deep Copy allocates fresh memory via custom Copy Constructor!'
  },
  {
    subject: 'CSE', badge: 'OOP',
    title: 'C++ / Java / Python Quick Comparison & Traps for AP Exams',
    mnemonic: 'C++ = Multiple Inheritance + Pointers | Java = Single Class + Multi-Interface + GC | Python = Dynamic + Indentation',
    points: [
      'Java final: final var = constant | final method = cannot override | final class (String) = cannot inherit',
      'Java: String (immutable, String Pool) | StringBuilder (mutable, fast, non-sync) | StringBuffer (mutable, thread-safe)',
      'Python: list [] mutable, tuple () immutable, set {} unique unordered, dict {k:v} hash map',
      'Python trap: "is" checks memory identity (id), "==" checks value equality; list slicing a[::-1] reverses!'
    ],
    quickRule: 'Overloading = same class, different params (compile-time) | Overriding = subclass, same signature (runtime)!'
  },

  // ==================== DSA ====================
  {
    subject: 'CSE', badge: 'DSA',
    title: 'Big-O Growth Order & Recurrence Relation Instant Solver',
    mnemonic: 'O(1) < O(log n) < O(√n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ) < O(n!)',
    points: [
      'T(n) = T(n−1) + O(1) → O(n) | T(n) = T(n−1) + O(n) → O(n²) [Selection/Insertion]',
      'T(n) = T(n/2) + O(1) → O(log n) [Binary Search] | T(n) = 2T(n/2) + O(n) → O(n log n) [Merge Sort]',
      'T(n) = 2T(n−1) + O(1) → O(2ⁿ) [Tower of Hanoi / Naive Fibonacci]',
      'Nested loop i = 1..n, j = 1..i → n(n+1)/2 = O(n²); j *= 2 inner loop → O(n log n)'
    ],
    quickRule: 'Divide input by constant factor → log n | Divide into a parts of n/b → Master Theorem!'
  },
  {
    subject: 'CSE', badge: 'DSA',
    title: 'Stack, Queue, Linked List & Hash Table Complexity Cheat Sheet',
    mnemonic: 'Stack = LIFO (DFS, Recursion, Undo, Postfix) | Queue = FIFO (BFS, CPU/Printer Scheduling)',
    points: [
      'Circular Queue Full check: (rear + 1) % size == front | Empty check: front == −1',
      'Infix→Postfix: Higher/equal precedence pops from stack (except ^ which is right-associative!)',
      'Singly Linked List: Insert/Delete at head = O(1), Search/Tail delete = O(n); Doubly LL delete given node = O(1)',
      'Hashing collision fixes: Separate Chaining (LL per bucket) vs Open Addressing (Linear/Quadratic Probing, Double Hashing)'
    ],
    quickRule: 'Average Hash lookup = O(1), Worst-case (all collide) = O(n); Load Factor α = n / m!'
  },
  {
    subject: 'CSE', badge: 'DSA',
    title: 'Binary Tree, BST, AVL & B-Tree Formula Pocket Guide',
    mnemonic: 'Pre = Root-L-R | In = L-Root-R (Sorted in BST!) | Post = L-R-Root (Delete Tree!)',
    points: [
      'Level i (root=0) max nodes = 2^i | Height h max nodes = 2^(h+1) − 1 | Min height of n nodes = ⌊log₂ n⌋',
      'Strictly/Full Binary Tree: Total nodes = 2L − 1 (L = leaves); Leaves = Internal(deg 2) + 1',
      'BST Search/Insert/Delete: Avg O(log n), Worst O(n) [skewed!]; AVL guarantees O(log n) worst-case',
      'AVL Rotations: LL→Right, RR→Left, LR→Left then Right, RL→Right then Left'
    ],
    quickRule: 'Number of structurally different BSTs with n keys = Catalan Number: (1/(n+1)) × C(2n, n) [n=3 → 5]!'
  },
  {
    subject: 'CSE', badge: 'DSA',
    title: 'Greedy vs DP & Famous NP-Complete Problems Rapid Selector',
    mnemonic: 'Greedy = Local best works (MST, Dijkstra, Huffman, Activity Selection, Fractional Knapsack) | DP = Overlapping subproblems (0/1 Knapsack, LCS, LIS, Matrix Chain)',
    points: [
      'Huffman Coding: Always merge 2 SMALLEST frequencies (Min-Heap) → O(n log n) prefix-free code',
      'Activity Selection: Sort by EARLIEST FINISH TIME → O(n log n)',
      'LCS(m, n) = O(mn) | LIS = O(n log n) with binary search | 0/1 Knapsack = O(nW) [pseudo-polynomial!]',
      'Classic NP-Complete: SAT (3-SAT), Traveling Salesman (decision), Hamiltonian Cycle, Vertex Cover, Clique, Subset Sum'
    ],
    quickRule: 'P ⊆ NP; if ANY NP-Complete problem is solved in polynomial time, then P = NP!'
  },

  // ==================== DBMS & SQL ====================
  {
    subject: 'CSE', badge: 'DBMS',
    title: 'All 7 Database Keys in 10 Seconds (Super → Candidate → PK → FK)',
    mnemonic: 'Super Key (any unique superset) ⊃ Candidate Key (minimal Super) ⊃ Primary Key (chosen 1, NOT NULL)',
    points: [
      'Alternate Key = Candidate Keys that were NOT chosen as Primary Key',
      'Composite Key = Primary Key made of 2+ columns together (e.g., StudentID + CourseID)',
      'Foreign Key = references Primary/Unique Key of another table → enforces Referential Integrity',
      'Unique Key allows NULL (unlike Primary Key which is strictly UNIQUE + NOT NULL!)'
    ],
    quickRule: 'Every Candidate Key is a Super Key, and every Primary Key is a Candidate Key — reverse is FALSE!'
  },
  {
    subject: 'CSE', badge: 'DBMS & SQL',
    title: 'Nth Highest Salary, Duplicate Finder & Subquery vs EXISTS Recipes',
    mnemonic: 'Top-N / Nth Highest = DENSE_RANK() or LIMIT 1 OFFSET N−1  |  Duplicates = GROUP BY col HAVING COUNT(*) > 1',
    points: [
      '2nd Highest Salary (no LIMIT): SELECT MAX(sal) FROM emp WHERE sal < (SELECT MAX(sal) FROM emp);',
      'Nth Highest (modern SQL): SELECT DISTINCT sal FROM emp ORDER BY sal DESC LIMIT 1 OFFSET (N−1);',
      'Find Duplicates: SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;',
      'EXISTS stops at the FIRST matching row (often faster than IN on huge tables and safe with NULLs!)'
    ],
    quickRule: 'WHERE filters rows BEFORE GROUP BY (no aggregates allowed) | HAVING filters groups AFTER GROUP BY!'
  },
  {
    subject: 'CSE', badge: 'DBMS',
    title: 'Lossless Join, Dependency Preservation & Closure (X⁺) Shortcut',
    mnemonic: 'Lossless Join of R1, R2 ⇔ (R1 ∩ R2) is a Super Key of R1 OR R2!',
    points: [
      'Attribute Closure X⁺: Start with X, keep adding RHS of FDs whose LHS ⊆ current set until nothing new adds',
      '3NF ALWAYS guarantees BOTH Lossless Join AND Dependency Preservation',
      'BCNF guarantees Lossless Join, but may NOT preserve all functional dependencies!',
      'Armstrong Axioms: Reflexivity, Augmentation, Transitivity (plus Union, Decomposition, Pseudotransitivity)'
    ],
    quickRule: 'To test if X is a Candidate Key: compute X⁺ → if X⁺ = all attributes and no subset works, X is a CK!'
  },
  {
    subject: 'CSE', badge: 'DBMS',
    title: 'ACID Recovery (Undo/Redo), Deadlock & NoSQL 4 Types Cheat Sheet',
    mnemonic: 'Immediate Update = UNDO + REDO | Deferred Update = REDO only (no UNDO needed!)',
    points: [
      'Committed before crash → REDO | Uncommitted at crash → UNDO (using Write-Ahead Log)',
      'Timestamp Deadlock Prevention: Wait-Die (older waits, younger dies) | Wound-Wait (older wounds younger)',
      'NoSQL 4 Types: Document (MongoDB), Key-Value (Redis), Column-Family (Cassandra), Graph (Neo4j)',
      'Sharding = horizontal partitioning across servers | Replication = copying data for high availability'
    ],
    quickRule: 'Dense Index = 1 entry per record | Sparse Index = 1 entry per disk block (requires sorted file)!'
  },

  // ==================== OPERATING SYSTEMS ====================
  {
    subject: 'CSE', badge: 'Operating Systems',
    title: 'Process States (5/7-State), PCB & Thread vs Process Comparison',
    mnemonic: 'States: New → Ready → Running → Terminated (plus Waiting/Blocked on I/O)',
    points: [
      'Long-Term Scheduler = Job admission (controls Degree of Multiprogramming) | Short-Term = CPU dispatcher (fastest!)',
      'Medium-Term Scheduler = Swapping (suspend/resume processes to manage RAM)',
      'Threads of same process SHARE: Code, Data, Heap, Open Files | PRIVATE per thread: Stack, Registers, PC!',
      'Context Switch saves/loads PCB (PID, PC, Registers, Memory Maps) — pure overhead, smaller for threads!'
    ],
    quickRule: 'Preemptive Schedulers: SRTF, Round Robin, Preemptive Priority | Non-Preemptive: FCFS, SJF!'
  },
  {
    subject: 'CSE', badge: 'Operating Systems',
    title: 'CPU Scheduling Rules & Optimal Average Waiting Time Facts',
    mnemonic: 'SJF/SRTF = Provably MINIMUM Average Waiting Time | RR = Best Response Time (Time-Sharing)',
    points: [
      'Turnaround Time (TAT) = Completion − Arrival | Waiting Time (WT) = TAT − Burst | Response = First Run − Arrival',
      'FCFS suffers from Convoy Effect (short jobs stuck behind 1 long CPU-bound job)',
      'SJF & Priority Scheduling can cause Starvation → Fix: AGING (gradually boost priority over time)',
      'Round Robin: huge quantum → behaves like FCFS; tiny quantum → excessive context-switch overhead!'
    ],
    quickRule: 'Always draw the Gantt Chart left-to-right first — then CT, TAT, WT take 15 seconds with zero errors!'
  },
  {
    subject: 'CSE', badge: 'Operating Systems',
    title: 'Paging, Virtual Memory, TLB & Page Replacement Instant Formulas',
    mnemonic: 'Logical Addr = (Page # + Offset) | Physical Addr = (Frame # + Offset) | Offset bits = log₂(Page Size)',
    points: [
      'Number of Pages = Logical Address Space / Page Size | Page Table Size = (# Pages) × (PTE Size)',
      'TLB EMAT = h(t_TLB + t_mem) + (1 − h)(t_TLB + 2·t_mem)',
      'Page Replacement: Optimal (min faults, future knowledge) | LRU (no Belady anomaly) | FIFO (has Belady anomaly!)',
      'Internal Fragmentation happens in Paging & Fixed Partitioning; External Fragmentation happens in Segmentation & Variable Partitioning'
    ],
    quickRule: 'Demand Paging loads a page ONLY on Page Fault — Working Set model prevents Thrashing!'
  },

  // ==================== COMPUTER NETWORKS ====================
  {
    subject: 'CSE', badge: 'Computer Networks',
    title: 'TCP 3-Way Handshake, 4-Way Teardown & TCP vs UDP Scorecard',
    mnemonic: 'Connect: SYN → SYN-ACK → ACK (3 steps) | Close: FIN → ACK → FIN → ACK (4 steps)',
    points: [
      'TCP Header = 20 bytes (reliable, ordered, flow control via Sliding Window, congestion control)',
      'UDP Header = 8 bytes (connectionless, fast, no ACK — used by DNS, DHCP, VoIP, Video Streaming, SNMP)',
      'Flow Control = Receiver Window (rwnd) | Congestion Control = Congestion Window (cwnd), sends min(rwnd, cwnd)',
      'Stop-and-Wait Efficiency = 1 / (1 + 2a), where a = Propagation Delay / Transmission Delay'
    ],
    quickRule: 'Go-Back-N retransmits ALL frames from lost frame onward | Selective Repeat retransmits ONLY the lost frame!'
  },
  {
    subject: 'CSE', badge: 'Computer Networks',
    title: 'IPv4 Private Ranges, Special IPs & IPv6 Quick Facts',
    mnemonic: 'Private IPs: 10.0.0.0/8 | 172.16.0.0–172.31.255.255 (/12) | 192.168.0.0/16',
    points: [
      'Loopback = 127.0.0.0/8 (127.0.0.1 = localhost) | APIPA (DHCP fail) = 169.254.0.0/16',
      'IPv4 = 32 bits (4 octets, dotted decimal) | IPv6 = 128 bits (8 groups of 4 hex digits, :: collapses zeros once)',
      'Classful First Octet: A (1–126) | B (128–191) | C (192–223) | D Multicast (224–239) | E Reserved (240–255)',
      'Collision Domain: Hub = 1 big domain, Switch = 1 per port | Broadcast Domain: Switch = 1, Router/VLAN = 1 per interface!'
    ],
    quickRule: 'Switch breaks Collision Domains ONLY; Router (or VLAN) breaks BOTH Collision & Broadcast Domains!'
  },
  {
    subject: 'CSE', badge: 'Computer Networks',
    title: 'Error Detection (Parity, CRC, Hamming) & DNS/HTTP Protocol Map',
    mnemonic: 'Hamming Distance d: Detects (d−1) errors | Corrects ⌊(d−1)/2⌋ errors!',
    points: [
      'Hamming Code parity bits r: 2^r ≥ m + r + 1 (for 4 data bits → r = 3 → 7-bit Hamming code)',
      'CRC uses modulo-2 polynomial division (XOR, no carry) — detects ALL burst errors ≤ degree of generator',
      'DNS uses UDP port 53 (TCP 53 for zone transfers > 512B); HTTP = 80, HTTPS = 443 (TLS/SSL)',
      'ARP resolves IP → MAC (broadcast request, unicast reply); RARP/DHCP resolves MAC → IP'
    ],
    quickRule: 'BGP (EGP) = Inter-AS Internet routing (TCP 179) | OSPF & RIP (IGP) = Intra-AS routing!'
  },

  // ==================== DLD & COA ====================
  {
    subject: 'CSE', badge: 'DLD',
    title: 'Boolean Algebra, De Morgan, K-Map & Combinational Circuit Formulas',
    mnemonic: 'De Morgan: (A+B)\' = A\'·B\'  &  (A·B)\' = A\'+B\'  ("Break the bar, change the sign!")',
    points: [
      'Boolean Identities: A + A\'B = A + B | A + AB = A | XOR: A ⊕ B = A\'B + AB\' | XNOR = equality detector',
      'K-Map groups MUST be powers of 2 (1, 2, 4, 8, 16) — larger group eliminates more variables (2^k eliminates k vars)',
      'SOP = Sum of Minterms (Σm, output 1) | POS = Product of Maxterms (ΠM, output 0)',
      'Decoder n→2ⁿ | Encoder 2ⁿ→n | Full Adder = 2 Half Adders + 1 OR gate | n-bit Ripple Adder needs n Full Adders'
    ],
    quickRule: 'NAND = Bubbled OR; NOR = Bubbled AND — ANY Boolean function can be built using ONLY NAND or ONLY NOR!'
  },
  {
    subject: 'CSE', badge: 'DLD',
    title: 'Flip-Flop Truth Tables (SR, JK, D, T) & Counter/Shift Register Hacks',
    mnemonic: 'D = Delay (Q_next = D) | T = Toggle (T=1 flips Q) | JK = SR without invalid state (1,1 → Toggle!)',
    points: [
      'SR Flip-Flop: S=0,R=0 (Hold) | S=0,R=1 (Reset 0) | S=1,R=0 (Set 1) | S=1,R=1 (INVALID!)',
      'Race-Around Condition in JK (J=K=1, level-triggered) → Fixed by Master-Slave or Edge-Triggered Flip-Flop!',
      'MOD-N Counter needs ⌈log₂ N⌉ Flip-Flops (MOD-10 Decade Counter needs 4 FFs, resets at 1010)',
      'Ring Counter (n FFs) = MOD-n | Johnson Counter (n FFs) = MOD-2n!'
    ],
    quickRule: 'Latch = Level-triggered | Flip-Flop = Edge-triggered (Clocked) | Combinational = no memory, Sequential = has memory!'
  },
  {
    subject: 'CSE', badge: 'COA',
    title: 'Cache Mapping (Direct, Associative, Set-Assoc) & Pipeline Speedup',
    mnemonic: 'Address Bits = Tag + Index + Block Offset  |  Offset = log₂(Block Size)',
    points: [
      'Direct Mapped: Index = log₂(# Cache Lines) | Fully Associative: Index = 0 bits (all Tag + Offset)',
      'k-way Set Associative: # Sets = (# Cache Lines) / k → Index = log₂(# Sets)',
      'Ideal k-stage Pipeline Speedup ≈ k (actual time for n tasks = (k + n − 1) × clock_cycle)',
      'RISC (ARM/MIPS): fixed instruction length, Load/Store only, many registers | CISC (x86): variable length, memory ops'
    ],
    quickRule: 'Little Endian (x86/8086) stores LSB at lowest address | Big Endian (Network byte order) stores MSB first!'
  },

  // ==================== SOFTWARE ENGINEERING & WEB ====================
  {
    subject: 'CSE', badge: 'Software Engg',
    title: 'SDLC Models, Testing Pyramid & Cohesion/Coupling Ranking',
    mnemonic: 'Best Cohesion = Functional (Worst = Coincidental) | Best Coupling = Data (Worst = Content)',
    points: [
      'Waterfall = fixed requirements | Prototyping = unclear UI | Spiral = high risk | Agile/Scrum = changing reqs, 2-wk Sprints',
      'Testing Order: Unit → Integration (Top-Down/Stubs vs Bottom-Up/Drivers) → System → UAT (Alpha=devs, Beta=users)',
      'Cyclomatic Complexity V(G) = E − N + 2 = P + 1 (P = decision/predicate nodes) = min test paths for branch coverage',
      'COCOMO Effort = a × (KLOC)^b | Requirement types: Functional (WHAT) vs Non-Functional (HOW fast/secure/scalable)'
    ],
    quickRule: 'Top-Down Integration needs STUBS; Bottom-Up Integration needs DRIVERS!'
  },
  {
    subject: 'CSE', badge: 'Web & Cloud',
    title: 'REST HTTP Methods, Idempotency, Auth (Session vs JWT) & SQLi/XSS',
    mnemonic: 'Safe & Idempotent: GET, HEAD | Idempotent (not safe): PUT, DELETE | Neither: POST',
    points: [
      'PUT = full resource replace (idempotent) | PATCH = partial update | POST = create new resource (201 Created)',
      'Cookies (auto-sent, 4KB, CSRF risk → SameSite+HttpOnly) vs localStorage (5MB, XSS risk, JS-readable)',
      'Session Auth = stateful (server stores session ID) | JWT = stateless signed token (Header.Payload.Signature)',
      'REST Status: 200 OK, 201 Created, 204 No Content, 301 Permanent Redirect, 400 Bad Req, 401 Unauth, 403 Forbidden, 404 Not Found, 429 Rate Limit, 500 Server Err'
    ],
    quickRule: '401 = "Who are you?" (Unauthenticated) | 403 = "I know you, but NO permission!" (Unauthorized)!'
  },

  // ==================== CYBER SECURITY & CRYPTO ====================
  {
    subject: 'CSE', badge: 'Cyber Security',
    title: 'CIA Triad, Encryption Algorithms & PKI/TLS Handshake Cheat Sheet',
    mnemonic: 'CIA = Confidentiality (Encrypt) + Integrity (Hash/HMAC) + Availability (Redundancy/DDoS Defense)',
    points: [
      'Symmetric (fast, bulk data): AES (128/192/256-bit), ChaCha20, DES (broken 56-bit)',
      'Asymmetric (key exchange, signatures): RSA, ECC (smaller keys, faster), Diffie-Hellman (key exchange only!)',
      'Cryptographic Hashes (one-way, irreversible): SHA-256, SHA-3 (MD5 & SHA-1 are broken for security!)',
      'TLS/HTTPS uses Asymmetric (RSA/ECDHE) ONLY to exchange a Symmetric session key (AES) for fast encrypted traffic!'
    ],
    quickRule: 'Confidentiality = Encrypt with RECEIVER Public Key | Digital Signature = Sign with SENDER Private Key!'
  },

  // ==================== TOC, COMPILER & DISCRETE MATH ====================
  {
    subject: 'CSE', badge: 'TOC',
    title: 'DFA vs NFA, Pumping Lemma, Decidability & Parsing (LL vs LR)',
    mnemonic: 'DFA = NFA in power (both Regular), but DPDA < NPDA! | LR(1) > LALR(1) > SLR(1) > LL(1)',
    points: [
      'NFA with n states converts to DFA with at most 2ⁿ states (Subset Construction)',
      'Regular Languages closed under: Union, Intersection, Complement, Concatenation, Kleene Star (*)',
      'CFG NOT closed under Intersection or Complement (only Union, Concatenation, Star!)',
      'Halting Problem is Undecidable (Recursively Enumerable, NOT Recursive) — proved by Alan Turing!'
    ],
    quickRule: 'LL(1) = Top-Down (needs NO Left Recursion!) | LR = Bottom-Up (handles Left Recursion, more powerful)!'
  },
  {
    subject: 'CSE', badge: 'Discrete Math',
    title: 'Logic Laws, Pigeonhole, Graph Coloring & Recurrence Quick Rules',
    mnemonic: 'Pigeonhole: n+1 pigeons in n holes → at least 1 hole has ≥2 pigeons (general: ⌈N/k⌉)',
    points: [
      'Planar Graph Euler Formula: V − E + F = 2 (and E ≤ 3V − 6 for simple planar graph with V ≥ 3)',
      'Bipartite Graph ⇔ 2-Colorable ⇔ Contains NO Odd-Length Cycle!',
      'Complete Graph K_n has n(n−1)/2 edges; Tree on n vertices has ALWAYS n − 1 edges and NO cycles',
      'Bijective function = BOTH Injective (1-to-1) AND Surjective (Onto) → has an Inverse!'
    ],
    quickRule: 'Euler Path = 0 or 2 odd-degree vertices | Euler Circuit = 0 odd-degree vertices | Hamiltonian = visits every VERTEX once!'
  }
);

// ==================== +25 EXTRA CSE QUICK-MEMORY FLASHCARDS ====================
FAST_FLASHCARDS.push(
  { id: 'fc-cse-61', subject: 'CSE', topic: 'C Programming', front: 'Short-circuit trap: int x=0, y=5; if(x && ++y) {} — what is y?', back: 'y stays 5! Because x is 0 (false), && short-circuits and NEVER evaluates ++y.' },
  { id: 'fc-cse-62', subject: 'CSE', topic: 'C Pointers', front: 'Why can\'t you dereference a void *p directly, and what is sizeof(struct { char c; int i; })?', back: 'void* has no type/size — must cast first: *(int*)p.\nstruct { char c; int i; } = 8 bytes (1 + 3 padding + 4) on 32/64-bit systems!' },
  { id: 'fc-cse-63', subject: 'CSE', topic: 'C Programming', front: 'Difference between static local variable vs static global variable in C?', back: 'static local = retains value across calls (init once to 0).\nstatic global = private to the SAME .c source file (internal linkage).' },
  { id: 'fc-cse-64', subject: 'CSE', topic: 'OOP', front: 'Order of Constructor & Destructor execution in Base → Derived inheritance?', back: 'Constructors: Base FIRST, then Derived.\nDestructors: Derived FIRST, then Base (exact reverse!).' },
  { id: 'fc-cse-65', subject: 'CSE', topic: 'OOP', front: 'Shallow Copy vs Deep Copy & Java final keyword 3 uses?', back: 'Shallow Copy copies pointer address (double-free risk); Deep Copy allocates separate memory.\nJava final: var=constant, method=no override, class=no inheritance.' },
  { id: 'fc-cse-66', subject: 'CSE', topic: 'DSA', front: 'How many structurally unique BSTs can be formed with 3 keys (Catalan Number)?', back: '5 unique BSTs! Formula: C_n = (1/(n+1)) × (2n choose n). For n=1→1, n=2→2, n=3→5, n=4→14.' },
  { id: 'fc-cse-67', subject: 'CSE', topic: 'DSA', front: 'Circular Queue Full condition & Hash Table Load Factor α?', back: 'Full: (rear + 1) % size == front.\nLoad Factor α = n / m (items / table slots); keep α < 0.7 for O(1) average lookup.' },
  { id: 'fc-cse-68', subject: 'CSE', topic: 'DSA', front: 'Huffman Coding & Activity Selection — which algorithm paradigm & greedy choice?', back: 'Both are Greedy!\nHuffman = merge 2 smallest frequencies (Min-Heap, O(n log n)).\nActivity Selection = pick earliest FINISH time.' },
  { id: 'fc-cse-69', subject: 'CSE', topic: 'DBMS', front: 'Difference between Super Key, Candidate Key, Primary Key & Alternate Key?', back: 'Super Key = any unique column set.\nCandidate Key = minimal Super Key.\nPrimary Key = chosen 1 CK (NOT NULL).\nAlternate Key = remaining CKs.' },
  { id: 'fc-cse-70', subject: 'CSE', topic: 'DBMS & SQL', front: 'Write 1-line SQL to find duplicate emails in a users table?', back: 'SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;' },
  { id: 'fc-cse-71', subject: 'CSE', topic: 'DBMS', front: 'Condition for Lossless Join Decomposition of R into R1 and R2?', back: '(R1 ∩ R2) MUST be a Super Key of R1 OR R2! (3NF always preserves lossless + dependencies; BCNF may lose dependencies).' },
  { id: 'fc-cse-72', subject: 'CSE', topic: 'DBMS', front: '4 NoSQL Database Categories with 1 iconic example each?', back: 'Document = MongoDB | Key-Value = Redis | Column-Family = Cassandra | Graph = Neo4j.' },
  { id: 'fc-cse-73', subject: 'CSE', topic: 'Operating Systems', front: 'What do threads of the same process SHARE vs keep PRIVATE?', back: 'SHARE: Code, Data, Heap, Open Files.\nPRIVATE: Stack, CPU Registers, Program Counter (PC)!' },
  { id: 'fc-cse-74', subject: 'CSE', topic: 'Operating Systems', front: 'Which CPU scheduler gives minimum avg waiting time, and how do we fix Starvation?', back: 'SJF / SRTF gives provably minimum Average Waiting Time.\nStarvation fix = AGING (gradually increase priority of waiting processes).' },
  { id: 'fc-cse-75', subject: 'CSE', topic: 'Operating Systems', front: 'If Logical Address = 32-bit and Page Size = 4 KB, how many Offset bits & Page # bits?', back: '4 KB = 2¹² bytes → Offset = 12 bits.\nPage Number = 32 − 12 = 20 bits (2²⁰ = 1M pages!).' },
  { id: 'fc-cse-76', subject: 'CSE', topic: 'Computer Networks', front: 'TCP Header size vs UDP Header size & 3-Way Handshake packets?', back: 'TCP = 20 bytes (reliable, ordered) | UDP = 8 bytes (fast, connectionless).\n3-Way Handshake: SYN → SYN-ACK → ACK.' },
  { id: 'fc-cse-77', subject: 'CSE', topic: 'Computer Networks', front: 'All 3 IPv4 Private IP Ranges (RFC 1918) + Loopback?', back: 'Class A: 10.0.0.0/8\nClass B: 172.16.0.0 – 172.31.255.255 (/12)\nClass C: 192.168.0.0/16\nLoopback: 127.0.0.1' },
  { id: 'fc-cse-78', subject: 'CSE', topic: 'Computer Networks', front: 'Hub vs Switch vs Router — Collision & Broadcast Domains?', back: 'Hub = 1 Collision, 1 Broadcast.\nSwitch = N Collision (per port), 1 Broadcast.\nRouter = N Collision, N Broadcast!' },
  { id: 'fc-cse-79', subject: 'CSE', topic: 'DLD', front: 'De Morgan\'s 2 Laws + Ring Counter vs Johnson Counter MOD counts?', back: '(A+B)\' = A\'·B\' and (A·B)\' = A\'+B\'.\nWith n Flip-Flops: Ring Counter = MOD-n | Johnson Counter = MOD-2n!' },
  { id: 'fc-cse-80', subject: 'CSE', topic: 'COA', front: 'Ideal k-stage Pipeline time for n instructions + Little Endian vs Big Endian?', back: 'Pipeline cycles = k + n − 1 (Speedup → k as n → ∞).\nLittle Endian (x86): LSB at lowest address | Big Endian (Network): MSB first.' },
  { id: 'fc-cse-81', subject: 'CSE', topic: 'Software Engg', front: 'Best & Worst Cohesion and Coupling + Stubs vs Drivers?', back: 'Best Cohesion = Functional (Worst = Coincidental) | Best Coupling = Data (Worst = Content).\nTop-Down Integration = Stubs | Bottom-Up = Drivers.' },
  { id: 'fc-cse-82', subject: 'CSE', topic: 'Web & Cloud', front: 'Which HTTP methods are Idempotent, and what is PUT vs PATCH?', back: 'Idempotent: GET, PUT, DELETE, HEAD (POST is NOT!).\nPUT replaces the ENTIRE resource; PATCH applies a partial update.' },
  { id: 'fc-cse-83', subject: 'CSE', topic: 'Cyber Security', front: 'Why does HTTPS/TLS use BOTH Asymmetric and Symmetric encryption?', back: 'Asymmetric (RSA/ECDHE) securely exchanges a shared session key during handshake; Symmetric (AES) then encrypts all bulk traffic super fast!' },
  { id: 'fc-cse-84', subject: 'CSE', topic: 'TOC', front: 'Is DFA equal in power to NFA? Is DPDA equal to NPDA? What about Halting Problem?', back: 'DFA ≡ NFA (both accept Regular languages).\nDPDA < NPDA (NPDA is strictly more powerful!).\nHalting Problem = Undecidable (Alan Turing).' },
  { id: 'fc-cse-85', subject: 'CSE', topic: 'Discrete Math', front: 'Planar Graph Euler Formula & Bipartite Graph characterization?', back: 'Euler Formula: V − E + F = 2.\nA graph is Bipartite ⇔ 2-colorable ⇔ has NO odd-length cycle!' }
);
