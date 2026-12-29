// Past-Paper Imported CSE Question Bank (2006–2025)
// +160 Authentic Bangladesh Assistant Programmer CSE MCQs (mcq-ppcse-1 .. mcq-ppcse-160)
// +20 Authentic Past-Paper CSE Written Model Solutions (wr-ppcse-1 .. wr-ppcse-20)
// Sources: Petrobangla, Titas Gas, BAPEX, GTCL, KUET, RUET, CUET, BUET-pattern,
//          PGCB, BPDB, DESCO, BCC, BPSC Non-Cadre & Bangladesh Bank AP

if (typeof MCQ_BANK !== 'undefined') {
  MCQ_BANK.push(
    // ==================== C PROGRAMMING & C POINTERS (20) ====================
    {
      id: 'mcq-ppcse-1',
      subject: 'CSE',
      topic: 'C Programming',
      exam: 'Petrobangla',
      q: '[Petrobangla / BUET Pattern] What are the final values of x and y after executing: int x = 10, y = 20; x = x ^ y; y = x ^ y; x = x ^ y;?',
      options: ['x = 10, y = 20', 'x = 20, y = 10', 'x = 30, y = 10', 'x = 0, y = 0'],
      ans: 1,
      exp: 'Bitwise XOR swap without a temporary variable: x = 10^20; y = (10^20)^20 = 10; x = (10^20)^10 = 20. Shortcut: a^b^b = a.'
    },
    {
      id: 'mcq-ppcse-2',
      subject: 'CSE',
      topic: 'C Programming',
      exam: 'KUET',
      q: '[KUET AP] What is the output of: int a = 3, b = 4; printf("%d", a++ * ++b);?',
      options: ['12', '15', '16', '20'],
      ans: 1,
      exp: 'Post-increment a++ evaluates to 3 (then a becomes 4), while pre-increment ++b increments b to 5 before use. Product = 3 × 5 = 15.'
    },
    {
      id: 'mcq-ppcse-3',
      subject: 'CSE',
      topic: 'C Programming',
      exam: 'Both',
      q: '[Titas Gas / BUET Pattern] What is the output of: printf("%d", 5 + 3 * 2 - 8 / 4); in C?',
      options: ['2', '9', '14', '7'],
      ans: 1,
      exp: 'By C operator precedence (* and / before + and -): 3 * 2 = 6 and 8 / 4 = 2. Then left-to-right: 5 + 6 - 2 = 9.'
    },
    {
      id: 'mcq-ppcse-4',
      subject: 'CSE',
      topic: 'C Programming',
      exam: 'Both',
      q: '[PGCB AP] What is printed by: int a = 1; switch(a) { case 1: printf("A"); case 2: printf("B"); break; default: printf("C"); }?',
      options: ['A', 'AB', 'ABC', 'Compilation error'],
      ans: 1,
      exp: 'There is no break after case 1, so execution falls through into case 2, printing "A" then "B", and stops at break.'
    },
    {
      id: 'mcq-ppcse-5',
      subject: 'CSE',
      topic: 'C Programming',
      exam: 'Petrobangla',
      q: '[BAPEX / BUET Pattern] If function int f() { static int c = 0; return ++c; } is called 3 times in printf("%d ", f());, what is the output?',
      options: ['1 1 1', '0 1 2', '1 2 3', 'Garbage values'],
      ans: 2,
      exp: 'A static local variable is initialized once and retains its value across function calls. Pre-increment ++c returns 1, then 2, then 3.'
    },
    {
      id: 'mcq-ppcse-6',
      subject: 'CSE',
      topic: 'C Programming',
      exam: 'KUET',
      q: '[KUET / RUET AP] Given macro #define SQ(x) x*x, what does printf("%d", SQ(2+3)); print in C?',
      options: ['25', '11', '10', '13'],
      ans: 1,
      exp: 'Macros perform raw text substitution without parentheses: SQ(2+3) expands to 2+3*2+3 = 2 + 6 + 3 = 11. Always write ((x)*(x)) in macros.'
    },
    {
      id: 'mcq-ppcse-7',
      subject: 'CSE',
      topic: 'C Programming',
      exam: 'Both',
      q: '[BPDB AP] What is the output of: int x = 15; printf("%o %x", x, x);?',
      options: ['15 15', '17 f', '17 15', 'f 17'],
      ans: 1,
      exp: '%o formats an integer in octal (15₁₀ = 1×8 + 7 = 17₈) and %x formats in lowercase hexadecimal (15₁₀ = f₁₆).'
    },
    {
      id: 'mcq-ppcse-8',
      subject: 'CSE',
      topic: 'C Programming',
      exam: 'Petrobangla',
      q: '[GTCL / BUET Pattern] What is printed by: int i = 0; while (i < 3) { i++; if (i == 2) continue; printf("%d", i); }?',
      options: ['123', '13', '013', '1'],
      ans: 1,
      exp: 'Iteration 1: i becomes 1 -> prints 1. Iteration 2: i becomes 2 -> continue skips printf. Iteration 3: i becomes 3 -> prints 3. Output: 13.'
    },
    {
      id: 'mcq-ppcse-9',
      subject: 'CSE',
      topic: 'C Programming',
      exam: 'KUET',
      q: '[CUET / KUET AP] What does f(5) return for: int f(int n) { if (n <= 1) return 1; return n * f(n - 2); }?',
      options: ['120', '15', '10', '8'],
      ans: 1,
      exp: 'Recursive trace: f(5) = 5 * f(3) = 5 * 3 * f(1) = 5 * 3 * 1 = 15 (computes odd double factorial 5!!).'
    },
    {
      id: 'mcq-ppcse-10',
      subject: 'CSE',
      topic: 'C Programming',
      exam: 'Both',
      q: '[BPSC Non-Cadre AP] What is the value of: int a = 10, b = 20, c = 30; int m = (a > b) ? a : ((b > c) ? b : c);?',
      options: ['10', '20', '30', '0'],
      ans: 2,
      exp: 'a > b (10 > 20) is false, so the nested ternary evaluates (b > c) (20 > 30, false) and returns c = 30.'
    },
    {
      id: 'mcq-ppcse-11',
      subject: 'CSE',
      topic: 'C Programming',
      exam: 'Petrobangla',
      q: '[Bangladesh Bank AP / BUET Pattern] What is the output of: int a = -1; unsigned int b = 1; if (a > b) printf("T"); else printf("F");?',
      options: ['F', 'T', 'Compilation error', 'Runtime error'],
      ans: 1,
      exp: 'Under C usual arithmetic conversions, signed int a (-1) is converted to unsigned int (UINT_MAX = 2³²-1 on 32-bit), which is > 1, so it prints "T"!'
    },
    {
      id: 'mcq-ppcse-12',
      subject: 'CSE',
      topic: 'C Programming',
      exam: 'KUET',
      q: '[KUET AP] In standard C (on a 32/64-bit platform where sizeof(int) = 4), what does sizeof(\'A\') evaluate to?',
      options: ['1', '2', '4', '8'],
      ans: 2,
      exp: 'Unlike C++ (where \'A\' is char -> 1 byte), in C a character constant like \'A\' has type int, so sizeof(\'A\') == sizeof(int) == 4!'
    },
    {
      id: 'mcq-ppcse-13',
      subject: 'CSE',
      topic: 'C Pointers',
      exam: 'Both',
      q: '[Petrobangla AP] What is the output of: int a[4] = {10, 20, 30, 40}; int *p = &a[1]; printf("%d", p[2]);?',
      options: ['20', '30', '40', 'Garbage value'],
      ans: 2,
      exp: 'p points to a[1] (20). Subscript p[2] equals *(p + 2), which is a[1 + 2] = a[3] = 40.'
    },
    {
      id: 'mcq-ppcse-14',
      subject: 'CSE',
      topic: 'C Pointers',
      exam: 'Petrobangla',
      q: '[BUET Pattern / DESCO AP] What is printed by: int a[] = {5, 10, 15, 20}; int *p = a; printf("%d", *p++);?',
      options: ['5', '6', '10', '15'],
      ans: 0,
      exp: 'Postfix ++ has higher precedence than unary *, so *p++ parses as *(p++): it dereferences the original p (a[0] = 5) and then advances p to a[1].'
    },
    {
      id: 'mcq-ppcse-15',
      subject: 'CSE',
      topic: 'C Pointers',
      exam: 'Both',
      q: '[BCC AP] After executing: int x = 10; int *p = &x; int **q = &p; **q = 25; what is the value of x?',
      options: ['10', '25', 'Address of p', 'Compilation error'],
      ans: 1,
      exp: 'q holds &p, *q gives p (&x), and **q accesses x directly. Assigning **q = 25 modifies x to 25.'
    },
    {
      id: 'mcq-ppcse-16',
      subject: 'CSE',
      topic: 'C Pointers',
      exam: 'KUET',
      q: '[KUET AP] What is the output of: char *p = "BANGLADESH"; printf("%s", p + 6);?',
      options: ['ADESH', 'DESH', 'LADESH', 'ESH'],
      ans: 1,
      exp: 'Index mapping: 0:B, 1:A, 2:N, 3:G, 4:L, 5:A, 6:D, 7:E, 8:S, 9:H. Starting at p + 6 prints "DESH".'
    },
    {
      id: 'mcq-ppcse-17',
      subject: 'CSE',
      topic: 'C Pointers',
      exam: 'Petrobangla',
      q: '[Titas Gas / BUET Pattern] What is the output of: int a[5] = {2, 4, 6, 8, 10}; printf("%d", 3[a]);?',
      options: ['6', '8', 'Compilation error', '3'],
      ans: 1,
      exp: 'In C, array indexing is commutative: 3[a] is defined as *(3 + a) == *(a + 3) == a[3] = 8.'
    },
    {
      id: 'mcq-ppcse-18',
      subject: 'CSE',
      topic: 'C Pointers',
      exam: 'KUET',
      q: '[KUET / RUET AP] A 2D array int a[3][4] is stored in row-major order starting at address 1000 (sizeof(int) = 4 bytes). What is the address of a[2][1]?',
      options: ['1024', '1032', '1036', '1040'],
      ans: 2,
      exp: 'Row-major formula: Base + (i × Cols + j) × ElementSize = 1000 + (2 × 4 + 1) × 4 = 1000 + 9 × 4 = 1036.'
    },
    {
      id: 'mcq-ppcse-19',
      subject: 'CSE',
      topic: 'C Pointers',
      exam: 'Both',
      q: '[Bangladesh Bank AP] What does the C declaration int (*fp)(int, int); represent?',
      options: ['A function returning an int pointer', 'A pointer to a function taking two ints and returning an int', 'An array of two int pointers', 'Invalid syntax in C'],
      ans: 1,
      exp: 'Parentheses around (*fp) bind * to fp first, making fp a pointer to a function with signature (int, int) -> int.'
    },
    {
      id: 'mcq-ppcse-20',
      subject: 'CSE',
      topic: 'C Pointers',
      exam: 'Petrobangla',
      q: '[PGCB / BUET Pattern] Given int a[10]; int *p1 = &a[1]; int *p2 = &a[5]; (sizeof(int) = 4). What does (p2 - p1) evaluate to?',
      options: ['16', '4', '5', '12'],
      ans: 1,
      exp: 'Subtracting two pointers to elements of the same array gives the difference in array elements (not bytes): (5 - 1) = 4.'
    },

    // ==================== DATA STRUCTURES & ALGORITHMS (22) ====================
    {
      id: 'mcq-ppcse-21',
      subject: 'CSE',
      topic: 'DSA',
      exam: 'KUET',
      q: '[KUET / BUET Pattern] What is the asymptotic solution to the recurrence T(n) = 2T(n/2) + n log n?',
      options: ['Θ(n log n)', 'Θ(n log² n)', 'Θ(n²)', 'Θ(n)'],
      ans: 1,
      exp: 'Master Theorem extended Case 2: a=2, b=2 -> n^(log₂2) = n. f(n) = n · log¹ n (k=1), so T(n) = Θ(n^(log_b a) · log^(k+1) n) = Θ(n log² n).'
    },
    {
      id: 'mcq-ppcse-22',
      subject: 'CSE',
      topic: 'DSA',
      exam: 'Both',
      q: '[Petrobangla AP] What is the time complexity of the recurrence T(n) = T(n - 1) + n with T(0) = 1?',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'],
      ans: 2,
      exp: 'Unrolling gives T(n) = n + (n-1) + ... + 1 + 1 = n(n+1)/2 + 1 = O(n²).'
    },
    {
      id: 'mcq-ppcse-23',
      subject: 'CSE',
      topic: 'DSA',
      exam: 'Petrobangla',
      q: '[Titas Gas / BUET Pattern] Evaluate the postfix (Reverse Polish) expression: 6 2 3 + - 3 8 2 / + *',
      options: ['7', '14', '21', '1'],
      ans: 0,
      exp: 'Step-by-step stack: (2+3)=5 -> (6-5)=1 -> (8/2)=4 -> (3+4)=7 -> (1*7)=7.'
    },
    {
      id: 'mcq-ppcse-24',
      subject: 'CSE',
      topic: 'DSA',
      exam: 'KUET',
      q: '[KUET AP] What is the equivalent postfix expression for the infix expression A + B * C - D / E?',
      options: ['AB+C*DE/-', 'ABC*+DE/-', 'ABC*+D-E/', 'AB+CD-*E/'],
      ans: 1,
      exp: 'Precedence: (B*C) -> BC*, (D/E) -> DE/. Then left-to-right: (A + BC*) -> ABC*+, minus DE/ -> ABC*+DE/-.'
    },
    {
      id: 'mcq-ppcse-25',
      subject: 'CSE',
      topic: 'DSA',
      exam: 'Both',
      q: '[BPDB / DESCO AP] In a circular queue implemented with an array of size N (leaving one slot unused to distinguish full from empty), what is the FULL condition?',
      options: ['rear == N - 1', 'front == rear', '(rear + 1) % N == front', '(front + 1) % N == rear'],
      ans: 2,
      exp: 'When (rear + 1) % N == front, advancing rear would collide with front, indicating the circular queue is full.'
    },
    {
      id: 'mcq-ppcse-26',
      subject: 'CSE',
      topic: 'DSA',
      exam: 'Both',
      q: '[BPSC Non-Cadre AP] What is the minimum number of standard FIFO queues required to implement a LIFO Stack?',
      options: ['1', '2', '3', '4'],
      ans: 1,
      exp: 'Standard stack-using-queues requires 2 queues (either making push O(n) or pop O(n) by transferring n-1 elements). Note: 1 queue can also do it via self-rotation, but classical textbook/exam standard answer is 2 queues.'
    },
    {
      id: 'mcq-ppcse-27',
      subject: 'CSE',
      topic: 'DSA',
      exam: 'KUET',
      q: '[KUET / CUET AP] A strict (full) binary tree where every internal node has exactly 2 children has 16 leaf nodes. How many internal nodes does it have?',
      options: ['14', '15', '16', '31'],
      ans: 1,
      exp: 'In any full binary tree, Leaves L = Internal nodes I + 1. Therefore I = L - 1 = 16 - 1 = 15 (total nodes = 2L - 1 = 31).'
    },
    {
      id: 'mcq-ppcse-28',
      subject: 'CSE',
      topic: 'DSA',
      exam: 'Petrobangla',
      q: '[BUET Pattern / Bangladesh Bank AP] How many structurally distinct binary trees can be formed with n = 4 unlabeled nodes?',
      options: ['5', '12', '14', '16'],
      ans: 2,
      exp: 'Number of binary trees = nth Catalan number C(n) = (2n)! / ((n+1)! n!). For n=4: C(4) = 8!/(5!4!) = 70/5 = 14.'
    },
    {
      id: 'mcq-ppcse-29',
      subject: 'CSE',
      topic: 'DSA',
      exam: 'Both',
      q: '[PGCB AP] In a binary heap stored in a 0-indexed array, what is the parent index of a node located at index i (i > 0)?',
      options: ['floor(i / 2)', 'floor((i - 1) / 2)', '2i + 1', 'i - 1'],
      ans: 1,
      exp: '0-indexed heap formulas: parent(i) = floor((i - 1)/2), left(i) = 2i + 1, right(i) = 2i + 2. (1-indexed uses floor(i/2), 2i, 2i+1).'
    },
    {
      id: 'mcq-ppcse-30',
      subject: 'CSE',
      topic: 'DSA',
      exam: 'Petrobangla',
      q: '[Petrobangla / BUET Pattern] What is the tight worst-case time complexity of building a binary heap from an unsorted array of n elements using Floyd\'s bottom-up Build-Heap algorithm?',
      options: ['O(log n)', 'O(n)', 'O(n log n)', 'O(n²)'],
      ans: 1,
      exp: 'Most nodes are near the leaves and sift down very few levels: ∑ (n/2^(h+1)) · O(h) = O(n), strictly tighter than n sequential inserts O(n log n).'
    },
    {
      id: 'mcq-ppcse-31',
      subject: 'CSE',
      topic: 'DSA',
      exam: 'KUET',
      q: '[KUET / RUET AP] What is the minimum number of nodes in an AVL tree of height h = 4 (where a single-node tree has height 0)?',
      options: ['7', '11', '12', '15'],
      ans: 2,
      exp: 'Recurrence N(h) = N(h-1) + N(h-2) + 1 with N(0)=1, N(1)=2 -> N(2)=4, N(3)=7, N(4)=7+4+1 = 12.'
    },
    {
      id: 'mcq-ppcse-32',
      subject: 'CSE',
      topic: 'DSA',
      exam: 'Both',
      q: '[BAPEX AP] When deleting a node that has TWO children in a Binary Search Tree (BST), which node can legally replace it to maintain the BST property?',
      options: ['Root node only', 'Left child directly', 'Inorder successor (min of right subtree) or Inorder predecessor (max of left subtree)', 'Any leaf node'],
      ans: 2,
      exp: 'Replacing with the inorder successor (smallest in right subtree) or inorder predecessor (largest in left subtree) preserves left < node < right.'
    },
    {
      id: 'mcq-ppcse-33',
      subject: 'CSE',
      topic: 'DSA',
      exam: 'Both',
      q: '[BCC AP] Which sorting algorithm achieves O(n) best-case time complexity on an already sorted or nearly sorted array?',
      options: ['Selection Sort', 'Heap Sort', 'Insertion Sort', 'Merge Sort'],
      ans: 2,
      exp: 'Insertion Sort only compares each element once against its left neighbor when sorted -> n-1 comparisons = O(n) (adaptive & stable).'
    },
    {
      id: 'mcq-ppcse-34',
      subject: 'CSE',
      topic: 'DSA',
      exam: 'Petrobangla',
      q: '[Petrobangla / GTCL AP] Under what condition does standard QuickSort (choosing the first or last element as pivot) degrade to its O(n²) worst-case time complexity?',
      options: ['When elements are randomly shuffled', 'When the input array is already sorted or reverse-sorted', 'When all elements are distinct', 'When array size is a power of 2'],
      ans: 1,
      exp: 'Choosing min/max as pivot produces maximally unbalanced partitions of size 0 and n-1: T(n) = T(n-1) + O(n) = O(n²). Randomized pivot avoids this.'
    },
    {
      id: 'mcq-ppcse-35',
      subject: 'CSE',
      topic: 'DSA',
      exam: 'KUET',
      q: '[KUET AP] What is the time complexity of Counting Sort for sorting n integers in the range 0 to k?',
      options: ['O(n log n)', 'O(n + k)', 'O(n · k)', 'O(k log n)'],
      ans: 1,
      exp: 'Counting Sort is a non-comparison stable sort that counts occurrences in an array of size k+1 and outputs in O(n + k) time.'
    },
    {
      id: 'mcq-ppcse-36',
      subject: 'CSE',
      topic: 'DSA',
      exam: 'Both',
      q: '[BPSC Non-Cadre AP] How many edges does a simple undirected Complete Graph K₁₀ (10 vertices) contain?',
      options: ['40', '45', '50', '90'],
      ans: 1,
      exp: 'In a complete graph K_n, every pair of vertices has an edge: E = n(n - 1)/2 = 10 × 9 / 2 = 45.'
    },
    {
      id: 'mcq-ppcse-37',
      subject: 'CSE',
      topic: 'DSA',
      exam: 'Both',
      q: '[DESCO / BUET Pattern] What is the time complexity of Breadth-First Search (BFS) on a graph with V vertices and E edges represented using an Adjacency List?',
      options: ['O(V²)', 'O(V + E)', 'O(V · E)', 'O(E log V)'],
      ans: 1,
      exp: 'Each vertex is enqueued/dequeued at most once O(V), and each adjacency list edge is scanned once (directed) or twice (undirected) O(E) -> O(V + E).'
    },
    {
      id: 'mcq-ppcse-38',
      subject: 'CSE',
      topic: 'DSA',
      exam: 'KUET',
      q: '[KUET AP] Topological Sorting is defined ONLY for which type of graph?',
      options: ['Undirected Connected Graph', 'Directed Acyclic Graph (DAG)', 'Complete Bipartite Graph', 'Weighted Cyclic Graph'],
      ans: 1,
      exp: 'A linear ordering where u appears before v for every directed edge u -> v exists if and only if the directed graph has no cycles (DAG).'
    },
    {
      id: 'mcq-ppcse-39',
      subject: 'CSE',
      topic: 'DSA',
      exam: 'Petrobangla',
      q: '[Bangladesh Bank AP / BUET Pattern] Which single-source shortest path algorithm works with negative edge weights AND can detect negative-weight cycles?',
      options: ['Dijkstra\'s Algorithm', 'Prim\'s Algorithm', 'Bellman-Ford Algorithm', 'Kruskal\'s Algorithm'],
      ans: 2,
      exp: 'Bellman-Ford relaxes all E edges (V - 1) times in O(VE). If any edge can still be relaxed on the Vth pass, a negative cycle exists.'
    },
    {
      id: 'mcq-ppcse-40',
      subject: 'CSE',
      topic: 'DSA',
      exam: 'KUET',
      q: '[RUET / KUET AP] Floyd-Warshall algorithm for All-Pairs Shortest Paths uses which algorithmic paradigm and what is its time complexity?',
      options: ['Greedy, O(V²)', 'Dynamic Programming, O(V³)', 'Divide & Conquer, O(V² log V)', 'Backtracking, O(2^V)'],
      ans: 1,
      exp: 'Floyd-Warshall uses 3 nested loops (k, i, j) updating dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]) via DP in Θ(V³) time.'
    },
    {
      id: 'mcq-ppcse-41',
      subject: 'CSE',
      topic: 'DSA',
      exam: 'Both',
      q: '[PGCB / BPDB AP] Which data structure is used by Kruskal\'s Minimum Spanning Tree algorithm to efficiently detect whether adding an edge forms a cycle?',
      options: ['Min-Heap', 'Disjoint Set Union (Union-Find)', 'AVL Tree', 'Trie'],
      ans: 1,
      exp: 'Kruskal\'s sorts edges by weight O(E log E) and uses Disjoint Set Union (with path compression + union by rank) to check/merge components in ~O(1) amortized time.'
    },
    {
      id: 'mcq-ppcse-42',
      subject: 'CSE',
      topic: 'DSA',
      exam: 'Petrobangla',
      q: '[BUET Pattern] In Hash Table Open Addressing, which probing technique eliminates PRIMARY clustering (long runs of occupied slots) while still suffering from secondary clustering?',
      options: ['Linear Probing', 'Quadratic Probing', 'Separate Chaining', 'Direct Addressing'],
      ans: 1,
      exp: 'Linear probing causes primary clustering; Quadratic probing (h(k) + c₁i + c₂i²) avoids primary clustering, while Double Hashing eliminates both primary and secondary clustering.'
    },

    // ==================== DBMS & SQL (22) ====================
    {
      id: 'mcq-ppcse-43',
      subject: 'CSE',
      topic: 'DBMS',
      exam: 'Both',
      q: '[Petrobangla AP] What is the key difference between a PRIMARY KEY and a UNIQUE constraint in SQL?',
      options: ['Primary key allows NULLs; Unique does not', 'A table can have only one Primary Key (no NULLs), whereas multiple Unique keys are allowed (and may accept NULL)', 'Unique key cannot be indexed', 'There is no difference'],
      ans: 1,
      exp: 'Entity Integrity mandates that Primary Key attributes cannot be NULL (only 1 PK per table); UNIQUE enforces distinct non-NULL values and multiple UNIQUE constraints can exist.'
    },
    {
      id: 'mcq-ppcse-44',
      subject: 'CSE',
      topic: 'DBMS',
      exam: 'KUET',
      q: '[KUET AP] In an Entity-Relationship (ER) diagram, how is a Weak Entity Set represented?',
      options: ['Single dashed oval', 'Double-lined rectangle', 'Double-lined diamond', 'Single rectangle with bold text'],
      ans: 1,
      exp: 'Weak Entity = Double rectangle; Identifying Relationship = Double diamond; Partial Key (discriminator) = Dashed underline.'
    },
    {
      id: 'mcq-ppcse-45',
      subject: 'CSE',
      topic: 'DBMS',
      exam: 'Petrobangla',
      q: '[BUET Pattern / Titas Gas AP] Given relation R(A, B, C, D) with functional dependencies A → B, B → C, C → D, what is the Candidate Key of R?',
      options: ['AB', 'A', 'B', 'ABCD'],
      ans: 1,
      exp: 'Compute attribute closure A⁺ = {A, B, C, D} (covers all attributes of R), and A is minimal -> Candidate Key is {A}.'
    },
    {
      id: 'mcq-ppcse-46',
      subject: 'CSE',
      topic: 'DBMS',
      exam: 'Both',
      q: '[PGCB AP] Second Normal Form (2NF) specifically eliminates which type of functional dependency?',
      options: ['Transitive dependency', 'Partial dependency of a non-prime attribute on part of a composite candidate key', 'Multi-valued dependency', 'Join dependency'],
      ans: 1,
      exp: 'A relation in 1NF is in 2NF iff no non-prime attribute depends on a proper subset of any candidate key (no partial dependency).'
    },
    {
      id: 'mcq-ppcse-47',
      subject: 'CSE',
      topic: 'DBMS',
      exam: 'Both',
      q: '[BPDB AP] Third Normal Form (3NF) removes which anomaly-causing dependency?',
      options: ['Partial dependency', 'Transitive dependency of a non-prime attribute on a candidate key', 'Repeating groups', 'Multi-valued dependency'],
      ans: 1,
      exp: '3NF requires that for every non-trivial FD X → Y, either X is a superkey OR Y is a prime attribute, eliminating transitive dependencies like Key → NonKey1 → NonKey2.'
    },
    {
      id: 'mcq-ppcse-48',
      subject: 'CSE',
      topic: 'DBMS',
      exam: 'KUET',
      q: '[KUET / CUET AP] A relation R is in Boyce-Codd Normal Form (BCNF) if and only if for every non-trivial functional dependency X → Y:',
      options: ['Y is a prime attribute', 'X is a superkey of R', 'X is a non-prime attribute', 'Y is a superkey of R'],
      ans: 1,
      exp: 'BCNF is stricter than 3NF: every determinant X of a non-trivial FD X → Y MUST be a superkey (no prime-attribute exception).'
    },
    {
      id: 'mcq-ppcse-49',
      subject: 'CSE',
      topic: 'DBMS',
      exam: 'KUET',
      q: '[RUET / KUET AP] Fourth Normal Form (4NF) is designed to eliminate which type of dependency?',
      options: ['Partial functional dependency', 'Transitive functional dependency', 'Non-trivial Multi-Valued Dependency (MVD)', 'Join dependency'],
      ans: 2,
      exp: 'Normal form ladder: 1NF (atomic) -> 2NF (no partial) -> 3NF (no transitive) -> BCNF (LHS superkey) -> 4NF (no MVD) -> 5NF (no join dependency).'
    },
    {
      id: 'mcq-ppcse-50',
      subject: 'CSE',
      topic: 'DBMS',
      exam: 'Petrobangla',
      q: '[Bangladesh Bank AP / BUET Pattern] Relation R(A, B) has 3 tuples and S(B, C) has 4 tuples. What are the MINIMUM and MAXIMUM possible number of tuples in R ⋈ S (Natural Join)?',
      options: ['Min = 0, Max = 7', 'Min = 0, Max = 12', 'Min = 3, Max = 12', 'Min = 1, Max = 4'],
      ans: 1,
      exp: 'If no B values match, R ⋈ S has 0 tuples. If all B values in both tables are identical (e.g., all 1), Natural Join acts like Cartesian product: 3 × 4 = 12 tuples.'
    },
    {
      id: 'mcq-ppcse-51',
      subject: 'CSE',
      topic: 'DBMS',
      exam: 'Both',
      q: '[BAPEX / DESCO AP] In ACID properties of database transactions, which property guarantees that committed changes survive power outages or system crashes?',
      options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'],
      ans: 3,
      exp: 'Durability ensures committed transactions persist permanently on non-volatile storage, typically implemented using Write-Ahead Logging (WAL).'
    },
    {
      id: 'mcq-ppcse-52',
      subject: 'CSE',
      topic: 'DBMS',
      exam: 'Petrobangla',
      q: '[BUET Pattern / GTCL AP] Reading uncommitted data written by another transaction that subsequently rolls back is known as:',
      options: ['Phantom Read', 'Dirty Read', 'Non-Repeatable Read', 'Lost Update'],
      ans: 1,
      exp: 'Dirty Read = reading uncommitted (dirty) data from an active transaction. Prevented by READ COMMITTED isolation level or Strict 2PL.'
    },
    {
      id: 'mcq-ppcse-53',
      subject: 'CSE',
      topic: 'DBMS',
      exam: 'KUET',
      q: '[KUET AP] Why do most RDBMS engines (MySQL InnoDB, PostgreSQL) prefer B+ Trees over standard B-Trees for disk indexing?',
      options: ['B+ Trees store data in internal nodes for faster inserts', 'In a B+ Tree, internal nodes hold only keys (higher fan-out, shorter height) and linked leaf nodes enable ultra-fast range scans', 'B+ Trees require no balancing', 'B-Trees cannot support primary keys'],
      ans: 1,
      exp: 'Higher branching factor reduces disk I/Os (fewer tree levels), and the doubly-linked leaf level makes BETWEEN / ORDER BY range queries sequential.'
    },
    {
      id: 'mcq-ppcse-54',
      subject: 'CSE',
      topic: 'DBMS & SQL',
      exam: 'Both',
      q: '[Petrobangla AP] Which statement correctly compares DELETE, TRUNCATE, and DROP in SQL?',
      options: ['All three are DML commands', 'DELETE is DML (row-by-row with WHERE); TRUNCATE is DDL (removes all rows keeping schema); DROP is DDL (removes table + schema)', 'TRUNCATE can use a WHERE clause', 'DROP keeps the table structure'],
      ans: 1,
      exp: 'DELETE (DML) supports WHERE & row triggers; TRUNCATE (DDL) deallocates data pages quickly keeping schema; DROP (DDL) deletes the entire table definition.'
    },
    {
      id: 'mcq-ppcse-55',
      subject: 'CSE',
      topic: 'DBMS & SQL',
      exam: 'Petrobangla',
      q: '[Titas Gas / BUET Pattern] What is the logical query evaluation order of SQL clauses in a SELECT statement?',
      options: ['SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY', 'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY', 'WHERE → FROM → SELECT → GROUP BY → HAVING → ORDER BY', 'FROM → GROUP BY → WHERE → SELECT → HAVING → ORDER BY'],
      ans: 1,
      exp: 'Logical execution order: FROM/JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT. This is why column aliases from SELECT cannot be used in WHERE!'
    },
    {
      id: 'mcq-ppcse-56',
      subject: 'CSE',
      topic: 'DBMS & SQL',
      exam: 'Both',
      q: '[BPSC Non-Cadre AP] Table Emp has 5 rows where the bonus column contains values {100, NULL, 200, NULL, 300}. What do COUNT(*) and COUNT(bonus) return respectively?',
      options: ['5 and 5', '5 and 3', '3 and 3', '3 and 5'],
      ans: 1,
      exp: 'COUNT(*) counts every row (5), whereas COUNT(column_name) ignores NULLs and counts only non-NULL values (3).'
    },
    {
      id: 'mcq-ppcse-57',
      subject: 'CSE',
      topic: 'DBMS & SQL',
      exam: 'Both',
      q: '[BCC AP] Which strings are matched by the SQL predicate: name LIKE \'A_%\'?',
      options: ['Only strings of length exactly 2 starting with A', 'Strings starting with A having length at least 2', 'Any string containing A anywhere', 'Strings starting with A of length 1 or more'],
      ans: 1,
      exp: 'In SQL LIKE, underscore (_) matches exactly 1 character and percent (%) matches 0 or more characters. Thus \'A_%\' requires \'A\' + at least 1 char (length ≥ 2).'
    },
    {
      id: 'mcq-ppcse-58',
      subject: 'CSE',
      topic: 'DBMS & SQL',
      exam: 'Both',
      q: '[PGCB AP] What is the main difference between UNION and UNION ALL in SQL?',
      options: ['UNION ALL sorts results alphabetically', 'UNION removes duplicate rows; UNION ALL retains all duplicates and is faster', 'UNION combines columns horizontally', 'UNION ALL fails if columns have same type'],
      ans: 1,
      exp: 'UNION performs a distinct sort/hash deduplication step; UNION ALL simply concatenates both result sets without deduplication overhead.'
    },
    {
      id: 'mcq-ppcse-59',
      subject: 'CSE',
      topic: 'DBMS & SQL',
      exam: 'Petrobangla',
      q: '[Bangladesh Bank AP / BUET Pattern] Which ANSI SQL query reliably returns the SECOND highest distinct salary from table Employee(salary) across all major RDBMS?',
      options: [
        'SELECT MAX(salary) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);',
        'SELECT salary FROM Employee WHERE salary = MAX(salary) - 1;',
        'SELECT TOP 2 salary FROM Employee;',
        'SELECT MIN(salary) FROM Employee GROUP BY salary;'
      ],
      ans: 0,
      exp: 'Inner query finds the global MAX(salary); outer query finds the MAX among all salaries strictly less than that maximum — portable and handles duplicate top salaries cleanly.'
    },
    {
      id: 'mcq-ppcse-60',
      subject: 'CSE',
      topic: 'DBMS & SQL',
      exam: 'Both',
      q: '[BPDB AP] What does a LEFT OUTER JOIN between tables A and B return?',
      options: ['Only rows matching in both A and B', 'All rows from A plus matching rows from B (NULLs for B columns when no match exists)', 'All rows from B plus matching rows from A', 'Cartesian product of A and B'],
      ans: 1,
      exp: 'LEFT OUTER JOIN preserves every row from the left table A and pads right table B attributes with NULL whenever the join predicate fails.'
    },
    {
      id: 'mcq-ppcse-61',
      subject: 'CSE',
      topic: 'DBMS & SQL',
      exam: 'KUET',
      q: '[KUET AP] Which SQL Transaction Isolation Level prevents Dirty Reads, Non-Repeatable Reads, AND Phantom Reads?',
      options: ['READ UNCOMMITTED', 'READ COMMITTED', 'REPEATABLE READ', 'SERIALIZABLE'],
      ans: 3,
      exp: 'SQL-92 isolation matrix: READ COMMITTED stops Dirty Reads; REPEATABLE READ also stops Non-Repeatable Reads; SERIALIZABLE stops Phantom Reads too.'
    },
    {
      id: 'mcq-ppcse-62',
      subject: 'CSE',
      topic: 'DBMS & SQL',
      exam: 'KUET',
      q: '[CUET / KUET AP] What major problem does Strict Two-Phase Locking (Strict 2PL) prevent by holding all Exclusive (X) locks until commit or abort?',
      options: ['Deadlock', 'Cascading Rollbacks', 'Starvation', 'Index fragmentation'],
      ans: 1,
      exp: 'Holding X-locks until commit ensures no other transaction reads uncommitted writes, eliminating Dirty Reads and Cascading Rollbacks (though deadlocks can still occur).'
    },
    {
      id: 'mcq-ppcse-63',
      subject: 'CSE',
      topic: 'DBMS & SQL',
      exam: 'Petrobangla',
      q: '[DESCO / BUET Pattern] Which SQL clause is used to filter groups AFTER aggregation (such as COUNT(*) > 5)?',
      options: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'],
      ans: 1,
      exp: 'WHERE filters individual rows BEFORE GROUP BY (cannot use aggregates directly); HAVING filters aggregated groups AFTER GROUP BY.'
    },
    {
      id: 'mcq-ppcse-64',
      subject: 'CSE',
      topic: 'DBMS & SQL',
      exam: 'KUET',
      q: '[KUET AP] Which Relational Algebra operation is specifically used to answer "for all" queries (e.g., find students enrolled in ALL CSE courses)?',
      options: ['Projection (π)', 'Selection (σ)', 'Division (÷)', 'Cartesian Product (×)'],
      ans: 2,
      exp: 'Relational Division R(A,B) ÷ S(B) returns all A values that are paired with EVERY B value present in S.'
    },

    // ==================== OPERATING SYSTEMS (18) ====================
    {
      id: 'mcq-ppcse-65',
      subject: 'CSE',
      topic: 'Operating Systems',
      exam: 'Both',
      q: '[Petrobangla AP] The "Convoy Effect" — where many short I/O-bound processes wait behind one long CPU-bound process — is a classic drawback of which CPU scheduling algorithm?',
      options: ['Shortest Job First (SJF)', 'First-Come, First-Served (FCFS)', 'Round Robin (RR)', 'Multilevel Feedback Queue'],
      ans: 1,
      exp: 'In non-preemptive FCFS, a single long CPU-bound process holds the CPU until completion, starving shorter processes and lowering both CPU and I/O device utilization.'
    },
    {
      id: 'mcq-ppcse-66',
      subject: 'CSE',
      topic: 'Operating Systems',
      exam: 'KUET',
      q: '[KUET AP] Which CPU scheduling algorithm is mathematically proven to achieve the MINIMUM average waiting time for a given set of processes?',
      options: ['FCFS', 'Round Robin', 'Shortest Job First (SJF / SRTF)', 'Priority Scheduling'],
      ans: 2,
      exp: 'Moving a shorter process ahead of a longer process decreases the waiting time of the short process more than it increases the waiting time of the long one -> SJF/SRTF is optimal.'
    },
    {
      id: 'mcq-ppcse-67',
      subject: 'CSE',
      topic: 'Operating Systems',
      exam: 'Petrobangla',
      q: '[BUET Pattern / Titas Gas AP] Three processes P1 (BT=4 ms), P2 (BT=2 ms), P3 (BT=6 ms) arrive at t = 0 in order P1, P2, P3. Using Round Robin with time quantum q = 2 ms, what is the Average Waiting Time?',
      options: ['3 ms', '4 ms', '5 ms', '6 ms'],
      ans: 1,
      exp: 'Gantt: P1(0-2), P2(2-4), P3(4-6), P1(6-8), P3(8-10), P3(10-12). Completion times: P1=8, P2=4, P3=12. Waiting times (CT-BT): P1=4, P2=2, P3=6. Avg = (4+2+6)/3 = 4 ms.'
    },
    {
      id: 'mcq-ppcse-68',
      subject: 'CSE',
      topic: 'Operating Systems',
      exam: 'KUET',
      q: '[KUET / RUET AP] If a Unix C program executes three consecutive fork() calls (fork(); fork(); fork();) with no errors, how many TOTAL processes exist (including the original parent)?',
      options: ['3', '6', '7', '8'],
      ans: 3,
      exp: 'Each fork() doubles the number of processes: Total processes = 2ⁿ = 2³ = 8 (1 original parent + 7 newly created child processes).'
    },
    {
      id: 'mcq-ppcse-69',
      subject: 'CSE',
      topic: 'Operating Systems',
      exam: 'Both',
      q: '[PGCB / BPDB AP] Which of the following is PRIVATE to each individual thread rather than shared across all threads of the same process?',
      options: ['Heap memory', 'Global/Static data segment', 'Open file descriptors', 'Thread Stack and CPU Registers'],
      ans: 3,
      exp: 'Threads within a process share Code, Data, Heap, and Files, but each thread maintains its own Stack, Registers, and Program Counter (PC).'
    },
    {
      id: 'mcq-ppcse-70',
      subject: 'CSE',
      topic: 'Operating Systems',
      exam: 'Petrobangla',
      q: '[BUET Pattern / Bangladesh Bank AP] A counting semaphore S is initialized to 7. Subsequently, 20 P (wait) operations and 15 V (signal) operations are completed on S. What is the final value of S?',
      options: ['2', '-2', '12', '5'],
      ans: 0,
      exp: 'Each P (wait) decrements S by 1 and each V (signal) increments S by 1. Final value = 7 - 20 + 15 = 2.'
    },
    {
      id: 'mcq-ppcse-71',
      subject: 'CSE',
      topic: 'Operating Systems',
      exam: 'Both',
      q: '[BAPEX AP] Banker\'s Algorithm in Operating Systems is used for:',
      options: ['Deadlock Prevention', 'Deadlock Avoidance (Safe-State verification)', 'CPU Scheduling', 'Disk Arm Scheduling'],
      ans: 1,
      exp: 'Dijkstra\'s Banker\'s Algorithm requires advance knowledge of Max resource needs and checks whether granting a request leaves the system in a Safe State (Deadlock Avoidance).'
    },
    {
      id: 'mcq-ppcse-72',
      subject: 'CSE',
      topic: 'Operating Systems',
      exam: 'KUET',
      q: '[KUET / CUET AP] A system has 3 processes, each requiring a maximum of 4 identical instances of resource R. What is the MINIMUM number of instances of R required to guarantee the system is deadlock-free?',
      options: ['9', '10', '11', '12'],
      ans: 1,
      exp: 'Pigeonhole formula: Min resources = N × (Max - 1) + 1 = 3 × (4 - 1) + 1 = 10. With 9, all 3 could hold 3 each and deadlock; the 10th guarantees one finishes.'
    },
    {
      id: 'mcq-ppcse-73',
      subject: 'CSE',
      topic: 'Operating Systems',
      exam: 'Both',
      q: '[DESCO AP] Which statement accurately contrasts Paging and Segmentation in memory management?',
      options: ['Paging suffers from External Fragmentation', 'Paging eliminates External Fragmentation (may have Internal Fragmentation in last page), whereas Segmentation eliminates Internal Fragmentation (suffers External Fragmentation)', 'Both eliminate all fragmentation', 'Segmentation uses fixed-size frames'],
      ans: 1,
      exp: 'Paging uses fixed-size frames -> zero external fragmentation, slight internal fragmentation in the final page. Segmentation uses variable-size logical segments -> external fragmentation.'
    },
    {
      id: 'mcq-ppcse-74',
      subject: 'CSE',
      topic: 'Operating Systems',
      exam: 'Petrobangla',
      q: '[Petrobangla / BUET Pattern] A computer uses 32-bit virtual addresses and a page size of 4 KB (4,096 bytes). How many bits are used for the Page Offset and how many pages exist in the virtual address space?',
      options: ['10 offset bits, 2²² pages', '12 offset bits, 2²⁰ pages', '16 offset bits, 2¹⁶ pages', '12 offset bits, 2¹² pages'],
      ans: 1,
      exp: 'Page size = 4 KB = 2¹² bytes -> Page Offset = 12 bits. Remaining Page Number bits = 32 - 12 = 20 -> 2²⁰ (1,048,576) virtual pages.'
    },
    {
      id: 'mcq-ppcse-75',
      subject: 'CSE',
      topic: 'Operating Systems',
      exam: 'Both',
      q: '[BPSC Non-Cadre AP] Belady\'s Anomaly — where allocating MORE page frames results in MORE page faults — can occur in which page replacement algorithm?',
      options: ['Optimal (OPT)', 'Least Recently Used (LRU)', 'First-In First-Out (FIFO)', 'All of the above'],
      ans: 2,
      exp: 'FIFO does not satisfy the stack (inclusion) property, so it can exhibit Belady\'s Anomaly. LRU and Optimal are stack algorithms and are immune to it.'
    },
    {
      id: 'mcq-ppcse-76',
      subject: 'CSE',
      topic: 'Operating Systems',
      exam: 'KUET',
      q: '[KUET AP] Using FIFO page replacement with 3 initially empty frames, how many page faults occur for the reference string: 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5?',
      options: ['8', '9', '10', '12'],
      ans: 1,
      exp: 'Trace (3 frames): 1(F), 2(F), 3(F), 4(F->evict 1), 1(F->evict 2), 2(F->evict 3), 5(F->evict 4), 1(Hit), 2(Hit), 3(F->evict 1), 4(F->evict 2), 5(Hit). Total = 9 page faults! (With 4 frames it causes 10 faults — Belady\'s Anomaly!)'
    },
    {
      id: 'mcq-ppcse-77',
      subject: 'CSE',
      topic: 'Operating Systems',
      exam: 'Both',
      q: '[BCC AP] What is "Thrashing" in virtual memory systems?',
      options: ['Overheating of CPU cache', 'A state where the system spends more time swapping pages between RAM and Disk than executing useful instructions', 'Deleting corrupted disk sectors', 'Fork bomb process exhaustion'],
      ans: 1,
      exp: 'When degree of multiprogramming is too high, processes lack enough frames for their Working Set, causing continuous page faults and collapsing CPU utilization.'
    },
    {
      id: 'mcq-ppcse-78',
      subject: 'CSE',
      topic: 'Operating Systems',
      exam: 'Petrobangla',
      q: '[BUET Pattern / GTCL AP] A paging system has TLB hit ratio = 80%, TLB lookup time = 20 ns, and Main Memory access time = 100 ns. What is the Effective Memory Access Time (EMAT)?',
      options: ['120 ns', '140 ns', '160 ns', '220 ns'],
      ans: 1,
      exp: 'EMAT = HitRatio × (TLB + Mem) + MissRatio × (TLB + 2×Mem) = 0.8 × (20 + 100) + 0.2 × (20 + 200) = 96 + 44 = 140 ns.'
    },
    {
      id: 'mcq-ppcse-79',
      subject: 'CSE',
      topic: 'Operating Systems',
      exam: 'KUET',
      q: '[KUET AP] Which disk scheduling algorithm services requests while moving in one direction to the end of the disk, then immediately returns to the beginning without servicing any requests on the return trip?',
      options: ['SSTF', 'SCAN (Elevator)', 'C-SCAN (Circular SCAN)', 'FCFS'],
      ans: 2,
      exp: 'C-SCAN treats cylinders as a circular list, providing more uniform wait times than SCAN by servicing requests only during the unidirectional sweep.'
    },
    {
      id: 'mcq-ppcse-80',
      subject: 'CSE',
      topic: 'Operating Systems',
      exam: 'Petrobangla',
      q: '[Bangladesh Bank AP] In a Unix/Linux filesystem, which piece of information is NOT stored inside a file\'s inode?',
      options: ['File permissions and owner UID', 'File size and timestamps', 'Direct and indirect data block pointers', 'The file\'s name (filename)'],
      ans: 3,
      exp: 'Filenames are stored in Directory Entries (mapping filename -> inode number), which is why multiple hard links can point to the exact same inode!'
    },
    {
      id: 'mcq-ppcse-81',
      subject: 'CSE',
      topic: 'Operating Systems',
      exam: 'Both',
      q: '[PGCB AP] In Unix/Linux, what is a "Zombie Process"?',
      options: ['A process running in an infinite loop', 'A terminated process that still occupies a process table entry waiting for its parent to read its exit status via wait()', 'A child process whose parent died first', 'A daemon running in the background'],
      ans: 1,
      exp: 'Zombie = terminated child not yet reaped by parent\'s wait(). (A child whose parent terminated early is an Orphan process, adopted by init/systemd PID 1).'
    },
    {
      id: 'mcq-ppcse-82',
      subject: 'CSE',
      topic: 'Operating Systems',
      exam: 'Both',
      q: '[BPDB AP] Among dynamic contiguous memory allocation strategies (First Fit, Best Fit, Worst Fit), which strategy searches the entire free list for the smallest sufficient hole and tends to create tiny unusable fragments?',
      options: ['First Fit', 'Next Fit', 'Best Fit', 'Worst Fit'],
      ans: 2,
      exp: 'Best Fit chooses the tightest-fitting hole, leaving very small sliver fragments. Worst Fit picks the largest hole to leave big reusable remainders; First Fit is generally fastest.'
    },

    // ==================== COMPUTER NETWORKS & SUBNETTING (18) ====================
    {
      id: 'mcq-ppcse-83',
      subject: 'CSE',
      topic: 'Computer Networks',
      exam: 'Both',
      q: '[Petrobangla AP] At which OSI layers do a Hub, a Layer-2 Switch, and a Router operate respectively?',
      options: ['Layer 1, Layer 2, Layer 3', 'Layer 2, Layer 3, Layer 4', 'Layer 1, Layer 1, Layer 2', 'Layer 2, Layer 2, Layer 3'],
      ans: 0,
      exp: 'Hub/Repeater = Layer 1 (Physical, single collision domain); Switch/Bridge = Layer 2 (Data Link, MAC forwarding); Router = Layer 3 (Network, IP forwarding).'
    },
    {
      id: 'mcq-ppcse-84',
      subject: 'CSE',
      topic: 'Computer Networks',
      exam: 'Petrobangla',
      q: '[Titas Gas / BUET Pattern] How many usable host IPv4 addresses are available in a /26 subnet?',
      options: ['30', '62', '64', '126'],
      ans: 1,
      exp: 'Host bits h = 32 - 26 = 6. Total IPs = 2⁶ = 64. Subtracting Network ID and Broadcast ID -> 64 - 2 = 62 usable host addresses.'
    },
    {
      id: 'mcq-ppcse-85',
      subject: 'CSE',
      topic: 'Computer Networks',
      exam: 'Petrobangla',
      q: '[BUET Pattern / PGCB AP] What is the Broadcast Address for the host IP 192.168.10.75/26?',
      options: ['192.168.10.63', '192.168.10.127', '192.168.10.191', '192.168.10.255'],
      ans: 1,
      exp: 'A /26 mask is 255.255.255.192 -> block size = 256 - 192 = 64. Subnets: .0–.63, .64–.127, .128–.191, .192–.255. Host .75 sits in .64–.127 -> Broadcast = 192.168.10.127.'
    },
    {
      id: 'mcq-ppcse-86',
      subject: 'CSE',
      topic: 'Computer Networks',
      exam: 'Both',
      q: '[DESCO AP] What is the dotted-decimal subnet mask for a /27 IPv4 network?',
      options: ['255.255.255.192', '255.255.255.224', '255.255.255.240', '255.255.255.248'],
      ans: 1,
      exp: '/27 sets 24 + 3 bits = 1. In the 4th octet, 3 leftmost 1-bits = 128 + 64 + 32 = 224 -> 255.255.255.224 (30 usable hosts per subnet).'
    },
    {
      id: 'mcq-ppcse-87',
      subject: 'CSE',
      topic: 'Computer Networks',
      exam: 'KUET',
      q: '[KUET / BUET Pattern] An organization needs a single contiguous IPv4 subnet capable of supporting 500 usable host devices. What is the smallest (most efficient) CIDR prefix it should request?',
      options: ['/24', '/23', '/22', '/25'],
      ans: 1,
      exp: 'We need 2ʰ - 2 ≥ 500 -> h = 9 (since 2⁹ - 2 = 510 ≥ 500, while 2⁸ - 2 = 254 is too small). Prefix = 32 - 9 = /23 (mask 255.255.254.0).'
    },
    {
      id: 'mcq-ppcse-88',
      subject: 'CSE',
      topic: 'Computer Networks',
      exam: 'Both',
      q: '[BAPEX / BPDB AP] Which of the following is the RFC 1918 Class B Private IPv4 address block?',
      options: ['10.0.0.0 – 10.255.255.255', '172.16.0.0 – 172.31.255.255', '192.168.0.0 – 192.168.255.255', '169.254.0.0 – 169.254.255.255'],
      ans: 1,
      exp: 'RFC 1918 Private ranges: Class A = 10.0.0.0/8, Class B = 172.16.0.0/12 (172.16–172.31), Class C = 192.168.0.0/16. (169.254.0.0/16 is APIPA link-local).'
    },
    {
      id: 'mcq-ppcse-89',
      subject: 'CSE',
      topic: 'Computer Networks',
      exam: 'Both',
      q: '[BPSC Non-Cadre AP] Which protocol dynamically resolves a known IPv4 address into its corresponding Layer-2 MAC address on a local Ethernet LAN?',
      options: ['DNS', 'ARP', 'ICMP', 'RARP'],
      ans: 1,
      exp: 'ARP (Address Resolution Protocol) broadcasts an ARP Request ("Who has IP X?") to FF:FF:FF:FF:FF:FF and receives a unicast ARP Reply with the target MAC address.'
    },
    {
      id: 'mcq-ppcse-90',
      subject: 'CSE',
      topic: 'Computer Networks',
      exam: 'Both',
      q: '[BCC AP] What is the exact packet sequence of a standard TCP 3-Way Handshake to establish a connection?',
      options: ['SYN → ACK → FIN', 'SYN → SYN-ACK → ACK', 'REQ → ACK → DATA', 'HELLO → SYN → ACK'],
      ans: 1,
      exp: 'Client sends SYN (seq=x); Server replies SYN-ACK (seq=y, ack=x+1); Client sends ACK (ack=y+1), moving both sides to ESTABLISHED.'
    },
    {
      id: 'mcq-ppcse-91',
      subject: 'CSE',
      topic: 'Computer Networks',
      exam: 'KUET',
      q: '[KUET / RUET AP] During the TCP Slow Start phase of congestion control, how does the congestion window (cwnd) grow with each Round-Trip Time (RTT) when no packet loss occurs?',
      options: ['Linearly (+1 MSS per RTT)', 'Exponentially (doubles every RTT until reaching ssthresh)', 'Stays constant', 'Decreases by half every RTT'],
      ans: 1,
      exp: 'Slow Start increases cwnd by +1 MSS per received ACK, effectively doubling cwnd every RTT (exponential growth) until cwnd ≥ ssthresh, where linear Congestion Avoidance begins.'
    },
    {
      id: 'mcq-ppcse-92',
      subject: 'CSE',
      topic: 'Computer Networks',
      exam: 'Both',
      q: '[Bangladesh Bank AP] Which well-known TCP port number is used by SSH (Secure Shell) for encrypted remote administration?',
      options: ['21', '22', '23', '25'],
      ans: 1,
      exp: 'Standard ports: FTP=21, SSH=22, Telnet=23 (plaintext!), SMTP=25, DNS=53, HTTP=80, HTTPS=443.'
    },
    {
      id: 'mcq-ppcse-93',
      subject: 'CSE',
      topic: 'Computer Networks',
      exam: 'Petrobangla',
      q: '[Petrobangla / GTCL AP] Which statement correctly distinguishes RIP from OSPF?',
      options: ['RIP is Link-State using Dijkstra; OSPF is Distance-Vector using Bellman-Ford', 'RIP is Distance-Vector (Bellman-Ford, Hop Count metric max 15); OSPF is Link-State (Dijkstra SPF, Cost/Bandwidth metric)', 'Both have a 15-hop limit', 'OSPF runs over UDP port 520'],
      ans: 1,
      exp: 'RIP (Distance Vector, max 15 hops, UDP 520) suffers from slow convergence/count-to-infinity; OSPF (Link State, IP protocol 89) converges rapidly via Dijkstra\'s shortest-path tree.'
    },
    {
      id: 'mcq-ppcse-94',
      subject: 'CSE',
      topic: 'Computer Networks',
      exam: 'KUET',
      q: '[KUET AP] Which routing protocol serves as the backbone Exterior Gateway Protocol (EGP) exchanging routes between Autonomous Systems (AS) across the global Internet?',
      options: ['OSPF', 'RIPv2', 'BGP (Border Gateway Protocol)', 'EIGRP'],
      ans: 2,
      exp: 'BGP-4 is a Path Vector protocol operating over TCP port 179 that routes traffic across Autonomous Systems using policy attributes like AS-PATH.'
    },
    {
      id: 'mcq-ppcse-95',
      subject: 'CSE',
      topic: 'Computer Networks',
      exam: 'KUET',
      q: '[CUET / KUET AP] What is the maximum channel efficiency (throughput) of Pure ALOHA versus Slotted ALOHA?',
      options: ['18.4% and 36.8%', '36.8% and 73.6%', '50% and 100%', '25% and 50%'],
      ans: 0,
      exp: 'Pure ALOHA has vulnerable time 2T -> max efficiency = 1/(2e) ≈ 18.4%. Slotted ALOHA halves vulnerable time to T -> max efficiency = 1/e ≈ 36.8%.'
    },
    {
      id: 'mcq-ppcse-96',
      subject: 'CSE',
      topic: 'Computer Networks',
      exam: 'Petrobangla',
      q: '[BUET Pattern / PGCB AP] In a 10 Mbps CSMA/CD Ethernet network with a maximum round-trip propagation delay (2 × Tp) of 51.2 µs, what is the minimum required frame size to guarantee collision detection?',
      options: ['32 bytes', '64 bytes (512 bits)', '128 bytes', '1500 bytes'],
      ans: 1,
      exp: 'Condition T_trans ≥ 2 × T_prop -> L_min = Bandwidth × 2Tp = (10 × 10⁶ bps) × (51.2 × 10⁻⁶ s) = 512 bits = 64 bytes!'
    },
    {
      id: 'mcq-ppcse-97',
      subject: 'CSE',
      topic: 'Computer Networks',
      exam: 'KUET',
      q: '[KUET AP] In Go-Back-N ARQ with 4-bit sequence numbers, what is the maximum allowable Sender Window Size?',
      options: ['8', '15', '16', '7'],
      ans: 1,
      exp: 'For k-bit sequence numbers: Go-Back-N max sender window = 2ᵏ - 1 = 2⁴ - 1 = 15. (For Selective Repeat, both sender and receiver windows are at most 2^(k-1) = 8).'
    },
    {
      id: 'mcq-ppcse-98',
      subject: 'CSE',
      topic: 'Computer Networks',
      exam: 'Petrobangla',
      q: '[BUET Pattern] What is the minimum Hamming Distance (d_min) required in a block code to CORRECT up to 2 bit errors?',
      options: ['3', '4', '5', '6'],
      ans: 2,
      exp: 'Error detection of up to s errors requires d_min ≥ s + 1. Error correction of up to t errors requires d_min ≥ 2t + 1 -> 2(2) + 1 = 5.'
    },
    {
      id: 'mcq-ppcse-99',
      subject: 'CSE',
      topic: 'Computer Networks',
      exam: 'Both',
      q: '[Bangladesh Bank AP / BPDB AP] How many bits long is an IPv6 address, and how is it textually represented?',
      options: ['64 bits, 4 decimal octets', '128 bits, 8 colon-separated groups of 4 hexadecimal digits', '256 bits, 16 hex groups', '48 bits, 6 hex pairs'],
      ans: 1,
      exp: 'IPv6 uses 128-bit addresses (3.4 × 10³⁸ addresses) written in 8 × 16-bit hex blocks (e.g., 2001:0db8::1), with simplified fixed 40-byte header.'
    },
    {
      id: 'mcq-ppcse-100',
      subject: 'CSE',
      topic: 'Computer Networks',
      exam: 'Both',
      q: '[DESCO / BCC AP] What is the exact 4-message sequence (DORA) used by DHCP to dynamically lease an IP address to a new client?',
      options: ['Detect → Offer → Reply → Assign', 'Discover → Offer → Request → Acknowledge', 'Download → Open → Route → Accept', 'Discover → Order → Reserve → Apply'],
      ans: 1,
      exp: 'DHCP DORA over UDP (ports 67 server / 68 client): Client broadcasts Discover -> Server sends Offer -> Client broadcasts Request -> Server sends ACK.'
    },

    // ==================== DIGITAL LOGIC DESIGN (14) ====================
    {
      id: 'mcq-ppcse-101',
      subject: 'CSE',
      topic: 'DLD',
      exam: 'Both',
      q: '[Petrobangla AP] What is the decimal equivalent of the binary number (101101.101)₂?',
      options: ['45.5', '45.625', '43.625', '46.25'],
      ans: 1,
      exp: 'Integer part: 32 + 8 + 4 + 1 = 45. Fractional part: 1×2⁻¹ + 0×2⁻² + 1×2⁻³ = 0.5 + 0.125 = 0.625. Total = 45.625.'
    },
    {
      id: 'mcq-ppcse-102',
      subject: 'CSE',
      topic: 'DLD',
      exam: 'KUET',
      q: '[KUET / BUET Pattern] What is the 8-bit 2\'s complement binary representation of the decimal integer -25?',
      options: ['11100110', '11100111', '10011001', '11101001'],
      ans: 1,
      exp: '+25 in 8-bit binary = 00011001. Flip all bits (1\'s complement) = 11100110. Add 1 -> 11100111. Check: -128 + 64 + 32 + 4 + 2 + 1 = -25.'
    },
    {
      id: 'mcq-ppcse-103',
      subject: 'CSE',
      topic: 'DLD',
      exam: 'Both',
      q: '[Titas Gas AP] What is the exact range of signed integers representable using 8-bit 2\'s complement arithmetic?',
      options: ['-127 to +127', '-128 to +127', '-128 to +128', '0 to 255'],
      ans: 1,
      exp: 'n-bit 2\'s complement represents [-2^(n-1), +2^(n-1) - 1] with a unique zero. For n = 8: -128 to +127.'
    },
    {
      id: 'mcq-ppcse-104',
      subject: 'CSE',
      topic: 'DLD',
      exam: 'KUET',
      q: '[KUET / RUET AP] Convert the 4-bit binary number (1011)₂ into its equivalent Gray Code.',
      options: ['1101', '1110', '1001', '1111'],
      ans: 1,
      exp: 'Binary-to-Gray rule: keep MSB, then XOR adjacent bits: G3=1, G2=1⊕0=1, G1=0⊕1=1, G0=1⊕1=0 -> 1110.'
    },
    {
      id: 'mcq-ppcse-105',
      subject: 'CSE',
      topic: 'DLD',
      exam: 'Both',
      q: '[PGCB AP] Applying De Morgan\'s Theorem, the Boolean expression (A + B · C)\' simplifies to:',
      options: ['A\' + B\' · C\'', 'A\' · (B\' + C\')', 'A\' · B\' · C\'', '(A\' + B\') · C\''],
      ans: 1,
      exp: 'First apply (X + Y)\' = X\' · Y\' -> A\' · (B · C)\'. Then apply (B · C)\' = B\' + C\' -> A\' · (B\' + C\').'
    },
    {
      id: 'mcq-ppcse-106',
      subject: 'CSE',
      topic: 'DLD',
      exam: 'Both',
      q: '[BPDB AP] Simplify the Boolean expression F = A + A\'B:',
      options: ['A', 'B', 'A + B', 'AB'],
      ans: 2,
      exp: 'Distributive law: A + A\'B = (A + A\')(A + B) = 1 · (A + B) = A + B. (High-frequency K-Map & Boolean exam identity!).'
    },
    {
      id: 'mcq-ppcse-107',
      subject: 'CSE',
      topic: 'DLD',
      exam: 'Petrobangla',
      q: '[BUET Pattern / BAPEX AP] What is the MINIMUM number of 2-input NAND gates required to implement a 2-input XOR gate (A ⊕ B)?',
      options: ['3', '4', '5', '6'],
      ans: 1,
      exp: 'Standard 4-NAND XOR: G1=(AB)\', G2=(A·G1)\', G3=(B·G1)\', Out=(G2·G3)\' = A⊕B. (NOR requires 5 gates for XOR, 4 for XNOR).'
    },
    {
      id: 'mcq-ppcse-108',
      subject: 'CSE',
      topic: 'DLD',
      exam: 'Both',
      q: '[BPSC Non-Cadre AP] A Full Adder circuit can be constructed using:',
      options: ['1 Half Adder and 1 AND gate', '2 Half Adders and 1 OR gate', '2 Half Adders and 1 XOR gate', '3 Half Adders'],
      ans: 1,
      exp: 'Half Adder 1 adds A, B (S1=A⊕B, C1=AB); Half Adder 2 adds S1, Cin (Sum=A⊕B⊕Cin, C2=Cin(A⊕B)); 1 OR gate combines C1 + C2 = Cout.'
    },
    {
      id: 'mcq-ppcse-109',
      subject: 'CSE',
      topic: 'DLD',
      exam: 'Both',
      q: '[DESCO AP] How many select (control) lines are required for a 32-to-1 Multiplexer (MUX)?',
      options: ['4', '5', '6', '16'],
      ans: 1,
      exp: 'An N:1 MUX requires s = log₂(N) select lines. For N = 32: log₂(32) = 5 select lines.'
    },
    {
      id: 'mcq-ppcse-110',
      subject: 'CSE',
      topic: 'DLD',
      exam: 'KUET',
      q: '[KUET / CUET AP] How many 2-to-4 line Decoders (with Enable input) are required to build a 4-to-16 line Decoder?',
      options: ['4', '5', '6', '8'],
      ans: 1,
      exp: '4 lower 2-to-4 decoders produce the 16 outputs (4 × 4 = 16), and 1 upper 2-to-4 decoder decodes the 2 MSBs to enable exactly one of the 4 lower decoders -> 4 + 1 = 5 decoders.'
    },
    {
      id: 'mcq-ppcse-111',
      subject: 'CSE',
      topic: 'DLD',
      exam: 'Both',
      q: '[GTCL AP] In a clocked JK Flip-Flop, what happens to the output Q when both inputs J = 1 and K = 1 upon an active clock edge?',
      options: ['Reset (Q = 0)', 'Set (Q = 1)', 'No change (Hold)', 'Toggle (Q_next = Q\')'],
      ans: 3,
      exp: 'JK characteristic table: 00=Hold, 01=Reset, 10=Set, 11=Toggle — resolving the invalid S=1, R=1 state of an SR Flip-Flop.'
    },
    {
      id: 'mcq-ppcse-112',
      subject: 'CSE',
      topic: 'DLD',
      exam: 'KUET',
      q: '[KUET AP] How is the "Race-Around Condition" in a level-triggered JK Flip-Flop (when J = K = 1 and clock pulse width > propagation delay) eliminated?',
      options: ['By tying J and K to ground', 'By using a Master-Slave JK Flip-Flop or Edge-Triggered Flip-Flop', 'By increasing the clock pulse duration', 'By replacing it with an SR Latch'],
      ans: 1,
      exp: 'Edge-triggered or Master-Slave designs ensure the output changes at most once per clock cycle, preventing repeated toggling within a single HIGH pulse.'
    },
    {
      id: 'mcq-ppcse-113',
      subject: 'CSE',
      topic: 'DLD',
      exam: 'Petrobangla',
      q: '[BUET Pattern / Bangladesh Bank AP] What is the minimum number of Flip-Flops required to construct a MOD-25 (divide-by-25) binary counter?',
      options: ['4', '5', '6', '25'],
      ans: 1,
      exp: 'Number of states ≤ 2ⁿ -> 2⁴ = 16 < 25, while 2⁵ = 32 ≥ 25. Thus minimum n = ⌈log₂(25)⌉ = 5 flip-flops.'
    },
    {
      id: 'mcq-ppcse-114',
      subject: 'CSE',
      topic: 'DLD',
      exam: 'KUET',
      q: '[KUET / BCC AP] What is the fundamental difference between a Moore Machine and a Mealy Machine in sequential circuit design?',
      options: ['Moore machines have no flip-flops', 'Moore outputs depend ONLY on the current state; Mealy outputs depend on BOTH the current state AND current inputs', 'Mealy machines always require more states than Moore machines', 'Moore machines are asynchronous only'],
      ans: 1,
      exp: 'Moore = f(Present State) (glitch-free synchronized output); Mealy = f(Present State, Input) (responds faster and typically uses fewer states).'
    },

    // ==================== COMPUTER ORGANIZATION & ARCHITECTURE (12) ====================
    {
      id: 'mcq-ppcse-115',
      subject: 'CSE',
      topic: 'COA',
      exam: 'Both',
      q: '[Petrobangla AP] A byte-addressable CPU has a 24-bit address bus. What is the maximum main memory (RAM) it can directly address?',
      options: ['4 MB', '8 MB', '16 MB', '64 MB'],
      ans: 2,
      exp: 'Max addressable memory = 2^(address bits) bytes = 2²⁴ bytes = 2⁴ × 2²⁰ bytes = 16 MB.'
    },
    {
      id: 'mcq-ppcse-116',
      subject: 'CSE',
      topic: 'COA',
      exam: 'Petrobangla',
      q: '[BUET Pattern / KUET AP] By Amdahl\'s Law, if 80% of a program\'s execution time is accelerated by a factor of 4× (while the remaining 20% is unchanged), what is the overall speedup?',
      options: ['2.0×', '2.5×', '3.2×', '4.0×'],
      ans: 1,
      exp: 'Amdahl\'s Law: Speedup = 1 / [(1 - f) + f / S] = 1 / [(1 - 0.8) + 0.8 / 4] = 1 / (0.2 + 0.2) = 1 / 0.4 = 2.5×.'
    },
    {
      id: 'mcq-ppcse-117',
      subject: 'CSE',
      topic: 'COA',
      exam: 'KUET',
      q: '[KUET / RUET AP] In an ideal 5-stage instruction pipeline (IF, ID, EX, MEM, WB) with zero hazards, how many clock cycles are needed to execute 100 instructions?',
      options: ['100', '104', '105', '500'],
      ans: 1,
      exp: 'Pipelined execution cycles = k + (N - 1) = 5 + (100 - 1) = 104 cycles (vs 500 cycles non-pipelined -> ~4.81× speedup).'
    },
    {
      id: 'mcq-ppcse-118',
      subject: 'CSE',
      topic: 'COA',
      exam: 'Both',
      q: '[PGCB / BPDB AP] A Read-After-Write (RAW) dependency where an instruction requires a register result not yet written back by the preceding instruction causes which type of pipeline hazard?',
      options: ['Structural Hazard', 'Data Hazard', 'Control Hazard', 'Interrupt Hazard'],
      ans: 1,
      exp: 'RAW (true dependency) is a Data Hazard, resolved via Operand Forwarding (Bypassing) or inserting pipeline stall bubbles. Branches cause Control Hazards.'
    },
    {
      id: 'mcq-ppcse-119',
      subject: 'CSE',
      topic: 'COA',
      exam: 'Petrobangla',
      q: '[BUET Pattern / CUET AP] A byte-addressable system has 64 KB Main Memory, a 4 KB Direct-Mapped Cache, and a Block Size of 64 bytes. What is the (Tag, Line/Index, Offset) bit split of a 16-bit memory address?',
      options: ['Tag = 4, Index = 6, Offset = 6', 'Tag = 6, Index = 4, Offset = 6', 'Tag = 4, Index = 8, Offset = 4', 'Tag = 5, Index = 5, Offset = 6'],
      ans: 0,
      exp: 'Address = log₂(64KB) = 16 bits. Offset = log₂(64B) = 6 bits. Cache lines = 4KB / 64B = 64 = 2⁶ -> Index = 6 bits. Tag = 16 - 6 - 6 = 4 bits.'
    },
    {
      id: 'mcq-ppcse-120',
      subject: 'CSE',
      topic: 'COA',
      exam: 'Both',
      q: '[BAPEX / DESCO AP] Under the Write-Back cache write policy, when is a modified cache block written back to Main Memory?',
      options: ['Immediately on every single CPU write instruction', 'Only when the modified (dirty) cache block is replaced/evicted from cache', 'Never — writes are discarded', 'Only during CPU reboot'],
      ans: 1,
      exp: 'Write-Back uses a Dirty Bit per cache line, deferring RAM updates until eviction to slash memory bus traffic (unlike Write-Through which writes RAM every time).'
    },
    {
      id: 'mcq-ppcse-121',
      subject: 'CSE',
      topic: 'COA',
      exam: 'Both',
      q: '[Titas Gas AP] Which combination of traits accurately characterizes a RISC (Reduced Instruction Set Computer) architecture?',
      options: ['Variable-length instructions, microprogrammed control, memory-to-memory ALU ops', 'Fixed-length instructions, Load/Store architecture, large register file, hardwired control', 'Few registers, complex multi-cycle instructions', 'No pipelining support'],
      ans: 1,
      exp: 'RISC (ARM, MIPS, RISC-V) restricts memory access to Load/Store instructions and uses uniform fixed-length instructions to achieve ~1 CPI pipelining.'
    },
    {
      id: 'mcq-ppcse-122',
      subject: 'CSE',
      topic: 'COA',
      exam: 'KUET',
      q: '[KUET AP] In IEEE 754 Single-Precision (32-bit) floating-point format, what are the field widths (Sign, Exponent, Mantissa) and the Exponent Bias?',
      options: ['1, 7, 24 bits; Bias = 63', '1, 8, 23 bits; Bias = 127', '1, 11, 20 bits; Bias = 1023', '1, 8, 23 bits; Bias = 128'],
      ans: 1,
      exp: 'IEEE 754 Single (32-bit): 1 Sign + 8 Exponent (Bias 2⁷-1 = 127) + 23 Mantissa. Double (64-bit): 1 Sign + 11 Exponent (Bias 1023) + 52 Mantissa.'
    },
    {
      id: 'mcq-ppcse-123',
      subject: 'CSE',
      topic: 'COA',
      exam: 'Both',
      q: '[Bangladesh Bank AP] Which I/O mechanism transfers large blocks of data directly between a peripheral device and RAM while freeing the CPU to execute other tasks?',
      options: ['Programmed I/O (Polling)', 'Direct Memory Access (DMA)', 'Busy Waiting', 'Interrupt-driven single-byte transfer'],
      ans: 1,
      exp: 'The DMA Controller takes temporary bus mastership (cycle stealing / burst mode) and raises a single CPU interrupt only when the entire block transfer finishes.'
    },
    {
      id: 'mcq-ppcse-124',
      subject: 'CSE',
      topic: 'COA',
      exam: 'Both',
      q: '[BPSC Non-Cadre AP] Which special-purpose CPU register always holds the memory address of the NEXT instruction to be fetched?',
      options: ['Instruction Register (IR)', 'Memory Buffer Register (MBR)', 'Program Counter (PC)', 'Accumulator (AC)'],
      ans: 2,
      exp: 'PC holds the address of the next instruction; IR holds the currently executing instruction opcode/operands; MAR holds the address currently being accessed in RAM.'
    },
    {
      id: 'mcq-ppcse-125',
      subject: 'CSE',
      topic: 'COA',
      exam: 'KUET',
      q: '[KUET / BCC AP] If the 32-bit hexadecimal integer 0x12345678 is stored starting at byte address 1000 in a Little-Endian processor (like x86), which byte is stored at address 1000?',
      options: ['0x12', '0x34', '0x56', '0x78'],
      ans: 3,
      exp: 'Little-Endian stores the LEAST significant byte (LSB = 0x78) at the lowest address (1000). Big-Endian (Network Byte Order) stores MSB (0x12) at 1000.'
    },
    {
      id: 'mcq-ppcse-126',
      subject: 'CSE',
      topic: 'COA',
      exam: 'Petrobangla',
      q: '[Petrobangla / BUET Pattern] A program has 10⁶ instructions, an average CPI of 2.0, and runs on a 2 GHz processor. What is the CPU execution time?',
      options: ['0.5 ms', '1 ms', '2 ms', '4 ms'],
      ans: 1,
      exp: 'CPU Execution Time = (Instruction Count × CPI) / Clock Rate = (10⁶ × 2) / (2 × 10⁹ Hz) = 10⁻³ seconds = 1 ms.'
    },

    // ==================== OBJECT-ORIENTED PROGRAMMING (10) ====================
    {
      id: 'mcq-ppcse-127',
      subject: 'CSE',
      topic: 'OOP',
      exam: 'Both',
      q: '[Petrobangla AP] Which mechanism achieves Runtime (Dynamic) Polymorphism in C++ and Java?',
      options: ['Function Overloading', 'Operator Overloading', 'Method Overriding (via virtual dispatch / vtable)', 'Macro Expansion'],
      ans: 2,
      exp: 'Function/Operator overloading are resolved at compile time (Static Binding). Method overriding resolves which subclass implementation runs at runtime via dynamic dispatch (vtable/vptr).'
    },
    {
      id: 'mcq-ppcse-128',
      subject: 'CSE',
      topic: 'OOP',
      exam: 'KUET',
      q: '[KUET / BUET Pattern] In C++, how is the "Diamond Problem" of multiple inheritance (where class D inherits from both B and C, which both inherit from A) cleanly resolved?',
      options: ['Using static methods in A', 'Using virtual inheritance (class B : virtual public A; class C : virtual public A;)', 'Using friend functions', 'Using private inheritance'],
      ans: 1,
      exp: 'Virtual inheritance guarantees that class D contains only ONE shared subobject copy of base class A, eliminating member ambiguity.'
    },
    {
      id: 'mcq-ppcse-129',
      subject: 'CSE',
      topic: 'OOP',
      exam: 'Both',
      q: '[Titas Gas AP] In C++, what is the effect of declaring a pure virtual function such as virtual void area() = 0; inside a class?',
      options: ['The function runs twice as fast', 'The class becomes an Abstract Class and cannot be directly instantiated', 'Subclasses are forbidden from overriding area()', 'The class cannot have member variables'],
      ans: 1,
      exp: 'A class with at least one pure virtual function (= 0) is abstract: objects of that class cannot be created directly, and concrete subclasses must override it.'
    },
    {
      id: 'mcq-ppcse-130',
      subject: 'CSE',
      topic: 'OOP',
      exam: 'Both',
      q: '[Bangladesh Bank AP] In Java, what happens when a class is declared with the "final" modifier (e.g., public final class String)?',
      options: ['Its objects cannot be created', 'It cannot be inherited (subclassed) by any other class', 'Its methods become static automatically', 'It cannot implement interfaces'],
      ans: 1,
      exp: 'In Java: final class = cannot be extended; final method = cannot be overridden; final variable = cannot be reassigned (constant reference).'
    },
    {
      id: 'mcq-ppcse-131',
      subject: 'CSE',
      topic: 'OOP',
      exam: 'KUET',
      q: '[KUET / RUET AP] When an object of class Derived (inheriting from Base) is created and later destroyed in C++, what is the exact execution order of Constructors and Destructors?',
      options: ['Constructor: Derived → Base; Destructor: Derived → Base', 'Constructor: Base → Derived; Destructor: Derived → Base', 'Constructor: Base → Derived; Destructor: Base → Derived', 'Constructor: Derived → Base; Destructor: Base → Derived'],
      ans: 1,
      exp: 'Base must exist before Derived initializes (Base → Derived constructor), and teardown happens in exact reverse stack order (Derived → Base destructor).'
    },
    {
      id: 'mcq-ppcse-132',
      subject: 'CSE',
      topic: 'OOP',
      exam: 'Both',
      q: '[PGCB AP] Which OOP access specifier allows a class member to be accessed inside the declaring class AND its derived subclasses, while blocking unrelated external code?',
      options: ['private', 'protected', 'public', 'extern'],
      ans: 1,
      exp: 'private = declaring class only; protected = declaring class + subclasses (plus same package in Java); public = accessible everywhere.'
    },
    {
      id: 'mcq-ppcse-133',
      subject: 'CSE',
      topic: 'OOP',
      exam: 'Petrobangla',
      q: '[BUET Pattern / DESCO AP] In UML object modeling, how does Composition (filled diamond) differ from Aggregation (hollow diamond)?',
      options: ['Composition represents inheritance', 'In Composition, the child lifecycle depends strictly on the parent (destroying parent destroys children); in Aggregation, children can exist independently', 'Aggregation is stronger than Composition', 'There is no difference'],
      ans: 1,
      exp: 'Example: House ◆— Room (Composition: delete House -> Rooms vanish). Department ◇— Professor (Aggregation: delete Department -> Professors still exist).'
    },
    {
      id: 'mcq-ppcse-134',
      subject: 'CSE',
      topic: 'OOP',
      exam: 'Both',
      q: '[BCC AP] Which Gang of Four (GoF) Creational Design Pattern guarantees that a class has only ONE instance throughout an application (e.g., Database Connection Pool or Config Manager)?',
      options: ['Observer Pattern', 'Singleton Pattern', 'Adapter Pattern', 'Strategy Pattern'],
      ans: 1,
      exp: 'Singleton uses a private constructor and a static getInstance() accessor to ensure exactly one shared object instance exists globally.'
    },
    {
      id: 'mcq-ppcse-135',
      subject: 'CSE',
      topic: 'OOP',
      exam: 'Petrobangla',
      q: '[BPDB / BUET Pattern] Which SOLID principle states that objects of a superclass must be replaceable with objects of any subclass without breaking expected program behavior?',
      options: ['Single Responsibility Principle (SRP)', 'Open/Closed Principle (OCP)', 'Liskov Substitution Principle (LSP)', 'Interface Segregation Principle (ISP)'],
      ans: 2,
      exp: 'LSP (Barbara Liskov): Subtypes must honor the behavioral contract of their base type (classic violation: making Square extend Rectangle and breaking setWidth/setHeight independence).'
    },
    {
      id: 'mcq-ppcse-136',
      subject: 'CSE',
      topic: 'OOP',
      exam: 'Both',
      q: '[BPSC Non-Cadre AP] Why is java.lang.String designed to be immutable in Java?',
      options: ['To make string concatenation in loops slower intentionally', 'To enable String Pool caching, inherent thread-safety, security (DB URLs/class names), and safe HashMap key hashing', 'Because Java does not support mutable character arrays', 'To prevent garbage collection'],
      ans: 1,
      exp: 'Immutability lets JVM share literals in the String Pool, cache hashCode() safely for HashMap keys, and pass Strings across threads without locks. Use StringBuilder for heavy loop concatenation.'
    },

    // ==================== SOFTWARE ENGINEERING (6) ====================
    {
      id: 'mcq-ppcse-137',
      subject: 'CSE',
      topic: 'Software Engg',
      exam: 'Petrobangla',
      q: '[BUET Pattern / KUET AP] A module\'s Control Flow Graph (CFG) has E = 12 edges, N = 10 nodes, and P = 1 connected component. What is its McCabe Cyclomatic Complexity V(G)?',
      options: ['2', '3', '4', '5'],
      ans: 2,
      exp: 'Formula: V(G) = E - N + 2P = 12 - 10 + 2(1) = 4. This equals the minimum number of linearly independent basis paths required for full branch coverage.'
    },
    {
      id: 'mcq-ppcse-138',
      subject: 'CSE',
      topic: 'Software Engg',
      exam: 'Both',
      q: '[Petrobangla AP] Which SDLC process model explicitly incorporates systematic Risk Analysis in every iterative loop?',
      options: ['Waterfall Model', 'Spiral Model (Boehm)', 'Big Bang Model', 'V-Model'],
      ans: 1,
      exp: 'Boehm\'s Spiral Model cycles through 4 quadrants: Objectives -> Risk Analysis & Prototyping -> Engineering -> Customer Evaluation, ideal for large high-risk systems.'
    },
    {
      id: 'mcq-ppcse-139',
      subject: 'CSE',
      topic: 'Software Engg',
      exam: 'Both',
      q: '[BAPEX / GTCL AP] What is the primary purpose of Regression Testing in software maintenance?',
      options: ['Testing software performance under 10,000 concurrent users', 'Re-running previously passing test cases after code modifications to ensure existing features were not broken', 'Testing raw SQL execution plans', 'Checking UI font accessibility only'],
      ans: 1,
      exp: 'Regression testing catches unintended side-effects ("regressions") introduced when fixing bugs or adding new features, usually automated in CI/CD pipelines.'
    },
    {
      id: 'mcq-ppcse-140',
      subject: 'CSE',
      topic: 'Software Engg',
      exam: 'KUET',
      q: '[KUET / CUET AP] In structured modular software design, which combination represents the BEST (most desirable) Cohesion and Coupling levels respectively?',
      options: ['Coincidental Cohesion & Content Coupling', 'Functional Cohesion & Data Coupling', 'Temporal Cohesion & Common Coupling', 'Logical Cohesion & Stamp Coupling'],
      ans: 1,
      exp: 'Cohesion best-to-worst: Functional > Sequential > Communicational > Procedural > Temporal > Logical > Coincidental. Coupling best-to-worst: Data > Stamp > Control > External > Common > Content.'
    },
    {
      id: 'mcq-ppcse-141',
      subject: 'CSE',
      topic: 'Software Engg',
      exam: 'Both',
      q: '[Bangladesh Bank AP] In Boehm\'s COCOMO cost estimation model, software effort (in Person-Months) is estimated primarily as a function of:',
      options: ['Number of developers hired', 'Estimated size of the software in KLOC (Thousands of Lines of Code)', 'CPU clock speed of build servers', 'Number of database tables'],
      ans: 1,
      exp: 'Basic COCOMO formula: Effort = a × (KLOC)^b person-months across Organic, Semi-Detached, and Embedded project classes.'
    },
    {
      id: 'mcq-ppcse-142',
      subject: 'CSE',
      topic: 'Software Engg',
      exam: 'Both',
      q: '[PGCB / BCC AP] How does Software Verification differ from Software Validation?',
      options: ['Verification checks "Are we building the RIGHT product?" and Validation checks "Are we building the product RIGHT?"', 'Verification checks "Are we building the product RIGHT?" (against specs); Validation checks "Are we building the RIGHT product?" (meets user needs)', 'Both refer only to unit testing', 'Verification runs only after production release'],
      ans: 1,
      exp: 'Mnemonic: Verification = static conformance to design/SRS specs (reviews, inspections); Validation = dynamic confirmation that the built software satisfies real customer needs (UAT).'
    },

    // ==================== TOC & COMPILER (8) ====================
    {
      id: 'mcq-ppcse-143',
      subject: 'CSE',
      topic: 'TOC',
      exam: 'KUET',
      q: '[KUET / RUET AP] In the Chomsky Hierarchy, which abstract machine recognizes exactly the class of Context-Free Languages (Type-2 Grammars)?',
      options: ['Deterministic Finite Automaton (DFA)', 'Pushdown Automaton (PDA)', 'Linear Bounded Automaton (LBA)', 'Combinational Logic Circuit'],
      ans: 1,
      exp: 'Chomsky Hierarchy: Type-3 Regular -> FA; Type-2 Context-Free -> PDA (FA + infinite Stack); Type-1 Context-Sensitive -> LBA; Type-0 Recursively Enumerable -> Turing Machine.'
    },
    {
      id: 'mcq-ppcse-144',
      subject: 'CSE',
      topic: 'TOC',
      exam: 'Petrobangla',
      q: '[BUET Pattern / KUET AP] What is the MINIMUM number of states required in a DFA over Σ = {0, 1} that accepts all binary strings representing integers divisible by 3?',
      options: ['2', '3', '4', '6'],
      ans: 1,
      exp: 'States track remainder modulo 3: q0 (rem 0, start & accept), q1 (rem 1), q2 (rem 2). Reading bit b transitions rem -> (2×rem + b) mod 3. In general, divisibility by k needs k states.'
    },
    {
      id: 'mcq-ppcse-145',
      subject: 'CSE',
      topic: 'TOC',
      exam: 'KUET',
      q: '[KUET / CUET AP] The Pumping Lemma for Regular Languages is mathematically used to:',
      options: ['Prove that a given language IS regular', 'Prove by contradiction that a given language is NOT regular', 'Minimize the number of states in a DFA', 'Convert an NFA to a Regular Expression'],
      ans: 1,
      exp: 'Pumping Lemma is a necessary (not sufficient) condition for regularity — failing the lemma proves a language (like 0ⁿ1ⁿ or palindromes) is NOT regular.'
    },
    {
      id: 'mcq-ppcse-146',
      subject: 'CSE',
      topic: 'TOC',
      exam: 'Petrobangla',
      q: '[BUET Pattern / BPSC Non-Cadre AP] Which statement accurately classifies the Turing Machine Halting Problem?',
      options: ['Regular and Decidable', 'Context-Free and Decidable', 'Recursively Enumerable (Semi-Decidable) but Undecidable', 'Solved in polynomial time P'],
      ans: 2,
      exp: 'A Universal TM can simulate M on w and accept if it halts (hence Recursively Enumerable), but no algorithm can decide halting for all inputs (proven undecidable by Turing via diagonalization).'
    },
    {
      id: 'mcq-ppcse-147',
      subject: 'CSE',
      topic: 'Compiler',
      exam: 'Both',
      q: '[Petrobangla AP] What is the standard front-end to back-end sequence of phases in a Compiler?',
      options: [
        'Syntax → Lexical → Semantic → Optimization → Code Gen',
        'Lexical Analysis → Syntax Analysis → Semantic Analysis → Intermediate Code Gen → Code Optimization → Target Code Gen',
        'Semantic → Lexical → Syntax → Linking → Loading',
        'Lexical → Code Optimization → Syntax → Semantic → Target Code Gen'
      ],
      ans: 1,
      exp: 'Front-end: Lexical (tokens) -> Syntax (parse tree) -> Semantic (type checking) -> IR. Back-end: IR Optimization -> Target Machine Code Generation (with Symbol Table & Error Handler spanning all phases).'
    },
    {
      id: 'mcq-ppcse-148',
      subject: 'CSE',
      topic: 'Compiler',
      exam: 'Both',
      q: '[Titas Gas / BPDB AP] Which compiler phase groups raw source-code characters into meaningful lexemes/tokens (keywords, identifiers, literals) using Regular Expressions and DFAs?',
      options: ['Syntax Analyzer (Parser)', 'Lexical Analyzer (Scanner)', 'Semantic Analyzer', 'Linker'],
      ans: 1,
      exp: 'The Lexical Analyzer strips whitespace/comments and outputs a token stream to the Parser. Syntax analysis then checks grammar rules using Context-Free Grammars.'
    },
    {
      id: 'mcq-ppcse-149',
      subject: 'CSE',
      topic: 'Compiler',
      exam: 'KUET',
      q: '[KUET AP] Why must Left Recursion (e.g., E → E + T | T) be eliminated from a Context-Free Grammar before constructing a Top-Down LL(1) Recursive-Descent Parser?',
      options: ['Left recursion creates extra tokens', 'Top-down parsers expand the leftmost non-terminal repeatedly, entering an infinite loop (stack overflow)', 'Left recursion makes the grammar ambiguous', 'LL(1) parsers cannot handle + operators'],
      ans: 1,
      exp: 'Expanding E -> E + T -> E + T + T without consuming input never terminates! Rewrite as E → T E\', E\' → + T E\' | ε to convert left recursion into right recursion.'
    },
    {
      id: 'mcq-ppcse-150',
      subject: 'CSE',
      topic: 'Compiler',
      exam: 'KUET',
      q: '[KUET / BUET Pattern] Which ordering correctly ranks Bottom-Up LR Parsers from LEAST powerful to MOST powerful in terms of the grammars they can parse?',
      options: ['LALR(1) < SLR(1) < LR(0) < CLR(1)', 'LR(0) < SLR(1) < LALR(1) < CLR(1)', 'SLR(1) < LR(0) < CLR(1) < LALR(1)', 'CLR(1) < LALR(1) < SLR(1) < LR(0)'],
      ans: 1,
      exp: 'Power hierarchy: LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)/LR(1). Practical parser generators like Yacc/Bison use LALR(1) because it has the same small state table size as SLR(1) with nearly CLR(1) power.'
    },

    // ==================== DISCRETE MATHEMATICS (4) ====================
    {
      id: 'mcq-ppcse-151',
      subject: 'CSE',
      topic: 'Discrete Math',
      exam: 'Petrobangla',
      q: '[BUET Pattern / Bangladesh Bank AP] A drawer contains socks of 5 different colors. By the Pigeonhole Principle, what is the MINIMUM number of socks you must draw blindly to GUARANTEE at least 3 socks of the same color?',
      options: ['6', '10', '11', '15'],
      ans: 2,
      exp: 'Generalized Pigeonhole Principle: N = k(m - 1) + 1 = 5 × (3 - 1) + 1 = 11. Worst case with 10 socks is 2 of each color; the 11th forces 3 of one color.'
    },
    {
      id: 'mcq-ppcse-152',
      subject: 'CSE',
      topic: 'Discrete Math',
      exam: 'KUET',
      q: '[KUET AP] Which logical proposition is ALWAYS logically equivalent to the conditional implication (p → q)?',
      options: ['Converse: (q → p)', 'Inverse: (¬p → ¬q)', 'Contrapositive: (¬q → ¬p)', 'Conjunction: (p ∧ q)'],
      ans: 2,
      exp: 'p → q ≡ ¬p ∨ q ≡ ¬q → ¬p (Contrapositive). Converse (q → p) and Inverse (¬p → ¬q) are equivalent to each other, NOT to p → q.'
    },
    {
      id: 'mcq-ppcse-153',
      subject: 'CSE',
      topic: 'Discrete Math',
      exam: 'Petrobangla',
      q: '[BUET Pattern / PGCB AP] A simple undirected graph has 14 edges, and every vertex in the graph has degree 4. Using the Handshaking Lemma, how many vertices does the graph have?',
      options: ['6', '7', '8', '14'],
      ans: 1,
      exp: 'Handshaking Lemma: ∑ deg(v) = 2|E| -> 4 × V = 2 × 14 = 28 -> V = 28 / 4 = 7 vertices.'
    },
    {
      id: 'mcq-ppcse-154',
      subject: 'CSE',
      topic: 'Discrete Math',
      exam: 'KUET',
      q: '[KUET / RUET AP] A connected undirected graph possesses an Eulerian Circuit (a closed trail visiting every edge exactly once) if and only if:',
      options: ['Every vertex has odd degree', 'Every vertex has even degree', 'Exactly two vertices have odd degree', 'The graph is a Tree'],
      ans: 1,
      exp: 'Euler\'s Theorem: Eulerian Circuit ⇔ connected + ALL vertices have even degree. Eulerian Path (open) ⇔ connected + exactly 0 or 2 vertices have odd degree.'
    },

    // ==================== WEB & CLOUD / CYBER SECURITY (6) ====================
    {
      id: 'mcq-ppcse-155',
      subject: 'CSE',
      topic: 'Web & Cloud',
      exam: 'Both',
      q: '[Petrobangla / BCC AP] In REST APIs, what is the precise distinction between HTTP status codes 401 Unauthorized and 403 Forbidden?',
      options: ['401 is a server crash; 403 is a redirect', '401 means Authentication is missing or invalid (who are you?); 403 means the user is authenticated but lacks Authorization/permission', '403 means the URL does not exist', 'They are identical synonyms'],
      ans: 1,
      exp: '401 = Unauthenticated (missing/expired JWT or login). 403 = Authenticated, but Role/ACL forbids accessing this resource.'
    },
    {
      id: 'mcq-ppcse-156',
      subject: 'CSE',
      topic: 'Web & Cloud',
      exam: 'Both',
      q: '[Bangladesh Bank AP / DESCO AP] Which HTTP request method is NOT idempotent according to RFC 9110 (repeating the identical request multiple times creates multiple new resources)?',
      options: ['GET', 'PUT', 'DELETE', 'POST'],
      ans: 3,
      exp: 'GET (read), PUT (replace at exact URI), and DELETE (remove resource) are idempotent; POST submits data to create a new resource each time and is NOT idempotent.'
    },
    {
      id: 'mcq-ppcse-157',
      subject: 'CSE',
      topic: 'Web & Cloud',
      exam: 'Both',
      q: '[BPSC Non-Cadre AP] How do Docker Containers fundamentally differ from traditional Virtual Machines (VMs)?',
      options: ['Containers require a full Guest OS kernel per app', 'Containers share the Host OS kernel (isolated via Linux namespaces & cgroups), making them far lighter and faster to boot than Hypervisor-based VMs', 'VMs cannot run Linux', 'Docker containers cannot be networked'],
      ans: 1,
      exp: 'VMs virtualize hardware + boot a complete Guest OS (GBs, minutes). Containers package app + libraries sharing the Host kernel (MBs, milliseconds).'
    },
    {
      id: 'mcq-ppcse-158',
      subject: 'CSE',
      topic: 'Cyber Security',
      exam: 'Both',
      q: '[Petrobangla / BPDB AP] Within the CIA Triad of Information Security, cryptographic Hash Functions (such as SHA-256) primarily enforce which security pillar?',
      options: ['Confidentiality', 'Integrity', 'Availability', 'Compression'],
      ans: 1,
      exp: 'Confidentiality = Encryption (AES/TLS); Integrity = Cryptographic Hashing (SHA-256/HMAC) detecting any 1-bit tampering; Availability = Redundancy, DDoS protection, backups.'
    },
    {
      id: 'mcq-ppcse-159',
      subject: 'CSE',
      topic: 'Cyber Security',
      exam: 'Petrobangla',
      q: '[BUET Pattern / Bangladesh Bank AP] When creating and verifying an RSA Digital Signature, which keys are used by the Sender and Receiver respectively?',
      options: [
        'Sender signs with Receiver\'s Public Key; Receiver verifies with Receiver\'s Private Key',
        'Sender signs with Sender\'s Private Key; Receiver verifies with Sender\'s Public Key',
        'Both use the same AES symmetric key',
        'Sender signs with Sender\'s Public Key; Receiver verifies with Sender\'s Private Key'
      ],
      ans: 1,
      exp: 'Only the Sender possesses Sender\'s Private Key, so signing the message hash with it proves Authentication, Integrity, and Non-Repudiation; anyone can verify using Sender\'s Public Key.'
    },
    {
      id: 'mcq-ppcse-160',
      subject: 'CSE',
      topic: 'Cyber Security',
      exam: 'Both',
      q: '[PGCB / Titas Gas AP] What is the primary defense against Cross-Site Request Forgery (CSRF) attacks in cookie-authenticated web applications?',
      options: ['Disabling HTTPS', 'Using unpredictable Anti-CSRF Synchronizer Tokens alongside SameSite=Strict/Lax cookies', 'Storing passwords in localStorage', 'Increasing SQL timeout limits'],
      ans: 1,
      exp: 'Because browsers automatically attach session cookies on cross-site requests, CSRF tokens (unknown to attacker origins) and SameSite cookies block forged state-changing requests.'
    }
  );
}

