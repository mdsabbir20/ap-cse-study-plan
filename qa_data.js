// Complete MCQ & Written Model Question-Answer Bank
// Subjects: CSE, Bangla, English, Math, GK — Petrobangla & KUET Assistant Programmer

const MCQ_BANK = [
  // ==================== CSE SUBJECTIVE MCQs (40) ====================
  {
    id: 'mcq-cse-1', subject: 'CSE', topic: 'C Programming', exam: 'Both',
    q: 'What is the output of: int a = 5; printf("%d %d", a++, ++a); (or standard sequential: int x=5, y=x++ + ++x;)? For int x=5; int y = ++x; int z = x++; what are x, y, z?',
    options: ['x=7, y=6, z=6', 'x=7, y=6, z=7', 'x=6, y=6, z=6', 'x=7, y=5, z=6'],
    ans: 0,
    exp: 'Initially x=5. ++x increments x to 6, so y=6. Then x++ assigns current x (6) to z, then increments x to 7. Final: x=7, y=6, z=6.'
  },
  {
    id: 'mcq-cse-2', subject: 'CSE', topic: 'C Programming', exam: 'Both',
    q: 'In C, what is the default initial value of a static local variable?',
    options: ['Garbage value', '0', '1', 'NULL pointer error'],
    ans: 1,
    exp: 'Static and global variables are stored in the Data/BSS segment and automatically initialized to 0. Auto (normal local) variables hold garbage values.'
  },
  {
    id: 'mcq-cse-3', subject: 'CSE', topic: 'C Pointers', exam: 'Both',
    q: 'If int arr[] = {10, 20, 30, 40}; int *p = arr; what does *(p + 2) evaluate to?',
    options: ['12', '20', '30', 'Memory address of 30'],
    ans: 2,
    exp: 'Pointer arithmetic scales by sizeof(int). p points to arr[0] (10), so p+2 points to arr[2], and dereferencing *(p+2) gives 30.'
  },
  {
    id: 'mcq-cse-4', subject: 'CSE', topic: 'C Struct/Union', exam: 'Both',
    q: 'A union contains: char a; int b; double c; (sizes 1, 4, 8 bytes). What is sizeof(union)?',
    options: ['13 bytes', '16 bytes', '8 bytes', '4 bytes'],
    ans: 2,
    exp: 'In a union, all members share the same memory location. Its size equals the size of its largest member (double = 8 bytes).'
  },
  {
    id: 'mcq-cse-5', subject: 'CSE', topic: 'C Dynamic Memory', exam: 'Both',
    q: 'Which C function allocates memory AND initializes all allocated bytes to zero?',
    options: ['malloc()', 'calloc()', 'realloc()', 'alloc()'],
    ans: 1,
    exp: 'calloc(n, size) allocates memory for n elements and zero-initializes every byte, whereas malloc() leaves garbage values.'
  },
  {
    id: 'mcq-cse-6', subject: 'CSE', topic: 'C Bitwise', exam: 'KUET',
    q: 'What is the output of (5 & 3) | (5 ^ 3) in C?',
    options: ['1', '6', '7', '8'],
    ans: 2,
    exp: '5 = 101₂, 3 = 011₂. (5 & 3) = 001₂ (1). (5 ^ 3) = 110₂ (6). 1 | 6 = 111₂ = 7.'
  },
  {
    id: 'mcq-cse-7', subject: 'CSE', topic: 'C Recursion', exam: 'Both',
    q: 'A pointer that still points to a memory location after free() has been called on it is called:',
    options: ['Null pointer', 'Void pointer', 'Dangling pointer', 'Wild pointer'],
    ans: 2,
    exp: 'A dangling pointer points to deallocated/freed memory. Setting ptr = NULL after free(ptr) prevents dangling pointer bugs.'
  },
  {
    id: 'mcq-cse-8', subject: 'CSE', topic: 'C Strings', exam: 'Both',
    q: 'What is sizeof("KUET") in C?',
    options: ['4', '5', '8', 'Compilation error'],
    ans: 1,
    exp: 'String literals in C include a hidden null terminator \'\\0\' at the end, so "KUET" occupies 4 + 1 = 5 bytes (while strlen("KUET") returns 4).'
  },
  {
    id: 'mcq-cse-9', subject: 'CSE', topic: 'OOP', exam: 'Both',
    q: 'Which OOP feature enables runtime polymorphism in C++?',
    options: ['Function overloading', 'Operator overloading', 'Virtual functions & Method overriding', 'Inline functions'],
    ans: 2,
    exp: 'Function/operator overloading is compile-time polymorphism. Virtual functions resolved via vtable enable runtime (dynamic) polymorphism.'
  },
  {
    id: 'mcq-cse-10', subject: 'CSE', topic: 'OOP', exam: 'Both',
    q: 'In Java, how is the Diamond Problem of multiple inheritance avoided?',
    options: ['By allowing multiple class inheritance', 'By disallowing multiple class inheritance and using Interfaces', 'By using pointers', 'By using destructors'],
    ans: 1,
    exp: 'Java allows a class to extend only one superclass but implement multiple interfaces, preventing ambiguity from multiple class state inheritance.'
  },
  {
    id: 'mcq-cse-11', subject: 'CSE', topic: 'OOP', exam: 'Both',
    q: 'Bundling data and the methods that operate on that data while restricting direct external access is:',
    options: ['Inheritance', 'Encapsulation', 'Polymorphism', 'Coupling'],
    ans: 1,
    exp: 'Encapsulation wraps fields (private) and methods (public getters/setters) into a single unit (class) to protect data integrity.'
  },
  {
    id: 'mcq-cse-12', subject: 'CSE', topic: 'OOP', exam: 'KUET',
    q: 'Which of the following CANNOT be overridden in Java?',
    options: ['Public method', 'Protected method', 'Final or Static method', 'Abstract method'],
    ans: 2,
    exp: 'final methods cannot be overridden, and static methods belong to the class (method hiding, not runtime overriding).'
  },
  {
    id: 'mcq-cse-13', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'Which data structure is used internally to implement recursion and Infix-to-Postfix conversion?',
    options: ['Queue', 'Stack', 'Binary Heap', 'Hash Table'],
    ans: 1,
    exp: 'Stack follows LIFO (Last-In First-Out), making it ideal for function call frames (recursion), undo operations, and expression parsing.'
  },
  {
    id: 'mcq-cse-14', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'What is the worst-case time complexity of Quick Sort, and when does it occur?',
    options: ['O(n log n), random array', 'O(n²), already sorted array with bad pivot', 'O(n), all equal elements', 'O(log n), reverse sorted'],
    ans: 1,
    exp: 'When the pivot is always the smallest or largest element (e.g., already sorted array choosing first/last element), partitions are unbalanced → O(n²).'
  },
  {
    id: 'mcq-cse-15', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'Which traversal of a Binary Search Tree (BST) always produces nodes in ascending sorted order?',
    options: ['Preorder', 'Inorder', 'Postorder', 'Level-order (BFS)'],
    ans: 1,
    exp: 'Inorder traversal visits Left → Root → Right. Because BST has Left < Root < Right, Inorder always outputs sorted ascending order.'
  },
  {
    id: 'mcq-cse-16', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'What is the time complexity of finding the shortest path in an unweighted graph using BFS?',
    options: ['O(V²)', 'O(V + E)', 'O(E log V)', 'O(V × E)'],
    ans: 1,
    exp: 'BFS explores level by level using a Queue, visiting each vertex and edge once with an adjacency list → O(V + E).'
  },
  {
    id: 'mcq-cse-17', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: 'Which algorithm can find shortest paths even when a graph contains negative edge weights?',
    options: ['Dijkstra\'s Algorithm', 'Bellman-Ford Algorithm', 'Prim\'s Algorithm', 'BFS'],
    ans: 1,
    exp: 'Dijkstra fails with negative edge weights. Bellman-Ford handles negative weights and detects negative weight cycles in O(VE) time.'
  },
  {
    id: 'mcq-cse-18', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'Using the Master Theorem, solve T(n) = 2T(n/2) + n:',
    options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
    ans: 1,
    exp: 'Here a=2, b=2, f(n)=n¹. log_b(a) = log₂(2) = 1 = d. By Case 2 of Master Theorem, T(n) = Θ(n log n) (same as Merge Sort).'
  },
  {
    id: 'mcq-cse-19', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'In an AVL tree, the balance factor (height of left − height of right) of every node must be:',
    options: ['0 only', '−1, 0, or +1', '−2 to +2', 'Always positive'],
    ans: 1,
    exp: 'AVL trees are height-balanced BSTs where |height(L) − height(R)| ≤ 1 for every node, guaranteeing O(log n) search/insert/delete.'
  },
  {
    id: 'mcq-cse-20', subject: 'CSE', topic: 'DBMS', exam: 'Both',
    q: 'Which Normal Form eliminates transitive dependencies (non-key attribute depending on another non-key attribute)?',
    options: ['1NF', '2NF', '3NF', '4NF'],
    ans: 2,
    exp: '1NF removes multivalued attributes; 2NF removes partial dependencies; 3NF removes transitive dependencies.'
  },
  {
    id: 'mcq-cse-21', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Both',
    q: 'Which SQL clause is used to filter grouped results after GROUP BY?',
    options: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'],
    ans: 1,
    exp: 'WHERE filters individual rows BEFORE grouping; HAVING filters groups AFTER GROUP BY (and supports aggregate functions like COUNT/AVG).'
  },
  {
    id: 'mcq-cse-22', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Both',
    q: 'Which SQL command removes all rows from a table without logging individual row deletions and cannot usually be rolled back?',
    options: ['DELETE', 'TRUNCATE', 'DROP', 'REMOVE'],
    ans: 1,
    exp: 'TRUNCATE is a DDL command that deallocates data pages quickly while keeping the table schema intact. DROP deletes the table itself.'
  },
  {
    id: 'mcq-cse-23', subject: 'CSE', topic: 'DBMS', exam: 'Both',
    q: 'In ACID properties of database transactions, what does "Atomicity" guarantee?',
    options: ['Concurrent transactions do not interfere', 'Either all operations of a transaction succeed or none take effect', 'Committed data survives crashes', 'Foreign keys remain valid'],
    ans: 1,
    exp: 'Atomicity = "All or Nothing". If any step fails mid-transaction, the entire transaction rolls back.'
  },
  {
    id: 'mcq-cse-24', subject: 'CSE', topic: 'DBMS', exam: 'KUET',
    q: 'Which indexing structure is most commonly used in relational databases (MySQL InnoDB, PostgreSQL) for range queries?',
    options: ['Binary Search Tree', 'B+ Tree', 'Hash Index', 'Trie'],
    ans: 1,
    exp: 'B+ Trees store all data pointers in linked leaf nodes, making both point lookups and sequential range queries (BETWEEN, >) very fast.'
  },
  {
    id: 'mcq-cse-25', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Both',
    q: 'What does a LEFT JOIN between Table A and Table B return?',
    options: ['Only matching rows from A and B', 'All rows from A and matching rows from B (NULL if no match)', 'All rows from B and matching from A', 'Cartesian product of A and B'],
    ans: 1,
    exp: 'LEFT (OUTER) JOIN preserves every row from the left table (A) and fills NULL for columns of B when no match exists.'
  },
  {
    id: 'mcq-cse-26', subject: 'CSE', topic: 'Computer Networks', exam: 'Both',
    q: 'How many usable host IP addresses are available in a /27 IPv4 subnet?',
    options: ['32', '30', '62', '14'],
    ans: 1,
    exp: 'Host bits h = 32 − 27 = 5. Total IPs = 2⁵ = 32. Subtract Network ID and Broadcast address → 32 − 2 = 30 usable hosts.'
  },
  {
    id: 'mcq-cse-27', subject: 'CSE', topic: 'Computer Networks', exam: 'Both',
    q: 'Which OSI layer does a Router operate on, and what is its Protocol Data Unit (PDU)?',
    options: ['Layer 2 — Frame', 'Layer 3 — Packet', 'Layer 4 — Segment', 'Layer 1 — Bits'],
    ans: 1,
    exp: 'Routers forward IP Packets at Layer 3 (Network Layer). Switches operate at Layer 2 (Frames).'
  },
  {
    id: 'mcq-cse-28', subject: 'CSE', topic: 'Computer Networks', exam: 'Both',
    q: 'Which protocol translates an IP address to a MAC (physical) address in a local network?',
    options: ['DNS', 'DHCP', 'ARP', 'ICMP'],
    ans: 2,
    exp: 'ARP (Address Resolution Protocol) resolves IPv4 address → MAC address. DNS resolves Domain Name → IP.'
  },
  {
    id: 'mcq-cse-29', subject: 'CSE', topic: 'Computer Networks', exam: 'Both',
    q: 'What are the standard port numbers for HTTPS, SSH, and DNS respectively?',
    options: ['80, 23, 53', '443, 22, 53', '443, 21, 25', '8080, 22, 67'],
    ans: 1,
    exp: 'HTTPS = 443, SSH = 22, DNS = 53. (HTTP = 80, Telnet = 23, FTP = 21, SMTP = 25).'
  },
  {
    id: 'mcq-cse-30', subject: 'CSE', topic: 'Computer Networks', exam: 'Both',
    q: 'What is the size of an IPv6 address?',
    options: ['32 bits', '64 bits', '128 bits', '256 bits'],
    ans: 2,
    exp: 'IPv4 uses 32 bits (4 bytes); IPv6 uses 128 bits (16 bytes), written as 8 groups of 4 hexadecimal digits.'
  },
  {
    id: 'mcq-cse-31', subject: 'CSE', topic: 'Cyber Security', exam: 'Both',
    q: 'Which of the following is the MOST effective defense against SQL Injection (SQLi)?',
    options: ['Using HTTPS', 'Parameterized Queries / Prepared Statements', 'Client-side JS validation only', 'Hiding table names in HTML'],
    ans: 1,
    exp: 'Prepared statements separate SQL code from user data so user input is never executed as SQL syntax.'
  },
  {
    id: 'mcq-cse-32', subject: 'CSE', topic: 'Operating Systems', exam: 'Both',
    q: 'Which CPU scheduling algorithm gives the minimum average waiting time for a given set of processes?',
    options: ['FCFS', 'Shortest Job First (SJF)', 'Round Robin', 'Priority Scheduling'],
    ans: 1,
    exp: 'SJF (and its preemptive version SRTF) is provably optimal for minimizing average waiting time, though it can cause starvation.'
  },
  {
    id: 'mcq-cse-33', subject: 'CSE', topic: 'Operating Systems', exam: 'Both',
    q: 'Belady\'s Anomaly (increasing page frames causes MORE page faults) can occur in which algorithm?',
    options: ['LRU', 'Optimal', 'FIFO', 'Both LRU and FIFO'],
    ans: 2,
    exp: 'Belady\'s Anomaly occurs in FIFO because FIFO is not a stack algorithm. LRU and Optimal never suffer from it.'
  },
  {
    id: 'mcq-cse-34', subject: 'CSE', topic: 'Operating Systems', exam: 'Both',
    q: 'Banker\'s Algorithm in Operating Systems is used for:',
    options: ['Deadlock Prevention', 'Deadlock Avoidance', 'CPU Scheduling', 'Memory Compaction'],
    ans: 1,
    exp: 'Banker\'s Algorithm checks before granting a resource whether the system remains in a Safe State (Deadlock Avoidance).'
  },
  {
    id: 'mcq-cse-35', subject: 'CSE', topic: 'Operating Systems', exam: 'KUET',
    q: 'Thrashing in virtual memory occurs when:',
    options: ['CPU utilization is 100%', 'Processes spend more time paging (swapping) than executing', 'Cache hit ratio is very high', 'Deadlock is resolved'],
    ans: 1,
    exp: 'When too many processes compete for insufficient RAM frames, constant page faults cause severe performance collapse (thrashing).'
  },
  {
    id: 'mcq-cse-36', subject: 'CSE', topic: 'DLD', exam: 'Both',
    q: 'What is the 2\'s complement of the 8-bit binary number 00101100?',
    options: ['11010011', '11010100', '11010101', '00101101'],
    ans: 1,
    exp: 'Shortcut: Keep bits from right up to first 1 (100), flip all bits to the left (00101 → 11010) → 11010100!'
  },
  {
    id: 'mcq-cse-37', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: 'Which two logic gates are called Universal Gates?',
    options: ['AND and OR', 'XOR and XNOR', 'NAND and NOR', 'NOT and AND'],
    ans: 2,
    exp: 'Any Boolean function or logic gate (AND, OR, NOT, XOR) can be implemented using only NAND gates or only NOR gates.'
  },
  {
    id: 'mcq-cse-38', subject: 'CSE', topic: 'COA', exam: 'Both',
    q: 'Which memory sits between CPU and Main Memory (RAM) to exploit spatial and temporal locality?',
    options: ['Virtual Memory', 'Cache Memory (SRAM)', 'ROM', 'SSD'],
    ans: 1,
    exp: 'Cache Memory (made of fast SRAM) bridges the CPU-RAM speed gap using locality of reference.'
  },
  {
    id: 'mcq-cse-39', subject: 'CSE', topic: 'Software Engg', exam: 'Both',
    q: 'Testing existing features after a code change to ensure nothing previously working broke is called:',
    options: ['Unit Testing', 'Alpha Testing', 'Regression Testing', 'Stress Testing'],
    ans: 2,
    exp: 'Regression testing verifies that recent bug fixes or new features have not broken existing working functionality.'
  },
  {
    id: 'mcq-cse-40', subject: 'CSE', topic: 'Web Tech', exam: 'Both',
    q: 'Which HTTP status code means "Unauthorized" (authentication required/failed) vs "Forbidden" (authenticated but no permission)?',
    options: ['400 and 404', '401 and 403', '403 and 401', '500 and 502'],
    ans: 1,
    exp: '401 = Unauthorized (not logged in / invalid token), 403 = Forbidden (logged in, but lacks permission/role).'
  },

  // ==================== বাংলা MCQs (16) ====================
  {
    id: 'mcq-bn-1', subject: 'Bangla', topic: 'সন্ধি', exam: 'Petrobangla',
    q: '‘গবাক্ষ’ শব্দের সঠিক সন্ধি বিচ্ছেদ কোনটি?',
    options: ['গব + অক্ষ', 'গো + অক্ষ', 'গৌ + অক্ষ', 'গো + আক্ষ'],
    ans: 1,
    exp: '‘গো + অক্ষ = গবাক্ষ’ এটি নিপাতনে সিদ্ধ স্বরসন্ধি — সরকারি চাকরির পরীক্ষায় সবচেয়ে বেশি আসে।'
  },
  {
    id: 'mcq-bn-2', subject: 'Bangla', topic: 'সন্ধি', exam: 'Petrobangla',
    q: '‘সংবাদ’ শব্দের সঠিক সন্ধি বিচ্ছেদ কোনটি?',
    options: ['সং + বাদ', 'সম্ + বাদ', 'স + বাদ', 'সম + বাদ'],
    ans: 1,
    exp: 'ম্-এর পর অন্তঃস্থ বা উষ্ম ধ্বনি থাকলে ম্ স্থানে অনুস্বার (ং) হয়: সম্ + বাদ = সংবাদ।'
  },
  {
    id: 'mcq-bn-3', subject: 'Bangla', topic: 'সমাস', exam: 'Petrobangla',
    q: '‘দশানন’ কোন সমাসের উদাহরণ?',
    options: ['দ্বিগু সমাস', 'কর্মধারয় সমাস', 'বহুব্রীহি সমাস', 'তৎপুরুষ সমাস'],
    ans: 2,
    exp: 'দশ আনন যার = দশানন (রাবণ)। সংখ্যা থাকলেও এটি তৃতীয় ব্যক্তি (রাবণ)-কে বোঝায়, তাই সংখ্যাবাচক বহুব্রীহি সমাস।'
  },
  {
    id: 'mcq-bn-4', subject: 'Bangla', topic: 'সমাস', exam: 'Petrobangla',
    q: '‘মনমাঝি’ এর সঠিক ব্যাসবাক্য ও সমাস কোনটি?',
    options: ['মন ও মাঝি — দ্বন্দ্ব', 'মন রূপ মাঝি — রূপক কর্মধারয়', 'মনের মাঝি — ষষ্ঠী তৎপুরুষ', 'মন মাঝির ন্যায় — উপমিত'],
    ans: 1,
    exp: 'অদৃশ্য ‘মন’-এর সাথে দৃশ্যমান ‘মাঝি’-র অভেদ কল্পনা করায় ‘মন রূপ মাঝি = মনমাঝি’ রূপক কর্মধারয় সমাস।'
  },
  {
    id: 'mcq-bn-5', subject: 'Bangla', topic: 'কারক', exam: 'Petrobangla',
    q: '‘টাকায় টাকা হয়’ — এখানে ‘টাকায়’ কোন কারকে কোন বিভক্তি?',
    options: ['করণে ৭মী', 'অপাদানে ৭মী', 'অধিকরণে ৭মী', 'কর্মে ৭মী'],
    ans: 1,
    exp: 'যা থেকে কিছু উৎপন্ন হয় তা অপাদান কারক। টাকা থেকে টাকা উৎপন্ন হয় → অপাদানে ৭মী (য়) বিভক্তি।'
  },
  {
    id: 'mcq-bn-6', subject: 'Bangla', topic: 'কারক', exam: 'Petrobangla',
    q: '‘সর্বাঙ্গে ব্যথা, ঔষধ দিব কোথা’ — ‘সর্বাঙ্গে’ কোন কারকে কোন বিভক্তি?',
    options: ['কর্মে ৭মী', 'করণে ৭মী', 'অধিকরণে ৭মী', 'অপাদানে ৭মী'],
    ans: 2,
    exp: 'কোথায় ব্যথা? সর্বাঙ্গে (স্থান বোঝাচ্ছে) → আধারাধিকরণ (অধিকরণে ৭মী বিভক্তি)।'
  },
  {
    id: 'mcq-bn-7', subject: 'Bangla', topic: 'কারক', exam: 'Petrobangla',
    q: '‘ভিক্ষুককে ভিক্ষা দাও’ — ‘ভিক্ষুককে’ কোন কারক?',
    options: ['কর্ম কারক', 'সম্প্রদান কারক', 'করণ কারক', 'অপাদান কারক'],
    ans: 1,
    exp: 'স্বত্ব ত্যাগ করে দান করা বোঝালে সম্প্রদান কারক হয় (ভিক্ষুককে ৪র্থী বিভক্তি)।'
  },
  {
    id: 'mcq-bn-8', subject: 'Bangla', topic: 'বানান শুদ্ধি', exam: 'Petrobangla',
    q: 'নিচের কোন বানানটি শুদ্ধ?',
    options: ['মুমূর্ষু', 'মুমুর্ষু', 'মূমূর্ষু', 'মুমূর্ষূ'],
    ans: 0,
    exp: 'শুদ্ধ বানান: মুমূর্ষু (প্রথমে হ্রস্ব উ-কার, মাঝে দীর্ঘ ঊ-কার, শেষে হ্রস্ব উ-কার)। শর্টকাট: উ-ঊ-উ।'
  },
  {
    id: 'mcq-bn-9', subject: 'Bangla', topic: 'বানান শুদ্ধি', exam: 'Petrobangla',
    q: 'কোন বানানটি শুদ্ধ?',
    options: ['পিপীলিকা', 'পিপিলীকা', 'পীপিলিকা', 'পিপিলিকা'],
    ans: 0,
    exp: 'শুদ্ধ বানান: পিপীলিকা (প্রথমে ই, মাঝে ঈ, শেষে ই — ই-ঈ-ই)। একইভাবে ‘বিভীষিকা’ ও ‘মরীচিকা’।'
  },
  {
    id: 'mcq-bn-10', subject: 'Bangla', topic: 'ণ-ত্ব বিধান', exam: 'Petrobangla',
    q: 'কোন শব্দটিতে স্বভাবতই ‘ণ’ হয়েছে?',
    options: ['ঋণ', 'বর্ণ', 'লবণ', 'তৃণ'],
    ans: 2,
    exp: 'ঋণ, বর্ণ, তৃণ-তে ঋ/র-এর নিয়মে ণ হয়েছে; কিন্তু লবণ, বাণী, পুণ্য, পাণি, গণ শব্দগুলোতে স্বভাবতই ণ হয়।'
  },
  {
    id: 'mcq-bn-11', subject: 'Bangla', topic: 'বিদেশি শব্দ', exam: 'Petrobangla',
    q: '‘আনারস’ ও ‘চাবি’ কোন ভাষার শব্দ?',
    options: ['ফারসি', 'আরবি', 'পর্তুগিজ', 'তুর্কি'],
    ans: 2,
    exp: 'আনারস, চাবি, আলমারি, বালতি, জানালা, সাবান, পাউরুটি — এগুলো সব পর্তুগিজ শব্দ।'
  },
  {
    id: 'mcq-bn-12', subject: 'Bangla', topic: 'এককথায় প্রকাশ', exam: 'Petrobangla',
    q: '‘যার কোনো উপায় নেই’ — এর এককথায় প্রকাশ কোনটি?',
    options: ['নিরুপায়', 'অনন্যোপায়', 'অবশ', 'অক্ষম'],
    ans: 0,
    exp: 'যার কোনো উপায় নেই = নিরুপায়। আর ‘যার অন্য কোনো উপায় নেই’ = অনন্যোপায়।'
  },
  {
    id: 'mcq-bn-13', subject: 'Bangla', topic: 'বাগধারা', exam: 'Petrobangla',
    q: '‘উনপাঁজুরে’ বাগধারাটির অর্থ কী?',
    options: ['অত্যন্ত বুদ্ধিমান', 'হতভাগ্য / দুর্বল', 'অলস', 'খুব রাগী'],
    ans: 1,
    exp: '‘উনপাঁজুরে’ (একটি পাঁজর কম এমন) অর্থ হতভাগ্য বা দুর্বল।'
  },
  {
    id: 'mcq-bn-14', subject: 'Bangla', topic: 'বাংলা সাহিত্য', exam: 'Petrobangla',
    q: 'বাংলা সাহিত্যের প্রাচীনতম নিদর্শন ‘চর্যাপদ’ কে আবিষ্কার করেন?',
    options: ['ড. মুহম্মদ শহীদুল্লাহ', 'মহামহোপাধ্যায় হরপ্রসাদ শাস্ত্রী', 'ঈশ্বরচন্দ্র বিদ্যাসাগর', 'সুনীতিকুমার চট্টোপাধ্যায়'],
    ans: 1,
    exp: '১৯০৭ সালে হরপ্রসাদ শাস্ত্রী নেপালের রাজদরবারের গ্রন্থাগার থেকে চর্যাপদ আবিষ্কার করেন।'
  },
  {
    id: 'mcq-bn-15', subject: 'Bangla', topic: 'বাংলা সাহিত্য', exam: 'Petrobangla',
    q: 'মুক্তিযুদ্ধভিত্তিক উপন্যাস ‘রাইফেল রোটি আওরাত’-এর রচয়িতা কে?',
    options: ['শওকত ওসমান', 'আনোয়ার পাশা', 'সেলিনা হোসেন', 'হুমায়ূন আহমেদ'],
    ans: 1,
    exp: 'শহীদ বুদ্ধিজীবী আনোয়ার পাশা ১৯৭১ সালে মুক্তিযুদ্ধ চলাকালীন এই বিখ্যাত উপন্যাসটি রচনা করেন।'
  },
  {
    id: 'mcq-bn-16', subject: 'Bangla', topic: 'বাংলা সাহিত্য', exam: 'Petrobangla',
    q: 'কাজী নজরুল ইসলামের ‘অগ্নিবীণা’ কাব্যগ্রন্থের প্রথম কবিতা কোনটি?',
    options: ['বিদ্রোহী', 'প্রলয়োল্লাস', 'ধূমকেতু', 'কামাল পাশা'],
    ans: 1,
    exp: '‘অগ্নিবীণা’ (১৯২২)-র প্রথম কবিতা ‘প্রলয়োল্লাস’ এবং দ্বিতীয় কবিতা ‘বিদ্রোহী’। এটি পরীক্ষার খুব কমন ট্র্যাপ!'
  },

  // ==================== ENGLISH MCQs (16) ====================
  {
    id: 'mcq-en-1', subject: 'English', topic: 'Subject-Verb Agreement', exam: 'Both',
    q: 'The Director, along with his senior engineers, ____ inspecting the new gas plant today.',
    options: ['are', 'is', 'were', 'have been'],
    ans: 1,
    exp: 'When subjects are joined by "along with / together with / as well as", the verb agrees with the FIRST subject ("The Director" = singular → is).'
  },
  {
    id: 'mcq-en-2', subject: 'English', topic: 'Subject-Verb Agreement', exam: 'Both',
    q: 'Neither the manager nor the programmers ____ aware of the server outage.',
    options: ['was', 'is', 'were', 'has been'],
    ans: 2,
    exp: 'With "Neither...nor", the verb agrees with the NEARER subject ("programmers" = plural → were).'
  },
  {
    id: 'mcq-en-3', subject: 'English', topic: 'Subjunctive', exam: 'Both',
    q: 'The committee insisted that every applicant ____ a valid CSE degree.',
    options: ['has', 'had', 'have', 'having'],
    ans: 2,
    exp: 'Subjunctive rule: insist/suggest/demand/recommend + that + subject + BASE verb (V1) → "have" (not "has").'
  },
  {
    id: 'mcq-en-4', subject: 'English', topic: 'Tense & Usage', exam: 'Both',
    q: 'It is high time we ____ our database security policies.',
    options: ['upgrade', 'upgraded', 'have upgraded', 'will upgrade'],
    ans: 1,
    exp: '"It is high time / It is time + Subject" is ALWAYS followed by Past Indefinite (V2) → upgraded.'
  },
  {
    id: 'mcq-en-5', subject: 'English', topic: 'Conditionals', exam: 'Both',
    q: 'Had I known about the deadline earlier, I ____ the application on time.',
    options: ['submitted', 'would submit', 'would have submitted', 'will have submitted'],
    ans: 2,
    exp: '3rd Conditional inversion ("Had I known..." = "If I had known...") takes "would have + V3".'
  },
  {
    id: 'mcq-en-6', subject: 'English', topic: 'Gerund/Phrase', exam: 'Both',
    q: 'We are looking forward to ____ from the recruitment board soon.',
    options: ['hear', 'hearing', 'heard', 'be heard'],
    ans: 1,
    exp: '"Look forward to", "with a view to", "be used to", "object to" ALWAYS take Verb + ing (Gerund).'
  },
  {
    id: 'mcq-en-7', subject: 'English', topic: 'Correlatives', exam: 'Both',
    q: 'No sooner had the server restarted ____ the traffic surged again.',
    options: ['when', 'then', 'than', 'before'],
    ans: 2,
    exp: 'No sooner had...THAN (never "then" or "when"). Hardly/Scarcely had...WHEN.'
  },
  {
    id: 'mcq-en-8', subject: 'English', topic: 'Prepositions', exam: 'Both',
    q: 'He is senior ____ me by three years and prefers Python ____ Java.',
    options: ['than, than', 'to, to', 'from, than', 'to, over'],
    ans: 1,
    exp: 'Latin comparatives (senior, junior, superior, inferior, prior) and "prefer" ALWAYS take "to", never "than".'
  },
  {
    id: 'mcq-en-9', subject: 'English', topic: 'Prepositions', exam: 'Both',
    q: 'The suspect was acquitted ____ all charges due to lack of evidence.',
    options: ['from', 'of', 'with', 'by'],
    ans: 1,
    exp: 'Appropriate preposition: "acquitted OF" (and "accused OF").'
  },
  {
    id: 'mcq-en-10', subject: 'English', topic: 'Error Detection', exam: 'Both',
    q: 'Identify the correct sentence:',
    options: [
      'One of my friend live in Khulna.',
      'One of my friends live in Khulna.',
      'One of my friends lives in Khulna.',
      'One of my friend lives in Khulna.'
    ],
    ans: 2,
    exp: 'Structure: One of + Plural Noun ("friends") + Singular Verb ("lives").'
  },
  {
    id: 'mcq-en-11', subject: 'English', topic: 'Voice Change', exam: 'Both',
    q: 'What is the passive form of "Who wrote this algorithm?"',
    options: [
      'By whom was this algorithm written?',
      'By whom this algorithm was written?',
      'Who was written this algorithm?',
      'By whom had this algorithm written?'
    ],
    ans: 0,
    exp: 'Passive of "Who + V2 + Object?" → "By whom + was/were + Object + V3?"'
  },
  {
    id: 'mcq-en-12', subject: 'English', topic: 'Vocabulary', exam: 'Both',
    q: 'What is the closest synonym of "PRAGMATIC"?',
    options: ['Idealistic', 'Practical', 'Stubborn', 'Ambiguous'],
    ans: 1,
    exp: 'Pragmatic means dealing with things sensibly and realistically (practical), rather than theoretically.'
  },
  {
    id: 'mcq-en-13', subject: 'English', topic: 'Vocabulary', exam: 'Both',
    q: 'What is the antonym of "EPHEMERAL"?',
    options: ['Brief', 'Fragile', 'Permanent', 'Mysterious'],
    ans: 2,
    exp: 'Ephemeral means lasting for a very short time (short-lived/transient). Opposite: Permanent / Eternal.'
  },
  {
    id: 'mcq-en-14', subject: 'English', topic: 'Idioms', exam: 'Both',
    q: 'The idiom "To burn the midnight oil" means:',
    options: ['To waste energy', 'To work or study late into the night', 'To start a fire', 'To spend money lavishly'],
    ans: 1,
    exp: 'Common job exam idiom meaning studying or working very hard late at night.'
  },
  {
    id: 'mcq-en-15', subject: 'English', topic: 'Spelling', exam: 'Both',
    q: 'Which word is spelled CORRECTLY?',
    options: ['Accomodation', 'Acommodation', 'Accommodation', 'Accommodetion'],
    ans: 2,
    exp: 'Memory hack: "Accommodation" has TWO c\'s and TWO m\'s (double C, double M).'
  },
  {
    id: 'mcq-en-16', subject: 'English', topic: 'Grammar', exam: 'Both',
    q: 'Walk carefully lest you ____ fall.',
    options: ['will', 'should', 'would', 'cannot'],
    ans: 1,
    exp: '"Lest" is negative in meaning and is ALWAYS followed by "should / might + base verb" (never add "not").'
  },

  // ==================== MATH & ANALYTICAL MCQs (16) ====================
  {
    id: 'mcq-mt-1', subject: 'Math', topic: 'Percentage', exam: 'Petrobangla',
    q: 'If the price of gas increases by 25%, by what percent must a family reduce consumption to keep expenditure unchanged?',
    options: ['25%', '20%', '16.67%', '30%'],
    ans: 1,
    exp: 'Shortcut: [r / (100 + r)] × 100% = [25 / 125] × 100% = 20%.'
  },
  {
    id: 'mcq-mt-2', subject: 'Math', topic: 'Profit & Loss', exam: 'Petrobangla',
    q: 'A shopkeeper sells two routers at Tk. 2400 each — gaining 20% on one and losing 20% on the other. Overall result?',
    options: ['No profit, no loss', '4% profit', '4% loss', '2% loss'],
    ans: 2,
    exp: 'Same SP with +x% and −x% → ALWAYS a Loss of (x² / 100)% = (20² / 100)% = 4% loss!'
  },
  {
    id: 'mcq-mt-3', subject: 'Math', topic: 'Successive %', exam: 'Petrobangla',
    q: 'A rectangle\'s length increases by 20% and width decreases by 10%. What is the net % change in area?',
    options: ['+10%', '+8%', '+12%', '−8%'],
    ans: 1,
    exp: 'Successive formula: x + y + xy/100 = 20 − 10 + (20 × −10)/100 = 10 − 2 = +8% increase.'
  },
  {
    id: 'mcq-mt-4', subject: 'Math', topic: 'Time & Work', exam: 'Both',
    q: 'A can finish a coding module in 12 days and B in 18 days. Working together, how many days will they take?',
    options: ['7.2 days', '15 days', '6 days', '8.5 days'],
    ans: 0,
    exp: 'Shortcut: (xy)/(x+y) = (12 × 18)/(12 + 18) = 216/30 = 7.2 days (or LCM=36: efficiency 3+2=5 → 36/5 = 7.2).'
  },
  {
    id: 'mcq-mt-5', subject: 'Math', topic: 'Pipes & Cisterns', exam: 'Petrobangla',
    q: 'Pipe A fills a tank in 6 hours and Pipe B empties it in 10 hours. If both open together, how long to fill the tank?',
    options: ['12 hours', '15 hours', '16 hours', '4 hours'],
    ans: 1,
    exp: 'LCM(6, 10) = 30 units. A fills +5/hr, B empties −3/hr → Net = +2/hr. Time = 30 / 2 = 15 hours.'
  },
  {
    id: 'mcq-mt-6', subject: 'Math', topic: 'Speed & Distance', exam: 'Both',
    q: 'A train 150 m long runs at 72 km/h. How many seconds will it take to cross a 250 m bridge?',
    options: ['15 sec', '20 sec', '25 sec', '18 sec'],
    ans: 1,
    exp: 'Speed = 72 × (5/18) = 20 m/s. Total distance = 150 + 250 = 400 m. Time = 400 / 20 = 20 seconds.'
  },
  {
    id: 'mcq-mt-7', subject: 'Math', topic: 'Average Speed', exam: 'Petrobangla',
    q: 'A car travels from Dhaka to Gazipur at 40 km/h and returns at 60 km/h. What is its average speed?',
    options: ['50 km/h', '48 km/h', '52 km/h', '45 km/h'],
    ans: 1,
    exp: 'Shortcut: Average Speed = 2xy / (x + y) = (2 × 40 × 60) / (40 + 60) = 4800 / 100 = 48 km/h.'
  },
  {
    id: 'mcq-mt-8', subject: 'Math', topic: 'Simple & Compound Interest', exam: 'Petrobangla',
    q: 'What is the difference between Compound Interest and Simple Interest on Tk. 10,000 at 10% p.a. for 2 years?',
    options: ['Tk. 50', 'Tk. 100', 'Tk. 200', 'Tk. 1,000'],
    ans: 1,
    exp: '2-year CI − SI formula = P × (r/100)² = 10000 × (10/100)² = 10000 × 0.01 = Tk. 100.'
  },
  {
    id: 'mcq-mt-9', subject: 'Math', topic: 'Ratio & Mixture', exam: 'Petrobangla',
    q: 'A 60-liter mixture has milk and water in the ratio 2:1. How much water must be added to make the ratio 1:2?',
    options: ['30 L', '40 L', '60 L', '20 L'],
    ans: 2,
    exp: 'Initially Milk = 40 L, Water = 20 L. Milk stays 40 L. For 1:2 ratio, Water must be 2 × 40 = 80 L. Water to add = 80 − 20 = 60 L.'
  },
  {
    id: 'mcq-mt-10', subject: 'Math', topic: 'Algebra', exam: 'Both',
    q: 'If x + 1/x = 5, what is the value of x² + 1/x²?',
    options: ['25', '23', '27', '21'],
    ans: 1,
    exp: 'Shortcut: (x + 1/x)² = x² + 1/x² + 2 → x² + 1/x² = 5² − 2 = 23.'
  },
  {
    id: 'mcq-mt-11', subject: 'Math', topic: 'Logarithms', exam: 'Both',
    q: 'What is the value of log₂(64) + log₁₀(1000)?',
    options: ['8', '9', '10', '12'],
    ans: 1,
    exp: '2⁶ = 64 → log₂(64) = 6. 10³ = 1000 → log₁₀(1000) = 3. Total = 6 + 3 = 9.'
  },
  {
    id: 'mcq-mt-12', subject: 'Math', topic: 'Venn Diagram', exam: 'Both',
    q: 'In a group of 50 candidates, 32 know C, 28 know SQL, and 5 know neither. How many know BOTH?',
    options: ['10', '15', '12', '18'],
    ans: 1,
    exp: 'Total = C + SQL − Both + Neither → 50 = 32 + 28 − Both + 5 → Both = 65 − 50 = 15.'
  },
  {
    id: 'mcq-mt-13', subject: 'Math', topic: 'Combinatorics', exam: 'Both',
    q: 'At a conference of 10 engineers, everyone shakes hands with everyone else once. Total handshakes?',
    options: ['90', '45', '50', '100'],
    ans: 1,
    exp: 'Formula: n(n − 1)/2 = (10 × 9)/2 = 45.'
  },
  {
    id: 'mcq-mt-14', subject: 'Math', topic: 'Probability', exam: 'Both',
    q: 'Two fair dice are thrown simultaneously. What is the probability of getting a sum of 7?',
    options: ['1/12', '1/6', '5/36', '1/9'],
    ans: 1,
    exp: 'Total outcomes = 36. Pairs summing to 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6 pairs → 6/36 = 1/6.'
  },
  {
    id: 'mcq-mt-15', subject: 'Math', topic: 'Analytical (Clock)', exam: 'Both',
    q: 'What is the smaller angle between the hour hand and minute hand at 3:30?',
    options: ['90°', '75°', '60°', '80°'],
    ans: 1,
    exp: 'Clock Formula: |30H − 5.5M| = |30(3) − 5.5(30)| = |90 − 165| = 75°.'
  },
  {
    id: 'mcq-mt-16', subject: 'Math', topic: 'Number Series', exam: 'Both',
    q: 'Find the next number in the series: 2, 6, 12, 20, 30, ___',
    options: ['38', '40', '42', '44'],
    ans: 2,
    exp: 'Differences are +4, +6, +8, +10, so next is +12 → 30 + 12 = 42. (Or pattern n(n+1): 1×2, 2×3, 3×4, 4×5, 5×6, 6×7 = 42).'
  },

  // ==================== GK MCQs (16) ====================
  {
    id: 'mcq-gk-1', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'When was Petrobangla (Bangladesh Oil, Gas and Mineral Corporation) established?',
    options: ['16 December 1971', '26 March 1972', '1 July 1974', '14 August 1975'],
    ans: 1,
    exp: 'Petrobangla was established on 26 March 1972 (via Presidential Order No. 27) and currently operates under the Ministry of Power, Energy & Mineral Resources.'
  },
  {
    id: 'mcq-gk-2', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'How many subsidiary companies currently operate under Petrobangla?',
    options: ['9', '11', '13', '15'],
    ans: 2,
    exp: 'Petrobangla has 13 subsidiary companies covering gas exploration (BAPEX), production (BGFCL, SGFL), transmission (GTCL), distribution (Titas, Bakhrabad, etc.), and mining (BCMCL, MGMCL).'
  },
  {
    id: 'mcq-gk-3', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'Which is the first discovered gas field in Bangladesh (1955)?',
    options: ['Titas', 'Haripur (Sylhet)', 'Bibiyana', 'Bakhrabad'],
    ans: 1,
    exp: 'Haripur (Sylhet Gas Field) was discovered in 1955 as the first gas field in Bangladesh. Titas is the largest reserve; Bibiyana is the largest producer.'
  },
  {
    id: 'mcq-gk-4', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'Which Petrobangla subsidiary is solely responsible for natural gas transmission through national pipelines?',
    options: ['BAPEX', 'GTCL', 'Titas Gas', 'RPGCL'],
    ans: 1,
    exp: 'GTCL = Gas Transmission Company Limited (high-pressure national transmission grid). BAPEX = Exploration; Titas = Distribution.'
  },
  {
    id: 'mcq-gk-5', subject: 'GK', topic: 'KUET Special', exam: 'KUET',
    q: 'In which year did BIT Khulna officially become Khulna University of Engineering & Technology (KUET)?',
    options: ['1967', '1986', '2003', '2005'],
    ans: 2,
    exp: 'Founded as Khulna Engineering College (1967) → BIT Khulna (1986) → upgraded to KUET on 1 September 2003.'
  },
  {
    id: 'mcq-gk-6', subject: 'GK', topic: 'Liberation War', exam: 'Both',
    q: 'On which date was the Mujibnagar Government (Provisional Government of Bangladesh) sworn in?',
    options: ['26 March 1971', '10 April 1971', '17 April 1971', '16 December 1971'],
    ans: 2,
    exp: 'Formed on 10 April 1971, and sworn in on 17 April 1971 at Baidyanathtala (Mujibnagar), Meherpur.'
  },
  {
    id: 'mcq-gk-7', subject: 'GK', topic: 'Liberation War', exam: 'Both',
    q: 'Which Liberation War sector had NO regular sector commander and consisted mainly of naval commandos?',
    options: ['Sector 2', 'Sector 8', 'Sector 10', 'Sector 11'],
    ans: 2,
    exp: 'Sector 10 covered inland waterways and sea ports under direct HQ supervision (Operation Jackpot was executed by naval commandos).'
  },
  {
    id: 'mcq-gk-8', subject: 'GK', topic: 'Constitution', exam: 'Petrobangla',
    q: 'When did the Constitution of the People\'s Republic of Bangladesh come into effect?',
    options: ['4 November 1972', '16 December 1972', '26 March 1972', '10 January 1972'],
    ans: 1,
    exp: 'Adopted by the Constituent Assembly on 4 November 1972 and came into force on 16 December 1972 (1st Victory Day anniversary).'
  },
  {
    id: 'mcq-gk-9', subject: 'GK', topic: 'Constitution', exam: 'Petrobangla',
    q: 'Which Article of the Bangladesh Constitution establishes the Bangladesh Public Service Commission (BPSC)?',
    options: ['Article 27', 'Article 70', 'Article 118', 'Article 137'],
    ans: 3,
    exp: 'Article 137 establishes PSC; Article 118 establishes Election Commission; Article 27 guarantees equality before law.'
  },
  {
    id: 'mcq-gk-10', subject: 'GK', topic: 'Bangladesh Affairs', exam: 'Petrobangla',
    q: 'Where is Bangladesh\'s only active coal mine (Barapukuria) located?',
    options: ['Sylhet', 'Dinajpur', 'Rangpur', 'Bhola'],
    ans: 1,
    exp: 'Barapukuria Coal Mine (operated by BCMCL under Petrobangla) is in Parbatipur, Dinajpur. Maddhapara Granite Mine is also in Dinajpur!'
  },
  {
    id: 'mcq-gk-11', subject: 'GK', topic: 'Bangladesh Affairs', exam: 'Both',
    q: 'What is the total length of the Padma Multipurpose Bridge (main bridge)?',
    options: ['4.8 km', '6.15 km', '9.83 km', '5.5 km'],
    ans: 1,
    exp: 'The main Padma Bridge is 6.15 km long and 18.10 m wide (opened on 25 June 2022).'
  },
  {
    id: 'mcq-gk-12', subject: 'GK', topic: 'International', exam: 'Petrobangla',
    q: 'Where is the headquarters of the International Court of Justice (ICJ) located?',
    options: ['Geneva, Switzerland', 'New York, USA', 'The Hague, Netherlands', 'Vienna, Austria'],
    ans: 2,
    exp: 'ICJ is the only principal UN organ located outside New York — at the Peace Palace in The Hague, Netherlands.'
  },
  {
    id: 'mcq-gk-13', subject: 'GK', topic: 'International', exam: 'Petrobangla',
    q: 'OPEC (Organization of the Petroleum Exporting Countries) has its headquarters in:',
    options: ['Riyadh', 'Vienna', 'Dubai', 'Geneva'],
    ans: 1,
    exp: 'Founded in Baghdad (1960), OPEC\'s headquarters has been in Vienna, Austria since 1965 (important for Petrobangla energy GK!).'
  },
  {
    id: 'mcq-gk-14', subject: 'GK', topic: 'ICT GK', exam: 'Both',
    q: '1 Terabyte (TB) in binary system equals:',
    options: ['1024 Megabytes', '1024 Gigabytes', '1000 Kilobytes', '1024 Petabytes'],
    ans: 1,
    exp: 'Order: Bit → Byte → KB → MB → GB → TB → PB → EB → ZB → YB (each step ×1024 in binary).'
  },
  {
    id: 'mcq-gk-15', subject: 'GK', topic: 'ICT GK', exam: 'Both',
    q: 'Who is widely recognized as the inventor of the World Wide Web (WWW)?',
    options: ['Alan Turing', 'Tim Berners-Lee', 'Vint Cerf', 'Dennis Ritchie'],
    ans: 1,
    exp: 'Sir Tim Berners-Lee invented WWW (HTTP/HTML) in 1989 at CERN. Dennis Ritchie created C; Vint Cerf co-designed TCP/IP.'
  },
  {
    id: 'mcq-gk-16', subject: 'GK', topic: 'General Science', exam: 'Petrobangla',
    q: 'Natural gas supplied by Petrobangla consists predominantly (85–95%) of which gas?',
    options: ['Ethane (C₂H₆)', 'Methane (CH₄)', 'Propane (C₃H₈)', 'Butane (C₄H₁₀)'],
    ans: 1,
    exp: 'Natural gas is mainly Methane (CH₄). LPG cylinders mainly contain Propane and Butane. Super common Petrobangla question!'
  }
];

