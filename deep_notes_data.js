// Deep In-Depth Learning Notes (16 Comprehensive Chapters)
// Complete self-contained study material for Petrobangla & KUET Assistant Programmer (CSE)

const DEEP_NOTES = [
  // ==================== 1. C PROGRAMMING ====================
  {
    id: 'note-c',
    subject: 'CSE',
    badge: 'Core Chapter 1',
    readTime: '25 min',
    title: 'C Programming Complete Deep Dive (Memory, Pointers, Structs & Traps)',
    summary: 'Everything tested in BUET/KUET C MCQs & handwritten coding — memory layout, storage classes, pointer arithmetic, strings, bitwise ops & classic output traps.',
    sections: [
      {
        heading: '1. C Program Memory Layout (Low → High Address)',
        content: `• Text (Code) Segment: Read-only compiled machine instructions.
• Initialized Data Segment: Global & static variables explicitly initialized (e.g., static int x = 5;).
• BSS (Uninitialized Data): Global & static variables without initializer → auto-initialized to 0.
• Heap: Dynamic memory via malloc(), calloc(), realloc() — grows upward; must free() to prevent memory leaks.
• Stack: Local variables, function parameters, return addresses — grows downward (LIFO); Stack Overflow happens on infinite recursion.`
      },
      {
        heading: '2. Storage Classes Comparison Table',
        content: `Class     | Storage      | Default Value | Scope       | Lifetime
----------|--------------|---------------|-------------|---------------------------
auto      | Stack        | Garbage       | Local block | Till block ends
register  | CPU Register | Garbage       | Local block | Till block ends (& invalid!)
static    | Data/BSS     | 0             | Local/File  | Entire program execution
extern    | Data/BSS     | 0             | Global      | Entire program (multi-file)`
      },
      {
        heading: '3. Pointers, Arrays & Dynamic Memory Essentials',
        content: `• Array name 'arr' decays to &arr[0] (constant pointer — cannot do arr++).
• arr[i] == *(arr + i) == *(i + arr) == i[arr]  (Famous exam trick!).
• Pointer Arithmetic: If int *p = 1000 (4-byte int), p + 2 = 1008.
• Pointer to Array vs Array of Pointers:
  - int (*p)[5];  → p is a pointer to an array of 5 ints.
  - int *p[5];    → p is an array of 5 int pointers.
• Pointer Types:
  - NULL pointer: points nowhere (int *p = NULL;).
  - Void pointer (void *p): generic pointer; must typecast before dereferencing.
  - Wild pointer: uninitialized pointer pointing to random garbage memory.
  - Dangling pointer: points to freed/out-of-scope memory (fix: p = NULL; after free(p);).
• malloc(n*sizeof(int)) → garbage values | calloc(n, sizeof(int)) → zero-initialized | realloc(ptr, newSize) → resizes block.`
      },
      {
        heading: '4. Struct Padding vs Union & Bitwise Tricks',
        content: `• Struct Padding: CPU aligns members on word boundaries (4/8 bytes).
  Example: struct { char a; int b; char c; } → 1 (+3 pad) + 4 + 1 (+3 pad) = 12 bytes!
  Reordering { int b; char a; char c; } → 4 + 1 + 1 (+2 pad) = 8 bytes!
• Union: All members share ONE memory block; sizeof(union) = max(member sizes).
• Bitwise Tricks (KUET Favorite):
  - Check even/odd: (n & 1) == 0 → Even
  - Multiply by 2^k: n << k   |   Divide by 2^k: n >> k
  - Check Power of 2: (n > 0) && ((n & (n - 1)) == 0)
  - Swap without temp: a ^= b; b ^= a; a ^= b;
• Output Traps:
  - sizeof("HELLO") = 6 (includes '\\0'), strlen("HELLO") = 5.
  - printf("%d", printf("KUET")); → prints "KUET4" (printf returns character count!).
  - Short-circuit: In (a && b), if a is 0, b is NEVER evaluated! In (a || b), if a is non-zero, b is NEVER evaluated!`
      }
    ]
  },

  // ==================== 2. OOP ====================
  {
    id: 'note-oop',
    subject: 'CSE',
    badge: 'Core Chapter 2',
    readTime: '20 min',
    title: 'Object-Oriented Programming (OOP) & Design Principles Mastery',
    summary: '4 Pillars, Virtual Functions & Vtable internals, Abstract Class vs Interface, Constructors, SOLID principles & C++/Java key differences.',
    sections: [
      {
        heading: '1. The 4 Pillars of OOP (Exam-Ready Definitions)',
        content: `1. Encapsulation: Wrapping data (private fields) & behavior (public methods) into a class to hide internal state and enforce validation (Data Hiding).
2. Abstraction: Exposing ONLY essential features while hiding complex implementation (achieved via Abstract Classes & Interfaces).
3. Inheritance: Reusing & extending properties/behavior of a parent (base) class in a child (derived) class ("IS-A" relationship).
   - Types: Single, Multilevel, Hierarchical, Multiple (C++ only via virtual inheritance; Java via Interfaces), Hybrid.
4. Polymorphism ("Many forms"):
   - Compile-time (Static): Function Overloading, Operator Overloading, Templates.
   - Runtime (Dynamic): Method Overriding via Virtual Functions (resolved at runtime using vptr & vtable).`
      },
      {
        heading: '2. Abstract Class vs Interface (Guaranteed Table)',
        content: `Feature        | Abstract Class                  | Interface
---------------|---------------------------------|-------------------------------
Methods        | Abstract + Concrete methods     | Abstract (+ default/static Java 8+)
Variables      | Instance, static, final         | Public static final (constants) only
Constructors   | YES (called via super())        | NO constructors
Inheritance    | Single (extends 1 class)        | Multiple (implements N interfaces)
When to use    | Shared base code ("IS-A")       | Common capability/contract ("CAN-DO")`
      },
      {
        heading: '3. C++ / Java Internals & SOLID Principles',
        content: `• Virtual Destructor in C++: ALWAYS declare base class destructor 'virtual' if deleting derived object via base pointer — otherwise derived destructor won't run → Memory Leak!
• Deep Copy vs Shallow Copy: Shallow copy copies pointer addresses (two objects share same heap memory → double-free crash!). Deep copy allocates new memory and duplicates values.
• Diamond Problem: Class D inherits B & C, both inherit A → D gets 2 copies of A! Fix in C++: Virtual Inheritance (class B : virtual public A).
• SOLID Principles (High-yield for Viva & Written):
  S — Single Responsibility: One class = one reason to change.
  O — Open/Closed: Open for extension, closed for modification.
  L — Liskov Substitution: Subclass must be substitutable for its base class.
  I — Interface Segregation: Many small focused interfaces > one fat interface.
  D — Dependency Inversion: Depend on abstractions (interfaces), not concrete implementations.
• Good Design Goal: HIGH Cohesion (module does one focused job) + LOW Coupling (modules minimally dependent).`
      }
    ]
  },

  // ==================== 3. DSA ====================
  {
    id: 'note-dsa',
    subject: 'CSE',
    badge: 'Core Chapter 3',
    readTime: '30 min',
    title: 'Data Structures & Algorithms (DSA) — Complete Reference & Complexity',
    summary: 'Asymptotic complexity, Master Theorem, Linear DS, Trees/AVL/Heap, All 8 Sorting Algorithms, Graph Algorithms & DP/Greedy paradigms.',
    sections: [
      {
        heading: '1. Complexity Hierarchy & Master Theorem',
        content: `Growth Order (Fastest → Slowest):
O(1) < O(log n) < O(√n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ) < O(n!)

Master Theorem for T(n) = aT(n/b) + Θ(n^d)  [a ≥ 1, b > 1]:
Let c = log_b(a):
• Case 1 (c > d): T(n) = Θ(n^c)         [Example: Binary Tree traversal T(n)=2T(n/2)+1 → Θ(n)]
• Case 2 (c = d): T(n) = Θ(n^d log n)   [Example: Merge Sort T(n)=2T(n/2)+n → Θ(n log n)]
• Case 3 (c < d): T(n) = Θ(n^d)         [Example: T(n)=2T(n/2)+n² → Θ(n²)]`
      },
      {
        heading: '2. Core Data Structures Operations & Use Cases',
        content: `• Array: Random access O(1), Insert/Delete middle O(n), contiguous memory.
• Linked List: Insert/Delete at head O(1), Search O(n), dynamic size, extra pointer memory.
• Stack (LIFO): Push/Pop/Peek O(1). Used for Recursion, Expression Evaluation (Infix→Postfix), DFS, Balanced Parentheses, Undo.
• Queue (FIFO): Enqueue/Dequeue O(1). Circular Queue avoids wasted space using (rear + 1) % size. Used for BFS, CPU/Printer scheduling.
• Binary Tree Properties: Max nodes at level L = 2^L; Max nodes of height h = 2^(h+1) − 1; Leaf nodes = (Full internal nodes with 2 children) + 1.
• BST: Search/Insert/Delete Avg O(log n), Worst O(n) (skewed). Inorder = Sorted!
• AVL Tree: Self-balancing BST (|BF| ≤ 1) using LL, RR, LR, RL rotations → Guaranteed O(log n).
• Binary Heap: Complete binary tree stored in array (parent=(i-1)/2, left=2i+1, right=2i+2). Build Heap = O(n), Extract Min/Max = O(log n).
• Hashing: Avg O(1) lookup. Collisions resolved by Separate Chaining (Linked List) or Open Addressing (Linear Probing → primary clustering, Quadratic Probing, Double Hashing).`
      },
      {
        heading: '3. All 8 Sorting Algorithms Master Table',
        content: `Algorithm      | Best       | Average    | Worst      | Space    | Stable?
---------------|------------|------------|------------|----------|--------
Bubble Sort    | O(n)       | O(n²)      | O(n²)      | O(1)     | Yes
Selection Sort | O(n²)      | O(n²)      | O(n²)      | O(1)     | No
Insertion Sort | O(n)       | O(n²)      | O(n²)      | O(1)     | Yes
Merge Sort     | O(n log n) | O(n log n) | O(n log n) | O(n)     | Yes
Quick Sort     | O(n log n) | O(n log n) | O(n²)      | O(log n) | No
Heap Sort      | O(n log n) | O(n log n) | O(n log n) | O(1)     | No
Counting Sort  | O(n + k)   | O(n + k)   | O(n + k)   | O(k)     | Yes
Radix Sort     | O(d(n+k))  | O(d(n+k))  | O(d(n+k))  | O(n + k) | Yes`
      },
      {
        heading: '4. Graph Algorithms & Problem Paradigms',
        content: `• BFS (Queue, O(V+E)): Shortest path in unweighted graph, level-order traversal, bipartiteness check.
• DFS (Stack/Recursion, O(V+E)): Cycle detection, Topological Sort (DAG), Connected Components, Articulation Points.
• Minimum Spanning Tree (V−1 edges, min total weight):
  - Kruskal's: Sort edges, greedily pick smallest edge not forming cycle (Union-Find / DSU) → O(E log E).
  - Prim's: Grow tree from 1 vertex using Min-Heap → O(E log V).
• Shortest Path:
  - Dijkstra (Greedy, NO negative edges): O((V+E) log V).
  - Bellman-Ford (DP, handles negative edges & detects negative cycle): O(VE).
  - Floyd-Warshall (All-pairs shortest path, DP): O(V³).
• Greedy vs Dynamic Programming:
  - Greedy makes locally optimal choice (Fractional Knapsack, Huffman Coding, Activity Selection, Prim/Kruskal).
  - DP solves overlapping subproblems + optimal substructure via memoization/tabulation (0/1 Knapsack, LCS, LIS, Coin Change, Edit Distance).`
      }
    ]
  },

  // ==================== 4. DBMS & SQL ====================
  {
    id: 'note-dbms',
    subject: 'CSE',
    badge: 'Core Chapter 4',
    readTime: '30 min',
    title: 'DBMS & SQL Complete Mastery (Keys, ER, Normalization, Joins & ACID)',
    summary: 'The #1 highest-ROI subject for both Petrobangla & KUET — covers schema design, normalization, complex SQL, window functions, ACID & indexing.',
    sections: [
      {
        heading: '1. Keys, ER-to-Relational Mapping & Normalization',
        content: `• Keys:
  - Super Key: Any set of attributes uniquely identifying a tuple.
  - Candidate Key: Minimal Super Key (no redundant attribute).
  - Primary Key: Chosen Candidate Key (NOT NULL, UNIQUE).
  - Alternate Key: Candidate keys not chosen as Primary Key.
  - Foreign Key: References Primary Key of another table (enforces Referential Integrity).
• ER Mapping Rules (Written Favorite!):
  - Strong Entity → Table with PK.
  - Weak Entity → Table with Parent's PK + Partial Key as composite PK.
  - 1:1 Relationship → Put PK of one side as FK in the other (prefer total participation side).
  - 1:N Relationship → Put PK of '1' side as FK inside the 'N' side table!
  - M:N Relationship → MUST create a NEW junction/bridge table containing PKs of both entities!
  - Multivalued Attribute (e.g., Phone numbers) → Separate table (Entity_PK, Phone).
• Normalization Ladder:
  - 1NF: Atomic values, no repeating groups.
  - 2NF: In 1NF + No Partial Dependency (non-prime attribute depending on part of composite PK).
  - 3NF: In 2NF + No Transitive Dependency (non-prime → non-prime).
  - BCNF: For every FD X → Y, X must be a Super Key. (Note: Every BCNF is in 3NF, not vice versa).`
      },
      {
        heading: '2. Complete SQL Reference (Commands, Joins & Window Functions)',
        content: `• SQL Categories:
  - DDL (Structure, auto-commit): CREATE, ALTER, DROP, TRUNCATE, RENAME
  - DML (Data): SELECT, INSERT, UPDATE, DELETE
  - DCL (Permissions): GRANT, REVOKE
  - TCL (Transactions): COMMIT, ROLLBACK, SAVEPOINT
• JOIN Types:
  - INNER JOIN: Only matching rows from both tables.
  - LEFT JOIN: All rows from left + matching from right (else NULL).
  - RIGHT JOIN: All rows from right + matching from left.
  - FULL OUTER JOIN: All rows from both tables.
  - SELF JOIN: Joining a table with itself (e.g., Employee ↔ Manager).
  - CROSS JOIN: Cartesian product (m × n rows).
• Modern Nth Highest Salary (Window Function):
  SELECT name, salary FROM (
    SELECT name, salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
    FROM Employee
  ) t WHERE rnk = 2;
  (Difference: RANK skips 1,2,2,4; DENSE_RANK gives 1,2,2,3; ROW_NUMBER gives 1,2,3,4).
• EXISTS vs IN: EXISTS stops scanning at first match (faster for large subqueries); IN compares against full list.`
      },
      {
        heading: '3. Transactions, ACID, Concurrency & Indexing',
        content: `• ACID: Atomicity (all/nothing), Consistency (preserves DB rules), Isolation (concurrent txns appear serial), Durability (persists after commit via Write-Ahead Log).
• Concurrency Problems:
  - Dirty Read: Reading uncommitted data from another txn that later rolls back.
  - Non-Repeatable Read: Re-reading a row gives different value because another txn updated & committed it.
  - Phantom Read: Re-running a range query sees newly inserted/deleted rows.
• Isolation Levels (Weakest → Strongest): Read Uncommitted → Read Committed → Repeatable Read → Serializable.
• Conflict Serializability: Build Precedence Graph (draw edge Ti → Tj for conflicting ops RW/WR/WW on same data item). If NO CYCLE → Conflict Serializable!
• 2-Phase Locking (2PL): Growing Phase (acquire locks, no release) → Shrinking Phase (release locks, no acquire). Guarantees serializability (Strict 2PL prevents cascading rollbacks).
• Indexing: Clustered Index physically sorts table rows (max 1 per table, usually PK). Non-Clustered Index is a separate lookup structure pointing to rows (many allowed). B+ Tree is default because linked leaf nodes speed up range scans.`
      }
    ]
  },

  // ==================== 5. COMPUTER NETWORKS & SECURITY ====================
  {
    id: 'note-net',
    subject: 'CSE',
    badge: 'Core Chapter 5',
    readTime: '30 min',
    title: 'Computer Networks & Cyber Security Complete Reference',
    summary: 'OSI/TCP-IP, Complete Subnetting & VLSM table, IPv6, Routing Protocols, TCP Handshake/Congestion & Cryptography/OWASP Web Security.',
    sections: [
      {
        heading: '1. IPv4 Classes, Special Ranges & Subnetting Master Table',
        content: `IPv4 Classes:
• Class A: 1.0.0.0 – 126.255.255.255 (/8, Default Mask 255.0.0.0) | Private: 10.0.0.0/8
• Loopback: 127.0.0.0/8 (127.0.0.1 = localhost)
• Class B: 128.0.0.0 – 191.255.255.255 (/16, 255.255.0.0) | Private: 172.16.0.0 – 172.31.255.255
• APIPA (Link-local when DHCP fails): 169.254.0.0/16
• Class C: 192.0.0.0 – 223.255.255.255 (/24, 255.255.255.0) | Private: 192.168.0.0/16
• Class D: 224–239 (Multicast) | Class E: 240–255 (Experimental)

CIDR Quick Reference Table (Last Octet):
CIDR | Mask (.x) | Block Size | Usable Hosts | Subnets (from /24)
-----|-----------|------------|--------------|-------------------
/24  | .0        | 256        | 254          | 1
/25  | .128      | 128        | 126          | 2
/26  | .192      | 64         | 62           | 4
/27  | .224      | 32         | 30           | 8
/28  | .240      | 16         | 14           | 16
/29  | .248      | 8          | 6            | 32
/30  | .252      | 4          | 2 (P2P link) | 64`
      },
      {
        heading: '2. Core Protocols: TCP/UDP, DHCP, DNS, NAT & Routing',
        content: `• TCP 3-Way Handshake: Client → SYN (seq=x) → Server → SYN-ACK (seq=y, ack=x+1) → Client → ACK (ack=y+1) → Connected!
• TCP Flow Control: Receiver advertises window size (rwnd) so sender doesn't overwhelm receiver buffer.
• TCP Congestion Control: Slow Start (cwnd doubles exponentially until ssthresh) → Congestion Avoidance (linear +1 MSS/RTT) → Packet loss cuts cwnd (AIMD).
• DHCP DORA Process: Discover (Broadcast) → Offer → Request → Acknowledge (UDP 67/68).
• DNS Resolution: Browser cache → OS hosts → Recursive Resolver (ISP) → Root (.) → TLD (.com/.bd) → Authoritative Nameserver → Returns IP.
• Routing Protocols:
  - RIP: Distance Vector (Bellman-Ford), Metric = Hop Count (max 15 hops, slow convergence).
  - OSPF: Link State (Dijkstra), Metric = Cost (Bandwidth), fast convergence, supports VLSM.
  - BGP: Path Vector, Exterior Gateway Protocol (routes between Autonomous Systems on the Internet).
• Switching: Hub = Layer 1 (1 collision domain, 1 broadcast domain). Switch = Layer 2 (each port = own collision domain, 1 broadcast domain unless VLANs). Router = Layer 3 (breaks broadcast domains).`
      },
      {
        heading: '3. Cyber Security & Cryptography Essentials',
        content: `• CIA Triad: Confidentiality (Encryption), Integrity (Hashing/HMAC), Availability (Redundancy/DDoS protection).
• Symmetric Encryption (AES, DES, 3DES): Single shared secret key, super fast, bulk data.
• Asymmetric Encryption (RSA, ECC, Diffie-Hellman): Public + Private key pair.
  - Confidentiality: Encrypt with Receiver's PUBLIC key → Decrypt with Receiver's PRIVATE key.
  - Digital Signature (Authentication + Integrity + Non-repudiation): Hash message → Encrypt hash with Sender's PRIVATE key → Receiver verifies with Sender's PUBLIC key!
• HTTPS (TLS Handshake): Uses Asymmetric crypto (RSA/ECDHE) + CA Digital Certificate to authenticate server & securely exchange a Symmetric Session Key (AES) for fast encrypted communication!
• OWASP Top Attacks & Defenses:
  - SQL Injection (SQLi): Malicious SQL in input → Fix: Prepared Statements / Parameterized Queries.
  - Cross-Site Scripting (XSS): Malicious JS injected in page → Fix: Output Escaping, CSP, HttpOnly cookies.
  - CSRF: Tricking authenticated user's browser into sending forged requests → Fix: Anti-CSRF Tokens, SameSite cookies.
  - DDoS: Flooding server with traffic from botnets → Fix: Rate limiting, WAF, CDN (Cloudflare).`
      }
    ]
  },

  // ==================== 6. OPERATING SYSTEMS ====================
  {
    id: 'note-os',
    subject: 'CSE',
    badge: 'Core Chapter 6',
    readTime: '25 min',
    title: 'Operating Systems Deep Dive (Scheduling, Deadlocks & Virtual Memory)',
    summary: 'Process states, fork() tricks, CPU scheduling comparison, Synchronization, Banker\'s Algorithm, Paging address math & Page Replacement.',
    sections: [
      {
        heading: '1. Processes, Threads & System Calls',
        content: `• 5 Process States: New → Ready → Running → Waiting (Blocked) → Terminated.
• PCB (Process Control Block): Stores PID, State, Program Counter, CPU Registers, Memory limits, Open files.
• Context Switch: Saving state of running process into PCB and loading next process PCB (pure overhead!).
• fork() System Call Trick:
  - fork() returns 0 to Child process, Child's PID (>0) to Parent, and −1 on error.
  - If fork() is called n times sequentially → Total processes = 2ⁿ, New child processes = 2ⁿ − 1!
• User-level Threads (fast switching, OS unaware — 1 blocking call blocks all) vs Kernel-level Threads (true multicore parallelism, slower syscall switch).`
      },
      {
        heading: '2. CPU Scheduling & Synchronization',
        content: `• Metrics:
  - Turnaround Time (TAT) = Completion Time − Arrival Time
  - Waiting Time (WT) = TAT − Burst Time
  - Response Time = First CPU Allocation Time − Arrival Time
• Algorithms:
  - FCFS: Simple, non-preemptive, suffers from Convoy Effect (long job blocks short jobs).
  - SJF / SRTF: Optimal minimum Avg WT, suffers from Starvation (fixed by Aging).
  - Round Robin: Preemptive with Time Quantum q (best response time for time-sharing). If q is huge → FCFS; if q is tiny → excessive context switching.
• Synchronization:
  - Critical Section must satisfy: (1) Mutual Exclusion, (2) Progress, (3) Bounded Waiting.
  - Mutex (locking mechanism, owned by thread that locks it) vs Semaphore (signaling integer counter: Binary 0/1 or Counting).
• Deadlock Handling:
  - 4 Necessary Conditions (Coffman): Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.
  - Prevention: Break at least 1 of the 4 conditions.
  - Avoidance: Banker's Algorithm (Need = Max − Alloc; find Safe Sequence where Need ≤ Available).
  - Detection & Recovery: Wait-for graph (single instance) or Banker-like detection, then kill process / preempt.`
      },
      {
        heading: '3. Memory Management, Paging & Disk Scheduling',
        content: `• Fragmentation:
  - Internal Fragmentation: Wasted space INSIDE an allocated fixed partition/page.
  - External Fragmentation: Enough total free RAM exists, but scattered in tiny non-contiguous holes (solved by Paging or Compaction).
• Paging Address Translation Math (High Yield!):
  - Logical Address = [ Page Number (p) | Offset (d) ]
  - Physical Address = [ Frame Number (f) | Offset (d) ]
  - If Logical Address Space = 2^m bytes and Page Size = 2^n bytes:
    Offset bits = n | Page Number bits = m − n | Number of pages = 2^(m−n).
  - TLB (Translation Lookaside Buffer): Fast hardware cache for Page Table entries.
    EMAT with TLB = α(T_tlb + T_mem) + (1 − α)(T_tlb + 2×T_mem).
• Page Replacement: FIFO (can cause Belady's Anomaly), Optimal (theoretical best, replaces page unused farthest in future), LRU (practical best approximation).
• Disk Scheduling: FCFS, SSTF (shortest seek first, can starve), SCAN (Elevator — goes to disk end), C-SCAN (Circular one-way uniform wait), LOOK (reverses at last request).`
      }
    ]
  },

  // ==================== 7. DLD & COA ====================
  {
    id: 'note-dld-coa',
    subject: 'CSE',
    badge: 'Core Chapter 7',
    readTime: '20 min',
    title: 'Digital Logic Design (DLD) & Computer Architecture (COA)',
    summary: 'Number systems, 2\'s complement, K-Map rules, Flip-Flops, RISC vs CISC, Cache Mapping & Pipelining Hazards.',
    sections: [
      {
        heading: '1. Number Systems, Boolean Algebra & K-Map',
        content: `• Signed Number Ranges (n-bit):
  - Unsigned: 0 to 2ⁿ − 1
  - Sign-Magnitude & 1's Complement: −(2^(n−1) − 1) to +(2^(n−1) − 1) [has +0 and −0]
  - 2's Complement (Standard in all CPUs): −2^(n−1) to +(2^(n−1) − 1) [unique zero! 8-bit: −128 to +127].
• Gray Code: Adjacent numbers differ by ONLY 1 bit (reduces switching errors in rotary encoders).
  - Binary → Gray: Keep MSB, then XOR adjacent binary bits (G_i = B_i ⊕ B_{i+1}).
• K-Map Simplification Rules:
  - Group 1s in powers of 2 (1, 2, 4, 8, 16) — wrap-around edges & corners allowed!
  - Always make the LARGEST possible groups; use Don't Care (X) only if it makes a group bigger.
  - SOP (Sum of Products) groups 1s; POS (Product of Sums) groups 0s.
• Combinational vs Sequential:
  - Combinational (no memory, output = f(current input)): Half Adder (Sum=A⊕B, Carry=AB), Full Adder, 2^n:1 MUX (n select lines), n:2^n Decoder.
  - Sequential (has memory/clock): SR Flip-Flop (S=1,R=1 invalid), JK Flip-Flop (J=1,K=1 toggles!), D Flip-Flop (Q_next = D, data latch), T Flip-Flop (toggles when T=1).`
      },
      {
        heading: '2. Computer Architecture: RISC vs CISC, Cache & Pipelining',
        content: `• Von Neumann (shared memory & bus for instructions + data → Von Neumann bottleneck) vs Harvard (separate instruction & data memory/buses → faster, used in microcontrollers & L1 I/D cache).
• RISC (ARM, MIPS, RISC-V) vs CISC (x86):
  - RISC: Simple fixed-length instructions, Load/Store architecture, many registers, easy pipelining, 1 cycle/instruction.
  - CISC: Complex variable-length instructions, memory-to-memory ops, fewer registers, smaller code size.
• Cache Mapping (Physical Address Split):
  - Direct Mapped: [ Tag | Line/Index | Block Offset ] — fast, cheap, high conflict misses.
  - Fully Associative: [ Tag | Block Offset ] — any block anywhere, zero conflict miss, expensive comparators.
  - k-way Set Associative: [ Tag | Set Index | Block Offset ] — best practical balance!
• Cache Write Policies: Write-Through (updates cache + RAM together — slower, always consistent) vs Write-Back (updates cache only, sets Dirty Bit, writes RAM on eviction — faster).
• 5-Stage Pipeline: IF (Fetch) → ID (Decode) → EX (Execute) → MEM (Memory) → WB (Write Back).
• 3 Pipeline Hazards:
  1. Structural Hazard: Hardware resource conflict (fix: separate I-cache & D-cache).
  2. Data Hazard: Instruction needs result not yet written back (fix: Data Forwarding / Stalling).
  3. Control Hazard: Branch changes PC (fix: Branch Prediction).`
      }
    ]
  },

  // ==================== 8. SOFTWARE ENGG & WEB ====================
  {
    id: 'note-se-web',
    subject: 'CSE',
    badge: 'Core Chapter 8',
    readTime: '20 min',
    title: 'Software Engineering, Web Tech, REST API, Git & Cloud Basics',
    summary: 'SDLC models, UML diagrams, SQA Testing, HTTP status codes, JS/Web fundamentals, Auth & Cloud/Docker.',
    sections: [
      {
        heading: '1. SDLC, Agile/Scrum, UML & Testing (SQA)',
        content: `• SDLC Models: Waterfall (fixed reqs), Iterative/Incremental, Spiral (risk-driven for large projects), V-Model (testing mapped to each dev phase), Agile/Scrum (2–4 week sprints, roles: Product Owner, Scrum Master, Dev Team).
• Verification vs Validation (Famous Question!):
  - Verification: "Are we building the product RIGHT?" (Static — reviews, walkthroughs, checking against spec).
  - Validation: "Are we building the RIGHT product?" (Dynamic — executing code, UAT against user needs).
• Software Testing Types:
  - White-box (knows internal code: Statement/Branch coverage, Cyclomatic Complexity V(G) = E − N + 2P).
  - Black-box (functionality only: Equivalence Partitioning, Boundary Value Analysis).
  - Levels: Unit → Integration (Top-down/Bottom-up/Stubs/Drivers) → System → Acceptance (Alpha = internal devs/testers, Beta = real external users).
  - Regression Testing: Re-testing after changes to verify zero breakage.
• UML Diagrams: Structural (Class, Object, Component, Deployment) vs Behavioral (Use Case, Sequence, Activity, State Machine).`
      },
      {
        heading: '2. Web Tech, HTTP Status Codes, Auth, Git & Cloud',
        content: `• HTTP Methods: GET (read, idempotent), POST (create, NOT idempotent), PUT (full replace, idempotent), PATCH (partial update), DELETE (remove, idempotent).
• Essential HTTP Status Codes:
  - 200 OK | 201 Created | 204 No Content
  - 301 Moved Permanently | 302 Found (Temp Redirect) | 304 Not Modified
  - 400 Bad Request | 401 Unauthorized | 403 Forbidden | 404 Not Found | 405 Method Not Allowed | 429 Too Many Requests
  - 500 Internal Server Error | 502 Bad Gateway | 503 Service Unavailable | 504 Gateway Timeout
• JavaScript Quick Facts: var (function-scoped, hoisted), let/const (block-scoped, TDZ); == (type coercion) vs === (strict value + type); Event Loop handles async callbacks via Call Stack → Web APIs → Microtask Queue (Promises) → Macrotask Queue (setTimeout).
• Cloud Models:
  - IaaS (Infrastructure): AWS EC2, Azure VM — you manage OS & apps.
  - PaaS (Platform): Heroku, Vercel, Firebase — you manage only code & data.
  - SaaS (Software): Gmail, Google Docs, Office 365 — ready-to-use software.
• VM vs Docker Container: VM virtualizes full Hardware + Guest OS (heavy, GBs, slow boot). Container shares Host OS Kernel (lightweight, MBs, boots in milliseconds).`
      }
    ]
  },

  // ==================== 9. DISCRETE MATH, TOC & COMPILER ====================
  {
    id: 'note-theory',
    subject: 'CSE',
    badge: 'KUET Bonus Chapter',
    readTime: '15 min',
    title: 'Discrete Mathematics, Theory of Computation (TOC) & Compiler',
    summary: 'Logic, Relations, Graph properties, Chomsky Hierarchy, DFA/NFA & 6 Compiler Phases — high-value KUET differentiator.',
    sections: [
      {
        heading: '1. Discrete Mathematics Essentials',
        content: `• Logic: Implication (p → q) ≡ (¬p ∨ q). Contrapositive (¬q → ¬p) is logically equivalent to (p → q).
• Relations on Set A:
  - Reflexive: (a,a) ∈ R | Symmetric: (a,b)⇒(b,a) | Antisymmetric: (a,b)&(b,a)⇒a=b | Transitive: (a,b)&(b,c)⇒(a,c).
  - Equivalence Relation = Reflexive + Symmetric + Transitive.
  - Partial Order (Poset) = Reflexive + Antisymmetric + Transitive.
• Pigeonhole Principle: If n+1 pigeons sit in n holes, at least one hole has ≥2 pigeons.
• Graph Theory:
  - Handshaking Lemma: Sum of degrees of all vertices = 2 × |E| (number of odd-degree vertices is always EVEN).
  - Tree with V vertices has exactly V − 1 edges (connected, acyclic).
  - Euler Circuit: visits every EDGE once (exists iff connected & all vertices have EVEN degree).
  - Hamiltonian Cycle: visits every VERTEX once (NP-Complete problem).`
      },
      {
        heading: '2. Chomsky Hierarchy & 6 Phases of a Compiler',
        content: `Chomsky Hierarchy (Narrowest → Broadest):
• Type 3 — Regular Language → Finite Automaton (DFA / NFA) / Regular Expression
• Type 2 — Context-Free Language (CFG) → Pushdown Automaton (PDA, uses Stack)
• Type 1 — Context-Sensitive Language → Linear Bounded Automaton (LBA)
• Type 0 — Recursively Enumerable → Turing Machine (TM)

6 Phases of a Compiler (Order is 100% MCQ favorite!):
1. Lexical Analysis (Scanner → produces Tokens)
2. Syntax Analysis (Parser → produces Parse Tree / AST)
3. Semantic Analysis (Type checking, undeclared variables)
4. Intermediate Code Generation (3-Address Code)
5. Code Optimization (Dead code elimination, loop optimization)
6. Target Code Generation (Assembly / Machine Code)`
      }
    ]
  },

  // ==================== 10. BANGLA GRAMMAR ====================
  {
    id: 'note-bn-gram',
    subject: 'Bangla',
    badge: 'বাংলা ব্যাকরণ মাস্টার',
    readTime: '25 min',
    title: 'বাংলা ব্যাকরণ সম্পূর্ণ নোটস (ধ্বনি, সন্ধি, সমাস, কারক, বানান ও শব্দ)',
    summary: 'Petrobangla ও সকল সরকারি চাকরির ৯০% বাংলা ব্যাকরণ কমন টপিক — সম্পূর্ণ নিয়ম, ব্যতিক্রম ও চার্টসহ।',
    sections: [
      {
        heading: '১. ধ্বনি, বর্ণ ও ধ্বনির পরিবর্তন',
        content: `• বাংলা বর্ণমালায় মোট বর্ণ ৫০টি: স্বরবর্ণ ১১টি (মৌলিক স্বরধ্বনি ৭টি: অ, আ, ই, উ, এ, ও, অ্যা), ব্যঞ্জনবর্ণ ৩৯টি।
• মাত্রা: পূর্ণমাত্রা ৩২টি (স্বর ৬ + ব্যঞ্জন ২৬), অর্ধমাত্রা ৮টি (স্বর ১ [ঋ] + ব্যঞ্জন ৭), মাত্রাহীন ১০টি (স্বর ৪ [এ, ঐ, ও, ঔ] + ব্যঞ্জন ৬)।
• স্পর্শ ধ্বনি ২৫টি (ক থেকে ম): অঘোষ (১ম ও ২য় বর্গ), ঘোষ (৩য়, ৪র্থ, ৫ম), অল্পপ্রাণ (১ম, ৩য়), মহাপ্রাণ (২য়, ৪র্থ), নাসিক্য (৫ম: ঙ, ঞ, ণ, ন, ম)।
• ধ্বনির পরিবর্তন:
  - স্বরাগম: আদি (স্কুল→ইস্কুল), মধ্য/বিপ্রকর্ষ (রত্ন→রতন, মুক্তা→মুকুতা), অন্ত্য (দিশ্→দিশা)।
  - অপিনিহিতি: পরের ই/উ-কার আগে উচ্চারিত হওয়া (আজি→আইজ, সাধু→সাউধ)।
  - অভিশ্রুতি: অপিনিহিতির পরবর্তী ধাপ (আজি→আইজ→আজ, করিয়া→কইরিয়া→করে)।
  - ধ্বনি বিপর্যয়: ব্যঞ্জনের স্থান বদল (বাক্স→বাস্ক, পিশাচ→পিচাশ, রিক্সা→রিস্কা)।`
      },
      {
        heading: '২. সন্ধি, সমাস, উপসর্গ ও প্রত্যয় (অতি গুরুত্বপূর্ণ তালিকা)',
        content: `• গুরুত্বপূর্ণ সন্ধি বিচ্ছেদ:
  ইত্যাদি = ইতি+আদি | নাবিক = নৌ+ইক | গায়ক = গৈ+অক | পবিত্র = পো+ইত্র | গবেষণা = গো+এষণা
  উচ্চারণ = উৎ+চারণ | সজ্জন = সৎ+জন | তন্ময় = তৎ+ময় | সংসার = সম্+সার | ষষ্ঠ = ষষ্+থ
  নিরোগ = নিঃ+রোগ | মনোরম = মনঃ+রম | আশীর্বাদ = আশীঃ+বাদ | পুরস্কার = পুরঃ+কার
  নিপাতনে সিদ্ধ: কুলটা (কুল+অটা), গবাক্ষ (গো+অক্ষ), প্রৌঢ় (প্র+ঊঢ়), বনস্পতি (বন+পতি), বৃহস্পতি (বৃহৎ+পতি), একাদশ (এক+দশ), ষোড়শ (ষট্+দশ), পরস্পর (পর+পর)।
• উপসর্গ (অর্থবাচকতা নেই, কিন্তু অর্থদ্যোতকতা আছে):
  - খাঁটি বাংলা উপসর্গ ২১টি (অ, অঘা, অজ, অনা, আ, আড়, আন, আব, ইতি, ঊন, কদ, কু, নি, পাতি, বি, ভর, রাম, স, সা, সু, হা)।
  - সংস্কৃত/তৎসম উপসর্গ ২০টি (প্র, পরা, অপ, সম, নি, অব, অনু, নির, দুর, বি, অধি, সু, উৎ, পরি, প্রতি, অতি, অপি, অভি, উপ, আ)।
  - বাংলা ও তৎসম উভয় উপসর্গ ৪টি: আ, সু, বি, নি (শর্টকাট: "আসু বিনি")।`
      },
      {
        heading: '৩. প্রমিত বানান শুদ্ধি, বাগধারা ও বিদেশি শব্দ ভান্ডার',
        content: `• বারবার আসা শুদ্ধ বানান: মুমূর্ষু, পিপীলিকা, বিভীষিকা, মরীচিকা, বাল্মীকি, শারীরিক, সমীচীন, সান্ত্বনা, দারিদ্র্য, স্বায়ত্তশাসন, ন্যূনতম, ব্যতীত, মুহূর্ত, শুশ্রূষা, নিশীথিনী, গীতাঞ্জলি, প্রণয়ন, আকাঙ্ক্ষা, উচ্ছ্বাস, সত্তা, পৈতৃক।
• গুরুত্বপূর্ণ বাগধারা:
  - অরণ্যে রোদন (নিষ্ফল আবেদন) | অগাধ জলের মাছ (খুব চালাক) | অকাল কুষ্মাণ্ড (অপদার্থ)
  - অমাবস্যার চাঁদ (অদৃশ্য বস্তু) | ইঁদুর কপালে / উনপাঁজুরে (হতভাগ্য) | উত্তম মধ্যম (প্রহার)
  - একাদশে বৃহস্পতি (সৌভাগ্যের বিষয়) | কাকভূষণ্ডী (দীর্ঘায়ু ব্যক্তি) | ডুমুরের ফুল (অদৃশ্য বস্তু)
  - তামার বিষ (অর্থের কুপ্রভাব) | ধর্মের ষাঁড় (যথেচ্ছাচারী) | ভূষণ্ডীর কাক (দীর্ঘকালের অভিজ্ঞ ব্যক্তি)।
• বিদেশি শব্দ:
  - আরবি: আদালত, আলেম, ঈমান, ওজু, কলম, কিতাব, গায়েব, জবাব, দলিল, নগদ, বাকি, মহকুমা, রায়, হালাল।
  - ফারসি: খোদা, নামাজ, রোজা, বেহেশত, কারখানা, চশমা, জবানবন্দি, তারিখ, তোশক, দপ্তর, দরবার, দস্তখত, নালিশ, বাদশাহ, আমদানি, রপ্তানি।
  - পর্তুগিজ: আনারস, আলপিন, আলমারি, গির্জা, গুদাম, চাবি, জানালা, পাদ্রি, পাউরুটি, ফিতা, বালতি, সাবান।
  - জাপানি: রিকশা, হারিকিরি, সুনামি | চিনা: চা, চিনি, লিচু | ওলন্দাজ: ইস্কাবন, টেক্কা, তুরুপ, হরতন।`
      }
    ]
  },

  // ==================== 11. BANGLA LITERATURE ====================
  {
    id: 'note-bn-lit',
    subject: 'Bangla',
    badge: 'বাংলা সাহিত্য মাস্টার',
    readTime: '18 min',
    title: 'বাংলা সাহিত্য (প্রাচীন, মধ্য ও আধুনিক যুগ + মুক্তিযুদ্ধ সাহিত্য)',
    summary: 'চর্যাপদ থেকে মুক্তিযুদ্ধের সাহিত্য — পরীক্ষার জন্য সবচেয়ে গুরুত্বপূর্ণ ১২ জন সাহিত্যিক ও তাঁদের রচনাবলি।',
    sections: [
      {
        heading: '১. প্রাচীন ও মধ্যযুগ (এক নজরে)',
        content: `• প্রাচীন যুগ (৬৫০–১২০০ খ্রি.): একমাত্র নিদর্শন ‘চর্যাপদ’ (আবিষ্কার ১৯০৭, হরপ্রসাদ শাস্ত্রী, নেপাল থেকে; ১৯১৬ সালে ‘হাজার বছরের পুরাণ বাঙ্গালা ভাষায় বৌদ্ধগান ও দোহা’ নামে প্রকাশিত)। মোট পদ ৫১টি (পাওয়া গেছে ৪৬.৫টি), পদকর্তা ২৪ জন। আদি কবি: লুইপা; সর্বাধিক পদ: কাহ্নপা (১৩টি); বাঙালি কবি: ভুসুকুপা।
• অন্ধকার যুগ (১২০১–১৩৫০): উল্লেখযোগ্য রচনা ‘শূন্যপুরাণ’ (রামাই পণ্ডিত), ‘সেকশুভোদয়া’ (হলায়ুধ মিশ্র)।
• মধ্যযুগ (১৩৫১–১৮০০):
  - শ্রীকৃষ্ণকীর্তন (বড়ু চণ্ডীদাস — মধ্যযুগের ১ম কাব্য, আবিষ্কার ১৯০৯, বসন্তরঞ্জন রায়)।
  - মঙ্গলকাব্য: মনসামঙ্গল (কানা হরিদত্ত, বিজয় গুপ্ত), চণ্ডীমঙ্গল (মুকুন্দরাম চক্রবর্তী — কবিকঙ্কণ), অন্নদামঙ্গল (ভারতচন্দ্র রায়গুণাকর — মধ্যযুগের শেষ কবি: "আমার সন্তান যেন থাকে দুধে ভাতে")।
  - রোমান্টিক প্রণয়োপাখ্যান: ইউসুফ-জুলেখা (শাহ মুহম্মদ সগীর — ১ম মুসলিম কবি), পদ্মাবতী (আলাওল)।`
      },
      {
        heading: '২. আধুনিক যুগের প্রধান সাহিত্যিক ও মুক্তিযুদ্ধভিত্তিক রচনা',
        content: `• ঈশ্বরচন্দ্র বিদ্যাসাগর (বাংলা গদ্যের জনক): বেতালপঞ্চবিংশতি (১৮৪৭), ভ্রান্তিবিলাস, শকুন্তলা।
• মাইকেল মধুসূদন দত্ত (আধুনিক কবিতা ও সনেটের জনক): মেঘনাদবধ কাব্য (১৮৬১ — ১ম সার্থক মহাকাব্য), শর্মিষ্ঠা (১ম সার্থক নাটক), কৃষ্ণকুমারী (১ম ট্র্যাজেডি), একেই কি বলে সভ্যতা।
• বঙ্কিমচন্দ্র চট্টোপাধ্যায় (সাহিত্যসম্রাট): দুর্গেশনন্দিনী (১৮৬৫ — ১ম সার্থক উপন্যাস), কপালকুণ্ডলা, বিষবৃক্ষ, কৃষ্ণকান্তের উইল।
• মীর মশাররফ হোসেন: বিষাদ-সিন্ধু, জমিদার দর্পণ, বসন্তকুমারী।
• রবীন্দ্রনাথ ঠাকুর (বিশ্বকবি, নোবেল ১৯১৩ গীতাঞ্জলি): সোনার তরী, গীতাঞ্জলি, বলাকা; উপন্যাস: চোখের বালি, গোরা, ঘরে-বাইরে, শেষের কবিতা; নাটক: রক্তকরবী, ডাকঘর, বিসর্জন।
• কাজী নজরুল ইসলাম (বিদ্রোহী ও জাতীয় কবি): অগ্নিবীণা (১ম কবিতা প্রলয়োল্লাস), বিষের বাঁশি, সঞ্চিতা; উপন্যাস: বাঁধনহারা, মৃত্যুক্ষুধা, কুহেলিকা; পত্রিকা: ধূমকেতু, লাঙ্গল।
• জসীমউদ্‌দীন (পল্লীকবি): নক্সী কাঁথার মাঠ, সোজন বাদিয়ার ঘাট, কবর কবিতা (রাখালী কাব্যে)।
• বেগম রোকেয়া (নারী জাগরণের অগ্রদূত): মতিচূর, সুলতানার স্বপ্ন, অবরোধবাসিনী, পদ্মরাগ।
• মুক্তিযুদ্ধভিত্তিক প্রধান গ্রন্থ:
  - রাইফেল রোটি আওরাত (আনোয়ার পাশা) | জাহান্নাম হইতে বিদায় (শওকত ওসমান)
  - একাত্তরের দিনগুলি (জাহানারা ইমাম) | হাঙর নদী গ্রেনেড (সেলিনা হোসেন)
  - জোছনা ও জননীর গল্প / আগুনের পরশমণি (হুমায়ূন আহমেদ) | পায়ের আওয়াজ পাওয়া যায় (সৈয়দ শামসুল হক)।`
      }
    ]
  },

  // ==================== 12. ENGLISH MASTER GUIDE ====================
  {
    id: 'note-english',
    subject: 'English',
    badge: 'English Master',
    readTime: '25 min',
    title: 'English Grammar, Error Detection, Prepositions & High-Yield Vocabulary',
    summary: 'BUET/IBA/Bank style pinpoint grammar rules, 40 top prepositions, 20 essential idioms & 35 high-frequency synonyms/antonyms.',
    sections: [
      {
        heading: '1. Top 10 Pinpoint Error Detection Rules (BUET & IBA Favorite)',
        content: `1. Subject-Verb Agreement: Ignore prepositional phrases between subject and verb ("The quality of these servers IS excellent").
2. Collective/Uncountable Nouns (information, advice, furniture, equipment, luggage, news, scenery): ALWAYS singular, NEVER add 's' or 'a/an' (use "a piece of advice").
3. Parallelism: Items in a series or after correlatives (not only...but also, both...and) MUST match grammatical form ("He likes coding, debugging, and testing" — NOT "to test").
4. Dangling Modifier: Opening participial phrase must modify the subject immediately after the comma!
   ✗ "Walking down the street, the building looked huge."
   ✓ "Walking down the street, I saw the huge building."
5. Redundancy Traps (Never combine): return back → return | repeat again → repeat | discuss about → discuss | enter into (room) → enter | comprise of → comprise (or consist of) | cope up with → cope with.
6. Few vs Little: Few/A few = Countable (books); Little/A little = Uncountable (water). "Few/Little" = almost none (negative); "A few/A little" = some (positive).
7. Between (2 items) vs Among (3+ items).
8. Comparison Error: Compare like with like! ("The climate of Khulna is hotter than THAT OF Sylhet" — not "than Sylhet").
9. Conditional Inversion: "Were I you..." (= If I were you), "Had he studied..." (= If he had studied).
10. Double Negative: Hardly, Scarcely, Barely, Seldom, Lest are already negative — NEVER add "not" with them!`
      },
      {
        heading: '2. 30 Must-Know Prepositions & Phrasal Verbs',
        content: `Prepositions:
• Abide BY | Abstain FROM | Accede TO | Account FOR | Accused OF | Acquitted OF | Adapt TO
• Adept IN/AT | Adhere TO | Adjacent TO | Afraid OF | Aim AT | Aloof FROM | Amazed AT
• Compatible WITH | Comply WITH | Composed OF | Confide IN (person) / TO (tell) | Congratulate ON
• Consist OF (parts) / IN (essence) | Deprive OF | Devoid OF | Differ WITH (person) / FROM (thing)
• Eligible FOR | Excel IN | Exempt FROM | Immune TO | Indifferent TO | Insist ON | Key TO
• Liable FOR (responsible) / TO (subject to) | Prefer TO | Prevent FROM | Prohibit FROM | Yield TO

Phrasal Verbs:
• Call off (cancel) | Call on (visit) | Carry out (execute) | Come across (find by chance)
• Give in (surrender) | Give up (quit) | Look after (take care) | Look into (investigate)
• Make up (invent/reconcile) | Put off (postpone) | Put out (extinguish) | Put up with (tolerate)
• Run out of (exhaust supply) | Take after (resemble) | Turn down (reject).`
      },
      {
        heading: '3. 30 High-Yield Job Exam Vocabulary (Word | Synonym | Antonym)',
        content: `1. Ambiguous — Unclear/Vague | Clear/Explicit
2. Benevolent — Kind/Generous | Malevolent/Cruel
3. Candid — Frank/Honest | Deceitful/Guarded
4. Diligent — Hardworking | Lazy/Negligent
5. Ephemeral — Short-lived/Transient | Permanent/Eternal
6. Frugal — Economical/Thrifty | Extravagant/Lavish
7. Gregarious — Sociable | Introverted/Solitary
8. Hostile — Unfriendly/Antagonistic | Amicable/Friendly
9. Inevitable — Unavoidable | Preventable
10. Lucrative — Profitable | Unprofitable
11. Meticulous — Very careful/Precise | Careless/Sloppy
12. Mitigate — Lessen/Alleviate | Aggravate/Worsen
13. Obsolete — Outdated | Modern/Current
14. Pragmatic — Practical/Realistic | Idealistic/Impractical
15. Resilient — Recovering quickly/Tough | Fragile/Weak
16. Ubiquitous — Everywhere/Omnipresent | Rare/Scarce
17. Verbose — Wordy | Concise/Succinct
18. Vulnerable — Exposed/Susceptible | Invulnerable/Protected
19. Alleviate — Relieve/Ease | Intensify
20. Plausible — Believable/Credible | Implausible/Absurd`
      }
    ]
  },

  // ==================== 13. MATHEMATICS FORMULA ENCYCLOPEDIA ====================
  {
    id: 'note-math',
    subject: 'Math',
    badge: 'Math Formula Bible',
    readTime: '25 min',
    title: 'Complete Job Mathematics Formula & Shortcut Encyclopedia',
    summary: 'Every single formula needed for Petrobangla, Bank, BUET & IBA Quantitative Math — Arithmetic, Algebra, Geometry, Mensuration & Probability.',
    sections: [
      {
        heading: '1. Divisibility Rules, Arithmetic, Profit-Loss & Interest',
        content: `• Divisibility Quick Checks:
  - By 3: Sum of digits ÷ 3 | By 4: Last 2 digits ÷ 4 | By 6: Both 2 & 3 | By 8: Last 3 digits ÷ 8 | By 9: Sum of digits ÷ 9
  - By 11: |(Sum of odd-place digits) − (Sum of even-place digits)| is 0 or multiple of 11!
• LCM × HCF = Product of Two Numbers.
• Percentage & Profit-Loss:
  - Profit% = (Profit / CP) × 100 | SP = CP × (100 + P%)/100
  - Discount% = (Discount / MP) × 100 | SP = MP × (100 − D%)/100
  - Successive change: x + y + xy/100
• Simple & Compound Interest:
  - SI = (P × r × t) / 100
  - CI Amount A = P(1 + r/100)^t  |  CI = A − P
  - 2-Year (CI − SI) = P(r/100)²  |  3-Year (CI − SI) = P(r/100)² × (3 + r/100)
• Mixture Alligation Rule:
  - Ratio of Cheap : Dear = (Dear_Price − Mean_Price) : (Mean_Price − Cheap_Price)!`
      },
      {
        heading: '2. Algebra, Logarithms, Series & Geometry/Mensuration',
        content: `• Quadratic Equation ax² + bx + c = 0:
  - Roots: x = [−b ± √(b² − 4ac)] / 2a  |  Discriminant D = b² − 4ac (D>0 real distinct, D=0 equal, D<0 complex)
  - Sum of roots (α + β) = −b/a  |  Product of roots (αβ) = c/a
• Useful Identities:
  - If x + 1/x = k → x² + 1/x² = k² − 2  |  x³ + 1/x³ = k³ − 3k
  - If x − 1/x = k → x² + 1/x² = k² + 2  |  x³ − 1/x³ = k³ + 3k
• Logarithm Rules: log(ab) = log a + log b | log(a/b) = log a − log b | log(a^n) = n log a | log_a(a) = 1 | log_a(1) = 0.
• Geometry & Mensuration:
  - Sum of interior angles of n-gon = (n − 2) × 180° | Sum of exterior angles = 360° always!
  - Equilateral triangle (side a): Area = (√3/4)a², Height = (√3/2)a.
  - Circle: Area = πr², Circumference = 2πr | Sector Area = (θ/360)πr².
  - Cube (side a): Vol = a³, TSA = 6a², Diagonal = a√3.
  - Cylinder: Vol = πr²h, CSA = 2πrh, TSA = 2πr(r + h).
  - Cone: Vol = (1/3)πr²h, Slant l = √(r²+h²), CSA = πrl.
  - Sphere: Vol = (4/3)πr³, Surface Area = 4πr².`
      }
    ]
  },

  // ==================== 14. ANALYTICAL & MENTAL ABILITY ====================
  {
    id: 'note-analytical',
    subject: 'Math',
    badge: 'IBA / BUET Analytical',
    readTime: '15 min',
    title: 'Analytical Reasoning & Mental Ability Quick-Solve Guide',
    summary: 'Clock, Calendar, Blood Relation, Direction, Syllogism, Number Series & Data Sufficiency decision method.',
    sections: [
      {
        heading: '1. Clock, Calendar & Direction Formulas',
        content: `• Clock:
  - Angle between hands = |30H − 5.5M|° (if >180°, subtract from 360°).
  - Hands coincide (0°) 11 times in 12 hours (22 times in 24 hrs).
  - Hands are opposite (180°) 11 times in 12 hours; Right angle (90°) 22 times in 12 hours (44 times in 24 hrs).
  - Mirror Image of Clock: Subtract given time from 11:60 (or 23:60)! Example: 3:20 → 11:60 − 3:20 = 8:40!
• Calendar Odd Days:
  - Ordinary year (365 days) = 52 weeks + 1 odd day (next year same date shifts +1 weekday).
  - Leap year (366 days) = 52 weeks + 2 odd days.
  - Century rule: Year ÷ 400 = Leap (2000 yes, 1900 NO!).
• Direction Sense:
  - Draw N(up), S(down), E(right), W(left). Shortest distance almost always uses Pythagoras: √(Δx² + Δy²) [watch for 3-4-5, 5-12-13, 8-15-17 triples!].`
      },
      {
        heading: '2. Series, Blood Relation, Syllogism & Data Sufficiency',
        content: `• Number Series Check Order:
  1) Constant difference / 2nd-level difference  2) ×2±k or ×3±k  3) Squares/Cubes (n²±1, n³±n)  4) Alternating 2 interleaved series  5) Prime numbers (2,3,5,7,11,13,17,19,23,29).
• Blood Relation Notation: Box [Male], Circle (Female), = (Married), Vertical line (Parent→Child), Horizontal line (Siblings). Solve backwards from "my"!
• Syllogism (Venn Diagrams): Draw the MINIMUM overlap diagram first; a conclusion is TRUE ONLY if it holds in ALL valid Venn diagrams!
• Data Sufficiency (IBA Style):
  - Check Statement 1 ALONE first (forget Statement 2 exists!).
  - Then check Statement 2 ALONE (forget Statement 1!).
  - Combine 1 + 2 ONLY if neither alone is sufficient.
  - Watch for "x² = 16" trap → x can be +4 or −4 (NOT unique → Insufficient!).`
      }
    ]
  },

  // ==================== 15. BANGLADESH AFFAIRS & CONSTITUTION ====================
  {
    id: 'note-bd-gk',
    subject: 'GK',
    badge: 'Bangladesh Affairs',
    readTime: '20 min',
    title: 'Bangladesh History (1952–1971), Constitution & National Facts',
    summary: 'Complete chronological mastery of Liberation War, 7 Bir Sreshtho, 11 Sectors, Constitution Articles & Economic/Geographic highlights.',
    sections: [
      {
        heading: '1. 1952–1971 Timeline & Liberation War Facts',
        content: `• 21 Feb 1952: Language Movement (UNESCO declared International Mother Language Day on 17 Nov 1999).
• 1954: United Front (যুক্তফ্রন্ট) 21-point election victory (won 223/237 Muslim seats).
• 5 Feb 1966: Six-Point Demand (৬ দফা — "Magna Carta of Bengalis") presented in Lahore.
• 1969: Mass Uprising (গণঅভ্যুত্থান) — Shaheed Asad (20 Jan), Dr. Shamsuzzoha (18 Feb, RU), Agartala Conspiracy Case withdrawn (22 Feb), Bangabandhu title given (23 Feb).
• 7 Dec 1970: General Election (Awami League won 167/169 East Pakistan National Assembly seats).
• 1971 Key Dates:
  - 7 March: Historic Speech at Race Course Maidan (UNESCO Memory of the World Register, 30 Oct 2017).
  - 25 March Night: Operation Searchlight genocide begins.
  - 26 March: Declaration of Independence.
  - 10 April: Mujibnagar Government formed | 17 April: Oath ceremony at Baidyanathtala, Meherpur.
  - 16 December: Victory Day — 93,000 Pakistani troops surrendered at Race Course Maidan.
• Gallantry Awards (676 total): Bir Sreshtho (7), Bir Uttom (68), Bir Bikrom (175), Bir Protik (426).
• 7 Bir Sreshtho: Mohiuddin Jahangir (Army), Hamidur Rahman (Army — youngest), Mostafa Kamal (Army), Ruhul Amin (Navy), Matiur Rahman (Air Force), Munshi Abdur Rouf (EPR — 1st martyr), Nur Mohammad Sheikh (EPR).`
      },
      {
        heading: '2. Bangladesh Constitution (সংবিধান) Key Articles',
        content: `• Structure: 1 Preamble, 11 Parts, 153 Articles, 7 Schedules. Adopted: 4 Nov 1972; Effective: 16 Dec 1972.
• 4 Fundamental Principles (Article 8): Nationalism, Socialism, Democracy, Secularism.
• Must-Memorize Articles:
  - Art 1: Name of Republic | Art 3: State Language (Bangla) | Art 4: National Anthem/Flag/Emblem
  - Art 7: Supremacy of Constitution | Art 11: Democracy & Human Rights | Art 17: Free & Compulsory Education
  - Art 22: Separation of Judiciary from Executive | Art 27: Equality before Law | Art 28: No discrimination
  - Art 32: Right to Life & Liberty | Art 39: Freedom of Thought & Speech | Art 44: Right to move High Court (Writs)
  - Art 48: President | Art 55–56: Cabinet & Prime Minister | Art 65: Parliament (350 seats = 300 general + 50 women)
  - Art 70: Vacation of seat on floor crossing | Art 77: Ombudsman (ন্যায়পাল)
  - Art 94: Supreme Court | Art 118: Election Commission | Art 127: CAG | Art 137: Public Service Commission (BPSC).`
      }
    ]
  },

  // ==================== 16. PETROBANGLA, KUET & INTL/ICT GK ====================
  {
    id: 'note-petro-kuet',
    subject: 'GK',
    badge: 'Petrobangla + KUET Edge',
    readTime: '20 min',
    title: 'Petrobangla Energy Encyclopedia, KUET Profile & International/ICT GK',
    summary: 'Your unfair advantage for both MCQ & Viva — all 13 Petrobangla subsidiaries, BD gas/mineral map, KUET facts, UN/OPEC & ICT Act.',
    sections: [
      {
        heading: '1. Petrobangla Complete Profile & All 13 Subsidiary Companies',
        content: `• Full Name: Bangladesh Oil, Gas and Mineral Corporation (Petrobangla) — Est. 26 March 1972.
• HQ: Petrocenter, 3 Kawran Bazar, Dhaka | Ministry: Ministry of Power, Energy & Mineral Resources.
• All 13 Subsidiary Companies Grouped (Easy to Memorize!):
  1. Exploration & Production (1): BAPEX (Bangladesh Petroleum Exploration & Production Co.)
  2. Gas Production (2): BGFCL (Bangladesh Gas Fields Co. — Titas, Habiganj, Bakhrabad) & SGFL (Sylhet Gas Fields Ltd. — Haripur, Rashidpur, Kailashtila)
  3. Gas Transmission (1): GTCL (Gas Transmission Company Limited — National Grid)
  4. Gas Distribution (6):
     - Titas Gas (TGTDCL — Dhaka/Mymensingh)
     - Bakhrabad Gas (BGDCL — Cumilla/Noakhali)
     - Jalalabad Gas (JGTDSL — Sylhet)
     - Karnaphuli Gas (KGDCL — Chattogram)
     - Pashchimanchal Gas (PGCL — Rajshahi/Rangpur)
     - Sundarban Gas (SGCL — Khulna/Barishal)
  5. LNG / CNG Conversion (1): RPGCL (Rupantarita Prakritik Gas Co. Ltd.)
  6. Mining (2): BCMCL (Barapukuria Coal Mining Co., Dinajpur) & MGMCL (Maddhapara Granite Mining Co., Dinajpur).
• Key Gas Facts: 1st Field = Haripur (1955); Largest Reserve = Titas; Highest Production = Bibiyana (Chevron PSC); Offshore = Sangu (depleted) & Kutubdia; Bhola Fields = Shahbazpur, Bhola North, Ilisha; Floating LNG Terminals (FSRU) at Moheshkhali, Cox's Bazar.`
      },
      {
        heading: '2. KUET Profile, International Orgs & ICT GK',
        content: `• KUET (Khulna University of Engineering & Technology):
  - History: Established 1967 (Khulna Engineering College) → 1986 (BIT Khulna) → 1 September 2003 (KUET).
  - Location: Fulbarigate, Khulna (~101 acres). Faculties: Civil Engg (CE), Electrical & Electronic Engg (EEE — includes CSE!), Mechanical Engg (ME).
  - Key IT Systems: University Web Portal, Academic ERP/Result Management, Online Admission, Central Computer Center (CCC), Fiber Campus Network, Library Automation & Research Labs.
• Key International Headquarters (MCQ Favorite):
  - UN HQ: New York | ICJ: The Hague | WHO, WTO, ILO, WIPO, UNHCR, WEF: Geneva
  - UNESCO, OECD: Paris | FAO, WFP: Rome | IMF, World Bank: Washington, D.C.
  - OPEC, IAEA: Vienna | ADB: Manila | SAARC Secretariat: Kathmandu | BIMSTEC Secretariat: Dhaka! | OIC: Jeddah.
• ICT Quick Facts:
  - Father of Computer: Charles Babbage | First Programmer: Ada Lovelace | Father of Modern CS/AI: Alan Turing
  - Generations: 1st Vacuum Tubes, 2nd Transistors, 3rd ICs, 4th Microprocessors (VLSI), 5th AI/ULSI
  - Units: 1 Nibble = 4 bits, 1 Byte = 8 bits, 1 KB = 1024 B, MB, GB, TB, PB, EB, ZB, YB
  - Bangladesh ICT: National Emergency 999, Info/Service 333, Bangabandhu-1 Satellite (launched 11 May 2018, 119.1°E slot), Submarine Cables (SEA-ME-WE 4 at Cox's Bazar, SEA-ME-WE 5 at Kuakata).`
      }
    ]
  },

  // ==================== 17. PYTHON, JAVA & DESIGN PATTERNS ====================
  {
    id: 'note-py-java',
    subject: 'CSE',
    badge: 'Core Chapter 10',
    readTime: '18 min',
    title: 'Python, Java Internals & Classic Design Patterns Quick Reference',
    summary: 'Everything asked in Assistant Programmer MCQs & Viva about Python data types, Java JVM/Collections/Exceptions & GoF Design Patterns.',
    sections: [
      {
        heading: '1. Python Core Internals (Exam & Viva Favorites)',
        content: `• Mutable Types (can change in-place): list [], dict {}, set {}, bytearray
• Immutable Types (hashable — usable as dict keys!): int, float, str, tuple (), frozenset, bool
• List vs Tuple: List is mutable & slightly slower; Tuple is immutable, faster, memory-efficient, and can be a dictionary key.
• Shallow vs Deep Copy: copy.copy() copies outer container only; copy.deepcopy() recursively clones nested objects.
• Generators (yield): Compute values lazily one at a time → O(1) memory instead of storing entire list in RAM.
• Time Complexity of Python Ops: dict/set lookup = O(1) avg; list append = O(1) amortized; list insert(0, x) = O(n); "x in list" = O(n) vs "x in set" = O(1)!`
      },
      {
        heading: '2. Java JVM, Exceptions, Collections & GoF Design Patterns',
        content: `• JDK = JRE + Compiler (javac) & dev tools | JRE = JVM + Core Libraries | JVM executes Platform-Independent Bytecode (.class).
• String vs StringBuilder vs StringBuffer:
  - String: Immutable (creates new object on concat).
  - StringBuilder: Mutable, fastest, NOT thread-safe.
  - StringBuffer: Mutable, synchronized (thread-safe).
• Java Exception Hierarchy: Throwable → Error (OutOfMemoryError) & Exception (Checked: IOException/SQLException vs Unchecked RuntimeException: NullPointerException, ArithmeticException).
• final vs finally vs finalize:
  - final: constant variable / non-overridable method / non-inheritable class.
  - finally: cleanup block that ALWAYS executes after try/catch.
  - finalize(): deprecated GC hook before object destruction.
• Essential Design Patterns:
  - Creational: Singleton (1 instance), Factory (object creation abstraction), Builder (step-by-step complex object).
  - Structural: Adapter (incompatible interface bridge), Decorator (add behavior dynamically), Facade (simple unified API).
  - Behavioral: Observer (pub/sub notifications), Strategy (swappable algorithms at runtime), MVC (Model-View-Controller).`
      }
    ]
  },

  // ==================== 18. MICROPROCESSOR 8086 & LINUX ADMIN ====================
  {
    id: 'note-8086-linux',
    subject: 'CSE',
    badge: 'KUET + Practical Chapter',
    readTime: '18 min',
    title: 'Microprocessor 8086, Linux Administration & Troubleshooting CLI',
    summary: '8086 architecture & memory segmentation math + 25 essential Linux/Windows commands for KUET Written & Practical Lab exams.',
    sections: [
      {
        heading: '1. Intel 8086 Microprocessor Key Facts (KUET MCQ Favorite)',
        content: `• 16-bit Processor: 16-bit Data Bus, 20-bit Address Bus → 2²⁰ = 1 MB addressable memory.
• Two Internal Units working in parallel (2-stage pipelining):
  - BIU (Bus Interface Unit): Fetches instructions into 6-byte Prefetch Queue, computes 20-bit physical address.
  - EU (Execution Unit): Decodes & executes instructions via ALU & general registers.
• Physical Address Formula (GUARANTEED MATH!):
  Physical Address = (Segment Register × 16 [or 10H]) + Offset
  Example: CS = 2000H, IP = 0150H → Physical = 20000H + 0150H = 20150H!
• Registers: General (AX, BX, CX, DX), Segment (CS, DS, SS, ES), Pointers/Index (SP, BP, SI, DI, IP), 16-bit Flag Register (9 active flags: CF, PF, AF, ZF, SF, OF, TF, IF, DF).`
      },
      {
        heading: '2. Essential Linux & Networking CLI Commands (Practical Gold)',
        content: `• Files & Permissions: ls -la | cd | pwd | mkdir -p | cp -r | mv | rm -rf | cat/less/head/tail -f | grep -rn "text" . | find / -name "*.log"
• chmod Octal Math: r=4, w=2, x=1 → 755 (rwxr-xr-x for scripts/dirs), 644 (rw-r--r-- for files), 600 (rw------- for SSH private keys).
• Processes & System Health: ps aux | top / htop | kill -9 <pid> | df -h (disk space) | du -sh * (folder size) | free -m (RAM) | uname -a | systemctl status nginx
• Networking Diagnostics:
  - ip a / ifconfig (show IP & MAC) | ip route (gateway)
  - ping -c 4 8.8.8.8 (ICMP reachability) | traceroute / tracert host (hop-by-hop path)
  - nslookup / dig domain (DNS test) | ss -tuln / netstat -ano (listening ports)
  - curl -I https://site.com (inspect HTTP headers & status code) | ssh user@host | scp file user@host:/path`
      }
    ]
  },

  // ==================== 19. BANGLA BAKKO, BACHO & VOCAB ====================
  {
    id: 'note-bn-advanced',
    subject: 'Bangla',
    badge: 'বাংলা মাস্টার পার্ট-২',
    readTime: '18 min',
    title: 'বাংলা: বাক্য প্রকরণ, বাচ্য, বিরাম চিহ্ন, সমার্থক-বিপরীত ও পরিভাষা',
    summary: 'Petrobangla Non-Dept বাংলায় পূর্ণ নম্বর পাওয়ার জন্য বাকি সব ব্যাকরণ ও শব্দভান্ডার এক জায়গায়।',
    sections: [
      {
        heading: '১. বাক্যের ৩ গুণ, গঠনভেদ, বাচ্য ও বিরাম চিহ্ন',
        content: `• সার্থক বাক্যের ৩টি গুণ: আকাঙ্ক্ষা, আসত্তি (শব্দবিন্যাস), যোগ্যতা (অর্থসংগতি)।
• গঠন অনুসারে বাক্য ৩ প্রকার:
  - সরল বাক্য: ১টি কর্তা + ১টি সমাপিকা ক্রিয়া ("দরিদ্র হলেও তিনি সৎ")।
  - জটিল/মিশ্র বাক্য: সাপেক্ষ সর্বনাম/অব্যয় (যে...সে, যদি...তবে, যদিও...তবুও, যখন...তখন)।
  - যৌগিক বাক্য: ২+ স্বাধীন বাক্য ‘এবং, ও, কিন্তু, অথবা, অথচ, কিংবা’ দ্বারা যুক্ত।
• বাচ্য ৪ প্রকার: কর্তৃবাচ্য (আমি বই পড়ি), কর্মবাচ্য (আমার দ্বারা বই পঠিত হয়), ভাববাচ্য (আমার যাওয়া হবে না — কর্ম নেই), কর্মকর্তৃবাচ্য (বাঁশি বাজে, শাঁখ বাজে — কর্মই কর্তা)।
• বিরাম চিহ্নের বিরতিকাল (প্রবর্তক: বিদ্যাসাগর, ১৮৪৭):
  - ১ বলার সময়: কমা (,) ও উদ্ধরণ চিহ্ন (“ ”)
  - ১ বলার দ্বিগুণ: সেমিকোলন (;)
  - ১ সেকেন্ড: দাঁড়ি (।), জিজ্ঞাসা (?), বিস্ময় (!), কোলন (:), ড্যাস (—), কোলন-ড্যাস (:—)
  - থামার প্রয়োজন নেই: হাইফেন (-), ইলেক/লোপ (’), বন্ধনী ((), {}, [])।`
      },
      {
        heading: '২. শীর্ষ ২০ সমার্থক, বিপরীত ও পারিভাষিক শব্দ',
        content: `• গুরুত্বপূর্ণ সমার্থক শব্দ:
  - সূর্য: অর্ক, মার্তণ্ড, তপন, রবি, ভানু, দিবাকর, সবিতা, মিহির, আদিত্য
  - চন্দ্র: শশী, বিধু, ইন্দু, সুধাকর, নিশাকর, শশাঙ্ক, হিমাংশু, মৃগাঙ্ক
  - সমুদ্র: অর্ণব, জলধি, অম্বুধি, পারাবার, রত্নাকর, বারিধি, পাথার, উদধি
  - নদী: তটিনী, তরঙ্গিণী, স্রোতস্বিনী, নির্ঝরিণী, শৈবালিনী, কল্লোলিনী
  - বাতাস: পবন, অনিল, সমীরণ, মারুত, বায়ু, গন্ধবহ, প্রভঞ্জন
  - অগ্নি: অনল, পাবক, বহ্নি, হুতাশন, বৈশ্বানর, কৃশানু, বিভাবসু
• গুরুত্বপূর্ণ বিপরীত শব্দ: অর্বাচীন—প্রাচীন | খাতক—মহাজন | আবাহন—বিসর্জন | ঐহিক—পারত্রিক | গৃহী—সন্ন্যাসী | নন্দিত—নিন্দিত | সঞ্চয়—অপচয় | তিমির—আলোক | জ্যেষ্ঠ—কনিষ্ঠ | স্থাবর—অস্থাবর | উর্বর—ঊষর | ঊর্ধ্বতন—অধস্তন।
• গুরুত্বপূর্ণ পরিভাষা: Act (আইন), Affidavit (হলফনামা), Agenda (আলোচ্যসূচি), Audit (নিরীক্ষা), Bail (জামিন), Deed (দলিল), Gazette (সরকারি বিজ্ঞপ্তি), Lease (ইজারা), Minutes (কার্যবিবরণী), Quota (যথাংশ), Voucher (রসিদ/প্রমাণক)।`
      }
    ]
  },

  // ==================== 20. ENGLISH VOICE, NARRATION, CLAUSES ====================
  {
    id: 'note-en-advanced',
    subject: 'English',
    badge: 'English Master Part-2',
    readTime: '18 min',
    title: 'English: Voice, Narration, Clauses, Tag Questions & Written Formulas',
    summary: 'Complete rulebook for Voice, Direct-Indirect Speech, Noun/Adjective/Adverb Clauses, Tag Questions, One-Word Substitutions & Precis/Translation.',
    sections: [
      {
        heading: '1. Voice, Narration, Clauses & Tag Questions Quick Rules',
        content: `• Special Voice Change Patterns:
  - Imperative: "Do the work" → "Let the work be done."
  - Who: "Who broke the glass?" → "By whom was the glass broken?"
  - Quasi-Passive: "Honey tastes sweet" → "Honey is sweet when it is tasted."
  - Known/Filled/Covered/Seized: Use "known TO", "filled WITH", "covered WITH", "seized WITH" (NOT "by"!).
• Narration Golden Shifts (when reporting verb is Past):
  - Present Indef → Past Indef | Present Cont → Past Cont | Present Perf → Past Perf | Past Indef → Past Perf
  - Universal Truth / Habitual Fact → Tense NEVER changes!
  - Time words: now→then, today→that day, yesterday→the previous day, tomorrow→the next day, here→there.
• Clause Identification 3-Second Test:
  - Ask "WHAT?" to the verb → Noun Clause ("I know THAT HE IS HONEST").
  - Modifies a NOUN right before it (who/which/that) → Adjective/Relative Clause ("The book WHICH I BOUGHT is great").
  - Answers WHEN / WHERE / WHY / HOW / CONDITION → Adverb Clause ("Wait UNTIL I RETURN").
• Tag Questions:
  - Positive sentence → Negative tag; Negative (or hardly/scarcely/seldom/nobody/little/few) → Positive tag!
  - "I am late, aren't I?" | "Let's go, shall we?" | "Open the door, will you?" | "Everybody knows, don't they?"`
      },
      {
        heading: '2. Essential One-Word Substitutions & Translation Formula',
        content: `• Top 15 One-Word Substitutions:
  - Panacea (cure for all diseases) | Polyglot (speaks many languages) | Philanthropist (loves/helps mankind)
  - Misanthrope (hates mankind) | Omnipotent (all-powerful) | Omniscient (all-knowing) | Omnipresent (present everywhere)
  - Incorrigible (cannot be corrected) | Indelible (cannot be erased) | Inevitable (cannot be avoided)
  - Verbose (using too many words) | Posthumous (occurring after death) | Extempore (speech without preparation)
  - Anonymous (without a name) | Red-tapism (excessive bureaucratic delay).
• Translation Success Formula (Bangla ↔ English):
  1. Identify Main Subject + Main Verb + Tense FIRST (never translate word-by-word from left to right!).
  2. Convert long Bangla sentences into 1 crisp active English sentence (or 2 clean sentences).
  3. Use strong formal connectors: However, Moreover, Consequently, In order to, Despite.`
      }
    ]
  }
];