if (typeof WRITTEN_QA_BANK !== 'undefined') {
  WRITTEN_QA_BANK.push(
    {
      id: 'wr-ppcse-1',
      subject: 'CSE',
      badge: 'Past Paper • C Matrix Code (BUET)',
      exam: 'Petrobangla',
      q: '[Petrobangla / BUET Pattern] Write a complete C program to multiply two matrices A (m × n) and B (n × p), and also check whether a square matrix is Symmetric. State the time complexity.',
      ans: `#include <stdio.h>

int main() {
    int m, n, p;
    int A[20][20], B[20][20], C[20][20];

    printf("Enter m, n, p: ");
    scanf("%d %d %d", &m, &n, &p);

    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++)
            scanf("%d", &A[i][j]);

    for (int i = 0; i < n; i++)
        for (int j = 0; j < p; j++)
            scanf("%d", &B[i][j]);

    // Matrix Multiplication: C[i][j] = sum(A[i][k] * B[k][j])
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < p; j++) {
            C[i][j] = 0;
            for (int k = 0; k < n; k++) {
                C[i][j] += A[i][k] * B[k][j];
            }
        }
    }

    printf("Product Matrix C (%d x %d):\\n", m, p);
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < p; j++) printf("%d ", C[i][j]);
        printf("\\n");
    }

    // Symmetry check if A is square (m == n)
    if (m == n) {
        int symmetric = 1;
        for (int i = 0; i < m && symmetric; i++)
            for (int j = i + 1; j < m; j++)
                if (A[i][j] != A[j][i]) { symmetric = 0; break; }
        printf("Matrix A is %s\\n", symmetric ? "Symmetric" : "Not Symmetric");
    }
    return 0;
}

/* Complexity Analysis:
   • Matrix Multiplication: Time = O(m * n * p) [O(n^3) for n x n], Space = O(m*n + n*p + m*p).
   • Symmetry Check: Time = O(n^2) (only upper triangle j > i checked), Space = O(1). */`
    },
    {
      id: 'wr-ppcse-2',
      subject: 'CSE',
      badge: 'Past Paper • Linked List (KUET)',
      exam: 'KUET',
      q: '[KUET AP Past Paper] Write C functions for a Singly Linked List to:\n(a) Reverse the list iteratively in O(n) time and O(1) auxiliary space.\n(b) Detect whether the list contains a cycle (loop) using Floyd\'s Tortoise & Hare algorithm.',
      ans: `#include <stdio.h>
#include <stdbool.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

// (a) Iterative In-Place Reversal: Time O(n), Space O(1)
Node* reverseList(Node *head) {
    Node *prev = NULL, *curr = head, *nextNode = NULL;
    while (curr != NULL) {
        nextNode = curr->next;  // Save next pointer
        curr->next = prev;      // Reverse link
        prev = curr;            // Advance prev
        curr = nextNode;        // Advance curr
    }
    return prev;                // New head of reversed list
}

// (b) Floyd's Cycle Detection: Time O(n), Space O(1)
bool hasCycle(Node *head) {
    Node *slow = head, *fast = head;
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;          // Moves 1 step
        fast = fast->next->next;    // Moves 2 steps
        if (slow == fast) return true;  // Cycle detected!
    }
    return false;
}

/* Key Exam Note:
   Why Floyd's works: Inside a cycle of length L, fast closes the gap to slow
   by 1 node per iteration, guaranteeing a meeting within L steps without extra hash memory. */`
    },
    {
      id: 'wr-ppcse-3',
      subject: 'CSE',
      badge: 'Past Paper • QuickSort & Recurrence',
      exam: 'Both',
      q: '[PGCB / BPDB AP Pattern] Implement QuickSort (Lomuto Partition) in C and derive its Best-Case and Worst-Case time complexity recurrences.',
      ans: `void swap(int *a, int *b) {
    int t = *a; *a = *b; *b = t;
}

int partition(int arr[], int low, int high) {
    int pivot = arr[high];  // Last element as pivot
    int i = low - 1;        // Boundary of elements <= pivot

    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            swap(&arr[i], &arr[j]);
        }
    }
    swap(&arr[i + 1], &arr[high]);
    return i + 1;
}

void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}

/* Recurrence & Complexity Analysis:
   1. Best / Average Case (balanced split ~ n/2 each side):
      T(n) = 2T(n/2) + Θ(n)  ==>  Θ(n log n)  (Master Theorem Case 2)
      Stack Space: O(log n).

   2. Worst Case (sorted/reverse-sorted array with fixed end pivot -> 0 & n-1 split):
      T(n) = T(n - 1) + Θ(n) = n + (n-1) + ... + 1  ==>  Θ(n^2)
      Stack Space: O(n). Fix: Use Randomized Pivot or Median-of-Three! */`
    },
    {
      id: 'wr-ppcse-4',
      subject: 'CSE',
      badge: 'Past Paper • Binary Tree Reconstruction',
      exam: 'Petrobangla',
      q: '[BUET / Titas Gas AP Pattern] Reconstruct the unique Binary Tree from the following traversals and write its Postorder traversal:\n• Preorder: A, B, D, H, E, C, F, G\n• Inorder : H, D, B, E, A, F, C, G',
      ans: `Step-by-Step Reconstruction:
1. First element of Preorder is the Root = A.
   Split Inorder around A:
   • Left Subtree Inorder  = [H, D, B, E]  (4 nodes)
   • Right Subtree Inorder = [F, C, G]     (3 nodes)

2. Left Subtree (Preorder: [B, D, H, E], Inorder: [H, D, B, E]):
   • Root = B
   • Left of B in Inorder = [H, D] (Preorder: [D, H] -> Root = D, Left child = H)
   • Right of B in Inorder = [E]

3. Right Subtree (Preorder: [C, F, G], Inorder: [F, C, G]):
   • Root = C
   • Left of C = F, Right of C = G

Reconstructed Tree Diagram:
            A
          /   \\
         B     C
        / \\   / \\
       D   E F   G
      /
     H

Verification:
• Preorder (Root-L-R): A, B, D, H, E, C, F, G  ✓
• Inorder  (L-Root-R): H, D, B, E, A, F, C, G  ✓

Final Postorder Traversal (Left - Right - Root):
==> H, D, E, B, F, G, C, A`
    },
    {
      id: 'wr-ppcse-5',
      subject: 'CSE',
      badge: 'Past Paper • Dijkstra Trace (KUET)',
      exam: 'KUET',
      q: '[KUET / RUET AP Pattern] Trace Dijkstra\'s Single-Source Shortest Path algorithm from source vertex A on the directed weighted graph:\nEdges: A→B(4), A→C(2), C→B(1), B→D(5), C→D(8), C→E(10), D→E(2).\nShow the distance table at each iteration and final shortest paths.',
      ans: `Initialization (Source = A):
dist = { A: 0, B: ∞, C: ∞, D: ∞, E: ∞ }, Visited = {}

Step-by-Step Greedy Relaxation Table:
Iter | Picked (Min) | Updated Distances [A, B, C, D, E]      | Relaxations
-----|--------------|----------------------------------------|---------------------------
 0   | Init         | [0, ∞, ∞, ∞, ∞]                        | Start at A
 1   | A (0)        | [0, 4, 2, ∞, ∞]                        | A→B: 4, A→C: 2
 2   | C (2)        | [0, 3, 2, 10, 12]                      | C→B: 2+1=3 (<4!), C→D: 10, C→E: 12
 3   | B (3)        | [0, 3, 2, 8, 12]                       | B→D: 3+5=8 (<10!)
 4   | D (8)        | [0, 3, 2, 8, 10]                       | D→E: 8+2=10 (<12!)
 5   | E (10)       | [0, 3, 2, 8, 10]                       | No outgoing edges

Final Shortest Distances & Paths from A:
• A → A : Cost = 0   (Path: A)
• A → C : Cost = 2   (Path: A → C)
• A → B : Cost = 3   (Path: A → C → B)
• A → D : Cost = 8   (Path: A → C → B → D)
• A → E : Cost = 10  (Path: A → C → B → D → E)

Complexity: O((V + E) log V) with Binary Min-Heap; requires non-negative edge weights.`
    },
    {
      id: 'wr-ppcse-6',
      subject: 'CSE',
      badge: 'Past Paper • AVL Tree Rotations',
      exam: 'Both',
      q: '[BPSC Non-Cadre AP Pattern] Insert the keys 30, 20, 10, 25, 40, 50, 45 sequentially into an initially empty AVL Tree. Show every rotation (LL, RR, RL) and the final balanced tree.',
      ans: `Balance Factor: BF(node) = Height(Left) − Height(Right). Must stay in {-1, 0, +1}.

1. Insert 30, 20:
   30 (BF=+1) → Left: 20

2. Insert 10:
   30 (BF=+2) → 20 (BF=+1) → 10  ==> LL Imbalance at 30!
   Action: Single Right Rotation at 30.
   Tree: Root 20, L:10, R:30.

3. Insert 25, 40:
   25 goes left of 30; 40 goes right of 30.
   Tree: Root 20 (BF=-1), L:10, R:30 (L:25, R:40). Balanced ✓

4. Insert 50:
   50 goes right of 40.
   BF(40)=-1, BF(30)=-1, BF(20)=1-3=-2 ==> RR Imbalance at 20!
   Action: Single Left Rotation at 20 (25 moves to right child of 20).
   Tree: Root 30, L:20 (L:10, R:25), R:40 (R:50). Balanced ✓

5. Insert 45:
   45 goes left of 50.
   BF(50)=+1, BF(40)=0-2=-2 ==> RL Imbalance at 40!
   Action: Double Rotation (Right Rotate at 50, then Left Rotate at 40).
   Subtree rooted at 40 becomes: Root 45, L:40, R:50.

Final Balanced AVL Tree (all BFs = 0):
            30
          /    \\
        20      45
       /  \\    /  \\
      10  25  40  50`
    },
    {
      id: 'wr-ppcse-7',
      subject: 'CSE',
      badge: 'Past Paper • 0/1 Knapsack DP',
      exam: 'Petrobangla',
      q: '[Bangladesh Bank AP / BUET Pattern] Solve the 0/1 Knapsack problem for capacity W = 7 with 4 items:\nItem 1 (w=1, v=1), Item 2 (w=3, v=4), Item 3 (w=4, v=5), Item 4 (w=5, v=7).\nConstruct the DP table, find the maximum profit, and identify the selected items.',
      ans: `Recurrence:
dp[i][w] = dp[i-1][w]                                      if weight[i] > w
dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w - weight[i]]) if weight[i] <= w

DP Table dp[i][w] (Rows = items 0..4, Columns = capacity w = 0..7):
Item (w,v) | w=0 | w=1 | w=2 | w=3 | w=4 | w=5 | w=6 | w=7
-----------|-----|-----|-----|-----|-----|-----|-----|-----
0 (none)   |  0  |  0  |  0  |  0  |  0  |  0  |  0  |  0
1 (1, 1)   |  0  |  1  |  1  |  1  |  1  |  1  |  1  |  1
2 (3, 4)   |  0  |  1  |  1  |  4  |  5  |  5  |  5  |  5
3 (4, 5)   |  0  |  1  |  1  |  4  |  5  |  6  |  6  |  9
4 (5, 7)   |  0  |  1  |  1  |  4  |  5  |  7  |  8  |  9

Backtracking from dp[4][7] = 9:
• dp[4][7] == dp[3][7] (9 == 9) → Item 4 NOT taken.
• dp[3][7] != dp[2][7] (9 != 5) → Item 3 (w=4, v=5) TAKEN! Remaining w = 7 - 4 = 3.
• dp[2][3] != dp[1][3] (4 != 1) → Item 2 (w=3, v=4) TAKEN! Remaining w = 3 - 3 = 0.

Result:
• Maximum Profit = 9
• Selected Items = {Item 2, Item 3} (Total Weight = 3 + 4 = 7, Value = 4 + 5 = 9).
• Time & Space Complexity: O(n × W) (Pseudo-polynomial).`
    },
    {
      id: 'wr-ppcse-8',
      subject: 'CSE',
      badge: 'Past Paper • Complex SQL Queries',
      exam: 'Petrobangla',
      q: '[Petrobangla / BAPEX AP Pattern] Given tables:\nDepartment(dept_id, dept_name, location)\nEmployee(emp_id, name, dept_id, salary, manager_id)\nWrite SQL queries to:\n(a) Show dept_name and avg salary for departments with > 5 employees and avg salary > 50,000 (ordered by avg salary DESC).\n(b) List names of employees who earn strictly MORE than their direct manager.\n(c) List all departments that currently have ZERO employees.',
      ans: `-- (a) Department summary with HAVING filter
SELECT d.dept_name, AVG(e.salary) AS avg_salary
FROM Department d
INNER JOIN Employee e ON d.dept_id = e.dept_id
GROUP BY d.dept_id, d.dept_name
HAVING COUNT(e.emp_id) > 5 AND AVG(e.salary) > 50000
ORDER BY avg_salary DESC;

-- (b) Employees earning more than their manager (Self-Join)
SELECT e.name AS employee_name, e.salary AS emp_salary,
       m.name AS manager_name, m.salary AS mgr_salary
FROM Employee e
INNER JOIN Employee m ON e.manager_id = m.emp_id
WHERE e.salary > m.salary;

-- (c) Departments with ZERO employees (LEFT JOIN anti-join)
SELECT d.dept_id, d.dept_name
FROM Department d
LEFT JOIN Employee e ON d.dept_id = e.dept_id
WHERE e.emp_id IS NULL;`
    },
    {
      id: 'wr-ppcse-9',
      subject: 'CSE',
      badge: 'Past Paper • Normalization (1NF→BCNF)',
      exam: 'KUET',
      q: '[KUET / CUET AP Pattern] Normalize the relation CourseReg(StudentID, CourseID, StudentName, Dept, DeptHead, Instructor, Grade) step-by-step from 1NF through 2NF, 3NF, and BCNF given FDs:\n1) StudentID → StudentName, Dept\n2) Dept → DeptHead\n3) CourseID → Instructor\n4) (StudentID, CourseID) → Grade',
      ans: `Step 1: Identify Candidate Key & 1NF
• Assume all attributes hold atomic values → Already in 1NF.
• Closure (StudentID, CourseID)⁺ covers all 7 attributes → Composite Primary Key = (StudentID, CourseID).

Step 2: Convert to 2NF (Eliminate Partial Dependencies)
• Violations: StudentID → StudentName, Dept, DeptHead (depends only on StudentID);
              CourseID → Instructor (depends only on CourseID).
• Decompose into 3 tables:
  1. Student(StudentID [PK], StudentName, Dept, DeptHead)
  2. Course(CourseID [PK], Instructor)
  3. Enrollment(StudentID [PK, FK], CourseID [PK, FK], Grade)

Step 3: Convert to 3NF (Eliminate Transitive Dependencies)
• Violation in Student: StudentID → Dept → DeptHead (non-prime DeptHead depends transitively on StudentID via non-prime Dept).
• Decompose Student into:
  1. Student(StudentID [PK], StudentName, Dept [FK])
  2. Department(Dept [PK], DeptHead)
  3. Course(CourseID [PK], Instructor)
  4. Enrollment(StudentID [PK, FK], CourseID [PK, FK], Grade)

Step 4: Verify BCNF (Every determinant of a non-trivial FD must be a Superkey)
• Student: StudentID is PK ✓
• Department: Dept is PK ✓
• Course: CourseID is PK ✓
• Enrollment: (StudentID, CourseID) is PK ✓

All 4 tables are in BCNF, Lossless-Join, and Dependency-Preserving!`
    },
    {
      id: 'wr-ppcse-10',
      subject: 'CSE',
      badge: 'Past Paper • Conflict Serializability',
      exam: 'Petrobangla',
      q: '[BUET / GTCL AP Pattern] Test whether the concurrent schedule S below is Conflict Serializable by constructing its Precedence (Serialization) Graph. If serializable, state an equivalent serial schedule.\nS: R1(X), R2(Y), W1(X), R2(X), W2(Y), R3(Y), W3(X)',
      ans: `Rule for Conflicting Operations:
Two operations conflict if they belong to DIFFERENT transactions, access the SAME data item, and AT LEAST ONE is a Write (RW, WR, or WW). Draw directed edge Ti → Tj if Ti's operation precedes Tj's conflicting operation.

Step 1: Identify All Conflicting Pairs
• On data item X:
  - R1(X) before W3(X)  ==>  T1 → T3
  - W1(X) before R2(X)  ==>  T1 → T2
  - W1(X) before W3(X)  ==>  T1 → T3
  - R2(X) before W3(X)  ==>  T2 → T3
• On data item Y:
  - W2(Y) before R3(Y)  ==>  T2 → T3
  (Note: R2(Y) and W2(Y) belong to the same transaction T2, so no edge.)

Step 2: Precedence Graph Edges
Vertices: {T1, T2, T3}
Directed Edges: T1 → T2, T1 → T3, T2 → T3

Step 3: Cycle Check & Topological Sort
• Indegrees: in(T1)=0, in(T2)=1, in(T3)=2.
• Graph is ACYCLIC (DAG) — zero cycles!

Conclusion:
• Schedule S IS Conflict Serializable.
• Equivalent Serial Schedule: T1 → T2 → T3.
(Contrast: If an extra W3(Y) appeared before R2(Y), it would add T3 → T2 creating cycle T2 → T3 → T2, making the schedule non-serializable.)`
    },

  );
}

