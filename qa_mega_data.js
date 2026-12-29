// Mega Topic-Complete Question & Answer Expansion (+120 MCQs → 334 Total, +15 Written → 50 Total)
// Covers every remaining syllabus chapter for Petrobangla & KUET Assistant Programmer (CSE)

MCQ_BANK.push(
  // ==================== MEGA CSE MCQs (+48 → Total 128 CSE MCQs) ====================
  {
    id: 'mcq-cse-81', subject: 'CSE', topic: 'C Programming', exam: 'Both',
    q: 'What is the output of #define SQ(x) x*x followed by printf("%d", SQ(3+2)); in C?',
    options: ['25', '11', '13', '10'],
    ans: 1,
    exp: 'Macros perform raw text substitution: SQ(3+2) expands to 3+2*3+2 = 3 + 6 + 2 = 11! Always parenthesize macros: ((x)*(x)).'
  },
  {
    id: 'mcq-cse-82', subject: 'CSE', topic: 'C Programming', exam: 'Both',
    q: 'Which fopen() mode opens an existing file for appending at the end, creating it if it does not exist, without erasing old content?',
    options: ['"w"', '"r+"', '"a"', '"wb"'],
    ans: 2,
    exp: '"a" (append) preserves existing data and writes at EOF. "w" truncates/erases existing file content.'
  },
  {
    id: 'mcq-cse-83', subject: 'CSE', topic: 'C Pointers', exam: 'KUET',
    q: 'In C, what does a void pointer (void *ptr) require before it can be dereferenced?',
    options: ['Nothing, use *ptr directly', 'Explicit typecasting to a concrete pointer type', 'Dynamic allocation only', 'Static keyword'],
    ans: 1,
    exp: 'A void* holds an address without type size information, so you must cast it first, e.g., *(int*)ptr.'
  },
  {
    id: 'mcq-cse-84', subject: 'CSE', topic: 'C Programming', exam: 'Both',
    q: 'What is the value of (~0) for a signed 32-bit integer in 2\'s complement representation?',
    options: ['0', '1', '−1', '255'],
    ans: 2,
    exp: 'Bitwise NOT of 0 flips all 32 bits to 1s (0xFFFFFFFF), which represents −1 in 2\'s complement.'
  },
  {
    id: 'mcq-cse-85', subject: 'CSE', topic: 'C Recursion', exam: 'KUET',
    q: 'What is the time complexity of naive recursive Fibonacci fib(n) = fib(n-1) + fib(n-2)?',
    options: ['O(n)', 'O(n log n)', 'O(2ⁿ)', 'O(n²)'],
    ans: 2,
    exp: 'Each call branches into 2 recursive calls without memoization, creating an exponential recursion tree → O(2ⁿ) (tightly O(1.618ⁿ)).'
  },
  {
    id: 'mcq-cse-86', subject: 'CSE', topic: 'OOP', exam: 'Both',
    q: 'Which design pattern ensures a class has ONLY ONE instance globally (e.g., Database Connection Pool or Logger)?',
    options: ['Factory Pattern', 'Singleton Pattern', 'Observer Pattern', 'Adapter Pattern'],
    ans: 1,
    exp: 'Singleton uses a private constructor and a static getInstance() method to guarantee exactly one shared instance.'
  },
  {
    id: 'mcq-cse-87', subject: 'CSE', topic: 'OOP', exam: 'Both',
    q: 'In C++, what is the default access specifier for members of a class vs a struct?',
    options: ['Both public', 'Class = private, Struct = public', 'Class = protected, Struct = private', 'Class = public, Struct = private'],
    ans: 1,
    exp: 'In C++, class members & inheritance default to private, whereas struct members & inheritance default to public.'
  },
  {
    id: 'mcq-cse-88', subject: 'CSE', topic: 'OOP', exam: 'Both',
    q: 'In Java, which block ALWAYS executes after try/catch whether an exception occurs or not (typically used to close files/DB)?',
    options: ['throw', 'throws', 'finally', 'default'],
    ans: 2,
    exp: 'The finally block runs reliably for cleanup (closing connections, streams) regardless of whether try succeeded or threw an exception.'
  },
  {
    id: 'mcq-cse-89', subject: 'CSE', topic: 'OOP', exam: 'KUET',
    q: 'What is the difference between Composition ("Part-of") and Aggregation ("Has-a") in OOP/UML?',
    options: ['No difference', 'In Composition the child cannot exist without the parent; in Aggregation it can exist independently', 'Aggregation is stronger than Composition', 'Composition is used only in C'],
    ans: 1,
    exp: 'Composition (filled diamond): Room cannot exist without House. Aggregation (hollow diamond): Student can exist even if Department closes.'
  },
  {
    id: 'mcq-cse-90', subject: 'CSE', topic: 'OOP', exam: 'Both',
    q: 'In Python, which of the following data types is IMMUTABLE?',
    options: ['list', 'dict', 'set', 'tuple'],
    ans: 3,
    exp: 'In Python, tuple, str, int, float, and frozenset are immutable; list, dict, and set are mutable.'
  },
  {
    id: 'mcq-cse-91', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'Which data structure is best suited for implementing autocomplete / prefix-based dictionary search in O(L) time?',
    options: ['Linked List', 'Stack', 'Trie (Prefix Tree)', 'Queue'],
    ans: 2,
    exp: 'A Trie stores characters level-by-level, allowing prefix lookups & autocomplete in O(L) time where L is word length.'
  },
  {
    id: 'mcq-cse-92', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: 'Topological Sorting is possible ONLY on which type of graph?',
    options: ['Undirected Connected Graph', 'Directed Acyclic Graph (DAG)', 'Complete Graph', 'Any Cyclic Graph'],
    ans: 1,
    exp: 'Topological ordering requires directed edges with NO cycles (DAG) — used in task scheduling & build dependencies.'
  },
  {
    id: 'mcq-cse-93', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'What is the time complexity of Floyd-Warshall All-Pairs Shortest Path algorithm?',
    options: ['O(V + E)', 'O(V²)', 'O(V³)', 'O(E log V)'],
    ans: 2,
    exp: 'Floyd-Warshall uses 3 nested loops over all V vertices (k, i, j) → O(V³) time and O(V²) space.'
  },
  {
    id: 'mcq-cse-94', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'In Binary Search on a sorted array of 1,024 elements, what is the MAXIMUM number of comparisons needed?',
    options: ['10 or 11 (⌊log₂ n⌋ + 1)', '512', '1024', '32'],
    ans: 0,
    exp: 'log₂(1024) = 10, so Binary Search needs at most ⌊log₂ n⌋ + 1 = 11 comparisons in the worst case.'
  },
  {
    id: 'mcq-cse-95', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: 'In a Hash Table using Open Addressing, which collision technique suffers most from Primary Clustering?',
    options: ['Separate Chaining', 'Linear Probing', 'Double Hashing', 'Perfect Hashing'],
    ans: 1,
    exp: 'Linear Probing checks h(k)+1, h(k)+2... sequentially, causing long contiguous occupied blocks (Primary Clustering).'
  },
  {
    id: 'mcq-cse-96', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'What is the worst-case search complexity of an unbalanced Binary Search Tree (BST) when keys are inserted in sorted order?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    ans: 2,
    exp: 'Inserting sorted keys into a plain BST produces a skewed chain (like a Linked List) of height n → O(n) worst-case search.'
  },
  {
    id: 'mcq-cse-97', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: 'Which two traversals together uniquely reconstruct a general Binary Tree?',
    options: ['Preorder and Postorder only', 'Inorder + Preorder (or Inorder + Postorder)', 'BFS only', 'Postorder only'],
    ans: 1,
    exp: 'Inorder splits Left vs Right subtrees while Preorder (first) or Postorder (last) identifies the Root → uniquely determines the tree.'
  },
  {
    id: 'mcq-cse-98', subject: 'CSE', topic: 'DBMS', exam: 'Both',
    q: 'What is a SQL VIEW?',
    options: ['A physical duplicate copy of a table', 'A virtual table defined by a saved SELECT query', 'A type of primary key', 'A database backup file'],
    ans: 1,
    exp: 'A View is a virtual table generated dynamically from a stored query — useful for security (hiding sensitive columns) & simplifying joins.'
  },
  {
    id: 'mcq-cse-99', subject: 'CSE', topic: 'DBMS', exam: 'Both',
    q: 'What is a Database Trigger?',
    options: ['A manual backup script', 'A stored procedural code that executes automatically on INSERT, UPDATE, or DELETE events', 'A network timeout error', 'An index rebuild command'],
    ans: 1,
    exp: 'Triggers fire automatically BEFORE or AFTER DML events — ideal for audit logging and enforcing complex business rules.'
  },
  {
    id: 'mcq-cse-100', subject: 'CSE', topic: 'DBMS', exam: 'KUET',
    q: 'In Relational Algebra, which symbol represents Projection (selecting specific columns) vs Selection (filtering rows)?',
    options: ['σ = Projection, π = Selection', 'π = Projection, σ = Selection', '⋈ = Projection, σ = Selection', 'ρ = Projection, π = Selection'],
    ans: 1,
    exp: 'π (Pi) = Projection (columns); σ (Sigma) = Selection (rows); ⋈ = Join; ρ = Rename.'
  },
  {
    id: 'mcq-cse-101', subject: 'CSE', topic: 'DBMS', exam: 'Both',
    q: 'In SQL, what is the difference between COUNT(*) and COUNT(email)?',
    options: ['No difference', 'COUNT(*) counts all rows including NULLs; COUNT(email) counts only non-NULL email rows', 'COUNT(*) ignores duplicates', 'COUNT(email) is faster always'],
    ans: 1,
    exp: 'COUNT(*) counts every row in the table; COUNT(column) skips rows where that column is NULL.'
  },
  {
    id: 'mcq-cse-102', subject: 'CSE', topic: 'DBMS', exam: 'Both',
    q: 'Which SQL isolation level prevents Dirty Reads, Non-Repeatable Reads, AND Phantom Reads?',
    options: ['Read Uncommitted', 'Read Committed', 'Repeatable Read', 'Serializable'],
    ans: 3,
    exp: 'Serializable is the strictest isolation level, executing transactions as if strictly one after another (no anomalies).'
  },
  {
    id: 'mcq-cse-103', subject: 'CSE', topic: 'DBMS', exam: 'KUET',
    q: 'According to the CAP Theorem for distributed databases (NoSQL), during a Network Partition (P), a system must choose between:',
    options: ['Atomicity and Isolation', 'Consistency (C) and Availability (A)', 'SQL and NoSQL', 'Latency and Bandwidth'],
    ans: 1,
    exp: 'Partitions are unavoidable in distributed networks, so systems trade off Consistency (CP, e.g., MongoDB/HBase) vs Availability (AP, e.g., Cassandra/DynamoDB).'
  },
  {
    id: 'mcq-cse-104', subject: 'CSE', topic: 'Computer Networks', exam: 'Both',
    q: 'How many usable host addresses are in a /28 IPv4 subnet?',
    options: ['16', '14', '30', '6'],
    ans: 1,
    exp: 'Host bits h = 32 − 28 = 4 → 2⁴ − 2 = 16 − 2 = 14 usable hosts.'
  },
  {
    id: 'mcq-cse-105', subject: 'CSE', topic: 'Computer Networks', exam: 'Both',
    q: 'Which network device separates Collision Domains on every port, while a Router separates Broadcast Domains?',
    options: ['Hub', 'Repeater', 'Switch (Layer 2)', 'Modem'],
    ans: 2,
    exp: 'A Hub has 1 shared collision domain. A Switch creates 1 collision domain per port (1 broadcast domain unless VLANs). A Router breaks broadcast domains.'
  },
  {
    id: 'mcq-cse-106', subject: 'CSE', topic: 'Computer Networks', exam: 'Both',
    q: 'Which media access control protocol is used in Wired Ethernet (802.3) vs Wireless Wi-Fi (802.11)?',
    options: ['Ethernet = CSMA/CA, Wi-Fi = CSMA/CD', 'Ethernet = CSMA/CD (Collision Detection), Wi-Fi = CSMA/CA (Collision Avoidance)', 'Both use Token Ring', 'Both use Aloha'],
    ans: 1,
    exp: 'Wired Ethernet detects collisions (CSMA/CD); wireless radios cannot easily detect collisions while transmitting, so Wi-Fi uses Collision Avoidance (CSMA/CA).'
  },
  {
    id: 'mcq-cse-107', subject: 'CSE', topic: 'Computer Networks', exam: 'Both',
    q: 'What does NAT (Network Address Translation) primarily do in an office/campus router?',
    options: ['Encrypts Wi-Fi passwords', 'Maps private LAN IPs to public Internet IP(s) to conserve IPv4 addresses', 'Resolves domain names', 'Assigns MAC addresses'],
    ans: 1,
    exp: 'NAT/PAT translates private internal IPs (like 192.168.x.x) into one or more public IPv4 addresses when accessing the Internet.'
  },
  {
    id: 'mcq-cse-108', subject: 'CSE', topic: 'Computer Networks', exam: 'KUET',
    q: 'Which Exterior Gateway Protocol (EGP) routes traffic between different Autonomous Systems (ISPs) across the Internet?',
    options: ['RIP', 'OSPF', 'BGP (Border Gateway Protocol)', 'ARP'],
    ans: 2,
    exp: 'BGP (Path Vector protocol on TCP port 179) is the routing backbone connecting Autonomous Systems across the global Internet.'
  },
  {
    id: 'mcq-cse-109', subject: 'CSE', topic: 'Computer Networks', exam: 'Both',
    q: 'Which protocol is used by the "ping" and "traceroute" utilities to send echo requests and error reports?',
    options: ['ARP', 'ICMP', 'SNMP', 'SMTP'],
    ans: 1,
    exp: 'ICMP (Internet Control Message Protocol, Layer 3) powers ping (Echo Request/Reply) and traceroute (TTL Exceeded).'
  },
  {
    id: 'mcq-cse-110', subject: 'CSE', topic: 'Cyber Security', exam: 'Both',
    q: 'Which web attack tricks a logged-in user\'s browser into sending an unauthorized state-changing request (e.g., money transfer) from another malicious site?',
    options: ['SQL Injection', 'CSRF (Cross-Site Request Forgery)', 'DNS Spoofing', 'Brute Force'],
    ans: 1,
    exp: 'CSRF exploits automatic cookie sending. Defend using Anti-CSRF tokens and SameSite=Strict/Lax cookies.'
  },
  {
    id: 'mcq-cse-111', subject: 'CSE', topic: 'Cyber Security', exam: 'Both',
    q: 'How should user passwords be stored in a production web application database?',
    options: ['Plaintext with HTTPS', 'Encrypted with Base64', 'Hashed with a slow salted algorithm like bcrypt or Argon2', 'Raw MD5 hash'],
    ans: 2,
    exp: 'Base64 is encoding (reversible); raw MD5/SHA1 are crackable via rainbow tables. Salted bcrypt / Argon2id is the gold standard.'
  },
  {
    id: 'mcq-cse-112', subject: 'CSE', topic: 'Operating Systems', exam: 'Both',
    q: 'Which disk scheduling algorithm moves the disk arm in one direction to the end, then jumps back to the start without servicing requests on the return trip for uniform wait time?',
    options: ['FCFS', 'SSTF', 'SCAN', 'C-SCAN (Circular SCAN)'],
    ans: 3,
    exp: 'C-SCAN treats tracks as a circular list, servicing only in one sweep direction for much fairer uniform waiting time than SCAN.'
  },
  {
    id: 'mcq-cse-113', subject: 'CSE', topic: 'Operating Systems', exam: 'Both',
    q: 'In Linux/Unix, what permission does "chmod 755 script.sh" grant?',
    options: ['Owner: rwx, Group: r-x, Others: r-x', 'Owner: rwx, Group: rwx, Others: rwx', 'Owner: rw-, Group: r--, Others: r--', 'Read-only for everyone'],
    ans: 0,
    exp: 'r=4, w=2, x=1. 7 = 4+2+1 (rwx) for Owner; 5 = 4+0+1 (r-x) for Group; 5 = r-x for Others.'
  },
  {
    id: 'mcq-cse-114', subject: 'CSE', topic: 'Operating Systems', exam: 'KUET',
    q: 'Which memory allocation strategy eliminates External Fragmentation completely (though minor Internal Fragmentation remains in the last block)?',
    options: ['Variable Partitioning', 'First Fit', 'Paging', 'Segmentation alone'],
    ans: 2,
    exp: 'Paging divides RAM into equal-sized fixed frames and maps pages non-contiguously, completely eliminating external fragmentation.'
  },
  {
    id: 'mcq-cse-115', subject: 'CSE', topic: 'Operating Systems', exam: 'Both',
    q: 'What is a Zombie Process in Unix/Linux?',
    options: ['A virus process', 'A terminated process whose entry still remains in the process table until its parent reads its exit status (wait)', 'A process stuck in infinite loop', 'A kernel thread'],
    ans: 1,
    exp: 'A Zombie has finished execution but waits for its parent to call wait() to reap its exit code. (An Orphan\'s parent died first and is adopted by init/systemd).'
  },
  {
    id: 'mcq-cse-116', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: 'How many select lines are required for a 16:1 Multiplexer (MUX)?',
    options: ['2', '3', '4', '8'],
    ans: 2,
    exp: 'A 2ⁿ:1 MUX requires n select lines. Since 16 = 2⁴, a 16:1 MUX needs 4 select lines.'
  },
  {
    id: 'mcq-cse-117', subject: 'CSE', topic: 'DLD', exam: 'Both',
    q: 'What is the decimal range of an 8-bit signed integer in 2\'s Complement representation?',
    options: ['0 to 255', '−127 to +127', '−128 to +127', '−256 to +255'],
    ans: 2,
    exp: 'n-bit 2\'s complement range is −2^(n−1) to +(2^(n−1) − 1) → for 8 bits: −128 to +127 (unique zero!).'
  },
  {
    id: 'mcq-cse-118', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: 'A Half Adder computes Sum and Carry using which two logic gates?',
    options: ['Sum = OR, Carry = AND', 'Sum = XOR, Carry = AND', 'Sum = NAND, Carry = NOR', 'Sum = XNOR, Carry = OR'],
    ans: 1,
    exp: 'Half Adder: Sum = A ⊕ B (XOR), Carry = A · B (AND).'
  },
  {
    id: 'mcq-cse-119', subject: 'CSE', topic: 'COA', exam: 'KUET',
    q: 'In Cache Memory, which write policy updates ONLY the cache on a write and sets a Dirty Bit to update Main Memory later upon eviction?',
    options: ['Write-Through', 'Write-Back', 'Direct Mapping', 'DMA'],
    ans: 1,
    exp: 'Write-Back is faster and reduces memory bus traffic by deferring RAM writes until a dirty cache block is evicted.'
  },
  {
    id: 'mcq-cse-120', subject: 'CSE', topic: 'COA', exam: 'Both',
    q: 'Which CPU register holds the memory address of the NEXT instruction to be fetched?',
    options: ['Accumulator (AC)', 'Instruction Register (IR)', 'Program Counter (PC)', 'Memory Data Register (MDR)'],
    ans: 2,
    exp: 'Program Counter (PC) points to the next instruction address; Instruction Register (IR) holds the currently executing instruction.'
  },
  {
    id: 'mcq-cse-121', subject: 'CSE', topic: 'COA', exam: 'KUET',
    q: 'In the Intel 8086 Microprocessor, how wide are its Data Bus and Address Bus respectively?',
    options: ['8-bit data, 16-bit address', '16-bit data, 20-bit address (1 MB memory)', '32-bit data, 32-bit address', '16-bit data, 16-bit address'],
    ans: 1,
    exp: '8086 is a 16-bit processor with a 16-bit data bus and a 20-bit address bus (2²⁰ = 1 MB addressable memory via Segment×16 + Offset).'
  },
  {
    id: 'mcq-cse-122', subject: 'CSE', topic: 'Software Engg', exam: 'Both',
    q: 'In White-Box Testing, McCabe\'s Cyclomatic Complexity V(G) for a connected control flow graph with E edges and N nodes is:',
    options: ['E + N + 2', 'E − N + 2', 'N − E + 2', 'E × N'],
    ans: 1,
    exp: 'V(G) = E − N + 2P (for single component P=1: E − N + 2). It equals the minimum number of linearly independent test paths.'
  },
  {
    id: 'mcq-cse-123', subject: 'CSE', topic: 'Software Engg', exam: 'Both',
    q: 'Which SDLC model explicitly incorporates Risk Analysis at every iteration loop and is suited for large high-risk projects?',
    options: ['Waterfall Model', 'Spiral Model (Barry Boehm)', 'Big Bang Model', 'Prototype only'],
    ans: 1,
    exp: 'Boehm\'s Spiral Model has 4 quadrants per loop: Objectives → Risk Analysis → Engineering/Dev → Planning.'
  },
  {
    id: 'mcq-cse-124', subject: 'CSE', topic: 'Web & Cloud', exam: 'Both',
    q: 'In JavaScript, what is the difference between == and ===?',
    options: ['No difference', '== checks value with type coercion; === checks BOTH value and data type strictly', '=== is assignment', '== is faster only'],
    ans: 1,
    exp: '"5" == 5 is true (coerced), whereas "5" === 5 is false (different types). Always prefer === in JS!'
  },
  {
    id: 'mcq-cse-125', subject: 'CSE', topic: 'Web & Cloud', exam: 'Both',
    q: 'Which Cloud Service Model gives developers a managed runtime platform (like Vercel/Heroku/Firebase) so they focus ONLY on code & data?',
    options: ['IaaS', 'PaaS (Platform as a Service)', 'SaaS', 'Bare Metal'],
    ans: 1,
    exp: 'IaaS = VMs/Infrastructure (EC2); PaaS = Managed App Platform (Heroku/App Engine); SaaS = Ready apps (Gmail/Office 365).'
  },
  {
    id: 'mcq-cse-126', subject: 'CSE', topic: 'Web & Cloud', exam: 'Both',
    q: 'What is the main advantage of a Docker Container over a traditional Virtual Machine (VM)?',
    options: ['Containers include a full separate Guest OS kernel', 'Containers share the Host OS kernel, making them lightweight (MBs) and booting in milliseconds', 'Containers cannot run Linux', 'VMs are always faster'],
    ans: 1,
    exp: 'Containers virtualize at the OS level sharing the host kernel, avoiding the GB-sized overhead of booting a full guest OS.'
  },
  {
    id: 'mcq-cse-127', subject: 'CSE', topic: 'Discrete Math', exam: 'KUET',
    q: 'By the Handshaking Lemma, in any undirected graph, the sum of degrees of all vertices equals:',
    options: ['|V|', '|E|', '2 × |E|', '|V| × |E|'],
    ans: 2,
    exp: 'Every edge contributes 2 to the total degree sum (1 to each endpoint), so Σ deg(v) = 2|E|.'
  },
  {
    id: 'mcq-cse-128', subject: 'CSE', topic: 'Discrete Math', exam: 'KUET',
    q: 'A connected undirected graph has an Euler Circuit (traverses every edge once and returns to start) if and only if:',
    options: ['All vertices have ODD degree', 'All vertices have EVEN degree', 'It is a tree', 'It has at least 10 vertices'],
    ans: 1,
    exp: 'Euler Circuit requires every vertex to have EVEN degree (enter and leave cleanly). Euler Path allows exactly 0 or 2 odd-degree vertices.'
  },

  // ==================== MEGA বাংলা MCQs (+18 → Total 52 বাংলা MCQs) ====================
  {
    id: 'mcq-bn-35', subject: 'Bangla', topic: 'পদ প্রকরণ', exam: 'Petrobangla',
    q: '‘ধীরে ধীরে বায়ু বয়’ — এখানে ‘ধীরে ধীরে’ কোন পদ?',
    options: ['বিশেষ্য', 'ক্রিয়া বিশেষণ', 'সর্বনাম', 'অব্যয়'],
    ans: 1,
    exp: 'যা ক্রিয়ার ভাব, কাল বা ধরন নির্দেশ করে তাকে ক্রিয়া বিশেষণ বলে (কীভাবে বয়? ধীরে ধীরে)।'
  },
  {
    id: 'mcq-bn-36', subject: 'Bangla', topic: 'বাক্য প্রকরণ', exam: 'Petrobangla',
    q: '‘যদিও তিনি দরিদ্র, তবুও তিনি সৎ’ — এটি কোন ধরনের বাক্য?',
    options: ['সরল বাক্য', 'জটিল (মিশ্র) বাক্য', 'যৌগিক বাক্য', 'খণ্ড বাক্য'],
    ans: 1,
    exp: 'যদিও...তবুও, যে...সে, যখন...তখন যুক্ত সাপেক্ষ সর্বনাম/অব্যয় দিয়ে গঠিত বাক্য জটিল বাক্য। (এবং/কিন্তু/অথবা = যৌগিক)।'
  },
  {
    id: 'mcq-bn-37', subject: 'Bangla', topic: 'বাচ্য', exam: 'Petrobangla',
    q: '‘আমার যাওয়া হবে না’ — এটি কোন বাচ্যের উদাহরণ?',
    options: ['কর্তৃবাচ্য', 'কর্মবাচ্য', 'ভাববাচ্য', 'কর্মকর্তৃবাচ্য'],
    ans: 2,
    exp: 'যে বাক্যে কর্ম থাকে না এবং ক্রিয়ার অর্থই প্রধান রূপে প্রতীয়মান হয় তা ভাববাচ্য (যেমন: আমার খাওয়া হলো না, তোমার দেখা পেলাম না)।'
  },
  {
    id: 'mcq-bn-38', subject: 'Bangla', topic: 'বাচ্য', exam: 'Petrobangla',
    q: '‘বাঁশি বাজে ঐ মধুর লগনে’ — এটি কোন বাচ্য?',
    options: ['কর্তৃবাচ্য', 'কর্মবাচ্য', 'কর্মকর্তৃবাচ্য', 'ভাববাচ্য'],
    ans: 2,
    exp: 'কর্তা অনুপস্থিত থেকে কর্মপদই (বাঁশি) কর্তার মতো কাজ করলে তাকে কর্মকর্তৃবাচ্য বলে (যেমন: শাঁখ বাজে, কাজটা ভালো দেখায় না)।'
  },
  {
    id: 'mcq-bn-39', subject: 'Bangla', topic: 'বিরাম চিহ্ন', exam: 'Petrobangla',
    q: 'বাংলা ভাষায় বিরাম চিহ্ন (যতি চিহ্ন) প্রথম প্রবর্তন করেন কে?',
    options: ['রবীন্দ্রনাথ ঠাকুর', 'ঈশ্বরচন্দ্র বিদ্যাসাগর', 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়', 'মাইকেল মধুসূদন দত্ত'],
    ans: 1,
    exp: '১৮৪৭ সালে ‘বেতালপঞ্চবিংশতি’ গ্রন্থে ঈশ্বরচন্দ্র বিদ্যাসাগর বাংলা গদ্যে প্রথম যতি/বিরাম চিহ্ন প্রবর্তন করেন।'
  },
  {
    id: 'mcq-bn-40', subject: 'Bangla', topic: 'বিরাম চিহ্ন', exam: 'Petrobangla',
    q: 'কমা (,) চিহ্নে কতক্ষণ থামতে হয়?',
    options: ['এক সেকেন্ড', 'এক বলার দ্বিগুণ সময়', 'এক (১) বলতে যে সময় লাগে', 'থামার প্রয়োজন নেই'],
    ans: 2,
    exp: 'কমা = ১ বলতে যে সময়; সেমিকোলন = ১ বলার দ্বিগুণ সময়; দাঁড়ি/জিজ্ঞাসা/বিস্ময়/কোলন/ড্যাস = ১ সেকেন্ড; হাইফেন/ইলেক/বন্ধনী = থামার প্রয়োজন নেই।'
  },
  {
    id: 'mcq-bn-41', subject: 'Bangla', topic: 'সমার্থক শব্দ', exam: 'Petrobangla',
    q: '‘অর্ক’ ও ‘মার্তণ্ড’ কোন শব্দের সমার্থক?',
    options: ['চন্দ্র', 'সূর্য', 'সমুদ্র', 'বাতাস'],
    ans: 1,
    exp: 'সূর্যের সমার্থক: অর্ক, মার্তণ্ড, তপন, রবি, ভানু, দিবাকর, সবিতা, মিহির, আদিত্য।'
  },
  {
    id: 'mcq-bn-42', subject: 'Bangla', topic: 'সমার্থক শব্দ', exam: 'Petrobangla',
    q: '‘অম্বুধি’ ও ‘পারাবার’ কোন শব্দের সমার্থক?',
    options: ['নদী', 'আকাশ', 'সমুদ্র', 'পাহাড়'],
    ans: 2,
    exp: 'সমুদ্রের সমার্থক: সাগর, অর্ণব, জলধি, অম্বুধি, পারাবার, রত্নাকর, সিন্ধু, বারিধি।'
  },
  {
    id: 'mcq-bn-43', subject: 'Bangla', topic: 'বিপরীত শব্দ', exam: 'Petrobangla',
    q: '‘খাতক’ শব্দের বিপরীত শব্দ কোনটি?',
    options: ['দেনাদার', 'মহাজন', 'ঋণী', 'ক্রেতা'],
    ans: 1,
    exp: 'খাতক (ঋণগ্রহীতা) এর বিপরীত শব্দ মহাজন (ঋণদাতা)।'
  },
  {
    id: 'mcq-bn-44', subject: 'Bangla', topic: 'এককথায় প্রকাশ', exam: 'Petrobangla',
    q: '‘যা অধ্যয়ন করা হয়েছে’ — এর এককথায় প্রকাশ কী?',
    options: ['অধীত', 'অধ্যাপক', 'পাঠ্য', 'পঠিতব্য'],
    ans: 0,
    exp: 'যা অধ্যয়ন করা হয়েছে = অধীত। (যা পূর্বে দেখা যায়নি = অদৃষ্টপূর্ব; যা বলা হয়নি = অনুক্ত)।'
  },
  {
    id: 'mcq-bn-45', subject: 'Bangla', topic: 'সন্ধি', exam: 'Petrobangla',
    q: '‘পবিত্র’ শব্দের সঠিক সন্ধি বিচ্ছেদ কোনটি?',
    options: ['প + বিত্র', 'পো + ইত্র', 'পৌ + ইত্র', 'পবি + ত্র'],
    ans: 1,
    exp: 'ও + ই = অব্ + ই → পো + ইত্র = পবিত্র (একইভাবে: ভো + অন = ভবন, লো + অন = লবণ)।'
  },
  {
    id: 'mcq-bn-46', subject: 'Bangla', topic: 'সমাস', exam: 'Petrobangla',
    q: '‘জায়া ও পতি’ — এর সমস্তপদ কোনটি?',
    options: ['জায়াপতি', 'দম্পতি', 'স্বামী-স্ত্রী', 'গৃহপতি'],
    ans: 1,
    exp: 'জায়া ও পতি = দম্পতি (দ্বন্দ্ব সমাস)। এটি বিসিএস ও সরকারি চাকরির অন্যতম জনপ্রিয় প্রশ্ন।'
  },
  {
    id: 'mcq-bn-47', subject: 'Bangla', topic: 'ণ-ত্ব ও ষ-ত্ব বিধান', exam: 'Petrobangla',
    q: 'কোন শব্দটিতে ণ-ত্ব বিধান প্রযোজ্য নয় (তাই দন্ত্য ‘ন’ হয়)?',
    options: ['কারণ', 'অর্পণ', 'ত্রিনয়ন / দুর্নাম (সমাসবদ্ধ শব্দ)', 'ভীষণ'],
    ans: 2,
    exp: 'সমাসবদ্ধ শব্দে (ত্রিনয়ন, দুর্নাম, সর্বনাম, পরনিন্দা) এবং বিদেশি শব্দে (কোরান, ইরান, গভর্নর) ণ-ত্ব বিধান খাটে না!'
  },
  {
    id: 'mcq-bn-48', subject: 'Bangla', topic: 'বানান শুদ্ধি', exam: 'Petrobangla',
    q: 'নিচের কোন বানানটি শুদ্ধ?',
    options: ['স্বায়ত্বশাসন', 'স্বায়ত্তশাসন', 'সায়ত্বশাসন', 'স্বায়ত্তশাষন'],
    ans: 1,
    exp: 'স্বায়ত্ত + শাসন = স্বায়ত্তশাসন (ব-ফলা + ত্ত + তালব্য শ)।'
  },
  {
    id: 'mcq-bn-49', subject: 'Bangla', topic: 'বাংলা সাহিত্য', exam: 'Petrobangla',
    q: 'বাংলা সাহিত্যের প্রথম মুসলিম কবি কে এবং তাঁর কাব্যের নাম কী?',
    options: ['আলাওল — পদ্মাবতী', 'শাহ মুহম্মদ সগীর — ইউসুফ-জুলেখা', 'দৌলত কাজী — সতীময়না', 'সৈয়দ সুলতান — নবীবংশ'],
    ans: 1,
    exp: 'শাহ মুহম্মদ সগীর বাংলা সাহিত্যের প্রাচীনতম মুসলিম কবি (চতুর্দশ-পঞ্চদশ শতক), তাঁর রোমান্টিক কাব্য ‘ইউসুফ-জুলেখা’।'
  },
  {
    id: 'mcq-bn-50', subject: 'Bangla', topic: 'বাংলা সাহিত্য', exam: 'Petrobangla',
    q: '‘আমার সন্তান যেন থাকে দুধে ভাতে’ — এই বিখ্যাত চরণটি কোন কবির?',
    options: ['মুকুন্দরাম চক্রবর্তী', 'ভারতচন্দ্র রায়গুণাকর', 'চণ্ডীদাস', 'রবীন্দ্রনাথ ঠাকুর'],
    ans: 1,
    exp: 'মধ্যযুগের শেষ কবি ভারতচন্দ্র রায়গুণাকরের ‘অন্নদামঙ্গল’ কাব্যে ঈশ্বরী পাটনী দেবী অন্নপূর্ণার কাছে এই বর প্রার্থনা করেন।'
  },
  {
    id: 'mcq-bn-51', subject: 'Bangla', topic: 'বাংলা সাহিত্য', exam: 'Petrobangla',
    q: 'রবীন্দ্রনাথ ঠাকুর কোন গ্রন্থের জন্য ১৯১৩ সালে সাহিত্যে নোবেল পুরস্কার লাভ করেন?',
    options: ['সোনার তরী', 'Song Offerings (গীতাঞ্জলি ও অন্যান্য কবিতার ইংরেজি অনুবাদ)', 'শেষের কবিতা', 'বলাকা'],
    ans: 1,
    exp: '১৯১২ সালে প্রকাশিত ‘Song Offerings’ (ইংরেজি অনুবাদ, ভূমিকা লেখেন ডব্লিউ বি ইয়েটস)-এর জন্য ১৯১৩ সালে নোবেল পান।'
  },
  {
    id: 'mcq-bn-52', subject: 'Bangla', topic: 'বাংলা সাহিত্য', exam: 'Petrobangla',
    q: '‘পায়ের আওয়াজ পাওয়া যায়’ মুক্তিযুদ্ধভিত্তিক কাব্যনাটকের রচয়িতা কে?',
    options: ['সৈয়দ শামসুল হক', 'মুনীর চৌধুরী', 'সেলিম আল দীন', 'আবদুল্লাহ আল মামুন'],
    ans: 0,
    exp: 'সব্যসাচী লেখক সৈয়দ শামসুল হক ১৯৭৬ সালে মুক্তিযুদ্ধভিত্তিক বিখ্যাত কাব্যনাটক ‘পায়ের আওয়াজ পাওয়া যায়’ রচনা করেন।'
  },

  // ==================== MEGA ENGLISH MCQs (+18 → Total 52 English MCQs) ====================
  {
    id: 'mcq-en-35', subject: 'English', topic: 'Narration', exam: 'Both',
    q: 'Choose the correct Indirect Speech of: He said to me, "Do you know SQL?"',
    options: [
      'He asked me that if I knew SQL.',
      'He asked me if I knew SQL.',
      'He asked me if I know SQL.',
      'He told me whether I knew SQL.'
    ],
    ans: 1,
    exp: 'Yes/No question → asked + if/whether (never "that if") + Past tense ("knew") + assertive order.'
  },
  {
    id: 'mcq-en-36', subject: 'English', topic: 'Clauses', exam: 'Both',
    q: 'In "I know WHERE HE LIVES", the capitalized clause is a:',
    options: ['Adverb Clause', 'Adjective Clause', 'Noun Clause', 'Principal Clause'],
    ans: 2,
    exp: 'Ask "I know WHAT?" → "where he lives" acts as the direct object of the verb "know" → Noun Clause!'
  },
  {
    id: 'mcq-en-37', subject: 'English', topic: 'Clauses', exam: 'Both',
    q: 'In "The server THAT CRASHED YESTERDAY has been replaced", the capitalized clause is a:',
    options: ['Noun Clause', 'Adjective (Relative) Clause', 'Adverb Clause', 'Independent Clause'],
    ans: 1,
    exp: 'It modifies the noun "The server" → Adjective / Relative Clause.'
  },
  {
    id: 'mcq-en-38', subject: 'English', topic: 'Tag Questions', exam: 'Both',
    q: 'Choose the correct tag question: "Scarcely anyone attended the meeting, ____?"',
    options: ['didn\'t they', 'did they', 'did he', 'wasn\'t it'],
    ans: 1,
    exp: '"Scarcely" is negative → positive tag! "Anyone/Everyone" takes plural pronoun "they" → "did they?"'
  },
  {
    id: 'mcq-en-39', subject: 'English', topic: 'Voice Change', exam: 'Both',
    q: 'What is the passive voice of "Honey tastes sweet"?',
    options: [
      'Honey is tasted sweet.',
      'Honey is sweet when it is tasted.',
      'Sweet is tasted by honey.',
      'Honey was sweet when tasted.'
    ],
    ans: 1,
    exp: 'Quasi-passive verb rule (taste, smell, feel, sell): Subject + is/are + adjective + when it is + V3.'
  },
  {
    id: 'mcq-en-40', subject: 'English', topic: 'Conditionals', exam: 'Both',
    q: 'If I ____ the Chief Engineer, I would automate all gas billing systems.',
    options: ['am', 'was', 'were', 'had been'],
    ans: 2,
    exp: '2nd Conditional (unreal present hypothesis) ALWAYS uses "were" for all subjects ("If I were...").'
  },
  {
    id: 'mcq-en-41', subject: 'English', topic: 'Prepositions', exam: 'Both',
    q: 'The candidate is adept ____ Python and completely devoid ____ arrogance.',
    options: ['with, from', 'in, of', 'on, with', 'for, of'],
    ans: 1,
    exp: 'Appropriate prepositions: "adept IN/AT" (skilled in) and "devoid OF" (lacking/free from).'
  },
  {
    id: 'mcq-en-42', subject: 'English', topic: 'Prepositions', exam: 'Both',
    q: 'No employee is exempt ____ following the cybersecurity guidelines.',
    options: ['of', 'from', 'to', 'with'],
    ans: 1,
    exp: '"Exempt FROM" (freed from an obligation or rule).'
  },
  {
    id: 'mcq-en-43', subject: 'English', topic: 'One-Word Substitution', exam: 'Both',
    q: 'A person who speaks many languages fluently is called a:',
    options: ['Philanthropist', 'Polyglot', 'Pessimist', 'Plagiarist'],
    ans: 1,
    exp: 'Polyglot = knows many languages; Philanthropist = loves/helps mankind; Plagiarist = steals others\' writing/code.'
  },
  {
    id: 'mcq-en-44', subject: 'English', topic: 'One-Word Substitution', exam: 'Both',
    q: 'A remedy believed to cure ALL diseases or solve all difficulties is called a:',
    options: ['Placebo', 'Panacea', 'Paradox', 'Paradigm'],
    ans: 1,
    exp: 'Panacea = universal cure-all (very common in BCS, Bank & Petrobangla English!).'
  },
  {
    id: 'mcq-en-45', subject: 'English', topic: 'Vocabulary', exam: 'Both',
    q: 'What is the closest synonym of "METICULOUS"?',
    options: ['Careless', 'Extremely thorough and precise', 'Hasty', 'Arrogant'],
    ans: 1,
    exp: 'Meticulous = showing great attention to detail (scrupulous, precise). Antonym: Careless / Sloppy.'
  },
  {
    id: 'mcq-en-46', subject: 'English', topic: 'Vocabulary', exam: 'Both',
    q: 'What is the antonym of "VERBOSE"?',
    options: ['Talkative', 'Concise / Succinct', 'Wordy', 'Eloquent'],
    ans: 1,
    exp: 'Verbose = using more words than needed (wordy). Antonym: Concise / Laconic / Succinct.'
  },
  {
    id: 'mcq-en-47', subject: 'English', topic: 'Vocabulary', exam: 'Both',
    q: 'What is the closest synonym of "RESILIENT"?',
    options: ['Fragile', 'Able to recover quickly / Tough', 'Rigid', 'Lazy'],
    ans: 1,
    exp: 'Resilient systems or people bounce back swiftly from failures or shocks.'
  },
  {
    id: 'mcq-en-48', subject: 'English', topic: 'Idioms', exam: 'Both',
    q: 'The idiom "A white elephant" refers to:',
    options: ['A rare blessing', 'A costly possession that is burdensome and yields little benefit', 'A strong leader', 'An easy victory'],
    ans: 1,
    exp: 'A "white elephant" is an expensive project/asset whose maintenance cost outweighs its usefulness.'
  },
  {
    id: 'mcq-en-49', subject: 'English', topic: 'Spelling', exam: 'Both',
    q: 'Choose the CORRECTLY spelled word:',
    options: ['Millenium', 'Millennium', 'Milennium', 'Millenniam'],
    ans: 1,
    exp: 'Millennium = double L, double N! (Other traps: Bureaucracy, Maintenance, Occurrence, Questionnaire).'
  },
  {
    id: 'mcq-en-50', subject: 'English', topic: 'Phrasal Verbs', exam: 'Both',
    q: 'We cannot "put up with" frequent server downtime anymore. "Put up with" means:',
    options: ['Postpone', 'Tolerate / endure', 'Install', 'Cancel'],
    ans: 1,
    exp: 'Put up with = tolerate/bear patiently.'
  },
  {
    id: 'mcq-en-51', subject: 'English', topic: 'Grammar', exam: 'Both',
    q: 'Hardly had the exam begun ____ the power backup switched on seamlessly.',
    options: ['than', 'when', 'then', 'while'],
    ans: 1,
    exp: 'Hardly/Scarcely had ... WHEN (whereas No sooner had ... THAN).'
  },
  {
    id: 'mcq-en-52', subject: 'English', topic: 'Grammar', exam: 'Both',
    q: 'He has been working at KUET ____ 2019, ____ seven years.',
    options: ['for, since', 'since, for', 'from, for', 'since, from'],
    ans: 1,
    exp: 'SINCE + exact starting point (2019); FOR + duration/period (seven years).'
  },

  // ==================== MEGA MATH & ANALYTICAL MCQs (+18 → Total 52 Math MCQs) ====================
  {
    id: 'mcq-mt-35', subject: 'Math', topic: 'Age Problems', exam: 'Petrobangla',
    q: 'The ratio of ages of Father and Son is 5:2. After 6 years, the ratio becomes 7:4. What is the Son\'s present age?',
    options: ['6 years', '8 years', '10 years', '12 years'],
    ans: 0,
    exp: 'Notice both ratio parts increased by +2 (5→7 and 2→4) over 6 years! So 2 units = 6 years → 1 unit = 3 years → Son (2 units) = 6 years!'
  },
  {
    id: 'mcq-mt-36', subject: 'Math', topic: 'Alligation / Mixture', exam: 'Petrobangla',
    q: 'In what ratio must rice at Tk. 50/kg be mixed with rice at Tk. 70/kg so the mixture costs Tk. 58/kg?',
    options: ['3 : 2', '2 : 3', '4 : 3', '5 : 2'],
    ans: 0,
    exp: 'Alligation shortcut: Cheap : Dear = (70 − 58) : (58 − 50) = 12 : 8 = 3 : 2!'
  },
  {
    id: 'mcq-mt-37', subject: 'Math', topic: 'Compound Interest', exam: 'Petrobangla',
    q: 'What is the Compound Interest on Tk. 5,000 at 10% per annum for 2 years compounded annually?',
    options: ['Tk. 1,000', 'Tk. 1,050', 'Tk. 1,100', 'Tk. 1,210'],
    ans: 1,
    exp: 'Successive % hack for 2 yrs at 10%: 10 + 10 + (10×10)/100 = 21%. 21% of 5,000 = Tk. 1,050!'
  },
  {
    id: 'mcq-mt-38', subject: 'Math', topic: 'Pipes & Cisterns', exam: 'Petrobangla',
    q: 'Pipes A and B can fill a tank in 10 hrs and 15 hrs respectively. Both run together for 4 hrs, then A is closed. How many more hours will B take?',
    options: ['4 hours', '5 hours', '6 hours', '7.5 hours'],
    ans: 1,
    exp: 'LCM(10,15)=30 units. A=3/hr, B=2/hr. Together 4 hrs = 4×5=20 units done. Remaining = 10 units ÷ B(2/hr) = 5 hours!'
  },
  {
    id: 'mcq-mt-39', subject: 'Math', topic: 'Speed & Distance', exam: 'Petrobangla',
    q: 'Two trains 120 m and 180 m long run in OPPOSITE directions at 54 km/h and 36 km/h. How long to cross each other completely?',
    options: ['10 sec', '12 sec', '15 sec', '20 sec'],
    ans: 1,
    exp: 'Opposite directions → Add speeds = 54 + 36 = 90 km/h = 90×(5/18) = 25 m/s. Total length = 120+180 = 300 m → Time = 300/25 = 12 sec!'
  },
  {
    id: 'mcq-mt-40', subject: 'Math', topic: 'Divisibility', exam: 'Both',
    q: 'If the 5-digit number 45X28 is divisible by 9, what is the digit X?',
    options: ['5', '7', '8', '9'],
    ans: 2,
    exp: 'Sum of digits must be a multiple of 9: 4 + 5 + X + 2 + 8 = 19 + X. Next multiple of 9 is 27 → X = 27 − 19 = 8.'
  },
  {
    id: 'mcq-mt-41', subject: 'Math', topic: 'Exponents', exam: 'Both',
    q: 'If 2^(x+3) = 32, what is the value of 3^(x+1)?',
    options: ['9', '27', '81', '3'],
    ans: 1,
    exp: '32 = 2⁵ → x + 3 = 5 → x = 2. Then 3^(2+1) = 3³ = 27.'
  },
  {
    id: 'mcq-mt-42', subject: 'Math', topic: 'Series (GP)', exam: 'Both',
    q: 'What is the sum of the infinite Geometric Progression: 1 + 1/2 + 1/4 + 1/8 + ... ?',
    options: ['1.5', '2', '4', 'Infinity'],
    ans: 1,
    exp: 'Infinite GP sum (|r| < 1) = a / (1 − r) = 1 / (1 − 1/2) = 2.'
  },
  {
    id: 'mcq-mt-43', subject: 'Math', topic: 'Mensuration', exam: 'Both',
    q: 'A cube has a total surface area of 150 cm². What is its volume?',
    options: ['25 cm³', '100 cm³', '125 cm³', '150 cm³'],
    ans: 2,
    exp: 'TSA = 6a² = 150 → a² = 25 → a = 5 cm. Volume = a³ = 5³ = 125 cm³.'
  },
  {
    id: 'mcq-mt-44', subject: 'Math', topic: 'Geometry', exam: 'Both',
    q: 'What is the sum of all interior angles of a hexagon (6-sided polygon)?',
    options: ['540°', '720°', '900°', '1080°'],
    ans: 1,
    exp: 'Formula: (n − 2) × 180° = (6 − 2) × 180° = 4 × 180° = 720°.'
  },
  {
    id: 'mcq-mt-45', subject: 'Math', topic: 'Probability', exam: 'Both',
    q: 'One card is drawn at random from a standard 52-card deck. What is the probability it is a King OR a Heart?',
    options: ['17/52', '4/13', '1/4', '16/52 (4/13)'],
    ans: 3,
    exp: 'P(King ∪ Heart) = 4/52 + 13/52 − 1/52 (King of Hearts counted twice!) = 16/52 = 4/13.'
  },
  {
    id: 'mcq-mt-46', subject: 'Math', topic: 'Combinatorics', exam: 'Both',
    q: 'How many 3-person committees can be formed from 6 programmers?',
    options: ['18', '20', '120', '36'],
    ans: 1,
    exp: 'Order does not matter → ⁶C₃ = (6 × 5 × 4) / (3 × 2 × 1) = 20.'
  },
  {
    id: 'mcq-mt-47', subject: 'Math', topic: 'Analytical (Coding)', exam: 'Both',
    q: 'In a certain code, "KUET" is written as "LVFU". How will "CODE" be written in the same code?',
    options: ['DPEF', 'DPFE', 'BNCD', 'EQFG'],
    ans: 0,
    exp: 'Each letter shifts +1 forward in the alphabet: C→D, O→P, D→E, E→F → "DPEF".'
  },
  {
    id: 'mcq-mt-48', subject: 'Math', topic: 'Analytical (Syllogism)', exam: 'Petrobangla',
    q: 'Statements: (1) All programmers are engineers. (2) Some engineers are managers. Which conclusion MUST follow?',
    options: [
      'All programmers are managers',
      'Some managers are engineers',
      'No programmer is a manager',
      'All engineers are programmers'
    ],
    ans: 1,
    exp: '"Some engineers are managers" immediately implies its converse "Some managers are engineers". Nothing definite links programmers and managers.'
  },
  {
    id: 'mcq-mt-49', subject: 'Math', topic: 'Analytical (Data Sufficiency)', exam: 'Petrobangla',
    q: 'What is the exact value of x? Statement 1: x² = 25. Statement 2: x > 0.',
    options: [
      'Statement 1 alone is sufficient',
      'Statement 2 alone is sufficient',
      'BOTH statements together are sufficient, but neither alone',
      'Even together they are NOT sufficient'
    ],
    ans: 2,
    exp: 'Statement 1 gives x = +5 or −5 (not unique). Statement 2 narrows x > 0. Together → uniquely x = 5!'
  },
  {
    id: 'mcq-mt-50', subject: 'Math', topic: 'Analytical (Series)', exam: 'Both',
    q: 'Find the missing term: 3, 7, 15, 31, 63, ___',
    options: ['125', '126', '127', '128'],
    ans: 2,
    exp: 'Pattern: (previous × 2) + 1 (or 2ⁿ − 1): 63 × 2 + 1 = 127!'
  },
  {
    id: 'mcq-mt-51', subject: 'Math', topic: 'Analytical (Clock)', exam: 'Both',
    q: 'How many times do the hour hand and minute hand of a clock form a right angle (90°) in 24 hours?',
    options: ['22 times', '24 times', '44 times', '48 times'],
    ans: 2,
    exp: 'Hands form 90° twice every hour EXCEPT around 3:00 and 9:00 → 22 times in 12 hours → 44 times in 24 hours!'
  },
  {
    id: 'mcq-mt-52', subject: 'Math', topic: 'Ratio & Proportion', exam: 'Petrobangla',
    q: 'If A : B = 2 : 3 and B : C = 4 : 5, what is A : B : C?',
    options: ['2 : 3 : 5', '8 : 12 : 15', '6 : 12 : 15', '8 : 10 : 15'],
    ans: 1,
    exp: 'Equalize B (LCM of 3 & 4 = 12): A:B = 8:12, B:C = 12:15 → A : B : C = 8 : 12 : 15.'
  },

  // ==================== MEGA GK MCQs (+18 → Total 50 GK MCQs) ====================
  {
    id: 'mcq-gk-33', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'Which Petrobangla subsidiary distributes natural gas in Dhaka and Mymensingh divisions?',
    options: ['Bakhrabad Gas', 'Titas Gas Transmission & Distribution PLC (TGTDCL)', 'Jalalabad Gas', 'Karnaphuli Gas'],
    ans: 1,
    exp: 'Titas Gas (largest gas distributor in BD) serves Dhaka & Mymensingh; Karnaphuli serves Chattogram; Jalalabad serves Sylhet.'
  },
  {
    id: 'mcq-gk-34', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'Where is the headquarters of Petrobangla ("Petrocenter") located?',
    options: ['Motijheel, Dhaka', '3 Kawran Bazar, Dhaka', 'Agargaon, Dhaka', 'Sylhet'],
    ans: 1,
    exp: 'Petrobangla Head Office is Petrocenter, 3 Kawran Bazar C/A, Dhaka-1215.'
  },
  {
    id: 'mcq-gk-35', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'Which island district in Bangladesh holds major newly explored gas fields like Shahbazpur, Bhola North, and Ilisha?',
    options: ['Sandwip', 'Bhola', 'Hatiya', 'St. Martin\'s'],
    ans: 1,
    exp: 'Bhola is Bangladesh\'s largest island and holds huge natural gas reserves (Shahbazpur, Bhola North, Ilisha) explored by BAPEX.'
  },
  {
    id: 'mcq-gk-36', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'Which Petrobangla subsidiary oversees CNG and LNG conversion/projects in Bangladesh?',
    options: ['BGFCL', 'SGFL', 'RPGCL (Rupantarita Prakritik Gas Co. Ltd.)', 'BCMCL'],
    ans: 2,
    exp: 'RPGCL handles CNG promotion, condensate fractionation, and LNG import/FSRU coordination under Petrobangla.'
  },
  {
    id: 'mcq-gk-37', subject: 'GK', topic: 'KUET Special', exam: 'KUET',
    q: 'Under which Faculty of KUET does the Department of Computer Science and Engineering (CSE) operate?',
    options: ['Faculty of Civil Engineering', 'Faculty of Electrical and Electronic Engineering (EEE)', 'Faculty of Mechanical Engineering', 'Faculty of Business'],
    ans: 1,
    exp: 'At KUET, CSE, EEE, ECE, and BME belong to the Faculty of Electrical and Electronic Engineering (EEE).'
  },
  {
    id: 'mcq-gk-38', subject: 'GK', topic: 'Bangladesh Affairs', exam: 'Both',
    q: 'What is the name of Bangladesh\'s first underwater road tunnel (under the Karnaphuli River in Chattogram)?',
    options: ['Padma Tunnel', 'Karnaphuli Tunnel (3.32 km main tunnel)', 'Meghna Tunnel', 'Rupsha Tunnel'],
    ans: 1,
    exp: 'The Karnaphuli Underwater Tunnel (South Asia\'s first river tunnel, main tunnel 3.32 km) connects Patenga and Anwara in Chattogram.'
  },
  {
    id: 'mcq-gk-39', subject: 'GK', topic: 'Bangladesh Affairs', exam: 'Petrobangla',
    q: 'Where do the Padma and Jamuna rivers meet in Bangladesh?',
    options: ['Chandpur', 'Goalundo (Rajbari)', 'Bhairab Bazar', 'Aricha'],
    ans: 1,
    exp: 'Padma + Jamuna meet at Goalundo (Rajbari); Padma + Meghna meet at Chandpur; Old Brahmaputra/Jamuna + Meghna link via Bhairab.'
  },
  {
    id: 'mcq-gk-40', subject: 'GK', topic: 'Bangladesh Affairs', exam: 'Both',
    q: 'In which year did UNESCO recognize the 7 March 1971 speech as part of the Memory of the World Register?',
    options: ['1999', '2015', '2017 (30 October)', '2021'],
    ans: 2,
    exp: 'UNESCO added the historic 7 March speech to the Memory of the World Register on 30 October 2017. (21 Feb was recognized in 1999).'
  },
  {
    id: 'mcq-gk-41', subject: 'GK', topic: 'Constitution', exam: 'Petrobangla',
    q: 'Which Article of the Bangladesh Constitution deals with "Equality before Law"?',
    options: ['Article 7', 'Article 27', 'Article 39', 'Article 70'],
    ans: 1,
    exp: 'Article 27: "All citizens are equal before law and are entitled to equal protection of law."'
  },
  {
    id: 'mcq-gk-42', subject: 'GK', topic: 'Constitution', exam: 'Petrobangla',
    q: 'Which Article of the Bangladesh Constitution establishes the Election Commission?',
    options: ['Article 77', 'Article 118', 'Article 127', 'Article 137'],
    ans: 1,
    exp: 'Article 118 = Election Commission | Article 127 = CAG | Article 137 = Public Service Commission (BPSC).'
  },
  {
    id: 'mcq-gk-43', subject: 'GK', topic: 'Liberation War', exam: 'Both',
    q: 'Who was the youngest Bir Sreshtho of the 1971 Liberation War?',
    options: ['Mostafa Kamal', 'Sepoy Hamidur Rahman', 'Matiur Rahman', 'Ruhul Amin'],
    ans: 1,
    exp: 'Sepoy Hamidur Rahman (born 1953, martyred 28 Oct 1971 at age 18 in Dhalai border, Moulvibazar) was the youngest Bir Sreshtho.'
  },
  {
    id: 'mcq-gk-44', subject: 'GK', topic: 'International', exam: 'Petrobangla',
    q: 'Where is the headquarters of the Asian Development Bank (ADB)?',
    options: ['Tokyo', 'Manila (Philippines)', 'Singapore', 'Beijing'],
    ans: 1,
    exp: 'ADB is headquartered in Mandaluyong, Metro Manila, Philippines (founded 1966).'
  },
  {
    id: 'mcq-gk-45', subject: 'GK', topic: 'International', exam: 'Petrobangla',
    q: 'Which city hosts the headquarters of WHO, WTO, ILO, and UNHCR?',
    options: ['New York', 'Paris', 'Geneva (Switzerland)', 'Vienna'],
    ans: 2,
    exp: 'Geneva, Switzerland is the global hub for WHO, WTO, ILO, WIPO, UNHCR, and the Red Cross.'
  },
  {
    id: 'mcq-gk-46', subject: 'GK', topic: 'International', exam: 'Petrobangla',
    q: 'How many permanent (veto-holding) members are in the UN Security Council (UNSC)?',
    options: ['5 (USA, UK, France, Russia, China)', '7', '10', '15'],
    ans: 0,
    exp: 'UNSC has 15 total members: 5 Permanent (P5 with veto power) + 10 Non-Permanent elected for 2-year terms.'
  },
  {
    id: 'mcq-gk-47', subject: 'GK', topic: 'ICT GK', exam: 'Both',
    q: 'What is the National Emergency Helpline number and National Information/Service Helpline number in Bangladesh?',
    options: ['911 and 100', '999 and 333', '109 and 16263', '999 and 106'],
    ans: 1,
    exp: '999 = National Emergency Service (Police, Fire, Ambulance); 333 = National Info & Govt Service; 106 = ACC.'
  },
  {
    id: 'mcq-gk-48', subject: 'GK', topic: 'ICT GK', exam: 'Both',
    q: 'Which generation of computers introduced Integrated Circuits (ICs)?',
    options: ['1st Generation', '2nd Generation', '3rd Generation', '4th Generation'],
    ans: 2,
    exp: '1st = Vacuum Tubes, 2nd = Transistors, 3rd = Integrated Circuits (ICs), 4th = Microprocessors (VLSI), 5th = AI/ULSI.'
  },
  {
    id: 'mcq-gk-49', subject: 'GK', topic: 'General Science', exam: 'Petrobangla',
    q: 'LPG (Liquefied Petroleum Gas) used in domestic cylinders mainly consists of:',
    options: ['Methane and Hydrogen', 'Propane (C₃H₈) and Butane (C₄H₁₀)', 'Nitrogen and Oxygen', 'Carbon Dioxide'],
    ans: 1,
    exp: 'Natural Gas (pipeline) = mainly Methane (CH₄); LPG (cylinder) = mainly Propane & Butane!'
  },
  {
    id: 'mcq-gk-50', subject: 'GK', topic: 'General Science', exam: 'Both',
    q: 'Optical Fiber cables transmit internet data over long distances using which physics principle?',
    options: ['Refraction', 'Total Internal Reflection (TIR)', 'Diffraction', 'Magnetic Induction'],
    ans: 1,
    exp: 'Light pulses bounce inside the glass core via Total Internal Reflection, enabling ultra-high-speed low-loss transmission.'
  }
);

// ==================== MEGA WRITTEN MODEL Q&As (+15 → Total 50 Full Solutions) ====================
WRITTEN_QA_BANK.push(
  {
    id: 'wr-cse-23', subject: 'CSE', badge: 'C Handwritten Code', exam: 'KUET',
    q: 'Write a C program to multiply two matrices A(m×n) and B(n×p) and display the resulting matrix C(m×p).',
    ans: `#include <stdio.h>

int main() {
    int m = 2, n = 2, p = 2;
    int A[2][2] = {{1, 2}, {3, 4}};
    int B[2][2] = {{5, 6}, {7, 8}};
    int C[2][2] = {0};

    for (int i = 0; i < m; i++) {
        for (int j = 0; j < p; j++) {
            C[i][j] = 0;
            for (int k = 0; k < n; k++) {
                C[i][j] += A[i][k] * B[k][j];
            }
            printf("%d ", C[i][j]);
        }
        printf("\\n");
    }
    return 0;
}
/* Complexity: Time O(m * n * p), Space O(m * p). */`
  },
  {
    id: 'wr-cse-24', subject: 'CSE', badge: 'C Handwritten Code', exam: 'Both',
    q: 'Write a C function to find the Second Largest distinct element in an integer array in a SINGLE pass O(n) without sorting.',
    ans: `#include <stdio.h>
#include <limits.h>

int secondLargest(int arr[], int n) {
    int first = INT_MIN, second = INT_MIN;
    for (int i = 0; i < n; i++) {
        if (arr[i] > first) {
            second = first;
            first = arr[i];
        } else if (arr[i] > second && arr[i] != first) {
            second = arr[i];
        }
    }
    return second; // Check == INT_MIN if no distinct 2nd exists
}
/* Single pass O(n) time, O(1) space — examiners LOVE this over O(n log n) sorting! */`
  },
  {
    id: 'wr-cse-25', subject: 'CSE', badge: 'DSA Tree Reconstruction', exam: 'KUET',
    q: 'Construct the unique Binary Tree and write its Postorder traversal given:\nPreorder: A, B, D, E, C, F\nInorder:  D, B, E, A, C, F',
    ans: `Step-by-step Reconstruction:
1. First of Preorder = 'A' → Root is A.
   In Inorder [D, B, E] | A | [C, F] → Left = {D,B,E}, Right = {C,F}.
2. Left subtree Preorder = [B, D, E], Inorder = [D, B, E]:
   Root = B; Left of B = D; Right of B = E.
3. Right subtree Preorder = [C, F], Inorder = [C, F]:
   Root = C; Left of C = NULL; Right of C = F.

Tree Structure:
        A
       / \\
      B   C
     / \\   \\
    D   E   F

Postorder (Left → Right → Root): D, E, B, F, C, A`
  },
  {
    id: 'wr-cse-26', subject: 'CSE', badge: 'DSA BST Code', exam: 'KUET',
    q: 'Write a clean C/C++ recursive function to Insert a key into a Binary Search Tree (BST) and print it in sorted order.',
    ans: `struct Node {
    int key;
    struct Node *left, *right;
};

struct Node* insert(struct Node* root, int key) {
    if (root == NULL) {
        struct Node* n = (struct Node*)malloc(sizeof(struct Node));
        n->key = key; n->left = n->right = NULL;
        return n;
    }
    if (key < root->key) root->left = insert(root->left, key);
    else if (key > root->key) root->right = insert(root->right, key);
    return root;
}

void inorder(struct Node* root) { // Prints sorted ascending!
    if (!root) return;
    inorder(root->left);
    printf("%d ", root->key);
    inorder(root->right);
}`
  },
  {
    id: 'wr-cse-27', subject: 'CSE', badge: 'SQL Trigger & View', exam: 'Both',
    q: 'Write SQL statements to: (a) Create a View showing active employees in IT dept without exposing salary, (b) Create an Audit Trigger that logs every salary update.',
    ans: `-- (a) Secure View hiding salary column
CREATE VIEW Active_IT_Staff AS
SELECT emp_id, full_name, designation, email
FROM Employee
WHERE dept_name = 'IT' AND status = 'Active';

-- (b) Audit Trigger logging salary updates (MySQL syntax)
CREATE TRIGGER trg_salary_audit
AFTER UPDATE ON Employee
FOR EACH ROW
BEGIN
    IF OLD.salary <> NEW.salary THEN
        INSERT INTO SalaryAuditLog(emp_id, old_sal, new_sal, changed_at)
        VALUES (OLD.emp_id, OLD.salary, NEW.salary, NOW());
    END IF;
END;`
  },
  {
    id: 'wr-cse-28', subject: 'CSE', badge: 'OS Preemptive SRTF Math', exam: 'Both',
    q: 'Processes: P1(AT=0, BT=7), P2(AT=2, BT=4), P3(AT=4, BT=1), P4(AT=5, BT=4). Draw Gantt Chart & find Avg Waiting Time using SRTF (Preemptive SJF).',
    ans: `Gantt Chart (Shortest Remaining Time First):
| P1 (0–2) | P2 (2–4) | P3 (4–5) | P2 (5–7) | P4 (7–11) | P1 (11–16) |

Trace:
• t=0: P1 starts (rem 7). At t=2, P2 arrives (BT=4 < P1 rem 5) → Preempt to P2!
• t=4: P3 arrives (BT=1 < P2 rem 2) → Preempt to P3!
• t=5: P3 finishes (CT=5). Remaining: P2(2), P4(4), P1(5) → Run P2 (5–7).
• t=7: P2 finishes (CT=7). Remaining: P4(4), P1(5) → Run P4 (7–11), then P1 (11–16).

TAT = CT − AT | WT = TAT − BT:
• P1: TAT=16−0=16, WT=16−7=9
• P2: TAT=7−2=5,   WT=5−4=1
• P3: TAT=5−4=1,   WT=1−1=0
• P4: TAT=11−5=6,  WT=6−4=2

Avg Waiting Time = (9 + 1 + 0 + 2) / 4 = 12 / 4 = 3.0 ms!`
  },
  {
    id: 'wr-cse-29', subject: 'CSE', badge: 'Networking Class B CIDR', exam: 'Both',
    q: 'Given IP address 172.16.45.130/20, find its Subnet Mask, Network ID, First Usable IP, Last Usable IP, Broadcast Address, and Total Usable Hosts.',
    ans: `Step-by-step Class B CIDR (/20) Solution:
1. Subnet Mask: 20 ones = 11111111.11111111.11110000.00000000
   = 255.255.240.0  (Interesting octet = 3rd octet!)
2. Block Size in 3rd octet = 256 − 240 = 16.
   Subnets in 3rd octet: 0, 16, 32, 48, 64...
   Since 45 lies between 32 and 47:
3. Network ID      : 172.16.32.0/20
4. First Usable IP : 172.16.32.1
5. Broadcast IP    : 172.16.47.255  (just before 172.16.48.0)
6. Last Usable IP  : 172.16.47.254
7. Usable Hosts    : Host bits h = 32 − 20 = 12 → 2¹² − 2 = 4096 − 2 = 4,094 hosts.`
  },
  {
    id: 'wr-cse-30', subject: 'CSE', badge: 'COA Cache Address Split', exam: 'KUET',
    q: 'A system has 32-bit physical addresses, 64 KB Direct-Mapped Cache, and 64-byte Cache Blocks. Find the number of Tag, Index, and Block Offset bits.',
    ans: `Given: Physical Address = 32 bits, Cache Size = 64 KB = 2¹⁶ B, Block Size = 64 B = 2⁶ B.

1. Block Offset bits = log₂(Block Size) = log₂(64) = 6 bits.
2. Number of Cache Lines = Cache Size / Block Size = 2¹⁶ / 2⁶ = 2¹⁰ = 1024 lines.
   → Index (Line) bits = log₂(1024) = 10 bits.
3. Tag bits = Total Address − (Index + Offset) = 32 − (10 + 6) = 16 bits.

Physical Address Format: [ Tag: 16 bits | Index: 10 bits | Block Offset: 6 bits ]`
  },
  {
    id: 'wr-cse-31', subject: 'CSE', badge: 'OOP Design Patterns', exam: 'Both',
    q: 'Briefly explain 3 classic GoF Design Patterns (Singleton, Factory, Observer) with real-world software examples.',
    ans: `1. Singleton (Creational):
   • Ensures a class has only ONE global instance with a single access point.
   • Example: Database Connection Pool, App Configuration Manager, Logger.

2. Factory Method (Creational):
   • Delegates object creation to a factory method/subclass so client code doesn't hardcode concrete classes ("new").
   • Example: PaymentGatewayFactory returning BkashPayment, NagadPayment, or SSLCommerzPayment based on user choice.

3. Observer (Behavioral):
   • Defines a 1-to-Many pub/sub dependency: when Subject state changes, all registered Observers are notified automatically.
   • Example: Pipeline pressure alert sensor notifying SMS, Email, and Dashboard UI modules simultaneously.`
  },
  {
    id: 'wr-cse-32', subject: 'CSE', badge: 'Git & DevOps Short Notes', exam: 'Both',
    q: 'Write crisp notes on: (a) git merge vs git rebase, (b) CI/CD Pipeline, (c) Virtual Machine vs Docker Container.',
    ans: `(a) git merge vs git rebase:
• git merge combines two branches by creating a new merge commit, preserving exact branch history (safe for shared branches).
• git rebase replays feature commits on top of the latest main branch for a clean linear history (never rebase shared public commits!).

(b) CI/CD Pipeline:
• CI (Continuous Integration): Auto-runs build, lint, and unit tests on every git push/PR to catch bugs early.
• CD (Continuous Delivery/Deployment): Auto-packages and deploys verified builds to staging/production with zero manual error.

(c) VM vs Docker Container:
• VM runs a full Guest OS via Hypervisor (GBs, slow boot, full hardware isolation).
• Docker Container shares the Host OS kernel (MBs, ms boot, consistent "works everywhere" packaging).`
  },
  {
    id: 'wr-bn-5', subject: 'Bangla', badge: 'বাংলা ভাবসম্প্রসারণ (Written)', exam: 'Petrobangla',
    q: 'ভাবসম্প্রসারণ লিখুন (সংক্ষিপ্ত পরীক্ষা উপযোগী রূপ): "পরিশ্রম সৌভাগ্যের প্রসূতি" অথবা "দুর্জন বিদ্বান হইলেও পরিত্যাজ্য"।',
    ans: `ভাবসম্প্রসারণ: "পরিশ্রম সৌভাগ্যের প্রসূতি"

মূলভাব: মানুষের জীবনের সকল সাফল্য ও সৌভাগ্যের মূল চাবিকাঠি হলো নিরলস পরিশ্রম। ভাগ্য আকাশ থেকে পড়ে না; কর্মপ্রচেষ্টার মাধ্যমেই মানুষ নিজের ভাগ্য গড়ে তোলে।

সম্প্রসারিত ভাব: পৃথিবীতে কোনো মানুষ বা জাতি কেবল অলসভাবে বসে থেকে উন্নতি লাভ করতে পারেনি। প্রকৃতি মানুষকে বুদ্ধি ও কর্মশক্তি দিয়েছে, আর সেই শক্তিকে সঠিক পথে কাজে লাগানোই পরিশ্রম। ইতিহাসের দিকে তাকালে দেখা যায়, বিজ্ঞানী, আবিষ্কারক ও উন্নত রাষ্ট্রসমূহ কঠোর শ্রম ও অধ্যবসায়ের ফলেই আজ শিখরে পৌঁছেছে। আলস্য ও ভাগ্যনির্ভরতা মানুষকে ব্যর্থতার অন্ধকারে ঠেলে দেয়। বিপরীতে, একজন সাধারণ মানুষও নিয়মিত পরিশ্রম ও নিষ্ঠার মাধ্যমে অসাধ্য সাধন করতে পারে।

মন্তব্য: তাই ভাগ্যের দোহাই না দিয়ে কর্মে ব্রতী হওয়াই বুদ্ধিমানের কাজ—কারণ শ্রমই প্রকৃত সৌভাগ্যের জননী।`
  },
  {
    id: 'wr-en-5', subject: 'English', badge: 'Precis Writing Model', exam: 'Both',
    q: 'Write a Precis (1/3rd length + Title) of the following passage:\n"Cyber threats against national energy grids, banks, and university portals are rising sharply worldwide. Many institutions still rely on outdated software, weak passwords, and unencrypted backups, making them easy targets for ransomware and data breaches. To build genuine digital resilience, organizations must invest not only in modern firewalls and encryption, but also in continuous staff training, regular vulnerability audits, and rapid incident-response plans."',
    ans: `Title: Building Institutional Cybersecurity Resilience

Precis (approx. 25 words):
Rising cyber threats exploit outdated systems and weak practices in vital institutions. True digital resilience requires combining modern security tools with staff training, regular audits, and rapid response planning.

Precis Rules for Full Marks:
• Length MUST be ~1/3rd of original word count.
• Always give a crisp 3–6 word Title.
• Use your own words in 3rd person; NEVER copy sentences verbatim or add outside opinions.`
  },
  {
    id: 'wr-mt-6', subject: 'Math', badge: 'Written Boat & Stream', exam: 'Petrobangla',
    q: 'A motorboat whose speed in still water is 15 km/h goes 30 km downstream and comes back upstream in a total of 4 hours 30 minutes. Find the speed of the stream.',
    ans: `Step-by-step Written Solution:
• Let speed of the stream = s km/h.
• Downstream speed = (15 + s) km/h.
• Upstream speed   = (15 − s) km/h.
• Total time = 4 hrs 30 min = 4.5 hours = 9/2 hours.

Equation:
  30/(15 + s) + 30/(15 − s) = 9/2
  ⇒ 30 [ (15 − s + 15 + s) / (225 − s²) ] = 9/2
  ⇒ (30 × 30) / (225 − s²) = 9/2
  ⇒ 900 / (225 − s²) = 9/2
  ⇒ 100 / (225 − s²) = 1/2
  ⇒ 225 − s² = 200
  ⇒ s² = 25  ⇒ s = 5 km/h (speed > 0).

Answer: The speed of the stream is 5 km/h.`
  },
  {
    id: 'wr-mt-7', subject: 'Math', badge: 'Written Compound Interest', exam: 'Petrobangla',
    q: 'The difference between Compound Interest and Simple Interest on a certain sum at 8% per annum for 2 years is Tk. 64. Find the Principal sum.',
    ans: `Step-by-step Written Solution:
• Let Principal = P, Rate r = 8%, Time t = 2 years.
• Simple Interest (SI) = (P × 8 × 2) / 100 = 0.16 P
• Compound Interest (CI) = P(1 + 0.08)² − P = P(1.1664 − 1) = 0.1664 P

Given: CI − SI = 64
  ⇒ 0.1664 P − 0.16 P = 64
  ⇒ 0.0064 P = 64
  ⇒ P = 64 / 0.0064 = Tk. 10,000.

Shortcut Check: P × (r/100)² = 64 → P × (64/10000) = 64 → P = Tk. 10,000!`
  },
  {
    id: 'wr-cse-33', subject: 'CSE', badge: 'Discrete Math Proof', exam: 'KUET',
    q: 'State the Pigeonhole Principle and use it to prove: "In any group of 13 people, at least two people share the same birth month." Also show why every undirected graph has an even number of odd-degree vertices.',
    ans: `1. Pigeonhole Principle:
If N objects (pigeons) are placed into K boxes (pigeonholes) with N > K, then at least one box contains ≥ ⌈N/K⌉ objects.
• Here N = 13 people, K = 12 birth months. Since 13 > 12, at least one month contains ≥ ⌈13/12⌉ = 2 people. Q.E.D.

2. Even Number of Odd-Degree Vertices Proof:
• By Handshaking Lemma: Σ deg(v) = 2|E| (which is ALWAYS even).
• Split vertices into Even-degree set E_v and Odd-degree set O_v:
  Σ_{v ∈ E_v} deg(v) + Σ_{v ∈ O_v} deg(v) = 2|E| (Even).
• Since the sum of even degrees is Even, Σ_{v ∈ O_v} deg(v) MUST also be Even.
• A sum of odd numbers is even ONLY when there is an EVEN count of odd numbers → |O_v| is always EVEN. Q.E.D.`
  }
);
