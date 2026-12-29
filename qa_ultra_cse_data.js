// Ultra CSE Expansion: +100 Exam-Grade CSE MCQs (Total CSE: 228) & +15 Full Written Solutions
// Covers BUET, Petrobangla, KUET, BPSC, PGCB, BPDB & Bangladesh Bank Assistant Programmer patterns

MCQ_BANK.push(
  // ==================== C & C++ ADVANCED (18) ====================
  {
    id: 'mcq-cse-129', subject: 'CSE', topic: 'C Programming', exam: 'Both',
    q: 'What is the output of: int a = 10; if (a = 0) printf("Yes"); else printf("No"); in C?',
    options: ['Yes', 'No', '10', 'Compilation error'],
    ans: 1,
    exp: 'a = 0 is assignment (not ==), which sets a to 0 and evaluates to 0 (false), so the else branch runs and prints "No"!'
  },
  {
    id: 'mcq-cse-130', subject: 'CSE', topic: 'C Programming', exam: 'Both',
    q: 'What is the output of: for(int i = 0; i < 5; i++); printf("%d", i); (assuming int i declared before loop)?',
    options: ['01234', '4', '5', 'Infinite loop'],
    ans: 2,
    exp: 'Notice the semicolon (;) right after the for loop! The loop runs empty until i reaches 5 and terminates, then printf prints 5.'
  },
  {
    id: 'mcq-cse-131', subject: 'CSE', topic: 'C Pointers', exam: 'KUET',
    q: 'In C, if char *s = "PETRO"; what does *(s + 3) evaluate to?',
    options: ['\'E\'', '\'T\'', '\'R\'', '\'O\''],
    ans: 2,
    exp: 's[0]=P, s[1]=E, s[2]=T, s[3]=R, s[4]=O. So *(s + 3) == s[3] == \'R\'.'
  },
  {
    id: 'mcq-cse-132', subject: 'CSE', topic: 'C Programming', exam: 'Both',
    q: 'Which C operator has the HIGHEST precedence among: +, *, ==, &&, ()?',
    options: ['*', '()', '&&', '=='],
    ans: 1,
    exp: 'Parentheses () and postfix operators have highest precedence. Order here: () > * > + > == > &&.'
  },
  {
    id: 'mcq-cse-133', subject: 'CSE', topic: 'C Programming', exam: 'Both',
    q: 'In C, what does the "continue" statement inside a loop do?',
    options: ['Exits the entire loop immediately', 'Skips the rest of the current iteration and jumps to the next iteration', 'Exits the program', 'Restarts main()'],
    ans: 1,
    exp: 'break terminates the loop; continue skips remaining statements in the current iteration and proceeds to the next loop check/update.'
  },
  {
    id: 'mcq-cse-134', subject: 'CSE', topic: 'C Programming', exam: 'KUET',
    q: 'What is the value of (1 << 4) in C?',
    options: ['4', '8', '16', '32'],
    ans: 2,
    exp: 'Left-shifting 1 by k bits computes 2^k → 1 << 4 = 2⁴ = 16.'
  },
  {
    id: 'mcq-cse-135', subject: 'CSE', topic: 'C Programming', exam: 'Both',
    q: 'What does strcmp("apple", "banana") return in C?',
    options: ['0', 'A negative integer (< 0)', 'A positive integer (> 0)', 'NULL'],
    ans: 1,
    exp: 'strcmp compares lexicographically: since \'a\' (97) < \'b\' (98), it returns a negative integer. Equal strings return 0!'
  },
  {
    id: 'mcq-cse-136', subject: 'CSE', topic: 'C Programming', exam: 'Both',
    q: 'What is the size of struct { char a; char b; int c; } on a 32/64-bit system with 4-byte int alignment?',
    options: ['6 bytes', '8 bytes', '12 bytes', '16 bytes'],
    ans: 1,
    exp: 'a (1B) + b (1B) + 2B padding + c (4B) = 8 bytes! (Contrast with {char a; int c; char b;} which takes 12 bytes due to padding).'
  },
  {
    id: 'mcq-cse-137', subject: 'CSE', topic: 'C Dynamic Memory', exam: 'Both',
    q: 'What is a Memory Leak in C/C++?',
    options: ['Running out of disk space', 'Allocating heap memory with malloc/new and losing all references to it without calling free/delete', 'Accessing array index -1', 'Stack overflow from recursion'],
    ans: 1,
    exp: 'Unfreed unreachable heap blocks accumulate until the process runs out of RAM — prevented by pairing every malloc/new with free/delete (or smart pointers in C++).'
  },
  {
    id: 'mcq-cse-138', subject: 'CSE', topic: 'C Programming', exam: 'Both',
    q: 'In C, what does a "static" global variable or function restrict?',
    options: ['Makes it read-only constant', 'Restricts its linkage/visibility strictly to the current source file (.c)', 'Allocates it on the Heap', 'Disables recursion'],
    ans: 1,
    exp: 'static at file scope gives internal linkage — other .c files cannot access it even via extern.'
  },
  {
    id: 'mcq-cse-139', subject: 'CSE', topic: 'C Programming', exam: 'KUET',
    q: 'What is the output of: int a = 7, b = 2; float c = a / b; printf("%.1f", c); in C?',
    options: ['3.5', '3.0', '3', '4.0'],
    ans: 1,
    exp: 'Integer division 7 / 2 happens FIRST yielding integer 3, which is then converted to float 3.0! Use (float)a / b to get 3.5.'
  },
  {
    id: 'mcq-cse-140', subject: 'CSE', topic: 'C Pointers', exam: 'Both',
    q: 'Which C statement correctly declares a constant pointer to a non-constant int (pointer cannot change address, but value can change)?',
    options: ['const int *p;', 'int * const p;', 'const int * const p;', 'int const *p;'],
    ans: 1,
    exp: 'Read right-to-left: "int * const p" = p is a const pointer to int. ("const int *p" = pointer to const int).'
  },
  {
    id: 'mcq-cse-141', subject: 'CSE', topic: 'C Programming', exam: 'Both',
    q: 'What is the output of: int x = 1; switch(x) { case 1: printf("A"); case 2: printf("B"); break; default: printf("C"); }?',
    options: ['A', 'AB', 'ABC', 'B'],
    ans: 1,
    exp: 'Missing "break;" after case 1 causes fall-through into case 2, printing "AB" before hitting break!'
  },
  {
    id: 'mcq-cse-142', subject: 'CSE', topic: 'C Programming', exam: 'KUET',
    q: 'Which bitwise expression toggles (flips) the k-th bit (0-indexed) of integer n?',
    options: ['n | (1 << k)', 'n & ~(1 << k)', 'n ^ (1 << k)', 'n >> k'],
    ans: 2,
    exp: 'Set k-th bit: n | (1<<k) | Clear k-th bit: n & ~(1<<k) | Toggle k-th bit: n ^ (1<<k)!'
  },
  {
    id: 'mcq-cse-143', subject: 'CSE', topic: 'C Programming', exam: 'Both',
    q: 'Which C preprocessor directive prevents a header file from being included multiple times?',
    options: ['#define ONLY', '#ifndef / #define / #endif (Include Guard)', '#include <once>', '#undef'],
    ans: 1,
    exp: 'Include guards (#ifndef HEADER_H ... #define HEADER_H ... #endif) or #pragma once prevent duplicate declaration errors.'
  },
  {
    id: 'mcq-cse-144', subject: 'CSE', topic: 'C Recursion', exam: 'KUET',
    q: 'A recursive function that makes its recursive call as the VERY LAST action in the function (no pending work after return) is called:',
    options: ['Indirect recursion', 'Tail recursion', 'Tree recursion', 'Mutual recursion'],
    ans: 1,
    exp: 'Compilers can optimize Tail Recursion into a loop using O(1) stack space (Tail Call Optimization).'
  },
  {
    id: 'mcq-cse-145', subject: 'CSE', topic: 'C++ OOP', exam: 'Both',
    q: 'In C++, what is a Pure Virtual Function declared as?',
    options: ['virtual void f() = 0;', 'abstract void f();', 'static virtual void f();', 'void f() override;'],
    ans: 0,
    exp: 'Setting "= 0" makes a virtual function pure virtual, turning its class into an Abstract Class that cannot be instantiated directly.'
  },
  {
    id: 'mcq-cse-146', subject: 'CSE', topic: 'C++ OOP', exam: 'KUET',
    q: 'In C++, which feature allows writing a single generic sort() function that works for int, double, and string?',
    options: ['Friend functions', 'Templates', 'Virtual destructors', 'Namespaces'],
    ans: 1,
    exp: 'C++ Templates (template <typename T>) provide compile-time generic programming.'
  },

  // ==================== OOP, JAVA & PYTHON (12) ====================
  {
    id: 'mcq-cse-147', subject: 'CSE', topic: 'OOP', exam: 'Both',
    q: 'In Java, which String class is mutable AND thread-safe (synchronized)?',
    options: ['String', 'StringBuilder', 'StringBuffer', 'CharSequence'],
    ans: 2,
    exp: 'String = immutable; StringBuilder = mutable & fastest (not thread-safe); StringBuffer = mutable & synchronized (thread-safe).'
  },
  {
    id: 'mcq-cse-148', subject: 'CSE', topic: 'OOP', exam: 'Both',
    q: 'In Java, what is the root superclass of EVERY class automatically?',
    options: ['java.lang.System', 'java.lang.Object', 'java.lang.Class', 'java.lang.Main'],
    ans: 1,
    exp: 'Every Java class implicitly extends java.lang.Object (providing equals(), hashCode(), toString()).'
  },
  {
    id: 'mcq-cse-149', subject: 'CSE', topic: 'OOP', exam: 'Both',
    q: 'Which OOP relationship is represented by a class "Car" containing an "Engine" object ("HAS-A" relationship)?',
    options: ['Inheritance', 'Composition / Aggregation', 'Polymorphism', 'Overloading'],
    ans: 1,
    exp: 'Inheritance = "IS-A" (Car is a Vehicle); Composition/Aggregation = "HAS-A" (Car has an Engine).'
  },
  {
    id: 'mcq-cse-150', subject: 'CSE', topic: 'OOP', exam: 'Both',
    q: 'In Python, what is the average time complexity of checking "if key in my_dict:" vs "if x in my_list:"?',
    options: ['Both O(1)', 'dict = O(1), list = O(n)', 'dict = O(log n), list = O(1)', 'Both O(n)'],
    ans: 1,
    exp: 'Python dicts and sets use Hash Tables → O(1) average lookup; lists scan linearly → O(n).'
  },
  {
    id: 'mcq-cse-151', subject: 'CSE', topic: 'OOP', exam: 'KUET',
    q: 'In Python, what keyword is used inside a function to create a memory-efficient lazy Generator?',
    options: ['return', 'yield', 'async', 'lambda'],
    ans: 1,
    exp: 'yield pauses function state and produces values one by one on demand using O(1) memory.'
  },
  {
    id: 'mcq-cse-152', subject: 'CSE', topic: 'OOP', exam: 'Both',
    q: 'Which SOLID principle states that high-level modules should depend on abstractions (interfaces) rather than concrete low-level classes?',
    options: ['Single Responsibility', 'Liskov Substitution', 'Dependency Inversion Principle (DIP)', 'Interface Segregation'],
    ans: 2,
    exp: 'DIP decouples business logic from concrete implementations (e.g., depending on PaymentInterface instead of hardcoded BkashClass).'
  },
  {
    id: 'mcq-cse-153', subject: 'CSE', topic: 'OOP', exam: 'Both',
    q: 'Which Design Pattern notifies multiple dependent subscribers automatically whenever a subject\'s state changes?',
    options: ['Singleton', 'Factory', 'Observer', 'Builder'],
    ans: 2,
    exp: 'Observer (Pub/Sub) pattern powers UI event listeners, reactive streams, and real-time alert dashboards.'
  },
  {
    id: 'mcq-cse-154', subject: 'CSE', topic: 'OOP', exam: 'Both',
    q: 'What does a "friend" function in C++ have special permission to access?',
    options: ['Only public members', 'Private and protected members of the class that declared it a friend', 'Operating system kernel memory', 'Another process\'s stack'],
    ans: 1,
    exp: 'A friend function is not a class member, yet it is granted access to private & protected members of that class.'
  },
  {
    id: 'mcq-cse-155', subject: 'CSE', topic: 'OOP', exam: 'Both',
    q: 'Can a constructor in C++ or Java be declared "virtual" or "abstract"?',
    options: ['Yes, always', 'No, constructors CANNOT be virtual or abstract', 'Only in Java', 'Only default constructors'],
    ans: 1,
    exp: 'Constructors create the object and initialize its vptr; virtual dispatch requires an already-constructed object, so constructors cannot be virtual.'
  },
  {
    id: 'mcq-cse-156', subject: 'CSE', topic: 'OOP', exam: 'Both',
    q: 'In Java, which exception type is checked at COMPILE TIME (must be caught or declared with throws)?',
    options: ['NullPointerException', 'ArrayIndexOutOfBoundsException', 'IOException / SQLException (Checked Exception)', 'ArithmeticException'],
    ans: 2,
    exp: 'IOException and SQLException are Checked Exceptions; RuntimeException subclasses (NPE, DivideByZero) are Unchecked.'
  },
  {
    id: 'mcq-cse-157', subject: 'CSE', topic: 'OOP', exam: 'Both',
    q: 'In C++, what happens if you forget to call delete[] on an array allocated with new int[100] and use delete instead?',
    options: ['Works identically always', 'Undefined behavior / memory corruption', 'Automatically calls garbage collector', 'Compile-time error'],
    ans: 1,
    exp: 'Always match new with delete, and new[] with delete[]!'
  },
  {
    id: 'mcq-cse-158', subject: 'CSE', topic: 'OOP', exam: 'KUET',
    q: 'Which Design Pattern wraps an incompatible existing class interface into the interface a client expects?',
    options: ['Adapter Pattern', 'Singleton Pattern', 'Iterator Pattern', 'Prototype Pattern'],
    ans: 0,
    exp: 'Adapter acts like a power plug converter, translating one interface into another without modifying legacy source code.'
  },

  // ==================== DSA ADVANCED (18) ====================
  {
    id: 'mcq-cse-159', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'What is the time complexity of inserting a new node at the BEGINNING (head) of a Singly Linked List?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    ans: 0,
    exp: 'Just point newNode->next = head and head = newNode → constant O(1) time!'
  },
  {
    id: 'mcq-cse-160', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'In a Min-Heap stored in a 0-indexed array, what are the left and right child indices of node at index i?',
    options: ['2i and 2i+1', '2i+1 and 2i+2', 'i/2 and i/2+1', 'i+1 and i+2'],
    ans: 1,
    exp: '0-indexed heap: left = 2i + 1, right = 2i + 2, parent = ⌊(i − 1)/2⌋. (1-indexed: left = 2i, right = 2i + 1).'
  },
  {
    id: 'mcq-cse-161', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: 'What is the minimum number of queues needed to implement a Stack (and vice versa: stacks needed to implement a Queue)?',
    options: ['1', '2', '3', '4'],
    ans: 1,
    exp: '2 Queues can simulate a Stack, and 2 Stacks (in-stack + out-stack) can simulate a Queue in amortized O(1)!'
  },
  {
    id: 'mcq-cse-162', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'Which non-comparison sorting algorithm sorts integers in linear time O(n + k) when range k is small?',
    options: ['Quick Sort', 'Heap Sort', 'Counting Sort', 'Shell Sort'],
    ans: 2,
    exp: 'Comparison sorts have an Ω(n log n) lower bound. Counting Sort & Radix Sort beat it using integer frequencies in O(n + k).'
  },
  {
    id: 'mcq-cse-163', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'Which sorting algorithm makes the MINIMUM number of memory writes/swaps (at most n−1 swaps)?',
    options: ['Bubble Sort', 'Selection Sort', 'Insertion Sort', 'Merge Sort'],
    ans: 1,
    exp: 'Selection Sort finds the minimum element per pass and performs at most 1 swap per pass → O(n) writes total.'
  },
  {
    id: 'mcq-cse-164', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: 'In a Red-Black Tree with n nodes, what is the worst-case height?',
    options: ['O(n)', '≤ 2 log₂(n + 1) → O(log n)', 'O(√n)', 'Always exact log₂ n'],
    ans: 1,
    exp: 'Red-Black trees keep paths within 2× of shortest path, guaranteeing O(log n) search/insert/delete with fewer rotations than AVL.'
  },
  {
    id: 'mcq-cse-165', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'How many comparisons does Linear Search take in the worst case on an unsorted array of n elements?',
    options: ['1', 'log₂ n', 'n', 'n²'],
    ans: 2,
    exp: 'If the target is at the last index or absent, Linear Search inspects all n elements → O(n).'
  },
  {
    id: 'mcq-cse-166', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: 'What is the postfix form of the infix expression (A + B) * (C - D)?',
    options: ['A B + C D - *', 'A B C D + - *', '* + A B - C D', 'A B + * C D -'],
    ans: 0,
    exp: '(A + B) → AB+, (C - D) → CD-, then multiply → AB+CD-*.'
  },
  {
    id: 'mcq-cse-167', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: 'Evaluate the Postfix expression: 5 3 2 * + 4 -',
    options: ['12', '7', '11', '9'],
    ans: 1,
    exp: 'Push 5,3,2 → * pops 3,2 → 6 → + pops 5,6 → 11 → Push 4 → - pops 11,4 → 11 − 4 = 7!'
  },
  {
    id: 'mcq-cse-168', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'Which graph representation is more memory-efficient for a SPARSE graph (E << V²)?',
    options: ['Adjacency Matrix O(V²)', 'Adjacency List O(V + E)', 'Incidence Matrix O(V × E)', 'Complete Matrix'],
    ans: 1,
    exp: 'Adjacency List stores only existing edges in O(V + E) space, avoiding the wasted O(V²) zeros of an Adjacency Matrix.'
  },
  {
    id: 'mcq-cse-169', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: 'Which algorithm is used to find Strongly Connected Components (SCCs) in a directed graph in O(V + E) time?',
    options: ['Dijkstra\'s Algorithm', 'Kosaraju\'s or Tarjan\'s Algorithm', 'Prim\'s Algorithm', 'Floyd-Warshall'],
    ans: 1,
    exp: 'Both Kosaraju\'s (2 DFS passes + transposed graph) and Tarjan\'s find all SCCs in linear O(V + E) time.'
  },
  {
    id: 'mcq-cse-170', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'Which classic algorithm constructs optimal prefix-free binary codes for lossless data compression using a Min-Heap?',
    options: ['Dijkstra', 'Huffman Coding', 'Kruskal', 'Binary Search'],
    ans: 1,
    exp: 'Huffman Coding (Greedy) repeatedly merges the two lowest-frequency symbols using a Min-Heap in O(n log n) time.'
  },
  {
    id: 'mcq-cse-171', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: 'What are the two essential properties a problem MUST have to be solved efficiently by Dynamic Programming?',
    options: ['Sorting and Hashing', 'Optimal Substructure and Overlapping Subproblems', 'Greedy Choice and Recursion only', 'No cycles and Positive weights'],
    ans: 1,
    exp: 'DP avoids recomputing Overlapping Subproblems (memoization/tabulation) while building from Optimal Substructure.'
  },
  {
    id: 'mcq-cse-172', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: 'What is the time complexity of finding the Longest Common Subsequence (LCS) of two strings of lengths m and n using DP?',
    options: ['O(m + n)', 'O(m × n)', 'O(2^(m+n))', 'O(m log n)'],
    ans: 1,
    exp: 'Filling the (m+1) × (n+1) DP table takes O(m × n) time.'
  },
  {
    id: 'mcq-cse-173', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'What is the time complexity of Binary Search using the Master Theorem T(n) = T(n/2) + O(1)?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    ans: 1,
    exp: 'a=1, b=2, d=0 → log₂(1) = 0 = d → Case 2 gives Θ(n⁰ log n) = Θ(log n).'
  },
  {
    id: 'mcq-cse-174', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'In a Full Binary Tree (every node has 0 or 2 children) with I internal nodes, how many Leaf nodes L exist?',
    options: ['L = I', 'L = I + 1', 'L = 2I', 'L = I − 1'],
    ans: 1,
    exp: 'Fundamental tree identity: In any non-empty binary tree, Leaves (degree 0) = Nodes with 2 children + 1!'
  },
  {
    id: 'mcq-cse-175', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: 'Which data structure allows range sum queries AND point updates on an array in O(log n) time?',
    options: ['Prefix Sum Array', 'Segment Tree / Fenwick Tree (BIT)', 'Linked List', 'Hash Table'],
    ans: 1,
    exp: 'Prefix sum has O(n) updates; Segment Tree & Binary Indexed Tree (Fenwick) handle both update and range query in O(log n).'
  },
  {
    id: 'mcq-cse-176', subject: 'CSE', topic: 'DSA', exam: 'Both',
    q: 'Which algorithm detects a cycle in a Linked List using O(1) extra space (Slow & Fast pointers)?',
    options: ['Binary Search', 'Floyd\'s Tortoise and Hare Algorithm', 'Merge Sort', 'KMP Algorithm'],
    ans: 1,
    exp: 'Move slow by 1 step and fast by 2 steps; if a cycle exists, they are guaranteed to meet in O(n) time and O(1) space!'
  },

  // ==================== DBMS & SQL ADVANCED (16) ====================
  {
    id: 'mcq-cse-177', subject: 'CSE', topic: 'DBMS', exam: 'Both',
    q: 'Which level of the ANSI-SPARC 3-Schema Architecture describes HOW data is physically stored on disk (blocks, indexes)?',
    options: ['External (View) Level', 'Conceptual (Logical) Level', 'Internal (Physical) Level', 'Application Level'],
    ans: 2,
    exp: 'Internal = Physical storage; Conceptual = Tables/Relationships; External = User-specific Views.'
  },
  {
    id: 'mcq-cse-178', subject: 'CSE', topic: 'DBMS', exam: 'Both',
    q: 'A minimal Super Key (removing any attribute destroys uniqueness) is called a:',
    options: ['Foreign Key', 'Candidate Key', 'Composite Key', 'Secondary Key'],
    ans: 1,
    exp: 'Every Candidate Key is a minimal Super Key. One Candidate Key is chosen as the Primary Key; others become Alternate Keys.'
  },
  {
    id: 'mcq-cse-179', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Both',
    q: 'In SQL, what does the LIKE pattern \'S__%\' match?',
    options: ['Any string starting with S', 'Any string starting with S having AT LEAST 3 characters', 'Exactly 2 characters starting with S', 'Strings ending with S'],
    ans: 1,
    exp: '_ matches exactly 1 character, % matches 0 or more characters → S + 2 chars + 0+ chars = starts with S, length ≥ 3!'
  },
  {
    id: 'mcq-cse-180', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Both',
    q: 'In SQL, what does "SELECT COALESCE(bonus, 0) FROM emp;" do?',
    options: ['Deletes NULL bonuses', 'Returns bonus if non-NULL, otherwise returns 0', 'Multiplies bonus by 0', 'Throws error on NULL'],
    ans: 1,
    exp: 'COALESCE(a, b, ...) returns the FIRST non-NULL argument — essential for safe NULL handling in SQL queries!'
  },
  {
    id: 'mcq-cse-181', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Both',
    q: 'In SQL, what does "NULL = NULL" evaluate to in a WHERE clause?',
    options: ['TRUE', 'FALSE', 'UNKNOWN (neither true nor false — must use IS NULL!)', '0'],
    ans: 2,
    exp: 'SQL uses 3-valued logic (TRUE, FALSE, UNKNOWN). Comparing with = NULL fails — ALWAYS write "WHERE col IS NULL"!'
  },
  {
    id: 'mcq-cse-182', subject: 'CSE', topic: 'DBMS', exam: 'Both',
    q: 'Which Normal Form eliminates Multivalued Dependencies (MVD)?',
    options: ['2NF', '3NF', 'BCNF', '4NF'],
    ans: 3,
    exp: '1NF (atomic) → 2NF (no partial) → 3NF (no transitive) → BCNF (determinant = superkey) → 4NF (no multivalued dependency) → 5NF (join dependency).'
  },
  {
    id: 'mcq-cse-183', subject: 'CSE', topic: 'DBMS', exam: 'Both',
    q: 'What is a Weak Entity in an ER Diagram?',
    options: ['An entity with few rows', 'An entity that has no complete primary key of its own and depends on an Owner (Strong) entity', 'An entity without attributes', 'A deleted table'],
    ans: 1,
    exp: 'Weak entity (double rectangle, e.g., Dependent of an Employee) uses Owner\'s PK + its Partial Key (dashed underline).'
  },
  {
    id: 'mcq-cse-184', subject: 'CSE', topic: 'DBMS', exam: 'Both',
    q: 'In SQL, which command undoes uncommitted DML changes back to the last COMMIT or SAVEPOINT?',
    options: ['REVOKE', 'ROLLBACK', 'TRUNCATE', 'DROP'],
    ans: 1,
    exp: 'TCL commands: COMMIT (make permanent), ROLLBACK (undo uncommitted changes), SAVEPOINT (partial rollback marker).'
  },
  {
    id: 'mcq-cse-185', subject: 'CSE', topic: 'DBMS', exam: 'Both',
    q: 'What is Referential Integrity in a Relational Database?',
    options: ['Primary keys must be integers', 'Every non-NULL Foreign Key value MUST match an existing Primary Key value in the referenced parent table', 'Tables must be sorted alphabetically', 'Columns cannot have NULLs'],
    ans: 1,
    exp: 'Referential Integrity prevents "orphan" child records pointing to non-existent parent rows (enforced via FOREIGN KEY constraints).'
  },
  {
    id: 'mcq-cse-186', subject: 'CSE', topic: 'DBMS', exam: 'KUET',
    q: 'Why does a B+ Tree outperform a B-Tree for database range queries (e.g. WHERE salary BETWEEN 30000 AND 60000)?',
    options: ['B+ Tree has no root node', 'In a B+ Tree, all data pointers reside in leaf nodes linked together as a sequential linked list', 'B+ Tree uses hashing', 'B-Tree cannot store numbers'],
    ans: 1,
    exp: 'B+ Tree internal nodes hold only keys (higher branching factor = shallower tree) and linked leaves make sequential range scans blazing fast!'
  },
  {
    id: 'mcq-cse-187', subject: 'CSE', topic: 'DBMS', exam: 'Both',
    q: 'Which concurrency anomaly occurs when re-running the same range query inside a transaction suddenly returns NEW rows inserted by another committed transaction?',
    options: ['Dirty Read', 'Non-Repeatable Read', 'Phantom Read', 'Deadlock'],
    ans: 2,
    exp: 'Phantom Read = new "ghost/phantom" rows appear or vanish in a range query between two reads in the same transaction.'
  },
  {
    id: 'mcq-cse-188', subject: 'CSE', topic: 'DBMS', exam: 'Both',
    q: 'What does Strict 2-Phase Locking (Strict 2PL) guarantee in addition to Conflict Serializability?',
    options: ['Zero deadlocks', 'Prevents Cascading Rollbacks (holds all exclusive write locks until COMMIT/ABORT)', 'O(1) query speed', 'Automatic sharding'],
    ans: 1,
    exp: 'Holding all Exclusive (X) locks until transaction commit guarantees no other transaction reads uncommitted data → no cascading rollbacks!'
  },
  {
    id: 'mcq-cse-189', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Both',
    q: 'If Table A has 4 rows and Table B has 5 rows, how many rows does "SELECT * FROM A CROSS JOIN B;" return?',
    options: ['9', '20', '4', '5'],
    ans: 1,
    exp: 'CROSS JOIN computes the Cartesian product: 4 × 5 = 20 rows.'
  },
  {
    id: 'mcq-cse-190', subject: 'CSE', topic: 'DBMS', exam: 'Both',
    q: 'Which SQL command category do GRANT and REVOKE belong to?',
    options: ['DDL', 'DML', 'DCL (Data Control Language)', 'TCL'],
    ans: 2,
    exp: 'DCL controls user privileges and permissions on database objects (GRANT SELECT ON emp TO user1).'
  },
  {
    id: 'mcq-cse-191', subject: 'CSE', topic: 'DBMS', exam: 'Both',
    q: 'How does Write-Ahead Logging (WAL) guarantee the "Durability" and "Atomicity" of database transactions?',
    options: ['By disabling indexes', 'By writing transaction log records to persistent disk BEFORE modifying the actual database pages', 'By storing everything in RAM only', 'By compressing SQL syntax'],
    ans: 1,
    exp: 'If power fails mid-transaction, WAL lets the DB engine REDO committed transactions and UNDO incomplete ones on restart.'
  },
  {
    id: 'mcq-cse-192', subject: 'CSE', topic: 'DBMS', exam: 'Both',
    q: 'What is a Surrogate Key in database design?',
    options: ['A foreign key', 'An artificial system-generated key (like auto-increment ID or UUID) with no business meaning', 'A composite key of 3 columns', 'A deleted key'],
    ans: 1,
    exp: 'Surrogate keys (e.g., emp_id SERIAL/UUID) stay stable even if natural attributes like email or phone change.'
  },

  // ==================== NETWORKS & SECURITY ADVANCED (14) ====================
  {
    id: 'mcq-cse-193', subject: 'CSE', topic: 'Computer Networks', exam: 'Both',
    q: 'What is the maximum hop count allowed by RIP (Routing Information Protocol) before a destination is considered unreachable?',
    options: ['8', '15 (16 = infinity/unreachable)', '64', '255'],
    ans: 1,
    exp: 'RIP uses hop count as metric with max valid hops = 15 (16 means unreachable), limiting RIP to small networks.'
  },
  {
    id: 'mcq-cse-194', subject: 'CSE', topic: 'Computer Networks', exam: 'Both',
    q: 'What is the main purpose of a VLAN (Virtual LAN) configured on a Layer 2 Switch?',
    options: ['To increase cable length', 'To logically segment a physical switch into multiple separate Broadcast Domains for security & performance', 'To replace IP addresses', 'To encrypt HTTPS'],
    ans: 1,
    exp: 'VLANs (IEEE 802.1Q) isolate broadcast traffic and separate departments (e.g., HR vs IT vs Guest Wi-Fi) on the same switches.'
  },
  {
    id: 'mcq-cse-195', subject: 'CSE', topic: 'Computer Networks', exam: 'Both',
    q: 'What is the size of a MAC (Media Access Control) physical hardware address?',
    options: ['32 bits (4 bytes)', '48 bits (6 bytes, 12 hex digits)', '64 bits', '128 bits'],
    ans: 1,
    exp: 'MAC addresses are 48 bits (e.g. AA:BB:CC:11:22:33) burned into NICs at Layer 2.'
  },
  {
    id: 'mcq-cse-196', subject: 'CSE', topic: 'Computer Networks', exam: 'Both',
    q: 'Which field in an IPv4 packet header prevents packets from looping forever on the Internet?',
    options: ['Checksum', 'TTL (Time To Live)', 'Protocol', 'Fragment Offset'],
    ans: 1,
    exp: 'Each router decrements TTL by 1; when TTL hits 0, the router drops the packet and sends an ICMP Time Exceeded message (used by traceroute!).'
  },
  {
    id: 'mcq-cse-197', subject: 'CSE', topic: 'Computer Networks', exam: 'Both',
    q: 'What is the Subnet Mask for a /29 IPv4 prefix, and how many usable hosts does it provide?',
    options: ['255.255.255.240 (14 hosts)', '255.255.255.248 (6 hosts)', '255.255.255.252 (2 hosts)', '255.255.255.224 (30 hosts)'],
    ans: 1,
    exp: '/29 → 5 ones in last octet (11111000 = 248), host bits h = 3 → 2³ − 2 = 6 usable hosts.'
  },
  {
    id: 'mcq-cse-198', subject: 'CSE', topic: 'Computer Networks', exam: 'KUET',
    q: 'Which error-detection technique divides the data frame by a generator polynomial (XOR modulo-2) and appends the remainder?',
    options: ['Parity bit', 'CRC (Cyclic Redundancy Check)', 'Checksum', 'Hamming distance'],
    ans: 1,
    exp: 'CRC (used in Ethernet & Wi-Fi frames) detects burst errors reliably using polynomial division.'
  },
  {
    id: 'mcq-cse-199', subject: 'CSE', topic: 'Computer Networks', exam: 'Both',
    q: 'Which email protocol leaves messages synchronized on the mail server across multiple devices (unlike POP3 which typically downloads & deletes)?',
    options: ['SMTP (Port 25)', 'IMAP (Port 143 / 993)', 'FTP (Port 21)', 'SNMP (Port 161)'],
    ans: 1,
    exp: 'SMTP sends mail; POP3 downloads mail to 1 device; IMAP syncs folders/read-status across phone, laptop & webmail.'
  },
  {
    id: 'mcq-cse-200', subject: 'CSE', topic: 'Computer Networks', exam: 'Both',
    q: 'Which protocol prevents Layer 2 switching loops (broadcast storms) when redundant links exist between switches?',
    options: ['ARP', 'STP (Spanning Tree Protocol — IEEE 802.1D)', 'DNS', 'DHCP'],
    ans: 1,
    exp: 'STP automatically elects a Root Bridge and blocks redundant loop ports until an active link fails.'
  },
  {
    id: 'mcq-cse-201', subject: 'CSE', topic: 'Computer Networks', exam: 'Both',
    q: 'In TCP, what happens during the "Slow Start" phase of Congestion Control?',
    options: ['cwnd increases linearly (+1 MSS/RTT)', 'cwnd grows EXPONENTIALLY (doubles every RTT) until reaching ssthresh', 'cwnd drops to 0', 'Packets are sent without ACKs'],
    ans: 1,
    exp: 'Despite its name, Slow Start doubles cwnd every RTT (1→2→4→8...) until ssthresh, then switches to linear Congestion Avoidance!'
  },
  {
    id: 'mcq-cse-202', subject: 'CSE', topic: 'Cyber Security', exam: 'Both',
    q: 'What is the key difference between IDS (Intrusion Detection System) and IPS (Intrusion Prevention System)?',
    options: ['No difference', 'IDS monitors and ALERTS passively; IPS sits inline and actively BLOCKS/drops malicious traffic', 'IDS encrypts emails', 'IPS only scans USB drives'],
    ans: 1,
    exp: 'IDS = alarm camera (detects & alerts); IPS = security guard inline (detects & actively blocks attacks in real time).'
  },
  {
    id: 'mcq-cse-203', subject: 'CSE', topic: 'Cyber Security', exam: 'Both',
    q: 'In Cryptography, why is a Cryptographic Hash (like SHA-256) called a "One-Way Function"?',
    options: ['It only works on 1-byte inputs', 'It is computationally infeasible to reverse the hash digest back to the original input message', 'It uses asymmetric keys', 'It compresses files like ZIP'],
    ans: 1,
    exp: 'Hashes (SHA-256) are one-way (pre-image resistant) and collision-resistant — used for data integrity & digital signatures.'
  },
  {
    id: 'mcq-cse-204', subject: 'CSE', topic: 'Cyber Security', exam: 'Both',
    q: 'What is a Zero-Day Vulnerability?',
    options: ['A bug fixed on day 0', 'A newly discovered software security flaw unknown to the vendor with NO official patch available yet', 'An expired SSL certificate', 'A weak password'],
    ans: 1,
    exp: 'Attackers exploit Zero-Day flaws before the vendor has "0 days" to create and release a security patch.'
  },
  {
    id: 'mcq-cse-205', subject: 'CSE', topic: 'Cyber Security', exam: 'Both',
    q: 'What does setting the "HttpOnly" flag on an authentication cookie prevent?',
    options: ['Sending the cookie over HTTPS', 'JavaScript (document.cookie) from reading the cookie — protecting session tokens during an XSS attack', 'Browser caching', 'SQL Injection'],
    ans: 1,
    exp: 'HttpOnly blocks client-side JS access to session cookies, while Secure forces HTTPS-only transmission and SameSite defends against CSRF.'
  },
  {
    id: 'mcq-cse-206', subject: 'CSE', topic: 'Cyber Security', exam: 'Both',
    q: 'Which security principle states that a user or service should be granted ONLY the minimum permissions strictly required for their job?',
    options: ['Security through Obscurity', 'Principle of Least Privilege', 'Defense in Depth', 'Single Sign-On'],
    ans: 1,
    exp: 'Principle of Least Privilege limits blast radius if an account or microservice is compromised.'
  },

  // ==================== OS, DLD, COA, SE, WEB, THEORY (22) ====================
  {
    id: 'mcq-cse-207', subject: 'CSE', topic: 'Operating Systems', exam: 'Both',
    q: 'What is the difference between a Binary Semaphore and a Mutex?',
    options: ['No difference at all', 'A Mutex has strict ownership (only the thread that locked it can unlock it); a Semaphore can be signaled by any thread', 'Semaphores cannot synchronize processes', 'Mutexes allow 10 threads at once'],
    ans: 1,
    exp: 'Mutex = locking key owned by 1 thread; Semaphore = signaling counter (producer signals consumer).'
  },
  {
    id: 'mcq-cse-208', subject: 'CSE', topic: 'Operating Systems', exam: 'KUET',
    q: 'In Demand Paging, when a process accesses a page whose valid-invalid bit in the Page Table is set to "Invalid" (not in RAM), what happens?',
    options: ['Segmentation fault immediately', 'A Page Fault trap occurs and the OS loads the missing page from disk into a free RAM frame', 'CPU shuts down', 'Cache flush'],
    ans: 1,
    exp: 'Page Fault traps to OS → OS checks validity → fetches page from swap/disk into RAM → updates page table → restarts the instruction.'
  },
  {
    id: 'mcq-cse-209', subject: 'CSE', topic: 'Operating Systems', exam: 'Both',
    q: 'In Unix/Linux file systems, what metadata structure stores a file\'s permissions, owner, size, timestamps, and pointers to disk blocks (but NOT the filename)?',
    options: ['Superblock', 'Inode (Index Node)', 'Boot sector', 'Swap space'],
    ans: 1,
    exp: 'Directory entries map Filename → Inode Number; the Inode stores all file metadata and data block pointers.'
  },
  {
    id: 'mcq-cse-210', subject: 'CSE', topic: 'Operating Systems', exam: 'Both',
    q: 'Which memory allocation strategy searches the ENTIRE free list and picks the SMALLEST free hole big enough for the process?',
    options: ['First Fit', 'Best Fit', 'Worst Fit', 'Next Fit'],
    ans: 1,
    exp: 'Best Fit minimizes leftover space in the chosen partition (though it tends to create many tiny unusable holes).'
  },
  {
    id: 'mcq-cse-211', subject: 'CSE', topic: 'Operating Systems', exam: 'Both',
    q: 'What does the Linux command "grep -i error app.log" do?',
    options: ['Deletes lines with error', 'Searches app.log for "error" case-insensitively', 'Counts total lines', 'Compresses app.log'],
    ans: 1,
    exp: 'grep searches patterns in files; -i makes the search case-insensitive (matches Error, ERROR, error).'
  },
  {
    id: 'mcq-cse-212', subject: 'CSE', topic: 'Operating Systems', exam: 'Both',
    q: 'Which scheduling algorithm gives the BEST average response time for interactive time-sharing systems?',
    options: ['FCFS', 'Non-preemptive SJF', 'Round Robin (RR)', 'Batch processing'],
    ans: 2,
    exp: 'Round Robin gives every ready process a fair time quantum quickly, ensuring responsive interactive UX.'
  },
  {
    id: 'mcq-cse-213', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: 'How many Flip-Flops are required to build a MOD-16 binary counter (counts 0 to 15)?',
    options: ['2', '3', '4', '16'],
    ans: 2,
    exp: 'n flip-flops produce 2ⁿ states (MOD-2ⁿ). For MOD-16: 2⁴ = 16 → 4 flip-flops.'
  },
  {
    id: 'mcq-cse-214', subject: 'CSE', topic: 'DLD', exam: 'Both',
    q: 'What is the Hexadecimal equivalent of the Binary number 11011010₂?',
    options: ['CA₁₆', 'DA₁₆', 'DB₁₆', 'EA₁₆'],
    ans: 1,
    exp: 'Split into 4-bit nibbles: 1101 = 13 = D; 1010 = 10 = A → DA₁₆!'
  },
  {
    id: 'mcq-cse-215', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: 'By De Morgan\'s Theorem, the Boolean expression (A + B + C)\' equals:',
    options: ['A\' + B\' + C\'', 'A\' · B\' · C\'', 'A · B · C', '(A · B)\' + C\''],
    ans: 1,
    exp: 'Break the bar, change the operator: (A + B + C)\' = A\' · B\' · C\'.'
  },
  {
    id: 'mcq-cse-216', subject: 'CSE', topic: 'COA', exam: 'Both',
    q: 'What does DMA (Direct Memory Access) allow an I/O device (like Disk/NIC) to do?',
    options: ['Execute user programs', 'Transfer blocks of data directly between I/O and RAM without continuous CPU intervention', 'Double CPU clock speed', 'Replace L1 cache'],
    ans: 1,
    exp: 'DMA controller handles bulk RAM↔I/O transfers directly and interrupts the CPU only once when finished — huge CPU time savings!'
  },
  {
    id: 'mcq-cse-217', subject: 'CSE', topic: 'COA', exam: 'KUET',
    q: 'In Intel 8086, if Code Segment CS = 3000H and Instruction Pointer IP = 0250H, what is the 20-bit Physical Address?',
    options: ['30250H', '3250H', '30025H', '05500H'],
    ans: 0,
    exp: 'Physical Address = (CS × 10H) + IP = 30000H + 0250H = 30250H!'
  },
  {
    id: 'mcq-cse-218', subject: 'CSE', topic: 'COA', exam: 'Both',
    q: 'Which memory technology is used for CPU Cache (fast, no refresh needed, expensive) vs Main RAM (denser, requires periodic refresh)?',
    options: ['Cache = DRAM, RAM = SRAM', 'Cache = SRAM, RAM = DRAM', 'Both use Flash', 'Cache = ROM, RAM = EEPROM'],
    ans: 1,
    exp: 'SRAM (6 transistors/bit, flip-flop based) = ultra-fast Cache; DRAM (1 transistor + 1 capacitor, needs refresh) = high-density Main RAM.'
  },
  {
    id: 'mcq-cse-219', subject: 'CSE', topic: 'Software Engg', exam: 'Both',
    q: 'In Black-Box Testing, dividing input domain (e.g. age 18–60) into valid/invalid classes and testing edges (17, 18, 60, 61) combines:',
    options: ['Unit & Smoke Testing', 'Equivalence Partitioning & Boundary Value Analysis (BVA)', 'Statement & Branch Coverage', 'Stress & Load Testing'],
    ans: 1,
    exp: 'Most off-by-one bugs hide at boundaries (min−1, min, max, max+1), making BVA + Equivalence Partitioning top Black-Box techniques.'
  },
  {
    id: 'mcq-cse-220', subject: 'CSE', topic: 'Software Engg', exam: 'Both',
    q: 'In Agile Scrum, who is responsible for prioritizing the Product Backlog and maximizing business value?',
    options: ['Scrum Master', 'Product Owner', 'QA Tester', 'Database Admin'],
    ans: 1,
    exp: 'Product Owner owns the backlog/priorities ("what to build"); Scrum Master removes impediments & facilitates Scrum ("process").'
  },
  {
    id: 'mcq-cse-221', subject: 'CSE', topic: 'Software Engg', exam: 'Both',
    q: 'Which UML diagram specifically shows the chronological order of messages exchanged between objects over time?',
    options: ['Class Diagram', 'Sequence Diagram', 'Use Case Diagram', 'Deployment Diagram'],
    ans: 1,
    exp: 'Sequence Diagram shows lifelines (vertical dashed lines) and time-ordered message arrows between actors & objects.'
  },
  {
    id: 'mcq-cse-222', subject: 'CSE', topic: 'Web & Cloud', exam: 'Both',
    q: 'In JavaScript, which queue has HIGHER priority in the Event Loop: Microtask Queue (Promises/.then) or Macrotask Queue (setTimeout)?',
    options: ['Macrotask Queue (setTimeout)', 'Microtask Queue (Promises) — drains completely BEFORE the next Macrotask', 'Random order', 'Same priority'],
    ans: 1,
    exp: 'After the Call Stack clears, the Event Loop drains ALL Microtasks (Promise callbacks) before running the next Macrotask (setTimeout)!'
  },
  {
    id: 'mcq-cse-223', subject: 'CSE', topic: 'Web & Cloud', exam: 'Both',
    q: 'What are the 3 dot-separated parts of a JWT (JSON Web Token)?',
    options: ['User.Password.Salt', 'Header.Payload.Signature', 'Protocol.Host.Path', 'Key.IV.Ciphertext'],
    ans: 1,
    exp: 'JWT = Base64Url(Header).Base64Url(Payload).Signature — note that Payload is Base64 encoded (readable!), so NEVER put plaintext passwords inside JWT!'
  },
  {
    id: 'mcq-cse-224', subject: 'CSE', topic: 'Web & Cloud', exam: 'Both',
    q: 'What does CORS (Cross-Origin Resource Sharing) control in web browsers?',
    options: ['CSS styling', 'Whether a web page from one origin (domain/port) is permitted to call APIs on a different origin', 'SQL query timeouts', 'DNS caching'],
    ans: 1,
    exp: 'Browsers enforce Same-Origin Policy by default; servers send Access-Control-Allow-Origin headers to allow trusted cross-origin API calls.'
  },
  {
    id: 'mcq-cse-225', subject: 'CSE', topic: 'Discrete Math', exam: 'KUET',
    q: 'How many subsets (Power Set size) does a finite set with n = 5 elements have?',
    options: ['10', '25', '32 (2⁵)', '120'],
    ans: 2,
    exp: 'Power set |P(S)| = 2ⁿ → 2⁵ = 32 subsets (including empty set ∅ and S itself).'
  },
  {
    id: 'mcq-cse-226', subject: 'CSE', topic: 'Discrete Math', exam: 'KUET',
    q: 'A relation R on set A that is Reflexive, Symmetric, and Transitive is called an:',
    options: ['Partial Order', 'Equivalence Relation', 'Bijection', 'Irreflexive Relation'],
    ans: 1,
    exp: 'Equivalence Relation = Reflexive + Symmetric + Transitive (partitions A into equivalence classes). Partial Order uses Antisymmetric instead.'
  },
  {
    id: 'mcq-cse-227', subject: 'CSE', topic: 'TOC', exam: 'KUET',
    q: 'Which of the following languages is NOT Regular (cannot be recognized by any DFA/NFA)?',
    options: ['Strings over {0,1} ending in 01', 'Strings with an even number of 1s', 'L = { 0ⁿ1ⁿ | n ≥ 0 } (requires counting arbitrary n)', 'Strings containing "101"'],
    ans: 2,
    exp: 'Finite Automata have finite memory and cannot count arbitrary n for 0ⁿ1ⁿ (requires a Stack → Context-Free Language / PDA!).'
  },
  {
    id: 'mcq-cse-228', subject: 'CSE', topic: 'Compiler', exam: 'KUET',
    q: 'What is the main difference between a Compiler and an Interpreter?',
    options: ['Interpreters produce .exe files', 'A Compiler translates the entire program into machine code before execution (faster runtime); an Interpreter executes line-by-line (easier debugging)', 'Compilers only work for Python', 'No difference'],
    ans: 1,
    exp: 'C/C++ are compiled; Python/JS are interpreted/JIT-compiled; Java compiles to bytecode then JVM interprets/JIT-compiles it.'
  }
);