// ==================== WRITTEN MODEL Q&A BANK (20 Full Solutions) ====================
const WRITTEN_QA_BANK = [
  {
    id: 'wr-cse-1', subject: 'CSE', badge: 'C Handwritten Code', exam: 'Both',
    q: 'Write a C program to check whether a given string is a Palindrome WITHOUT using any string library functions (like strlen/strrev).',
    ans: `#include <stdio.h>

int main() {
    char s[100];
    int len = 0, isPal = 1;
    scanf("%s", s);

    // 1. Find length manually
    while (s[len] != '\\0') len++;

    // 2. Two-pointer check
    for (int i = 0; i < len / 2; i++) {
        if (s[i] != s[len - 1 - i]) {
            isPal = 0;
            break;
        }
    }
    printf(isPal ? "Palindrome\\n" : "Not Palindrome\\n");
    return 0;
}
/* Time Complexity: O(n), Space Complexity: O(1) */`
  },
  {
    id: 'wr-cse-2', subject: 'CSE', badge: 'C Handwritten Code', exam: 'Both',
    q: 'Write an efficient C/C++ function to check if a number N is Prime and print all primes up to N (Sieve / O(√n)).',
    ans: `#include <stdio.h>

int isPrime(int n) {
    if (n <= 1) return 0;
    if (n == 2) return 1;
    if (n % 2 == 0) return 0;
    for (int i = 3; i * i <= n; i += 2) {
        if (n % i == 0) return 0;
    }
    return 1;
}

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 2; i <= n; i++) {
        if (isPrime(i)) printf("%d ", i);
    }
    return 0;
}
/* Tip: Mention i*i <= n avoids float sqrt() & checks up to O(sqrt(n)). */`
  },
  {
    id: 'wr-cse-3', subject: 'CSE', badge: 'SQL Written (Top Question!)', exam: 'Both',
    q: 'Given Employee(emp_id, name, dept_id, salary, manager_id) and Department(dept_id, dept_name). Write SQL for:\n(a) 2nd highest salary\n(b) Department names with avg salary > 50,000\n(c) Employees earning more than their manager.',
    ans: `-- (a) 2nd Highest Salary (Works in ALL SQL DBs)
SELECT MAX(salary) AS second_highest
FROM Employee
WHERE salary < (SELECT MAX(salary) FROM Employee);

-- (b) Departments with Avg Salary > 50,000
SELECT d.dept_name, AVG(e.salary) AS avg_sal
FROM Department d
INNER JOIN Employee e ON d.dept_id = e.dept_id
GROUP BY d.dept_id, d.dept_name
HAVING AVG(e.salary) > 50000;

-- (c) Employees earning more than their manager (Self Join)
SELECT e.name AS employee_name, e.salary
FROM Employee e
JOIN Employee m ON e.manager_id = m.emp_id
WHERE e.salary > m.salary;`
  },
  {
    id: 'wr-cse-4', subject: 'CSE', badge: 'DBMS Normalization', exam: 'Both',
    q: 'Explain 1NF, 2NF, 3NF, and BCNF with an example of decomposing an unnormalized table.',
    ans: `Suppose: StudentCourse(StuID, StuName, CourseID, CourseName, Instructor, DeptHead)
Primary Key = (StuID, CourseID)

1. 1NF (Atomic Values): Ensure every cell holds a single atomic value (no repeating groups/lists).

2. 2NF (No Partial Dependency):
   - StuName depends only on StuID (part of composite PK).
   - CourseName, Instructor, DeptHead depend only on CourseID.
   Decompose into:
   - Student(StuID [PK], StuName)
   - Course(CourseID [PK], CourseName, Instructor, DeptHead)
   - Enrollment(StuID [FK], CourseID [FK])

3. 3NF (No Transitive Dependency):
   - In Course, CourseID → Instructor → DeptHead (non-key determines non-key).
   Decompose Course into:
   - Course(CourseID [PK], CourseName, Instructor [FK])
   - InstructorDept(Instructor [PK], DeptHead)

4. BCNF: Stronger 3NF — for every non-trivial FD (X → Y), X MUST be a Super Key.`
  },
  {
    id: 'wr-cse-5', subject: 'CSE', badge: 'Networking VLSM Math', exam: 'Both',
    q: 'Given network 192.168.10.0/24, allocate IP subnets using VLSM for:\n- Dept A: 100 hosts\n- Dept B: 50 hosts\n- Dept C: 25 hosts\nShow Network ID, Subnet Mask, Usable Range, and Broadcast IP.',
    ans: `Rule: Sort largest to smallest (100 → 50 → 25) and pick smallest 2^h − 2 ≥ needed hosts.

1. Dept A (100 hosts): Need 2^7 − 2 = 126 ≥ 100 → h=7 → Prefix /25 (Mask: 255.255.255.128, Block=128)
   • Network ID : 192.168.10.0/25
   • Usable IPs : 192.168.10.1 – 192.168.10.126
   • Broadcast  : 192.168.10.127

2. Dept B (50 hosts): Need 2^6 − 2 = 62 ≥ 50 → h=6 → Prefix /26 (Mask: 255.255.255.192, Block=64)
   • Network ID : 192.168.10.128/26
   • Usable IPs : 192.168.10.129 – 192.168.10.190
   • Broadcast  : 192.168.10.191

3. Dept C (25 hosts): Need 2^5 − 2 = 30 ≥ 25 → h=5 → Prefix /27 (Mask: 255.255.255.224, Block=32)
   • Network ID : 192.168.10.192/27
   • Usable IPs : 192.168.10.193 – 192.168.10.222
   • Broadcast  : 192.168.10.223`
  },
  {
    id: 'wr-cse-6', subject: 'CSE', badge: 'OS CPU Scheduling Math', exam: 'Both',
    q: 'Processes arrive at t=0: P1(BT=5), P2(BT=3), P3(BT=4). Draw Gantt chart and compute Avg Waiting Time & Avg Turnaround Time for Round Robin (Quantum = 2).',
    ans: `Gantt Chart (Quantum = 2):
| P1 (0–2) | P2 (2–4) | P3 (4–6) | P1 (6–8) | P2 (8–9) | P3 (9–11) | P1 (11–12) |

Completion Time (CT):
• P1 = 12, P2 = 9, P3 = 11

Turnaround Time (TAT = CT − AT, here AT=0):
• P1 = 12, P2 = 9, P3 = 11  → Avg TAT = (12 + 9 + 11) / 3 = 10.67 ms

Waiting Time (WT = TAT − BT):
• P1 = 12 − 5 = 7
• P2 = 9 − 3 = 6
• P3 = 11 − 4 = 7
→ Avg WT = (7 + 6 + 7) / 3 = 6.67 ms`
  },
  {
    id: 'wr-cse-7', subject: 'CSE', badge: 'OS Page Fault Math', exam: 'Both',
    q: 'Reference String: 7, 0, 1, 2, 0, 3, 0, 4, 2, 3 (3 Frames). Compare Page Faults for FIFO vs LRU.',
    ans: `FIFO (Replace oldest loaded frame):
7 [7] (F) → 0 [7,0] (F) → 1 [7,0,1] (F) → 2 [2,0,1] (F) → 0 (Hit)
→ 3 [2,3,1] (F) → 0 [2,3,0] (F) → 4 [4,3,0] (F) → 2 [4,2,0] (F) → 3 [4,2,3] (F)
Total FIFO Page Faults = 9

LRU (Replace least recently used frame):
7 [7] (F) → 0 [7,0] (F) → 1 [7,0,1] (F) → 2 [2,0,1] (F) → 0 (Hit)
→ 3 [2,0,3] (F, 1 was LRU) → 0 (Hit) → 4 [4,0,3] (F, 2 was LRU)
→ 2 [4,0,2] (F, 3 was LRU) → 3 [4,3,2] (F, 0 was LRU)
Total LRU Page Faults = 8 (Better than FIFO!)`
  },
  {
    id: 'wr-cse-8', subject: 'CSE', badge: 'DSA Tree & Stack', exam: 'KUET',
    q: 'Convert Infix expression A + B * (C ^ D - E) to Postfix using a Stack, and state the Inorder/Preorder/Postorder rules.',
    ans: `Precedence: ^ (highest, right-assoc) > * / > + -

Step-by-step Stack Trace:
• A → Output: A
• + → Stack: +
• B → Output: A B
• * → Stack: + *
• ( → Stack: + * (
• C → Output: A B C
• ^ → Stack: + * ( ^
• D → Output: A B C D
• - → Pop ^ (higher), push - → Stack: + * ( - | Output: A B C D ^
• E → Output: A B C D ^ E
• ) → Pop until ( → Stack: + * | Output: A B C D ^ E -
• End → Pop remaining (* then +)

Final Postfix: A B C D ^ E - * +`
  },
  {
    id: 'wr-cse-9', subject: 'CSE', badge: 'OOP Written', exam: 'Both',
    q: 'Differentiate between Method Overloading and Method Overriding with a concise C++ / Java code example.',
    ans: `Key Differences:
1. Binding: Overloading = Compile-time polymorphism; Overriding = Runtime polymorphism.
2. Scope: Overloading = Same class; Overriding = Base & Derived class (Inheritance).
3. Signature: Overloading = Same name, DIFFERENT parameters; Overriding = Exact SAME signature.

C++ Example:
class Shape {
public:
    // Overloading (same class, diff params)
    int area(int s) { return s * s; }
    int area(int l, int w) { return l * w; }

    // Virtual method for Overriding
    virtual void draw() { cout << "Drawing Shape"; }
};

class Circle : public Shape {
public:
    void draw() override { cout << "Drawing Circle"; } // Overriding
};`
  },
  {
    id: 'wr-cse-10', subject: 'CSE', badge: 'DLD & COA', exam: 'KUET',
    q: 'Explain Cache Memory vs Virtual Memory, and calculate EMAT if Cache Hit Ratio = 90%, Cache Access = 10 ns, Main Memory Access = 100 ns.',
    ans: `Cache Memory vs Virtual Memory:
• Purpose: Cache boosts CPU speed; Virtual Memory extends apparent RAM size using Disk.
• Managed by: Cache = Hardware (Cache Controller); Virtual Memory = OS + MMU.
• Speed: Cache is ultra-fast SRAM; Virtual Memory swaps with slow Disk/SSD.

EMAT Calculation (Simultaneous/Hierarchical):
Formula: EMAT = (Hit_Ratio × T_cache) + (1 − Hit_Ratio) × (T_cache + T_mem)
= (0.90 × 10) + (0.10 × (10 + 100))
= 9 + (0.10 × 110)
= 9 + 11 = 20 ns.`
  },
  {
    id: 'wr-cse-11', subject: 'CSE', badge: 'Software Engg & Web', exam: 'Both',
    q: 'Write crisp exam short notes on: (a) Agile vs Waterfall Model, (b) REST API Principles & Cookie vs Session vs JWT.',
    ans: `(a) Agile vs Waterfall:
• Waterfall: Linear sequential phases (Req → Design → Code → Test → Deploy). Best when requirements are fixed & crystal clear; costly to change late.
• Agile (Scrum): Iterative short sprints (2–4 weeks) with continuous client feedback. Best for evolving requirements & fast delivery.

(b) REST & Auth:
• REST Principles: Stateless, Client-Server separation, Uniform Interface (HTTP GET/POST/PUT/DELETE), Cacheable, Resource-based URLs.
• Cookie: Small key-value data stored in client browser.
• Session: Server-side state storage; browser only stores a Session ID cookie.
• JWT: Stateless, digitally signed token (Header.Payload.Signature) sent in Authorization header — scalable across microservices.`
  },
  {
    id: 'wr-cse-12', subject: 'CSE', badge: 'Cyber Security', exam: 'Both',
    q: 'Write short notes on: (a) Symmetric vs Asymmetric Cryptography, (b) VPN Tunneling, (c) SQL Injection & XSS Prevention.',
    ans: `(a) Symmetric vs Asymmetric:
• Symmetric (AES-256): 1 shared secret key for encrypt & decrypt. Very fast, used for bulk data; key distribution is hard.
• Asymmetric (RSA, ECC): Public key encrypts, Private key decrypts (or Private signs, Public verifies). Slower, used for TLS handshake & Digital Signatures.

(b) VPN Tunneling:
• Creates an encrypted virtual tunnel (IPsec / WireGuard / OpenVPN) over an untrusted public network (Internet), hiding IP & protecting enterprise data in transit.

(c) Web Security:
• SQLi Prevention: Use Parameterized Queries / Prepared Statements, ORM, and least-privilege DB accounts.
• XSS Prevention: Escape/encode HTML output, sanitize inputs, use HttpOnly cookies & Content Security Policy (CSP).`
  },

  // ==================== BANGLA WRITTEN (2) ====================
  {
    id: 'wr-bn-1', subject: 'Bangla', badge: 'বঙ্গানুবাদ (Written)', exam: 'Petrobangla',
    q: 'ইংরেজি থেকে বাংলায় অনুবাদ করুন:\n"Energy security is the backbone of a nation\'s industrial growth. Modern information technology and smart automation can significantly reduce system loss and ensure transparent service delivery."',
    ans: `বঙ্গানুবাদ:
"জ্বালানি নিরাপত্তা একটি জাতির শিল্পোন্নয়নের মূল ভিত্তি। আধুনিক তথ্যপ্রযুক্তি এবং স্মার্ট অটোমেশন সিস্টেম লস (অপচয়) উল্লেখযোগ্যভাবে কমাতে এবং স্বচ্ছ সেবা প্রদান নিশ্চিত করতে পারে।"

লিখিত টিপস:
• আক্ষরিক অনুবাদ না করে ভাবানুবাদ করো, যাতে বাংলা বাক্যটি স্বাভাবিক ও প্রাঞ্জল শোনায়।
• টেকনিক্যাল শব্দ (যেমন: স্মার্ট অটোমেশন, সিস্টেম লস) প্রয়োজনে প্রচলিত রূপে ব্যবহার করা যায়।`
  },
  {
    id: 'wr-bn-2', subject: 'Bangla', badge: 'বানান ও বাক্য শুদ্ধি', exam: 'Petrobangla',
    q: 'নিচের অশুদ্ধ বাক্যগুলো শুদ্ধ করে লিখুন:\n(ক) সকল ছাত্ররা উপস্থিত ছিল।\n(খ) তিনি সস্ত্রীকসহ ঢাকায় এসেছেন।\n(গ) তার সৌজন্যতায় মুগ্ধ হলাম।\n(ঘ) আবশ্যকীয় ব্যয়ে কার্পণ্যতা অনুচিত।',
    ans: `শুদ্ধ রূপ:
(ক) সকল ছাত্র উপস্থিত ছিল। (অথবা: ছাত্ররা উপস্থিত ছিল। — দ্বিত্ব বহুবচন বর্জনীয়)
(খ) তিনি সস্ত্রীক ঢাকায় এসেছেন। (অথবা: স্ত্রীসহ — ‘সস্ত্রীক’ মানেই স্ত্রীসহ, তাই ‘সহ’ বাহুল্য)
(গ) তাঁর সৌজন্যে মুগ্ধ হলাম। (‘সৌজন্যতা’ অশুদ্ধ; শুদ্ধ শব্দ ‘সৌজন্য’ বা ‘সুজনতা’)
(ঘ) আবশ্যক ব্যয়ে কার্পণ্য অনুচিত। (‘আবশ্যকীয়’ ও ‘কার্পণ্যতা’ বাহুল্যদোষযুক্ত)`
  },

  // ==================== ENGLISH WRITTEN (3) ====================
  {
    id: 'wr-en-1', subject: 'English', badge: 'Translation (Bn → En)', exam: 'Both',
    q: 'Translate into English:\n"তথ্যপ্রযুক্তির সঠিক ব্যবহার সরকারি প্রতিষ্ঠানের দক্ষতা ও জবাবদিহিতা বৃদ্ধি করে। তবে সাইবার নিরাপত্তা নিশ্চিত না করলে ডিজিটাল সেবা ঝুঁকির মুখে পড়তে পারে।"',
    ans: `Model Translation:
"The proper utilization of information technology enhances the efficiency and accountability of public institutions. However, without ensuring robust cybersecurity, digital services may become vulnerable to severe risks."

Tips:
• Keep sentence structure crisp and active.
• High-impact job vocabulary: utilization, accountability, robust, vulnerable, transparency.`
  },
  {
    id: 'wr-en-2', subject: 'English', badge: 'Focus Writing Blueprint', exam: 'Both',
    q: 'Write a structured Focus Writing / Short Essay on: "Role of ICT & Automation in Bangladesh\'s Energy Sector (Petrobangla)".',
    ans: `1. Introduction (2–3 lines):
Energy is the lifeblood of Bangladesh's economy, and Petrobangla plays a pivotal role in exploration, transmission, and distribution of natural gas. Integrating ICT is essential to modernize operations and eliminate inefficiencies.

2. Key Applications (4 crisp bullet/body points):
• Prepaid Smart Metering & Digital Billing: Curbs illegal usage, reduces system loss, and enables seamless mobile/online payments.
• SCADA & IoT Pipeline Monitoring: Real-time pressure, flow, and leakage detection ensures safety and uninterrupted transmission.
• Enterprise ERP & E-GP Integration: Digitizes HR, inventory, accounting, and procurement for full transparency.
• Data Analytics & Cybersecurity: Predictive demand forecasting alongside strict encryption/firewalls to safeguard critical national infrastructure.

3. Conclusion (2 lines):
By combining skilled IT professionals with modern digital infrastructure, Petrobangla can achieve a sustainable, transparent, and energy-secure Bangladesh.`
  },
  {
    id: 'wr-en-3', subject: 'English', badge: 'Sentence Correction', exam: 'Both',
    q: 'Correct the following 4 sentences:\n1. He discussed about the SQL bug.\n2. Scarcely he reached the hall than the exam started.\n3. Neither the server nor the cables is working.\n4. She prefers C++ than Java.',
    ans: `Corrected Sentences:
1. He discussed the SQL bug. ("discuss" is transitive — never use "about")
2. Scarcely had he reached the hall when the exam started. (Inversion + "when")
3. Neither the server nor the cables are working. (Verb agrees with nearer plural subject "cables")
4. She prefers C++ to Java. ("prefer" always takes "to")`
  },

  // ==================== MATH WRITTEN (3) ====================
  {
    id: 'wr-mt-1', subject: 'Math', badge: 'Written Arithmetic', exam: 'Petrobangla',
    q: 'A can complete a project in 20 days and B in 30 days. They work together for 6 days, after which A leaves. How many more days will B take to finish the remaining work?',
    ans: `Step-by-step Written Solution:
• A's 1 day work = 1/20
• B's 1 day work = 1/30
• (A + B)'s 1 day work = 1/20 + 1/30 = (3 + 2)/60 = 5/60 = 1/12

• Work done together in 6 days = 6 × (1/12) = 1/2
• Remaining work = 1 − 1/2 = 1/2

• Time for B to finish remaining work = (1/2) ÷ (1/30) = (1/2) × 30 = 15 days.

Answer: B will take 15 more days.
(Mental LCM check: Total=60, A=3/day, B=2/day → 6 days = 6×5=30 done → 30 left ÷ 2 = 15 days!)`
  },
  {
    id: 'wr-mt-2', subject: 'Math', badge: 'Written Profit & Discount', exam: 'Petrobangla',
    q: 'A merchant marks his laptop 40% above cost price and allows a 15% discount on the marked price. Find his actual profit percentage.',
    ans: `Step-by-step Written Solution:
• Let Cost Price (CP) = Tk. 100
• Marked Price (MP) = 100 + 40% of 100 = Tk. 140
• Discount = 15% of 140 = (15/100) × 140 = Tk. 21
• Selling Price (SP) = 140 − 21 = Tk. 119

• Profit = SP − CP = 119 − 100 = Tk. 19
• Profit % = (19 / 100) × 100% = 19%.

Shortcut Check: +40 − 15 + (40 × −15)/100 = 25 − 6 = +19%!`
  },
  {
    id: 'wr-mt-3', subject: 'Math', badge: 'Written Probability', exam: 'Both',
    q: 'A box contains 5 red, 4 blue, and 3 green balls. Two balls are drawn at random without replacement. Find the probability that (a) both are red, (b) at least one is blue.',
    ans: `Total balls = 5 + 4 + 3 = 12.
Total ways to draw 2 balls = ¹²C₂ = (12 × 11) / 2 = 66.

(a) P(Both Red):
• Ways to draw 2 red = ⁵C₂ = (5 × 4) / 2 = 10
• P(Both Red) = 10 / 66 = 5 / 33.

(b) P(At least one Blue) = 1 − P(No Blue):
• Non-blue balls = 5 + 3 = 8
• Ways to draw 2 non-blue = ⁸C₂ = (8 × 7) / 2 = 28
• P(No Blue) = 28 / 66 = 14 / 33
• P(At least one Blue) = 1 − 14/33 = 19 / 33.`
  }
];
