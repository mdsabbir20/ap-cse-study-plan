// Petrobangla & BUET Pattern Core Question Pack (+110 Authentic BUET-Style CSE & Petrobangla MCQs)
// Tagged for Petrobangla (BUET Question Setter) — C, SQL, Subnetting, OS, DSA/OOP & Petrobangla Energy

MCQ_BANK.push(
  // ==================== BUET-PATTERN C PROGRAMMING & POINTER TRAPS (20) ====================
  {
    id: 'mcq-bp-1', subject: 'CSE', topic: 'C Programming', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the output of: int a = (1, 2, 3); printf("%d", a); in C?',
    options: ['1', '2', '3', 'Compilation error'],
    ans: 2,
    exp: 'The comma operator evaluates expressions left-to-right and returns the LAST value (3). So a = 3!'
  },
  {
    id: 'mcq-bp-2', subject: 'CSE', topic: 'C Programming', exam: 'Petrobangla',
    q: '[BUET Pattern] What does static int count = 0; inside a recursive function f(3) do across recursive calls?',
    options: ['Resets to 0 on every call', 'Retains and shares its updated value across ALL recursive calls', 'Causes stack overflow', 'Stored on stack'],
    ans: 1,
    exp: 'A static local variable is initialized ONLY ONCE in the Data/BSS segment and keeps its value across every function invocation.'
  },
  {
    id: 'mcq-bp-3', subject: 'CSE', topic: 'C Pointers', exam: 'Petrobangla',
    q: '[BUET Pattern] In C, if int a[5] = {10, 20, 30, 40, 50}; what is the value of 3[a]?',
    options: ['Compilation error', '30', '40', 'Address of 40'],
    ans: 2,
    exp: 'In C, a[i] is defined as *(a + i), which equals *(i + a) == i[a]. So 3[a] == a[3] == 40!'
  },
  {
    id: 'mcq-bp-4', subject: 'CSE', topic: 'C Programming', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the output of: int x = 10; printf("%d", sizeof(x++)); printf(" %d", x);',
    options: ['4 11', '4 10', '8 11', '2 10'],
    ans: 1,
    exp: 'sizeof() is evaluated at COMPILE TIME! Expressions inside sizeof(x++) are NOT executed at runtime, so x stays 10 (prints "4 10").'
  },
  {
    id: 'mcq-bp-5', subject: 'CSE', topic: 'C Programming', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the output of: unsigned int x = 0; x = x - 1; if (x > 0) printf("Pos"); else printf("Neg");',
    options: ['Pos', 'Neg', '0', 'Runtime error'],
    ans: 0,
    exp: 'Unsigned integer underflow wraps 0 − 1 to UINT_MAX (4294967295), which is > 0 → prints "Pos"!'
  },
  {
    id: 'mcq-bp-6', subject: 'CSE', topic: 'C Pointers', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the difference between char s[] = "BUET"; and char *p = "BUET"; in C?',
    options: ['No difference', 's[] is a mutable array on stack; *p points to read-only string literal (modifying p[0] causes UB/crash)', '*p is mutable, s[] is read-only', 's[] has no null terminator'],
    ans: 1,
    exp: 's[] copies characters into modifiable stack array; p points to read-only memory (.rodata), so p[0]=\'K\' causes Segmentation Fault!'
  },
  {
    id: 'mcq-bp-7', subject: 'CSE', topic: 'C Programming', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the output of: int a = 5, b = 10; int c = (a > b) ? a : b; printf("%d", c);',
    options: ['5', '10', '0', '1'],
    ans: 1,
    exp: 'Ternary operator: since 5 > 10 is false, it evaluates and returns b = 10.'
  },
  {
    id: 'mcq-bp-8', subject: 'CSE', topic: 'C Programming', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the output of: int i = 0; while (i < 5) { if (i == 3) break; printf("%d", i); i++; }',
    options: ['01234', '012', '0123', '123'],
    ans: 1,
    exp: 'Prints 0, 1, 2; when i becomes 3, break exits the loop immediately before printing 3 → "012".'
  },
  {
    id: 'mcq-bp-9', subject: 'CSE', topic: 'C Programming', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the output of: printf("%d", 10 == 10 == 10); in C?',
    options: ['1', '0', '10', 'Error'],
    ans: 1,
    exp: '== is left-associative: (10 == 10) evaluates to 1 (true). Then (1 == 10) evaluates to 0 (false)!'
  },
  {
    id: 'mcq-bp-10', subject: 'CSE', topic: 'C Pointers', exam: 'Petrobangla',
    q: '[BUET Pattern] If int a[3][4]; is stored in row-major order starting at address 1000 (4-byte int), what is the address of a[1][2]?',
    options: ['1024', '1020', '1016', '1028'],
    ans: 0,
    exp: 'Row-major formula: Base + (i × cols + j) × sizeof(int) = 1000 + (1×4 + 2) × 4 = 1000 + 24 = 1024!'
  },
  {
    id: 'mcq-bp-11', subject: 'CSE', topic: 'C Programming', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the output of: int a = 8; printf("%d", a >> 2); in C?',
    options: ['32', '4', '2', '1'],
    ans: 2,
    exp: 'Right shift by 2 divides by 2² = 4 → 8 / 4 = 2.'
  },
  {
    id: 'mcq-bp-12', subject: 'CSE', topic: 'C Programming', exam: 'Petrobangla',
    q: '[BUET Pattern] What does the C expression (a ^ a) always evaluate to for any integer a?',
    options: ['a', '1', '0', '−1'],
    ans: 2,
    exp: 'XOR of any number with itself is ALWAYS 0 (used to find the unique non-duplicate number in an array in O(n) time & O(1) space!).'
  },
  {
    id: 'mcq-bp-13', subject: 'CSE', topic: 'C Programming', exam: 'Petrobangla',
    q: '[BUET Pattern] Which function safely reads a line of text with spaces into buffer char buf[50] without buffer overflow?',
    options: ['gets(buf)', 'scanf("%s", buf)', 'fgets(buf, sizeof(buf), stdin)', 'getchar(buf)'],
    ans: 2,
    exp: 'gets() is removed in C11 due to buffer overflow vulnerability; scanf("%s") stops at space; fgets() bounds max bytes safely!'
  },
  {
    id: 'mcq-bp-14', subject: 'CSE', topic: 'C Dynamic Memory', exam: 'Petrobangla',
    q: '[BUET Pattern] What does malloc() return when the operating system cannot allocate the requested heap memory?',
    options: ['0xFFFF', 'NULL', '-1', 'Garbage pointer'],
    ans: 1,
    exp: 'malloc/calloc/realloc return NULL on failure; always check if (ptr == NULL) before dereferencing.'
  },
  {
    id: 'mcq-bp-15', subject: 'CSE', topic: 'C Programming', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the output of: int x = 5; printf("%d", !x); printf(" %d", !!x);',
    options: ['0 1', '1 0', '-5 5', '0 5'],
    ans: 0,
    exp: 'Logical NOT of any non-zero value is 0 (!5 = 0). Logical NOT of 0 is 1 (!!5 = 1) → "0 1".'
  },
  {
    id: 'mcq-bp-16', subject: 'CSE', topic: 'C Pointers', exam: 'Petrobangla',
    q: '[BUET Pattern] On a 64-bit OS, what are sizeof(int*), sizeof(char*), and sizeof(double*)?',
    options: ['4, 1, 8 bytes', '8, 8, 8 bytes (all pointers have identical size)', '4, 4, 4 bytes', 'Depends on pointed array length'],
    ans: 1,
    exp: 'Every pointer stores a memory address! On 64-bit systems, ALL pointer types are 8 bytes (4 bytes on 32-bit).'
  },
  {
    id: 'mcq-bp-17', subject: 'CSE', topic: 'C Programming', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the output of: char c = \'A\'; printf("%c %d", c + 2, c);',
    options: ['C 65', 'C 67', 'B 65', 'A2 65'],
    ans: 0,
    exp: 'ASCII of \'A\' is 65 (\'a\' is 97, \'0\' is 48). c + 2 = 67 = \'C\', while c itself remains 65 → "C 65".'
  },
  {
    id: 'mcq-bp-18', subject: 'CSE', topic: 'C Programming', exam: 'Petrobangla',
    q: '[BUET Pattern] How many times does "do { printf("X"); } while (0);" print X?',
    options: ['0 times', '1 time', 'Infinite times', 'Compilation error'],
    ans: 1,
    exp: 'do-while is an exit-controlled loop: body executes AT LEAST ONCE even if the condition is false (0).'
  },
  {
    id: 'mcq-bp-19', subject: 'CSE', topic: 'C Recursion', exam: 'Petrobangla',
    q: '[BUET Pattern] What does int f(int n){ return n==0 ? 0 : (n%10) + f(n/10); } compute for f(456)?',
    options: ['654', '15 (sum of digits)', '3 (count of digits)', '120'],
    ans: 1,
    exp: 'Extracts last digit (n%10) and adds recursively to f(n/10): 6 + 5 + 4 + 0 = 15!'
  },
  {
    id: 'mcq-bp-20', subject: 'CSE', topic: 'C Programming', exam: 'Petrobangla',
    q: '[BUET Pattern] Which C header declares malloc(), calloc(), free(), atoi(), and exit()?',
    options: ['<stdio.h>', '<stdlib.h>', '<string.h>', '<math.h>'],
    ans: 1,
    exp: '<stdlib.h> (Standard Library) declares dynamic memory allocation, conversions, random numbers, and exit().'
  },

  // ==================== BUET-PATTERN DBMS & SQL (20) ====================
  {
    id: 'mcq-bp-21', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Petrobangla',
    q: '[BUET Pattern] Table T has 5 rows with column val = {10, 20, NULL, 30, NULL}. What does SELECT AVG(val), COUNT(val), COUNT(*) FROM T return?',
    options: ['12, 5, 5', '20, 3, 5', '20, 5, 5', 'NULL, 3, 5'],
    ans: 1,
    exp: 'Aggregate functions AVG/SUM/COUNT(col) IGNORE NULLs! Sum=60, non-null count=3 → AVG=60/3=20, COUNT(val)=3, COUNT(*)=5.'
  },
  {
    id: 'mcq-bp-22', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Petrobangla',
    q: '[BUET Pattern] Why is "WHERE id NOT IN (SELECT mgr_id FROM Emp)" dangerous if mgr_id contains a single NULL?',
    options: ['Runs slowly only', 'Returns ZERO rows because "x != NULL" evaluates to UNKNOWN', 'Throws syntax error', 'Deletes NULL rows'],
    ans: 1,
    exp: 'Classic BUET SQL trap! NOT IN fails silently if the subquery returns ANY NULL. Always filter "WHERE mgr_id IS NOT NULL" or use NOT EXISTS!'
  },
  {
    id: 'mcq-bp-23', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Petrobangla',
    q: '[BUET Pattern] Table A has IDs {1, 2, 3} and Table B has IDs {2, 3, 4}. How many rows do INNER JOIN, LEFT JOIN, and FULL OUTER JOIN return?',
    options: ['2, 3, 4', '2, 2, 6', '3, 3, 4', '2, 4, 6'],
    ans: 0,
    exp: 'Matching = {2,3} (2 rows). LEFT keeps {1,2,3} (3 rows). FULL OUTER keeps {1,2,3,4} (4 rows).'
  },
  {
    id: 'mcq-bp-24', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Petrobangla',
    q: '[BUET Pattern] Which SQL clause removes duplicate rows from the SELECT output?',
    options: ['UNIQUE', 'DISTINCT', 'DIFFERENT', 'ONLY'],
    ans: 1,
    exp: 'SELECT DISTINCT dept FROM Employee; returns unique department names.'
  },
  {
    id: 'mcq-bp-25', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Petrobangla',
    q: '[BUET Pattern] Given R(A, B, C, D) with FDs {A→B, B→C, C→D}. What is the Candidate Key of R?',
    options: ['A', 'AB', 'ABCD', 'D'],
    ans: 0,
    exp: 'Attribute closure A+ = {A, B, C, D} covers ALL attributes, so {A} alone is the unique Candidate Key!'
  },
  {
    id: 'mcq-bp-26', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Petrobangla',
    q: '[BUET Pattern] In R(A, B, C, D) with PK = A and FDs {A→B, B→C, C→D}, what is the HIGHEST Normal Form satisfied?',
    options: ['1NF only', '2NF (violates 3NF due to transitive B→C, C→D)', '3NF', 'BCNF'],
    ans: 1,
    exp: 'Single-attribute PK means NO partial dependency (so 2NF holds), but non-key B→C and C→D are transitive dependencies → violates 3NF!'
  },
  {
    id: 'mcq-bp-27', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Petrobangla',
    q: '[BUET Pattern] Which SQL keyword checks whether a correlated subquery returns AT LEAST ONE row (short-circuiting on first match)?',
    options: ['IN', 'EXISTS', 'BETWEEN', 'ANY'],
    ans: 1,
    exp: 'EXISTS returns TRUE immediately upon finding the first matching row and handles NULLs safely.'
  },
  {
    id: 'mcq-bp-28', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Petrobangla',
    q: '[BUET Pattern] Which constraint guarantees a column like "salary" is always strictly greater than 0?',
    options: ['UNIQUE', 'CHECK (salary > 0)', 'DEFAULT', 'FOREIGN KEY'],
    ans: 1,
    exp: 'CHECK constraint enforces domain/business rules directly at the database level.'
  },
  {
    id: 'mcq-bp-29', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Petrobangla',
    q: '[BUET Pattern] In SQL, what does "ON DELETE CASCADE" on a Foreign Key do when a parent row is deleted?',
    options: ['Blocks deletion with an error', 'Automatically deletes all dependent child rows referencing that parent', 'Sets parent PK to NULL', 'Deletes the entire database'],
    ans: 1,
    exp: 'ON DELETE CASCADE automatically removes child records; ON DELETE SET NULL sets child FKs to NULL; RESTRICT blocks deletion.'
  },
  {
    id: 'mcq-bp-30', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the difference between a Stored Procedure and a SQL Function?',
    options: ['No difference', 'A Function MUST return a value and can be called inside SELECT; a Stored Procedure may return 0/multiple results via OUT params and supports transactions', 'Functions can run DROP TABLE', 'Stored procedures cannot take parameters'],
    ans: 1,
    exp: 'Functions return a value (usable in SELECT/WHERE); Stored Procedures execute full business logic & CALL statements.'
  },
  {
    id: 'mcq-bp-31', subject: 'CSE', topic: 'DBMS', exam: 'Petrobangla',
    q: '[BUET Pattern] Which ACID property is enforced by Concurrency Control protocols like 2PL and MVCC?',
    options: ['Atomicity', 'Isolation', 'Durability', 'Consistency only'],
    ans: 1,
    exp: 'Isolation ensures concurrent transactions execute without interfering (enforced by 2PL/MVCC); Atomicity & Durability are enforced by Recovery Manager (WAL).'
  },
  {
    id: 'mcq-bp-32', subject: 'CSE', topic: 'DBMS', exam: 'Petrobangla',
    q: '[BUET Pattern] What is Lossless-Join Decomposition in Normalization?',
    options: ['Dropping unused columns', 'Joining the decomposed sub-tables reproduces the EXACT original table with NO spurious extra tuples', 'Deleting NULL rows', 'Compressing table storage'],
    ans: 1,
    exp: 'Decomposition of R into R1 & R2 is lossless iff (R1 ∩ R2) is a Super Key of R1 or R2!'
  },
  {
    id: 'mcq-bp-33', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Petrobangla',
    q: '[BUET Pattern] Which SQL command adds a new column "phone VARCHAR(20)" to an existing table Employee?',
    options: ['UPDATE Employee ADD phone VARCHAR(20);', 'ALTER TABLE Employee ADD phone VARCHAR(20);', 'INSERT COLUMN phone INTO Employee;', 'MODIFY TABLE Employee ADD phone;'],
    ans: 1,
    exp: 'ALTER TABLE is the DDL command for adding, modifying, or dropping columns & constraints.'
  },
  {
    id: 'mcq-bp-34', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Petrobangla',
    q: '[BUET Pattern] What does "SELECT * FROM Emp ORDER BY salary DESC LIMIT 1 OFFSET 2;" return?',
    options: ['Highest salary', '2nd highest salary', '3rd highest salary (skips first 2)', 'Lowest salary'],
    ans: 2,
    exp: 'OFFSET 2 skips rows 1 and 2, returning row #3 (3rd highest salary — use DISTINCT if ties exist!).'
  },
  {
    id: 'mcq-bp-35', subject: 'CSE', topic: 'DBMS', exam: 'Petrobangla',
    q: '[BUET Pattern] What does MVCC (Multi-Version Concurrency Control — used in PostgreSQL/InnoDB) achieve?',
    options: ['Locks entire table on SELECT', 'Readers never block writers and writers never block readers by keeping row snapshots', 'Disables transactions', 'Removes primary keys'],
    ans: 1,
    exp: 'MVCC gives each transaction a consistent point-in-time snapshot, boosting high-concurrency throughput dramatically.'
  },
  {
    id: 'mcq-bp-36', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Petrobangla',
    q: '[BUET Pattern] Which SQL wildcard operator searches inclusive range "salary >= 30000 AND salary <= 50000"?',
    options: ['salary IN (30000, 50000)', 'salary BETWEEN 30000 AND 50000', 'salary RANGE 30000 TO 50000', 'salary LIKE 30000-50000'],
    ans: 1,
    exp: 'BETWEEN a AND b is INCLUSIVE of both endpoints (a and b)!'
  },
  {
    id: 'mcq-bp-37', subject: 'CSE', topic: 'DBMS', exam: 'Petrobangla',
    q: '[BUET Pattern] In ER diagrams, a double oval represents a ____ attribute, and a dashed oval represents a ____ attribute.',
    options: ['Key, Composite', 'Multivalued, Derived', 'Weak, Foreign', 'Primary, Optional'],
    ans: 1,
    exp: 'Double oval = Multivalued (e.g. multiple phone numbers); Dashed oval = Derived (e.g. Age derived from Date of Birth).'
  },
  {
    id: 'mcq-bp-38', subject: 'CSE', topic: 'DBMS', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the main purpose of Database Sharding (Horizontal Partitioning)?',
    options: ['Encrypting columns', 'Distributing rows across multiple database servers to scale massive data & traffic horizontally', 'Normalizing to 3NF', 'Running backups'],
    ans: 1,
    exp: 'Sharding splits a huge table horizontally (e.g. by region or customer_id range) across separate DB nodes.'
  },
  {
    id: 'mcq-bp-39', subject: 'CSE', topic: 'DBMS & SQL', exam: 'Petrobangla',
    q: '[BUET Pattern] In SQL, which statement about PRIMARY KEY vs UNIQUE constraint is TRUE?',
    options: ['Both allow NULLs', 'A table can have only ONE Primary Key (NO NULLs), but MULTIPLE Unique constraints (can allow NULLs)', 'Unique key cannot be indexed', 'Primary key allows duplicates'],
    ans: 1,
    exp: 'One PK per table (NOT NULL + UNIQUE); multiple UNIQUE keys allowed (e.g. nid, email, phone).'
  },
  {
    id: 'mcq-bp-40', subject: 'CSE', topic: 'DBMS', exam: 'Petrobangla',
    q: '[BUET Pattern] Which transaction state occurs right after the final SQL statement executes, BEFORE changes are permanently written to disk?',
    options: ['Active', 'Partially Committed', 'Committed', 'Aborted'],
    ans: 1,
    exp: 'States: Active → Partially Committed → Committed (or Failed → Aborted).'
  },

  // ==================== BUET-PATTERN NETWORKING & SUBNETTING (20) ====================
  {
    id: 'mcq-bp-41', subject: 'CSE', topic: 'Computer Networks', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the Network ID of host 192.168.10.145/26?',
    options: ['192.168.10.0', '192.168.10.64', '192.168.10.128', '192.168.10.192'],
    ans: 2,
    exp: '/26 block size = 64. Subnets: 0, 64, 128, 192. Since 145 lies in 128–191 → Network ID = 192.168.10.128!'
  },
  {
    id: 'mcq-bp-42', subject: 'CSE', topic: 'Computer Networks', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the Last Usable Host IP of subnet 10.0.5.32/27?',
    options: ['10.0.5.62', '10.0.5.63', '10.0.5.64', '10.0.5.61'],
    ans: 0,
    exp: '/27 block size = 32. Subnet 32–63: Network=.32, First=.33, Last Usable=.62, Broadcast=.63!'
  },
  {
    id: 'mcq-bp-43', subject: 'CSE', topic: 'Computer Networks', exam: 'Petrobangla',
    q: '[BUET Pattern] Which CIDR prefix is the MOST IP-efficient choice for a Point-to-Point router link needing ONLY 2 usable IPs?',
    options: ['/28', '/29', '/30 (255.255.255.252)', '/24'],
    ans: 2,
    exp: '/30 has 2 host bits → 2² − 2 = exactly 2 usable IPs (zero wasted addresses on router-to-router links!).'
  },
  {
    id: 'mcq-bp-44', subject: 'CSE', topic: 'Computer Networks', exam: 'Petrobangla',
    q: '[BUET Pattern] How many /26 subnets can be created from a single /24 network?',
    options: ['2', '4', '8', '16'],
    ans: 1,
    exp: 'Borrowed bits = 26 − 24 = 2 → Number of subnets = 2² = 4 subnets.'
  },
  {
    id: 'mcq-bp-45', subject: 'CSE', topic: 'Computer Networks', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the default Subnet Mask of a Class B IPv4 address (128–191)?',
    options: ['255.0.0.0 (/8)', '255.255.0.0 (/16)', '255.255.255.0 (/24)', '255.255.255.128 (/25)'],
    ans: 1,
    exp: 'Class A = /8 (255.0.0.0), Class B = /16 (255.255.0.0), Class C = /24 (255.255.255.0).'
  },
  {
    id: 'mcq-bp-46', subject: 'CSE', topic: 'Computer Networks', exam: 'Petrobangla',
    q: '[BUET Pattern] Which of the following IPv4 addresses is a PUBLIC (routable on the Internet) IP?',
    options: ['10.25.4.1', '172.20.10.5', '192.168.1.100', '172.35.10.5'],
    ans: 3,
    exp: 'Class B Private range is strictly 172.16.0.0 – 172.31.255.255! So 172.35.10.5 is a PUBLIC IP!'
  },
  {
    id: 'mcq-bp-47', subject: 'CSE', topic: 'Computer Networks', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the IPv4 Limited Broadcast address (sent to all hosts on the local LAN segment)?',
    options: ['0.0.0.0', '127.0.0.1', '255.255.255.255', '224.0.0.1'],
    ans: 2,
    exp: '255.255.255.255 = Limited Broadcast (routers do not forward it); 127.0.0.1 = Loopback; 224.x.x.x = Multicast.'
  },
  {
    id: 'mcq-bp-48', subject: 'CSE', topic: 'Computer Networks', exam: 'Petrobangla',
    q: '[BUET Pattern] Which Transport Layer protocol is used by DNS queries (standard lookup), DHCP, TFTP, and SNMP?',
    options: ['TCP only', 'UDP', 'ICMP', 'ARP'],
    ans: 1,
    exp: 'Standard DNS queries (<512B), DHCP, TFTP, SNMP, VoIP use fast connectionless UDP (DNS zone transfers use TCP 53).'
  },
  {
    id: 'mcq-bp-49', subject: 'CSE', topic: 'Computer Networks', exam: 'Petrobangla',
    q: '[BUET Pattern] How many packets are exchanged during a clean TCP connection TERMINATION?',
    options: ['2-way handshake', '3-way handshake', '4-way handshake (FIN, ACK, FIN, ACK)', '1 RST packet'],
    ans: 2,
    exp: 'TCP is full-duplex: each side closes independently → FIN → ACK → FIN → ACK (4-way teardown).'
  },
  {
    id: 'mcq-bp-50', subject: 'CSE', topic: 'Computer Networks', exam: 'Petrobangla',
    q: '[BUET Pattern] Which OSI layer performs Encryption/Decryption, Data Compression, and Character Encoding (ASCII/UTF-8)?',
    options: ['Session Layer (L5)', 'Presentation Layer (L6)', 'Transport Layer (L4)', 'Network Layer (L3)'],
    ans: 1,
    exp: 'Layer 6 (Presentation Layer) handles syntax translation, compression, and encryption (SSL/TLS).'
  },
  {
    id: 'mcq-bp-51', subject: 'CSE', topic: 'Computer Networks', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the standard maximum Ethernet frame payload size (MTU)?',
    options: ['512 bytes', '1,500 bytes', '4,096 bytes', '65,535 bytes'],
    ans: 1,
    exp: 'Standard Ethernet II MTU (Maximum Transmission Unit) is 1,500 bytes (larger IP packets get fragmented).'
  },
  {
    id: 'mcq-bp-52', subject: 'CSE', topic: 'Computer Networks', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the difference between a Hub and a Switch when Host A sends a frame to Host B?',
    options: ['Both flood all ports always', 'A Hub floods ALL ports (Layer 1); a Switch forwards ONLY to Host B\'s learned MAC port (Layer 2)', 'A Switch uses IP addresses', 'A Hub uses VLANs'],
    ans: 1,
    exp: 'Switches maintain a CAM (MAC Address) table mapping MAC → Port, dramatically cutting collisions & unnecessary traffic.'
  },
  {
    id: 'mcq-bp-53', subject: 'CSE', topic: 'Computer Networks', exam: 'Petrobangla',
    q: '[BUET Pattern] In IPv6, what is the Loopback address (equivalent to IPv4 127.0.0.1)?',
    options: ['::0', '::1', 'fe80::1', 'ff02::1'],
    ans: 1,
    exp: 'IPv6 loopback = ::1 (127 zeros followed by 1); :: = unspecified (0.0.0.0); fe80::/10 = Link-Local.'
  },
  {
    id: 'mcq-bp-54', subject: 'CSE', topic: 'Computer Networks', exam: 'Petrobangla',
    q: '[BUET Pattern] Which DNS record maps a domain name to an IPv4 address vs an IPv6 address vs Mail Server?',
    options: ['A (IPv4), AAAA (IPv6), MX (Mail)', 'CNAME (IPv4), A (IPv6), PTR (Mail)', 'NS (IPv4), TXT (IPv6), MX (Mail)', 'MX (IPv4), A (IPv6), SOA (Mail)'],
    ans: 0,
    exp: 'A = IPv4 (32-bit), AAAA = IPv6 (128-bit = 4×32), MX = Mail Exchange, CNAME = Alias, PTR = Reverse DNS.'
  },
  {
    id: 'mcq-bp-55', subject: 'CSE', topic: 'Computer Networks', exam: 'Petrobangla',
    q: '[BUET Pattern] In TCP Sliding Window protocol, what happens if the Sender receives 3 Duplicate ACKs for the same packet?',
    options: ['Connection closes', 'Fast Retransmit triggers immediately without waiting for timeout', 'Window doubles', 'Switches to UDP'],
    ans: 1,
    exp: '3 Duplicate ACKs signal a single lost packet while later packets still arrive → TCP triggers Fast Retransmit & Fast Recovery!'
  },
  {
    id: 'mcq-bp-56', subject: 'CSE', topic: 'Cyber Security', exam: 'Petrobangla',
    q: '[BUET Pattern] In Public Key Infrastructure (PKI), who digitally signs and issues trusted SSL/TLS certificates for websites?',
    options: ['ISP', 'Certificate Authority (CA — e.g. Let\'s Encrypt, DigiCert)', 'DNS Root Server', 'MAC Vendor'],
    ans: 1,
    exp: 'A trusted CA verifies domain ownership and signs the server\'s public key certificate so browsers trust HTTPS.'
  },
  {
    id: 'mcq-bp-57', subject: 'CSE', topic: 'Cyber Security', exam: 'Petrobangla',
    q: '[BUET Pattern] What is a Man-in-the-Middle (MITM) attack, and what best defeats it on public Wi-Fi?',
    options: ['Deleting files; Antivirus', 'Attacker intercepts/alters traffic between client & server; Defeated by HTTPS/TLS + VPN', 'Flooding RAM; Swap', 'Guessing password; Captcha'],
    ans: 1,
    exp: 'End-to-end TLS certificate verification + VPN encryption prevents MITM eavesdropping and tampering.'
  },
  {
    id: 'mcq-bp-58', subject: 'CSE', topic: 'Cyber Security', exam: 'Petrobangla',
    q: '[BUET Pattern] What is a DMZ (Demilitarized Zone) in enterprise network security (like Petrobangla\'s Data Center)?',
    options: ['Unprotected guest Wi-Fi', 'A buffer subnet between the public Internet and internal LAN hosting public-facing servers (Web/Mail) so internal DB stays isolated', 'An offline hard drive', 'A type of virus'],
    ans: 1,
    exp: 'If a public web server in the DMZ is compromised, an internal firewall still protects core internal databases & ERP.'
  },
  {
    id: 'mcq-bp-59', subject: 'CSE', topic: 'Cyber Security', exam: 'Petrobangla',
    q: '[BUET Pattern] What is Multi-Factor Authentication (MFA)?',
    options: ['Using 2 different passwords', 'Verifying identity using 2+ distinct factors: Something you KNOW (password) + HAVE (OTP/phone) + ARE (biometric)', 'Changing password weekly', 'Using VPN'],
    ans: 1,
    exp: 'Combining independent factors (Knowledge + Possession + Inherence) stops >99% of credential-stuffing attacks.'
  },
  {
    id: 'mcq-bp-60', subject: 'CSE', topic: 'Cyber Security', exam: 'Petrobangla',
    q: '[BUET Pattern] What is Ransomware and what is the #1 defense against losing organizational data to it?',
    options: ['Ad popups; Adblocker', 'Malware that encrypts files and demands ransom; #1 defense = Immutable Offline/Off-site Backups + Patching', 'Slow CPU; RAM upgrade', 'SQL bug; Index'],
    ans: 1,
    exp: 'Offline/immutable 3-2-1 backups let you restore clean systems without ever paying attackers!'
  },

  // ==================== BUET-PATTERN OS, DSA & OOP (30) ====================
  {
    id: 'mcq-bp-61', subject: 'CSE', topic: 'Operating Systems', exam: 'Petrobangla',
    q: '[BUET Pattern] 3 processes each need a MAXIMUM of 4 identical resources. What is the MINIMUM number of resources needed to GUARANTEE zero Deadlock?',
    options: ['9', '10', '12', '8'],
    ans: 1,
    exp: 'Deadlock-free formula: R ≥ Σ(Max_i − 1) + 1 = 3 × (4 − 1) + 1 = 9 + 1 = 10 resources! (Guaranteed BUET/GATE math!)'
  },
  {
    id: 'mcq-bp-62', subject: 'CSE', topic: 'Operating Systems', exam: 'Petrobangla',
    q: '[BUET Pattern] A counting semaphore S is initialized to 7. Then 20 P (wait) and 15 V (signal) operations occur. Final value of S?',
    options: ['2', '−2', '12', '5'],
    ans: 0,
    exp: 'P decrements (−1), V increments (+1): Final S = 7 − 20 + 15 = 2!'
  },
  {
    id: 'mcq-bp-63', subject: 'CSE', topic: 'Operating Systems', exam: 'Petrobangla',
    q: '[BUET Pattern] Which OS component switches the CPU from one process to another by saving/restoring PCBs (Dispatcher)?',
    options: ['Long-term scheduler', 'Dispatcher (invoked by Short-term CPU Scheduler)', 'Compiler', 'Linker'],
    ans: 1,
    exp: 'Short-term scheduler selects the next Ready process; Dispatcher performs the actual Context Switch (dispatch latency).'
  },
  {
    id: 'mcq-bp-64', subject: 'CSE', topic: 'Operating Systems', exam: 'Petrobangla',
    q: '[BUET Pattern] In Paging with TLB: Hit Ratio = 80%, TLB access = 20 ns, RAM access = 100 ns. What is the Effective Memory Access Time (EMAT)?',
    options: ['120 ns', '140 ns', '160 ns', '220 ns'],
    ans: 1,
    exp: 'TLB Hit = 20 + 100 = 120 ns; TLB Miss = 20 + 100 (page table) + 100 (data) = 220 ns. EMAT = 0.8(120) + 0.2(220) = 96 + 44 = 140 ns!'
  },
  {
    id: 'mcq-bp-65', subject: 'CSE', topic: 'Operating Systems', exam: 'Petrobangla',
    q: '[BUET Pattern] Which classic IPC problem models 5 philosophers needing 2 chopsticks simultaneously to illustrate Deadlock & Starvation?',
    options: ['Producer-Consumer', 'Dining Philosophers Problem', 'Readers-Writers', 'Sleeping Barber'],
    ans: 1,
    exp: 'Dining Philosophers demonstrates circular wait deadlock (solved by picking lower-numbered chopstick first or limiting 4 at table).'
  },
  {
    id: 'mcq-bp-66', subject: 'CSE', topic: 'Operating Systems', exam: 'Petrobangla',
    q: '[BUET Pattern] In a 5-state process model, a Running process requesting Disk I/O transitions immediately to which state?',
    options: ['Ready', 'Waiting (Blocked)', 'New', 'Terminated'],
    ans: 1,
    exp: 'Running → Waiting (on I/O request) → Ready (when I/O completes) → Running (when dispatched). Running → Ready happens on time-quantum expiry!'
  },
  {
    id: 'mcq-bp-67', subject: 'CSE', topic: 'Operating Systems', exam: 'Petrobangla',
    q: '[BUET Pattern] What is Spooling (Simultaneous Peripheral Operations On-Line) used for?',
    options: ['RAM encryption', 'Buffering slow I/O device jobs (like Printing) on disk so multiple processes don\'t block waiting for the printer', 'CPU overclocking', 'Deleting swap'],
    ans: 1,
    exp: 'Print spooler queues documents on disk and feeds the slow printer asynchronously in the background.'
  },
  {
    id: 'mcq-bp-68', subject: 'CSE', topic: 'Operating Systems', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the difference between a Hard Link and a Symbolic (Soft) Link in Linux?',
    options: ['No difference', 'Hard link points directly to the SAME Inode (survives original deletion); Soft link is a path shortcut (breaks if target deleted)', 'Soft links only work on directories', 'Hard links cross filesystems'],
    ans: 1,
    exp: 'Hard links share the same Inode number within one filesystem; Symbolic links (ln -s) store a pathname pointer.'
  },
  {
    id: 'mcq-bp-69', subject: 'CSE', topic: 'Operating Systems', exam: 'Petrobangla',
    q: '[BUET Pattern] Which RAID level uses Mirroring (exact duplicate on 2 disks, 50% usable capacity, high fault tolerance)?',
    options: ['RAID 0 (Striping — no fault tolerance)', 'RAID 1 (Mirroring)', 'RAID 5 (Striping + Distributed Parity)', 'RAID 10'],
    ans: 1,
    exp: 'RAID 0 = fast striping (0 redundancy); RAID 1 = mirroring; RAID 5 = min 3 disks with distributed parity (survives 1 disk failure).'
  },
  {
    id: 'mcq-bp-70', subject: 'CSE', topic: 'Operating Systems', exam: 'Petrobangla',
    q: '[BUET Pattern] What does "Copy-on-Write (CoW)" optimize during a Linux fork() system call?',
    options: ['Disk formatting', 'Parent and Child share the same read-only physical RAM pages until either modifies a page (then copies only that page)', 'CPU clock speed', 'Network routing'],
    ans: 1,
    exp: 'CoW makes fork() super fast & memory-efficient — especially when followed immediately by exec().'
  },
  {
    id: 'mcq-bp-71', subject: 'CSE', topic: 'Operating Systems', exam: 'Petrobangla',
    q: '[BUET Pattern] Which Page Replacement algorithm is theoretically OPTIMAL (minimum possible page faults) but impossible to implement in real OSes?',
    options: ['FIFO', 'LRU', 'Belady\'s Optimal (replaces page not used for longest time in FUTURE)', 'Clock (Second Chance)'],
    ans: 2,
    exp: 'Optimal requires knowing future memory references, so it serves as a theoretical benchmark for LRU & Clock algorithms.'
  },
  {
    id: 'mcq-bp-72', subject: 'CSE', topic: 'Operating Systems', exam: 'Petrobangla',
    q: '[BUET Pattern] Which Linux command displays real-time running processes sorted by CPU/RAM usage?',
    options: ['df -h', 'top / htop', 'chmod', 'ping'],
    ans: 1,
    exp: 'top / htop shows live CPU, memory, load average & processes; df -h shows disk free space; free -m shows RAM.'
  },
  {
    id: 'mcq-bp-73', subject: 'CSE', topic: 'Operating Systems', exam: 'Petrobangla',
    q: '[BUET Pattern] What happens when two threads share a Process\'s memory? Which resources are SHARED vs PRIVATE per thread?',
    options: ['Everything private', 'Shared: Code, Data, Heap, Open Files | Private per thread: Stack, Registers, Program Counter', 'Shared: Stack only', 'Everything shared including Stack'],
    ans: 1,
    exp: 'Each thread needs its own Stack & Registers/PC for independent function calls, while sharing Code, Data, Heap & file descriptors!'
  },
  {
    id: 'mcq-bp-74', subject: 'CSE', topic: 'Operating Systems', exam: 'Petrobangla',
    q: '[BUET Pattern] If Round Robin Time Quantum q becomes infinitely large (q → ∞), Round Robin behaves identically to:',
    options: ['SJF', 'FCFS (First-Come First-Served)', 'Priority Scheduling', 'SRTF'],
    ans: 1,
    exp: 'When q exceeds every process\'s burst time, no preemption occurs → pure FCFS!'
  },
  {
    id: 'mcq-bp-75', subject: 'CSE', topic: 'Operating Systems', exam: 'Petrobangla',
    q: '[BUET Pattern] What is Race Condition in concurrent programming?',
    options: ['Fast CPU benchmark', 'Final output depends unpredictably on the non-deterministic execution order of concurrent threads accessing shared data', 'Network congestion', 'Disk spin speed'],
    ans: 1,
    exp: 'Solved by wrapping Critical Sections with Mutex locks, Semaphores, Monitors, or Atomic operations.'
  },
  {
    id: 'mcq-bp-76', subject: 'CSE', topic: 'DSA', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the time complexity of: for(int i=1; i<n; i*=2) { for(int j=0; j<n; j++) sum++; } ?',
    options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(n²)'],
    ans: 2,
    exp: 'Outer loop doubles i each step → log₂ n iterations. Inner loop runs n times per outer step → O(n log n)!'
  },
  {
    id: 'mcq-bp-77', subject: 'CSE', topic: 'DSA', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the time complexity of: for(int i=1; i<n; i*=2) { for(int j=0; j<i; j++) sum++; } ?',
    options: ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'],
    ans: 1,
    exp: 'Famous BUET trap! Inner work = 1 + 2 + 4 + 8 + ... + n = 2n − 1 = O(n) (NOT O(n log n)!).'
  },
  {
    id: 'mcq-bp-78', subject: 'CSE', topic: 'DSA', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the minimum height of a Binary Tree containing n = 15 nodes (root at height 0)?',
    options: ['3 (⌊log₂ 15⌋)', '4', '14', '7'],
    ans: 0,
    exp: 'Minimum height = ⌊log₂ n⌋ = ⌊log₂ 15⌋ = 3 (levels 0,1,2,3 hold 1+2+4+8 = 15 nodes!).'
  },
  {
    id: 'mcq-bp-79', subject: 'CSE', topic: 'DSA', exam: 'Petrobangla',
    q: '[BUET Pattern] Which traversal visits a Binary Tree level-by-level (Breadth-First), and which data structure does it use?',
    options: ['Inorder using Stack', 'Level-Order Traversal using Queue', 'Preorder using Heap', 'Postorder using Array'],
    ans: 1,
    exp: 'Level-Order Traversal (BFS on trees) uses a FIFO Queue to visit root, then level 1, level 2, etc.'
  },
  {
    id: 'mcq-bp-80', subject: 'CSE', topic: 'DSA', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the worst-case time complexity of searching for a key in a Hash Table if ALL n keys hash to the SAME bucket?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    ans: 2,
    exp: 'With a terrible hash function or adversarial collisions, all n keys land in one chain → O(n) worst-case.'
  },
  {
    id: 'mcq-bp-81', subject: 'CSE', topic: 'DSA', exam: 'Petrobangla',
    q: '[BUET Pattern] Which sorting algorithm is the best choice when sorting a Singly Linked List in O(n log n) time?',
    options: ['Quick Sort', 'Heap Sort', 'Merge Sort', 'Binary Insertion Sort'],
    ans: 2,
    exp: 'Merge Sort needs NO random access, works sequentially on linked list pointers in O(n log n) guaranteed time, and is stable!'
  },
  {
    id: 'mcq-bp-82', subject: 'CSE', topic: 'DSA', exam: 'Petrobangla',
    q: '[BUET Pattern] In a Directed Acyclic Graph (DAG), Kahn\'s Algorithm computes Topological Sort using:',
    options: ['Stack and out-degrees', 'Queue and vertex in-degrees (starts with in-degree 0 vertices)', 'Priority Queue', 'Matrix multiplication'],
    ans: 1,
    exp: 'Kahn\'s BFS algorithm enqueues all 0 in-degree nodes, removes outgoing edges, and also detects cycles if visited count < V!'
  },
  {
    id: 'mcq-bp-83', subject: 'CSE', topic: 'DSA', exam: 'Petrobangla',
    q: '[BUET Pattern] What is the time complexity of finding the Minimum element in a Min-Heap vs finding the Maximum element in a Min-Heap?',
    options: ['Both O(1)', 'Min = O(1), Max = O(n) (must scan leaf nodes)', 'Min = O(log n), Max = O(1)', 'Both O(log n)'],
    ans: 1,
    exp: 'Min is right at root index 0 → O(1). Max in a Min-Heap can be ANY of the ⌈n/2⌉ leaf nodes → O(n)!'
  },
  {
    id: 'mcq-bp-84', subject: 'CSE', topic: 'DSA', exam: 'Petrobangla',
    q: '[BUET Pattern] Which algorithm finds a pattern of length m inside a text of length n in guaranteed O(n + m) linear time without backtracking?',
    options: ['Naive Brute Force O(nm)', 'KMP (Knuth-Morris-Pratt) Algorithm using LPS array', 'Binary Search', 'Dijkstra'],
    ans: 1,
    exp: 'KMP precomputes the Longest Prefix Suffix (LPS) failure table in O(m) and scans text in O(n) → O(n + m) total!'
  },
  {
    id: 'mcq-bp-85', subject: 'CSE', topic: 'OOP', exam: 'Petrobangla',
    q: '[BUET Pattern] In Java/C++, what is the order of Constructor and Destructor execution when creating & destroying a Derived class object?',
    options: ['Derived Constructor → Base Constructor; Base Destructor → Derived Destructor', 'Base Constructor → Derived Constructor; Derived Destructor → Base Destructor', 'Random order', 'Only Derived runs'],
    ans: 1,
    exp: 'Build bottom-up (Base first, then Derived); Destroy top-down (Derived first, then Base)!'
  },
  {
    id: 'mcq-bp-86', subject: 'CSE', topic: 'OOP', exam: 'Petrobangla',
    q: '[BUET Pattern] What is Method Hiding vs Method Overriding in Java?',
    options: ['Same thing', 'Static methods are hidden (resolved at compile time by reference type); Instance methods are overridden (resolved at runtime by actual object)', 'Private methods are overridden', 'Constructors are overridden'],
    ans: 1,
    exp: 'Static methods belong to the class, not the object instance — so subclass re-declaration hides rather than polymorphically overrides.'
  },
  {
    id: 'mcq-bp-87', subject: 'CSE', topic: 'OOP', exam: 'Petrobangla',
    q: '[BUET Pattern] What is Dependency Injection (DI) in modern software engineering?',
    options: ['Installing npm packages', 'Supplying a class\'s required dependencies (e.g. DB repository) from outside via constructor/setter instead of hardcoding "new" inside', 'SQL Injection defense', 'Multiple inheritance'],
    ans: 1,
    exp: 'DI implements Inversion of Control (IoC), making code loosely coupled and super easy to unit-test with mocks!'
  },
  {
    id: 'mcq-bp-88', subject: 'CSE', topic: 'Software Engg', exam: 'Petrobangla',
    q: '[BUET Pattern] Which type of Software Cohesion is the BEST (strongest) and which Coupling is the BEST (weakest)?',
    options: ['Coincidental Cohesion & Content Coupling', 'Functional Cohesion & Data Coupling', 'Logical Cohesion & Common Coupling', 'Temporal Cohesion & Control Coupling'],
    ans: 1,
    exp: 'Best Cohesion = Functional (module does 1 exact task); Worst = Coincidental. Best Coupling = Data (passes only simple params); Worst = Content!'
  },
  {
    id: 'mcq-bp-89', subject: 'CSE', topic: 'Web & Cloud', exam: 'Petrobangla',
    q: '[BUET Pattern] In REST APIs, what is the difference between PUT and PATCH?',
    options: ['PUT reads data, PATCH deletes', 'PUT replaces the ENTIRE resource representation; PATCH applies a PARTIAL update to specific fields', 'PATCH is not an HTTP method', 'No difference'],
    ans: 1,
    exp: 'PUT sends the complete updated object (idempotent); PATCH sends only changed fields (e.g. {"phone": "017..."}).'
  },
  {
    id: 'mcq-bp-90', subject: 'CSE', topic: 'Web & Cloud', exam: 'Petrobangla',
    q: '[BUET Pattern] Which HTTP status code indicates "Too Many Requests" (Rate Limit triggered against brute-force/DDoS)?',
    options: ['403', '408', '429', '503'],
    ans: 2,
    exp: 'HTTP 429 Too Many Requests signals API rate limiting (408 = Request Timeout, 503 = Service Unavailable).'
  },

  // ==================== PETROBANGLA & ENERGY SECTOR DEEP GK (20) ====================
  {
    id: 'mcq-bp-91', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'Under which Presidential Order was Bangladesh Oil, Gas and Mineral Corporation (Petrobangla) originally formed in 1972?',
    options: ['PO No. 10', 'PO No. 27 (26 March 1972)', 'PO No. 50', 'PO No. 99'],
    ans: 1,
    exp: 'Bangladesh Mineral, Oil and Gas Corporation (BMOGC) was created by Presidential Order No. 27 on 26 March 1972 (shortened to Petrobangla in 1974).'
  },
  {
    id: 'mcq-bp-92', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'Which Petrobangla subsidiary operates Sylhet (Haripur), Kailashtila, Rashidpur, and Beanibazar gas fields?',
    options: ['BGFCL', 'SGFL (Sylhet Gas Fields Limited)', 'BAPEX', 'GTCL'],
    ans: 1,
    exp: 'SGFL (HQ Haripur, Sylhet) operates Sylhet\'s historic gas fields; BGFCL operates Titas, Habiganj & Bakhrabad.'
  },
  {
    id: 'mcq-bp-93', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'Which Petrobangla subsidiary distributes natural gas in Cumilla, Noakhali, Lakshmipur, Feni & Brahmanbaria?',
    options: ['Titas Gas', 'Bakhrabad Gas Distribution Company Limited (BGDCL)', 'Karnaphuli Gas', 'Jalalabad Gas'],
    ans: 1,
    exp: 'BGDCL (HQ Cumilla) distributes gas in Greater Cumilla & Noakhali regions.'
  },
  {
    id: 'mcq-bp-94', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'Which Petrobangla subsidiary distributes natural gas in the entire Sylhet Division?',
    options: ['SGFL', 'Jalalabad Gas Transmission and Distribution System Ltd (JGTDSL)', 'Titas Gas', 'PGCL'],
    ans: 1,
    exp: 'JGTDSL (Jalalabad Gas, HQ Mendibag, Sylhet) handles gas distribution in Sylhet division.'
  },
  {
    id: 'mcq-bp-95', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'What does "LNG" stand for, and at approximately what ultra-cold temperature is natural gas liquefied for shipping?',
    options: ['Light Natural Gas, 0°C', 'Liquefied Natural Gas, −162°C (reduces volume ~600 times!)', 'Liquid Nitrogen Gas, −50°C', 'Low-pressure Natural Gas'],
    ans: 1,
    exp: 'Cooling natural gas to −162°C turns it into liquid (LNG) at 1/600th its gas volume for ship transport to Moheshkhali FSRUs!'
  },
  {
    id: 'mcq-bp-96', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'What does "FSRU" stand for in Bangladesh\'s LNG import infrastructure at Moheshkhali?',
    options: ['Fuel Supply Relay Unit', 'Floating Storage and Regasification Unit', 'Federal Safety Regulation Unit', 'Fast Storage Recovery Utility'],
    ans: 1,
    exp: 'FSRUs are specialized ships moored off Moheshkhali that store liquid LNG and regasify it back into pipeline gas for GTCL!'
  },
  {
    id: 'mcq-bp-97', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'What does "PSC" stand for in Bangladesh\'s international oil & gas exploration contracts (e.g. Chevron at Bibiyana)?',
    options: ['Public Service Commission', 'Production Sharing Contract', 'Pipeline Safety Code', 'Power Supply Corporation'],
    ans: 1,
    exp: 'Under a Production Sharing Contract (PSC), International Oil Companies (IOCs) invest risk capital and share produced gas with Petrobangla.'
  },
  {
    id: 'mcq-bp-98', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'Which unit is standardly used by Petrobangla to measure daily natural gas production in Bangladesh?',
    options: ['Megawatt (MW)', 'MMCFD (Million Cubic Feet per Day)', 'Barrels per Hour', 'Kilowatt-hour (kWh)'],
    ans: 1,
    exp: 'Petrobangla reports daily gas supply/demand in MMCFD (and total reserves in TCF — Trillion Cubic Feet)!'
  },
  {
    id: 'mcq-bp-99', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'Where is Bangladesh\'s ONLY crude oil refinery (Eastern Refinery Limited — ERL) located?',
    options: ['Dhaka', 'Patenga, Chattogram (under BPC)', 'Mongla', 'Sylhet'],
    ans: 1,
    exp: 'Eastern Refinery Limited (ERL, Patenga, Chattogram) operates under BPC (Bangladesh Petroleum Corporation).'
  },
  {
    id: 'mcq-bp-100', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'Which statutory regulatory body sets retail gas and electricity tariffs in Bangladesh?',
    options: ['BTRC', 'BERC (Bangladesh Energy Regulatory Commission)', 'BSEC', 'BB'],
    ans: 1,
    exp: 'BERC (established 2003) regulates electricity, gas, and petroleum tariffs & licensing in Bangladesh.'
  },
  {
    id: 'mcq-bp-101', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'Which district holds Bangladesh\'s largest high-grade coal deposit at Khalashpir / Phulbari / Barapukuria?',
    options: ['Sylhet', 'Dinajpur & Rangpur (Northwestern BD)', 'Cox\'s Bazar', 'Khulna'],
    ans: 1,
    exp: 'All 5 major coal fields of BD (Barapukuria, Phulbari, Dighipara in Dinajpur; Khalashpir in Rangpur; Jamalganj in Joypurhat) are in Northwest BD!'
  },
  {
    id: 'mcq-bp-102', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'What is the full form of "SCADA" widely used in GTCL & Power Grid (PGCB) control centers?',
    options: ['System Control And Database Access', 'Supervisory Control and Data Acquisition', 'Secure Cloud And Data Analytics', 'Standard Cable And Device Array'],
    ans: 1,
    exp: 'SCADA enables real-time remote telemetry, pressure/valve monitoring, and automated fault alerts across national pipelines & grids.'
  },
  {
    id: 'mcq-bp-103', subject: 'GK', topic: 'Energy Sector GK', exam: 'Petrobangla',
    q: 'Which organization is solely responsible for the high-voltage national electricity transmission grid in Bangladesh?',
    options: ['DESCO', 'PGCB (Power Grid Bangladesh PLC)', 'DPDC', 'BREB'],
    ans: 1,
    exp: 'Just as GTCL transmits natural gas nationally, PGCB (Power Grid Bangladesh) operates the national electricity transmission grid!'
  },
  {
    id: 'mcq-bp-104', subject: 'GK', topic: 'Energy Sector GK', exam: 'Petrobangla',
    q: 'Where is Bangladesh\'s largest solar power plant (Teesta Solar 200 MW) located?',
    options: ['Sundarganj, Gaibandha', 'Teknaf, Cox\'s Bazar', 'Mymensingh', 'Sylhet'],
    ans: 0,
    exp: 'Teesta Solar (200 MW) in Sundarganj, Gaibandha is Bangladesh\'s largest operational utility-scale solar power plant.'
  },
  {
    id: 'mcq-bp-105', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'In which year was Bangladesh\'s first onshore crude oil discovered at Haripur (Sylhet-7)?',
    options: ['1955', '1972', '1986 (23 December)', '2001'],
    ans: 2,
    exp: 'Gas was discovered at Haripur in 1955; Bangladesh\'s first crude oil was struck at Haripur (Sylhet-7) on 23 December 1986!'
  },
  {
    id: 'mcq-bp-106', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'Which gas field in Brahmanbaria is known as the largest single gas reserve in Bangladesh (discovered 1962)?',
    options: ['Haripur', 'Titas Gas Field', 'Fenchuganj', 'Sangu'],
    ans: 1,
    exp: 'Titas Gas Field (Brahmanbaria, discovered 1962, operated by BGFCL) holds the largest total reserve in Bangladesh.'
  },
  {
    id: 'mcq-bp-107', subject: 'GK', topic: 'Energy Sector GK', exam: 'Petrobangla',
    q: 'What does "CNG" stand for, promoted in Bangladesh by Petrobangla\'s subsidiary RPGCL?',
    options: ['Clean Nitrogen Gas', 'Compressed Natural Gas', 'Condensed National Gas', 'Carbon Neutral Gas'],
    ans: 1,
    exp: 'Compressed Natural Gas (Methane compressed to ~200–250 bar) — RPGCL pioneered CNG conversion across Bangladesh.'
  },
  {
    id: 'mcq-bp-108', subject: 'GK', topic: 'Energy Sector GK', exam: 'Petrobangla',
    q: 'Which country is the world\'s largest exporter of LNG alongside Qatar & Australia (and a key LNG supplier to Bangladesh via long-term contracts)?',
    options: ['Qatar (and Oman/USA)', 'Nepal', 'Switzerland', 'Brazil'],
    ans: 0,
    exp: 'QatarEnergy & OQ Trading (Oman) are Bangladesh\'s primary long-term LNG suppliers alongside spot market purchases.'
  },
  {
    id: 'mcq-bp-109', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'What is the primary goal of installing Prepaid Smart Gas Meters across Titas, Karnaphuli & Jalalabad gas zones?',
    options: ['Slowing gas flow', 'Eliminating domestic gas wastage, curbing illegal usage & enabling transparent digital billing', 'Increasing pressure', 'Replacing pipelines'],
    ans: 1,
    exp: 'Prepaid meters cut household gas consumption by 30–40%, reduce system loss, and integrate with mobile financial services (bKash/Nagad).'
  },
  {
    id: 'mcq-bp-110', subject: 'GK', topic: 'Petrobangla Special', exam: 'Petrobangla',
    q: 'How many total gas fields have been officially discovered in Bangladesh (including recent Sylhet-10 / Ilisha-1 / Bhola)?',
    options: ['15', '20', '29', '45'],
    ans: 2,
    exp: 'Bangladesh has 29 officially discovered natural gas fields (29th being Ilisha-1 in Bhola, declared May 2023 by BAPEX!).'
  }
);