// ==================== +15 EXTRA CSE WRITTEN MODEL Q&As (Total Written: 65) ====================
WRITTEN_QA_BANK.push(
  {
    id: 'wr-cse-34', subject: 'CSE', badge: 'C Handwritten Code', exam: 'Both',
    q: 'Write a C program to count the frequency of each lowercase letter (a–z) in a given string in O(n) time.',
    ans: `#include <stdio.h>

int main() {
    char s[200];
    int freq[26] = {0};
    fgets(s, sizeof(s), stdin);

    for (int i = 0; s[i] != '\\0'; i++) {
        if (s[i] >= 'a' && s[i] <= 'z') {
            freq[s[i] - 'a']++;
        }
    }
    for (int i = 0; i < 26; i++) {
        if (freq[i] > 0) printf("%c : %d\\n", 'a' + i, freq[i]);
    }
    return 0;
}
/* Time Complexity: O(n), Space: O(1) (fixed 26-int array). */`
  },
  {
    id: 'wr-cse-35', subject: 'CSE', badge: 'DSA Binary Search Code', exam: 'Both',
    q: 'Write an Iterative Binary Search function in C/C++ that avoids integer overflow on mid calculation and state its complexity.',
    ans: `int binarySearch(int arr[], int n, int target) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2; // Prevents (low+high) overflow!
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1; // Not found
}
/* Precondition: Array must be sorted.
   Complexity: Time O(log n), Space O(1). */`
  },
  {
    id: 'wr-cse-36', subject: 'CSE', badge: 'DSA Dynamic Programming', exam: 'KUET',
    q: 'Compare Naive Recursive Fibonacci O(2ⁿ) vs Dynamic Programming Bottom-Up O(n) with O(1) space in C.',
    ans: `// O(n) Time, O(1) Space Bottom-Up DP (Exam Best Practice!)
long long fibDP(int n) {
    if (n <= 1) return n;
    long long prev2 = 0, prev1 = 1, curr = 0;
    for (int i = 2; i <= n; i++) {
        curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return curr;
}
/* Why DP wins: Naive recursion recalculates fib(3), fib(2) exponentially many times → O(2^n).
   DP computes each state once → O(n) time & O(1) space! */`
  },
  {
    id: 'wr-cse-37', subject: 'CSE', badge: 'SQL Window & CASE WHEN', exam: 'Both',
    q: 'Given Employee(emp_id, name, dept, salary), write SQL to:\n(a) Find top 2 highest-paid employees in EACH department\n(b) Categorize salaries as High (>=80k), Medium (40k–79k), Low (<40k) using CASE WHEN.',
    ans: `-- (a) Top 2 highest-paid employees per department (Window Function)
WITH RankedEmp AS (
    SELECT name, dept, salary,
           DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rnk
    FROM Employee
)
SELECT dept, name, salary
FROM RankedEmp
WHERE rnk <= 2;

-- (b) Salary Band Classification
SELECT name, salary,
       CASE
           WHEN salary >= 80000 THEN 'High'
           WHEN salary >= 40000 THEN 'Medium'
           ELSE 'Low'
       END AS salary_band
FROM Employee;`
  },
  {
    id: 'wr-cse-38', subject: 'CSE', badge: 'DBMS Relational Algebra', exam: 'KUET',
    q: 'Given Student(sid, name, dept, cgpa) and Enrolled(sid, cid). Write Relational Algebra expressions for:\n(a) Names of CSE students with CGPA > 3.50\n(b) Names of students enrolled in course "CSE-3101".',
    ans: `(a) Names of CSE students with CGPA > 3.50:
    π_{name} ( σ_{dept = 'CSE' ∧ cgpa > 3.50} (Student) )

(b) Names of students enrolled in "CSE-3101":
    π_{name} ( Student ⋈ σ_{cid = 'CSE-3101'} (Enrolled) )

Symbols Quick Legend:
• σ (Sigma) = Selection (row filter)
• π (Pi)    = Projection (column filter)
• ⋈         = Natural Join (on common key sid)`
  },
  {
    id: 'wr-cse-39', subject: 'CSE', badge: 'Networking Route Summarization', exam: 'Both',
    q: 'Summarize (Supernet) the following 4 contiguous networks into a single CIDR block:\n192.168.16.0/24, 192.168.17.0/24, 192.168.18.0/24, 192.168.19.0/24',
    ans: `Convert the 3rd octet of each network to binary:
• 16 = 000100 00
• 17 = 000100 01
• 18 = 000100 10
• 19 = 000100 11

Common matching prefix bits:
• First 2 octets = 16 bits
• 3rd octet matching left bits = 6 bits (000100)
• Total prefix = 16 + 6 = /22

Summary Route (Supernet): 192.168.16.0/22
Subnet Mask: 255.255.252.0 (Covers 4 × 256 = 1,024 IPs cleanly!).`
  },
  {
    id: 'wr-cse-40', subject: 'CSE', badge: 'OS Disk Scheduling Math', exam: 'KUET',
    q: 'Disk queue requests: 98, 183, 37, 122, 14, 124, 65, 67. Initial head at 53 (cylinders 0–199). Compute total head movement for FCFS and SSTF.',
    ans: `1. FCFS (In arrival order: 53→98→183→37→122→14→124→65→67):
   |98-53| + |183-98| + |37-183| + |122-37| + |14-122| + |124-14| + |65-124| + |67-65|
   = 45 + 85 + 146 + 85 + 108 + 110 + 59 + 2 = 640 cylinders.

2. SSTF (Always pick closest unvisited request):
   Order: 53 → 65 (12) → 67 (2) → 37 (30) → 14 (23) → 98 (84) → 122 (24) → 124 (2) → 183 (59)
   Total = 12 + 2 + 30 + 23 + 84 + 24 + 2 + 59 = 236 cylinders!

Result: SSTF reduces seek movement by >63% compared to FCFS.`
  },
  {
    id: 'wr-cse-41', subject: 'CSE', badge: 'DLD Universal NAND Gate', exam: 'KUET',
    q: 'Show how to implement NOT, AND, and OR gates using ONLY 2-input NAND gates.',
    ans: `1. NOT Gate (1 NAND gate):
   Tie both inputs together: NAND(A, A) = (A · A)' = A'

2. AND Gate (2 NAND gates):
   Invert output of a NAND gate:
   Stage 1: X = NAND(A, B) = (AB)'
   Stage 2: NAND(X, X) = ((AB)')' = A · B

3. OR Gate (3 NAND gates — using De Morgan's Law A+B = (A' · B')'):
   Gate 1: A' = NAND(A, A)
   Gate 2: B' = NAND(B, B)
   Gate 3: NAND(A', B') = (A' · B')' = A + B`
  },
  {
    id: 'wr-cse-42', subject: 'CSE', badge: 'Security SQLi Code Fix', exam: 'Both',
    q: 'Show an example of a SQL Injection vulnerable login query and rewrite it securely using Parameterized Queries (Prepared Statements).',
    ans: `-- VULNERABLE CODE (String Concatenation — NEVER DO THIS!):
String sql = "SELECT * FROM users WHERE username = '" + user + "' AND pass = '" + pass + "'";
// Attack input: user = "admin' --"
// Resulting query: SELECT * FROM users WHERE username = 'admin' --' AND pass = '...'
// Comment (--) bypasses password check completely!

-- SECURE CODE (Prepared Statement + bcrypt verification):
PreparedStatement ps = conn.prepareStatement(
    "SELECT id, password_hash, role FROM users WHERE username = ?"
);
ps.setString(1, user); // Bound strictly as DATA, never executable SQL!
ResultSet rs = ps.executeQuery();
// Then verify password using BCrypt.checkpw(pass, rs.getString("password_hash"));`
  },
  {
    id: 'wr-cse-43', subject: 'CSE', badge: 'REST API Design Blueprint', exam: 'Both',
    q: 'Design clean RESTful API endpoints (HTTP Method, URL, Status Codes) for a Petrobangla Customer Gas Bill Management module.',
    ans: `Method | Endpoint                        | Action                    | Status Codes
-------|---------------------------------|---------------------------|--------------
GET    | /api/v1/customers/{id}/bills    | List all bills of user    | 200 OK, 404
GET    | /api/v1/bills/{billId}          | Get single bill details   | 200 OK, 404
POST   | /api/v1/bills                   | Generate new monthly bill | 201 Created, 400
PATCH  | /api/v1/bills/{billId}          | Update meter reading/note | 200 OK, 400
POST   | /api/v1/bills/{billId}/payments | Record bill payment       | 201 Created, 409
DELETE | /api/v1/bills/{billId}          | Cancel draft bill (Admin) | 204 No Content, 403

Security: Require HTTPS + Authorization: Bearer <JWT> + Role check (401/403).`
  },
  {
    id: 'wr-cse-44', subject: 'CSE', badge: 'TOC DFA Construction', exam: 'KUET',
    q: 'Design a Deterministic Finite Automaton (DFA) over Σ = {0, 1} that accepts all binary strings ENDING WITH "01".',
    ans: `States:
• q0 (Start): Initial state / last seen symbol was 1 (or empty).
• q1: Last seen symbol was 0.
• q2 (Accept / Final): Last two symbols were "01"!

Transition Table:
State | Input 0 | Input 1
------|---------|--------
→ q0  |   q1    |   q0
  q1  |   q1    |   q2
* q2  |   q1    |   q0

Quick Test:
• "101" → q0 --1--> q0 --0--> q1 --1--> q2 (ACCEPTED ✓)
• "100" → q0 --1--> q0 --0--> q1 --0--> q1 (REJECTED ✓)`
  },
  {
    id: 'wr-cse-45', subject: 'CSE', badge: 'COA 8086 Addressing Math', exam: 'KUET',
    q: 'Explain 8086 Memory Segmentation and calculate the 20-bit Physical Address for: (a) CS=4000H, IP=1234H; (b) SS=2500H, SP=00F0H.',
    ans: `Why 8086 uses Segmentation:
8086 has 16-bit internal registers (max 64 KB) but a 20-bit address bus (1 MB RAM). Segmentation combines a 16-bit Segment Register (shifted left by 4 bits = ×10H) + 16-bit Offset to address full 1 MB!

Formula: Physical Address = (Segment × 10H) + Offset

(a) CS = 4000H, IP = 1234H:
    40000H + 1234H = 41234H

(b) SS = 2500H, SP = 00F0H:
    25000H + 00F0H = 250F0H`
  },
  {
    id: 'wr-cse-46', subject: 'CSE', badge: 'OS Deadlock & RAG', exam: 'Both',
    q: 'List the 4 Coffman conditions for Deadlock and explain how an OS prevents Deadlock by breaking Circular Wait.',
    ans: `4 Necessary Coffman Conditions (ALL 4 must hold simultaneously):
1. Mutual Exclusion: At least one resource is non-shareable (e.g., printer, mutex).
2. Hold and Wait: A process holds ≥1 resource while waiting for additional resources.
3. No Preemption: Resources cannot be forcibly taken away; must be released voluntarily.
4. Circular Wait: A closed cycle P1 → P2 → ... → Pn → P1 exists where each waits for the next.

Breaking Circular Wait (Most Practical Prevention):
• Assign a strict global numeric order to all resource types: F(R1) < F(R2) < ... < F(Rn).
• Require every process to request resources ONLY in strictly increasing order of ID.
• Proof: A cycle would require F(R1) < F(R2) < ... < F(R1), which is mathematically impossible → Zero Deadlock!`
  },
  {
    id: 'wr-cse-47', subject: 'CSE', badge: 'Software Engg (Scrum)', exam: 'Both',
    q: 'Explain the 3 Roles, 3 Artifacts, and 4 Ceremonies of Agile Scrum in concise bullet points.',
    ans: `3 Scrum Roles:
• Product Owner: Owns Product Backlog, defines priorities & user value.
• Scrum Master: Facilitates Scrum, removes blockers, coaches team.
• Development Team: Cross-functional self-organizing builders (devs + QA).

3 Scrum Artifacts:
• Product Backlog (master feature list)
• Sprint Backlog (tasks committed for current 2-week Sprint)
• Potentially Shippable Increment (working tested software)

4 Scrum Ceremonies:
1. Sprint Planning (pick tasks for Sprint)
2. Daily Stand-up (15-min sync: Yesterday, Today, Blockers)
3. Sprint Review (demo working software to stakeholders)
4. Sprint Retrospective (reflect on process improvements for next sprint)`
  },
  {
    id: 'wr-cse-48', subject: 'CSE', badge: 'DSA Merge Sort Trace', exam: 'KUET',
    q: 'Trace Merge Sort step-by-step on [38, 27, 43, 3, 9, 82, 10] and explain why it is preferred for sorting Linked Lists.',
    ans: `Divide Phase:
[38, 27, 43, 3, 9, 82, 10]
→ [38, 27, 43, 3]  |  [9, 82, 10]
→ [38, 27] [43, 3]  |  [9, 82] [10]
→ [38] [27] [43] [3]  |  [9] [82] [10]

Conquer (Merge) Phase:
→ [27, 38] [3, 43]  |  [9, 82] [10]
→ [3, 27, 38, 43]  |  [9, 10, 82]
→ [3, 9, 10, 27, 38, 43, 82]

Why Merge Sort is best for Linked Lists:
• Needs NO random index access (unlike Quick/Heap sort).
• Merging two sorted linked lists changes pointers in-place with O(1) extra space (excluding recursion stack) and guarantees O(n log n) worst-case + Stability!`
  }
);
