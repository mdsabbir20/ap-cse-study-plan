// 20-Year Bangladesh Assistant Programmer & CSE Job Past Exam Archive (2006–2025)
// Authentic Patterns from Petrobangla, Titas, BAPEX, GTCL, KUET, BUET, PGCB, BPDB, DESCO, BPSC & Bangladesh Bank

const PAST_PAPER_ONLINE_LINKS = [
  { title: 'Satt Academy — Petrobangla, GTCL, Titas & Bank Past Solutions', url: 'https://sattacademy.com/', tag: 'Top BD Archive', desc: 'Huge searchable archive of Bangladesh govt & IT past MCQ + Written questions with explanations.' },
  { title: 'Optimal IT Jobs — Assistant Programmer Written CSE Solutions', url: 'https://optimalitjobs.com/', tag: 'CSE Written', desc: 'Dedicated BD portal for BCC, Bangladesh Bank, Petrobangla, BPDB & PGCB CSE written solutions.' },
  { title: 'SmartSohay — BPSC, DoICT & Combined Bank AP Question Bank', url: 'https://smartsohay.com/', tag: 'BPSC + Bank', desc: 'Organized past question sets for Assistant Programmer & ICT Officer exams.' },
  { title: 'LiveMCQ — 20-Year BCS, Bank & Non-Cadre Past Papers', url: 'https://livemcq.com/', tag: 'Non-Dept Archive', desc: 'Best online source for 10th–46th BCS Bangla, English, Math & GK past questions.' },
  { title: 'YouTube — Petrobangla / Titas / BUET Pattern CSE Past Solutions', url: 'https://www.youtube.com/results?search_query=Petrobangla+Titas+Gas+Assistant+Programmer+BUET+pattern+CSE+question+solution', tag: 'Video Walkthroughs', desc: '1-click curated YouTube search for solved Petrobangla & BUET-pattern CSE past papers.' },
  { title: 'YouTube — KUET / RUET / PGCB / BPDB Assistant Programmer Solutions', url: 'https://www.youtube.com/results?search_query=KUET+PGCB+BPDB+Assistant+Programmer+CSE+question+solution+Bangladesh', tag: 'University + Power', desc: '1-click curated video solutions for Engineering University & Power Sector CSE exams.' },
  { title: 'Scribd — Compiled BUET Pattern & Assistant Programmer Past PDFs', url: 'https://www.scribd.com/search?query=Assistant+Programmer+CSE+Bangladesh+question+solution', tag: 'PDF Archive', desc: '1-click access to compiled past paper PDFs (BPSC, Bangladesh Bank, BUET, Petrobangla).' },
  { title: 'GeeksforGeeks — GATE CS Past 20 Years (Best for KUET Hard CSE)', url: 'https://www.geeksforgeeks.org/gate-cs-notes-gq/', tag: 'KUET Hard Edge', desc: 'KUET & BUET teachers frequently adapt conceptual OS/DBMS/CN/DSA questions from GATE CS!' }
];

const PAST_PAPERS_ARCHIVE = [
  {
    id: 'pp-2025-petro', year: 2025, category: 'Petrobangla/Gas',
    org: 'Petrobangla & Subsidiaries (Titas / GTCL / BAPEX Pattern)',
    authority: 'BUET Pattern • 100 Marks (60 Non-Dept MCQ + 40 CSE Written)',
    questions: [
      { type: 'CSE Written', q: 'Write an SQL query on GasBills(bill_id, cust_id, month, amount, status) to list top 5 customers by total unpaid amount.', a: 'SELECT cust_id, SUM(amount) AS total_due FROM GasBills WHERE status = \'Unpaid\' GROUP BY cust_id ORDER BY total_due DESC LIMIT 5;' },
      { type: 'CSE Written', q: 'Given 192.168.20.0/24, divide into 4 equal subnets. Write Network ID, Usable Range & Broadcast IP of the 2nd subnet.', a: '4 subnets → borrow 2 bits → /26 (Mask 255.255.255.192, Block=64). Subnets: .0, .64, .128, .192. 2nd Subnet: Net 192.168.20.64/26, Usable .65–.126, Broadcast .127.' },
      { type: 'CSE Written', q: 'Trace C output: int a[]={2,4,6,8}; int *p=a; printf("%d %d", *p++, *++p); (or sequential: printf("%d ", *p); p+=2; printf("%d", *p);)', a: 'Sequential: *p prints 2; p+=2 moves pointer to a[2] (6) → prints "2 6".' },
      { type: 'CSE Short Note', q: 'Explain SQL Injection & how Prepared Statements stop it completely.', a: 'SQLi injects malicious SQL syntax via user input (e.g. \' OR 1=1 --). Prepared Statements pre-compile the SQL structure with ? placeholders so user input is strictly bound as plain data, never executable SQL.' },
      { type: 'Non-Dept MCQ', q: 'Petrobangla was established on which date & how many subsidiary companies does it oversee?', a: '26 March 1972; oversees 13 subsidiary companies (including BAPEX, GTCL, Titas, BGFCL, SGFL, BCMCL, MGMCL, RPGCL).' },
      { type: 'Non-Dept MCQ', q: '‘গবাক্ষ’ সন্ধি বিচ্ছেদ এবং "Neither the engineers nor the manager ____ present."', a: 'গো + অক্ষ = গবাক্ষ (নিপাতনে সিদ্ধ)। Verb agrees with nearer singular "manager" → "was".' }
    ]
  },
  {
    id: 'pp-2024-kuet', year: 2024, category: 'KUET/University',
    org: 'KUET / Public Engineering University — Assistant Programmer',
    authority: 'University Technical Committee • Core CSE Written + Practical',
    questions: [
      { type: 'CSE Coding', q: 'Write a C/C++ function to check whether two strings are Anagrams in O(n) time.', a: 'Count character frequencies with int cnt[256]={0}; increment for s1[i], decrement for s2[i]; if lengths equal and all cnt[k]==0 → Anagram! Time O(n), Space O(1).' },
      { type: 'CSE DSA', q: 'Given Inorder [4,2,5,1,6,3] & Preorder [1,2,4,5,3,6], draw the Binary Tree & write Postorder.', a: 'Root=1; Left=[4,2,5] (Root 2, L=4, R=5); Right=[6,3] (Root 3, L=6). Postorder: 4, 5, 2, 6, 3, 1.' },
      { type: 'CSE DBMS', q: 'Normalize Order(OrderID, Date, CustID, CustName, ProdID, ProdName, Qty) up to 3NF.', a: 'Customer(CustID[PK], CustName); Product(ProdID[PK], ProdName); Orders(OrderID[PK], Date, CustID[FK]); OrderItem(OrderID[FK], ProdID[FK], Qty) with composite PK(OrderID, ProdID).' },
      { type: 'CSE OS', q: 'Compute Avg Waiting Time for Round Robin (q=2): P1(BT=4), P2(BT=5), P3(BT=2) all arriving at t=0.', a: 'Gantt: P1(0-2), P2(2-4), P3(4-6), P1(6-8), P2(8-10), P2(10-11). CT: P1=8, P2=11, P3=6. WT=CT-BT: P1=4, P2=6, P3=4 → Avg WT = 14/3 = 4.67 ms.' },
      { type: 'CSE DLD', q: 'Minimize F(A,B,C) = Σm(0,1,2,3,5,7) using K-Map.', a: 'Quad (0,1,2,3) = A\'; Quad (1,3,5,7) = C → Minimal SOP: F = A\' + C.' },
      { type: 'Non-Dept', q: 'KUET establishment year as university & "It is high time we ____ the campus network."', a: '1 September 2003 (from BIT Khulna); "upgraded" (It is high time + Subject + V2).' }
    ]
  },
  {
    id: 'pp-2024-bpsc', year: 2024, category: 'Bank/BPSC',
    org: 'BPSC Non-Cadre (DoICT / Ministries) — Assistant Programmer',
    authority: 'BPSC • 100 MCQ Screening + 200 Written',
    questions: [
      { type: 'CSE MCQ', q: 'Which SQL clause filters aggregate results after GROUP BY, and what is COUNT(*) vs COUNT(col)?', a: 'HAVING filters grouped results. COUNT(*) counts all rows including NULLs; COUNT(col) ignores NULLs.' },
      { type: 'CSE Written', q: 'Differentiate between Process & Thread, and Paging & Segmentation.', a: 'Process has isolated memory space (heavy); Thread shares code/data/heap inside a process (light). Paging uses fixed-size pages (no external frag); Segmentation uses variable logical units (code/stack/data).' },
      { type: 'CSE Networking', q: 'Write the 7 OSI layers with their PDU and primary device at Layers 1, 2, and 3.', a: 'L1 Physical (Bits, Hub/Repeater) → L2 Data Link (Frame, Switch) → L3 Network (Packet, Router) → L4 Transport (Segment) → L5 Session → L6 Presentation → L7 Application.' },
      { type: 'Bangla', q: '‘টাকায় টাকা হয়’ কোন কারক? এবং ‘মুমূর্ষু’ ও ‘পিপীলিকা’ শুদ্ধ বানান লিখুন।', a: 'অপাদানে ৭মী (উৎপন্ন অর্থে)। শুদ্ধ বানান: মুমূর্ষু (উ-ঊ-উ), পিপীলিকা (ই-ঈ-ই)।' },
      { type: 'Math', q: 'Price of fuel rises 25%. By what % must consumption be cut to keep budget unchanged?', a: '[25 / (100 + 25)] × 100% = 20%.' },
      { type: 'GK', q: 'Which Constitution Article establishes BPSC, and which establishes the Election Commission?', a: 'Article 137 = BPSC; Article 118 = Election Commission.' }
    ]
  },
  {
    id: 'pp-2023-bb', year: 2023, category: 'Bank/BPSC',
    org: 'Bangladesh Bank & Combined Banks — Assistant Programmer',
    authority: 'BB / BIBM / DU Pattern • MCQ + Written (200 Marks)',
    questions: [
      { type: 'CSE OOP Code', q: 'Design a Java/C++ OverdraftAccount class extending BankAccount with withdrawal limit check & method overriding.', a: 'Override withdraw(double amt): if (amt <= balance + overdraftLimit) { balance -= amt; } else throw InsufficientFundsException; Demonstrates Inheritance + Runtime Polymorphism + Encapsulation.' },
      { type: 'CSE SQL', q: 'Find the 2nd highest salary and list employees earning above their own department\'s average salary.', a: '2nd max: SELECT MAX(sal) FROM emp WHERE sal < (SELECT MAX(sal) FROM emp); Above dept avg: SELECT e.name FROM emp e WHERE e.sal > (SELECT AVG(sal) FROM emp WHERE dept_id = e.dept_id);' },
      { type: 'CSE Web/API', q: 'Compare REST vs SOAP and explain HTTP 401 vs 403.', a: 'REST is lightweight JSON over HTTP (stateless, cacheable); SOAP is strict XML envelope with WSDL/WS-Security. 401 = Unauthorized (not logged in); 403 = Forbidden (lacks permission).' },
      { type: 'CSE Security', q: 'Explain Digital Signature creation & verification using RSA + SHA-256.', a: 'Sender hashes message (SHA-256) and encrypts hash with Sender\'s PRIVATE key → Signature. Receiver decrypts signature with Sender\'s PUBLIC key and compares with freshly computed hash.' },
      { type: 'English', q: 'Correct: "He insisted that she attends the audit" & "No sooner had the server crashed when backup started."', a: '1) "attend" (Subjunctive base verb). 2) "than" (No sooner had...than).' },
      { type: 'Math', q: 'Two items sold at Tk. 2400 each: +20% profit on one, -20% loss on the other. Overall % gain/loss?', a: 'Always Loss = (x²/100)% = (400/100)% = 4% loss.' }
    ]
  },
  {
    id: 'pp-2023-titas', year: 2023, category: 'Petrobangla/Gas',
    org: 'Titas Gas / BAPEX / GTCL — Assistant Engineer (CSE) / AP',
    authority: 'BUET Pattern • Technical Written + Non-Dept MCQ',
    questions: [
      { type: 'CSE Coding', q: 'Write a C program to reverse words/characters of a string in-place without library functions.', a: 'Find len via while(s[len]), swap s[i] and s[len-1-i] for i=0..len/2-1 → O(n) time, O(1) space.' },
      { type: 'CSE Subnetting', q: 'A branch needs 50 hosts, HQ needs 100 hosts, P2P link needs 2 hosts from 192.168.10.0/24. Do VLSM.', a: 'HQ: .0/25 (126 hosts, .1–.126, BC .127); Branch: .128/26 (62 hosts, .129–.190, BC .191); P2P: .192/30 (2 hosts, .193–.194, BC .195).' },
      { type: 'CSE OS', q: 'Explain Belady\'s Anomaly and compute FIFO vs LRU page faults for 1,2,3,4,1,2,5,1,2,3,4,5 (3 frames).', a: 'Belady\'s Anomaly occurs ONLY in FIFO (increasing frames increases faults). For 3 frames FIFO = 9 faults (4 frames FIFO = 10 faults — classic Belady proof!).' },
      { type: 'CSE DBMS', q: 'Difference between DELETE, TRUNCATE, and DROP in SQL.', a: 'DELETE (DML, row-by-row with WHERE, rollbackable); TRUNCATE (DDL, wipes all rows fast, resets identity, no rollback); DROP (DDL, deletes entire table schema + data).' },
      { type: 'GK Energy', q: 'First gas field in BD, largest reserve field, highest producing field, and leak odorant chemical?', a: '1st: Haripur (1955); Largest reserve: Titas; Highest producer: Bibiyana; Odorant added to Methane: Ethyl Mercaptan.' },
      { type: 'Bangla', q: '‘দশানন’ ও ‘মনমাঝি’ কোন সমাস? বাংলা ও তৎসম উভয় উপসর্গ কয়টি ও কী কী?', a: 'দশানন = বহুব্রীহি; মনমাঝি = রূপক কর্মধারয়। উভয় উপসর্গ ৪টি: আ, সু, বি, নি ("আসু বিনি")।' }
    ]
  },
  {
    id: 'pp-2022-pgcb', year: 2022, category: 'Power/BUET',
    org: 'PGCB & BPDB — Assistant Programmer / AE (CSE)',
    authority: 'BUET Pattern • 100 Marks (40 MCQ + 60 Written)',
    questions: [
      { type: 'CSE Written', q: 'Write a C function to find the 2nd largest unique integer in an array in O(n) single pass.', a: 'Track first = second = INT_MIN; if a[i]>first { second=first; first=a[i]; } else if a[i]>second && a[i]!=first { second=a[i]; }.' },
      { type: 'CSE DSA', q: 'Compare Merge Sort, Quick Sort, and Heap Sort (Best, Avg, Worst, Space, Stable).', a: 'Merge: O(n log n) all, O(n) space, Stable. Quick: O(n log n) avg, O(n²) worst, O(log n) space, Unstable. Heap: O(n log n) all, O(1) space, Unstable.' },
      { type: 'CSE Networks', q: 'Explain TCP 3-Way Handshake and why TCP is reliable compared to UDP.', a: 'SYN → SYN-ACK → ACK. Reliability via Sequence/ACK numbers, Retransmission on timeout, Checksum, Sliding Window Flow Control, and Congestion Control.' },
      { type: 'CSE COA', q: 'Calculate EMAT if Cache Hit Ratio = 95%, Cache Time = 5 ns, Main Memory Time = 80 ns.', a: 'EMAT = 0.95 × 5 + 0.05 × (5 + 80) = 4.75 + 4.25 = 9.0 ns.' },
      { type: 'CSE Linux', q: 'What does "chmod 755 deploy.sh" mean and how do you check open ports in Linux?', a: '755 = Owner rwx(7), Group r-x(5), Others r-x(5). Open ports: "ss -tuln" or "netstat -tulnp".' },
      { type: 'Math', q: 'A 150m train at 72 km/h crosses a 250m bridge in how many seconds?', a: '72 km/h = 20 m/s; Distance = 150 + 250 = 400m; Time = 400 / 20 = 20 seconds.' }
    ]
  },
  {
    id: 'pp-2021-desco', year: 2021, category: 'Power/BUET',
    org: 'DESCO / DPDC / NESCO — Assistant Programmer (CSE)',
    authority: 'BUET / MIST Pattern • Hybrid MCQ + Written',
    questions: [
      { type: 'CSE DBMS', q: 'Write SQL to find customers from Customers(cid, name) who NEVER placed an order in Orders(oid, cid).', a: 'SELECT c.cid, c.name FROM Customers c LEFT JOIN Orders o ON c.cid = o.cid WHERE o.oid IS NULL;' },
      { type: 'CSE OS', q: 'What is Deadlock? State all 4 Coffman conditions and Banker\'s Algorithm purpose.', a: 'Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait. Banker\'s Algorithm performs Deadlock AVOIDANCE by verifying a Safe Sequence exists.' },
      { type: 'CSE Security', q: 'Differentiate Symmetric (AES) vs Asymmetric (RSA) encryption and explain VPN tunneling.', a: 'AES uses 1 fast shared key for bulk data; RSA uses public/private keypair for key exchange & signatures. VPN creates an encrypted IPsec/WireGuard tunnel over public Internet.' },
      { type: 'CSE OOP', q: 'Difference between Abstract Class and Interface in Java/C#.', a: 'Abstract class supports concrete + abstract methods, fields & constructors (single extends); Interface defines a pure contract allowing multiple implementation.' },
      { type: 'English', q: 'Prepositions: "Acquitted ____ charges", "Senior ____ me", "Abstain ____ smoking", "Compatible ____ Linux".', a: 'acquitted OF, senior TO, abstain FROM, compatible WITH.' },
      { type: 'Math', q: 'CI − SI on Tk. 10,000 at 10% p.a. for 2 years = ?', a: 'P × (r/100)² = 10,000 × 0.01 = Tk. 100.' }
    ]
  },
  {
    id: 'pp-2020-bcc', year: 2020, category: 'Bank/BPSC',
    org: 'Bangladesh Computer Council (BCC) — Assistant Programmer',
    authority: 'ICT Division / BUET Pattern • MCQ + Written + Practical',
    questions: [
      { type: 'CSE Coding', q: 'Write a C program to check whether a number is Prime in O(√n) time.', a: 'Handle n<=1 (false), n==2 (true), even (false); loop i=3; i*i<=n; i+=2 checking n%i==0.' },
      { type: 'CSE DSA', q: 'Convert A + B * (C ^ D - E) to Postfix using Stack.', a: 'Postfix: A B C D ^ E - * +.' },
      { type: 'CSE DBMS', q: 'Explain ACID properties of database transactions and B+ Tree indexing advantage.', a: 'Atomicity, Consistency, Isolation, Durability. B+ Tree stores all pointers in linked leaf nodes for O(log n) lookup + fast range scans.' },
      { type: 'CSE Web', q: 'Compare Cookie, Session, and JWT (JSON Web Token).', a: 'Cookie = client storage; Session = server-side state with session ID cookie; JWT = stateless signed token (Header.Payload.Signature) ideal for REST APIs.' },
      { type: 'CSE SE', q: 'Difference between Verification and Validation, and Black-Box vs White-Box Testing.', a: 'Verification = building product right (spec); Validation = building right product (user). Black-box tests functionality (BVA/EP); White-box tests internal code paths (Cyclomatic Complexity).' },
      { type: 'GK ICT', q: 'Where is Bangladesh\'s Tier-IV National Data Center & Bangabandhu-1 orbital slot?', a: 'Kaliakoir Hi-Tech Park, Gazipur (managed by BCC); Bangabandhu-1 slot: 119.1° East.' }
    ]
  },
  {
    id: 'pp-2019-bb', year: 2019, category: 'Bank/BPSC',
    org: 'Bangladesh Bank — Assistant Programmer (2019)',
    authority: 'DU Arts / CSE Faculty Pattern • MCQ + Written',
    questions: [
      { type: 'CSE C/Trace', q: 'Output of: int x=5; int y=++x; int z=x++; printf("%d %d %d", x, y, z);', a: 'x becomes 6 (y=6), then z gets 6 and x becomes 7 → Output: 7 6 6.' },
      { type: 'CSE DSA', q: 'Worst-case complexity of Quick Sort & when does it happen? How do you avoid it?', a: 'O(n²) when array is already sorted/reverse-sorted and first/last element is chosen as pivot. Avoid via Randomized Pivot or Median-of-Three.' },
      { type: 'CSE Networks', q: 'Explain DHCP DORA process and ARP vs DNS.', a: 'DHCP: Discover → Offer → Request → Acknowledge. ARP resolves IP → MAC; DNS resolves Domain → IP.' },
      { type: 'CSE DLD', q: 'Find 2\'s complement of 00101100₂ and convert 11011010₂ to Hexadecimal.', a: '2\'s complement = 11010100₂. Hex: 1101(D) 1010(A) = DA₁₆.' },
      { type: 'Math', q: '50 candidates: 32 know C, 28 know SQL, 5 know neither. How many know BOTH?', a: 'Both = 32 + 28 + 5 − 50 = 15.' },
      { type: 'English', q: 'Passive of "Who wrote this code?" & Synonym of "PRAGMATIC".', a: 'By whom was this code written? Pragmatic = Practical.' }
    ]
  },
  {
    id: 'pp-2018-petro', year: 2018, category: 'Petrobangla/Gas',
    org: 'Petrobangla Subsidiaries (BGFCL / SGFL / Bakhrabad) — IT Officer',
    authority: 'BUET / IBA Pattern • 100 Marks',
    questions: [
      { type: 'CSE DBMS', q: 'Explain 1NF, 2NF, 3NF, and BCNF concisely.', a: '1NF: Atomic values; 2NF: No partial dependency; 3NF: No transitive dependency; BCNF: Every determinant is a Super Key.' },
      { type: 'CSE Networks', q: 'List well-known port numbers: FTP, SSH, Telnet, SMTP, DNS, HTTP, HTTPS, POP3, IMAP.', a: 'FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53, HTTP 80, HTTPS 443, POP3 110, IMAP 143.' },
      { type: 'CSE OS', q: 'Compute Total Processes created by 3 sequential fork() calls & explain Thrashing.', a: '2³ = 8 total processes (7 new children). Thrashing = system spends more time swapping pages than executing CPU instructions.' },
      { type: 'CSE Coding', q: 'Write a C function to reverse a Singly Linked List iteratively in O(n) time and O(1) space.', a: 'Use prev=NULL, curr=head; while(curr){ next=curr->next; curr->next=prev; prev=curr; curr=next; } return prev;' },
      { type: 'GK Energy', q: 'Where are Barapukuria Coal Mine & Maddhapara Granite Mine located? Which ministry oversees Petrobangla?', a: 'Both in Parbatipur, Dinajpur (BCMCL & MGMCL); Ministry of Power, Energy & Mineral Resources.' },
      { type: 'Math', q: 'A does work in 12 days, B in 18 days. Together in how many days?', a: '(12 × 18)/(12 + 18) = 216/30 = 7.2 days.' }
    ]
  },
  {
    id: 'pp-2017-bpsc', year: 2017, category: 'Bank/BPSC',
    org: 'BPSC Non-Cadre (ICT Division) — Assistant Programmer (2017)',
    authority: 'BPSC • 100 MCQ + 200 Written',
    questions: [
      { type: 'CSE DSA', q: 'Which traversal of a BST yields sorted ascending elements, and what is AVL balance factor?', a: 'Inorder (Left-Root-Right) yields sorted order. AVL balance factor = height(L) − height(R) ∈ {−1, 0, +1}.' },
      { type: 'CSE Networks', q: 'Compare Distance Vector (RIP) vs Link State (OSPF) routing protocols.', a: 'RIP uses Bellman-Ford, metric=hop count (max 15), slow convergence; OSPF uses Dijkstra, metric=bandwidth cost, fast convergence & VLSM support.' },
      { type: 'CSE Security', q: 'Explain XSS (Cross-Site Scripting) & CSRF and their primary mitigations.', a: 'XSS injects malicious JS → fix via output escaping, CSP, HttpOnly cookies. CSRF forges authenticated requests → fix via Anti-CSRF tokens & SameSite cookies.' },
      { type: 'CSE COA', q: 'Compare RISC vs CISC architecture.', a: 'RISC (ARM/MIPS): simple fixed-length instructions, Load/Store, many registers, easy pipelining. CISC (x86): complex variable instructions, memory ops, compact code.' },
      { type: 'Bangla', q: '‘চর্যাপদ’ কে, কবে, কোথা থেকে আবিষ্কার করেন? মুক্তিযুদ্ধভিত্তিক ‘রাইফেল রোটি আওরাত’-এর লেখক কে?', a: '১৯০৭ সালে হরপ্রসাদ শাস্ত্রী নেপালের রাজদরবার থেকে। ‘রাইফেল রোটি আওরাত’ = শহীদ আনোয়ার পাশা।' },
      { type: 'GK', q: 'When was the Mujibnagar Government sworn in, and which sector had no regular commander?', a: 'Sworn in 17 April 1971 (formed 10 April); Sector 10 (Naval Commandos).' }
    ]
  },
  {
    id: 'pp-2016-btcl', year: 2016, category: 'Power/BUET',
    org: 'BTCL & Teletalk — Assistant Manager (CSE / IT)',
    authority: 'BUET Pattern • Technical Written + MCQ',
    questions: [
      { type: 'CSE Networks', q: 'How many usable hosts are in /27 and /28 subnets? What is the APIPA IP range?', a: '/27 = 30 usable hosts; /28 = 14 usable hosts. APIPA (when DHCP fails) = 169.254.0.0/16.' },
      { type: 'CSE OS', q: 'Logical address space has 64 pages of 1024 bytes each. How many bits in a logical address?', a: '64 = 2⁶ (6 page bits) + 1024 = 2¹⁰ (10 offset bits) = 16 bits.' },
      { type: 'CSE DBMS', q: 'How is an M:N relationship mapped from an ER Diagram to SQL tables?', a: 'Create a separate Junction/Bridge table containing Foreign Keys referencing the Primary Keys of both parent entities.' },
      { type: 'CSE C', q: 'Explain Static vs Auto vs Extern vs Register storage classes in C.', a: 'auto (stack, garbage), register (CPU reg, no &), static (Data/BSS, 0, persists), extern (global linkage across files).' },
      { type: 'Math', q: 'Boat goes 24 km downstream in 2h and upstream in 3h. Stream speed?', a: 'D = 12 km/h, U = 8 km/h → Stream = (12 − 8)/2 = 2 km/h.' },
      { type: 'English', q: 'What is "To burn the midnight oil" and Antonym of "EPHEMERAL"?', a: 'Study/work very late at night. Antonym of Ephemeral = Permanent / Eternal.' }
    ]
  },
  {
    id: 'pp-2015-banks', year: 2015, category: 'Bank/BPSC',
    org: 'Sonali / Janata / Rupali Bank — Senior Officer (IT / AP)',
    authority: 'Bankers Selection Committee • MCQ + Written',
    questions: [
      { type: 'CSE SQL', q: 'Write SQL to delete duplicate email rows from Users(id, email) keeping the lowest id.', a: 'DELETE u1 FROM Users u1 JOIN Users u2 ON u1.email = u2.email AND u1.id > u2.id;' },
      { type: 'CSE DSA', q: 'Solve T(n) = 2T(n/2) + n using Master Theorem & state Dijkstra\'s limitation.', a: 'a=2, b=2, d=1 → log₂(2)=1=d → Θ(n log n). Dijkstra fails with NEGATIVE edge weights (use Bellman-Ford).' },
      { type: 'CSE OOP', q: 'What is Virtual Destructor in C++ and why is it mandatory in polymorphic base classes?', a: 'Ensures derived class destructor executes before base destructor when deleting via Base* pointer — preventing memory leaks.' },
      { type: 'CSE SE', q: 'Compare Agile (Scrum) vs Waterfall SDLC models.', a: 'Waterfall is rigid sequential (best for fixed requirements); Agile uses 2–4 week iterative sprints with continuous feedback (best for evolving software).' },
      { type: 'Math', q: 'Clock angle at 3:30 and Mirror image of 4:20?', a: 'Angle = |30(3) − 5.5(30)| = 75°. Mirror = 11:60 − 4:20 = 7:40.' },
      { type: 'GK', q: 'Where are ICJ, OPEC, BIMSTEC, and SAARC headquarters located?', a: 'ICJ = The Hague; OPEC = Vienna; BIMSTEC = Dhaka; SAARC = Kathmandu.' }
    ]
  },
  {
    id: 'pp-2014-breb', year: 2014, category: 'Power/BUET',
    org: 'BREB & NWPGCL — Assistant Programmer (BUET Pattern)',
    authority: 'BUET CSE Dept • 100 Marks',
    questions: [
      { type: 'CSE C', q: 'What is sizeof(union { char a; int b; double c; }) vs struct padding?', a: 'Union = size of largest member = 8 bytes (double). Struct sums members + alignment padding.' },
      { type: 'CSE DLD', q: 'Implement NOT, AND, OR using only NAND gates, and convert 1011₂ to Gray Code.', a: 'NOT=1 NAND, AND=2 NAND, OR=3 NAND. Gray Code of 1011₂ = 1110.' },
      { type: 'CSE OS', q: 'Difference between Internal and External Fragmentation. Which does Paging eliminate?', a: 'Internal = wasted space inside fixed block; External = scattered small free holes. Paging completely eliminates External Fragmentation.' },
      { type: 'CSE DBMS', q: 'What is Conflict Serializability and how do you test it?', a: 'A schedule is conflict serializable iff its Precedence Graph (edges for conflicting RW/WR/WW ops) contains NO CYCLE.' },
      { type: 'Math', q: 'Two fair dice thrown. Probability of getting sum = 7?', a: '6 favorable pairs out of 36 → 6/36 = 1/6.' },
      { type: 'Bangla', q: '‘সংবাদ’ ও ‘গবেষণা’ সন্ধি বিচ্ছেদ এবং ‘একাদশে বৃহস্পতি’ অর্থ কী?', a: 'সম্ + বাদ = সংবাদ; গো + এষণা = গবেষণা। একাদশে বৃহস্পতি = সৌভাগ্যের বিষয়।' }
    ]
  },
  {
    id: 'pp-2013-univ', year: 2013, category: 'KUET/University',
    org: 'Public Engineering University (BUET / KUET / DU) — Programmer',
    authority: 'University Selection Board • Deep CSE Written',
    questions: [
      { type: 'CSE Compiler', q: 'List all 6 phases of a Compiler in exact order and explain Lexical vs Syntax Analysis.', a: '1. Lexical (Tokens) → 2. Syntax (Parse Tree/AST) → 3. Semantic (Types) → 4. IR → 5. Optimization → 6. Code Generation.' },
      { type: 'CSE TOC', q: 'State Chomsky Hierarchy (Types 0–3) and why L = {0ⁿ1ⁿ} is not Regular.', a: 'Type 3 Regular (DFA), Type 2 CFG (PDA), Type 1 CSL (LBA), Type 0 RE (TM). 0ⁿ1ⁿ requires unbounded counting memory (Stack → PDA).' },
      { type: 'CSE COA', q: '32-bit physical address, 64 KB Direct-Mapped Cache, 64-byte blocks → Tag, Index, Offset bits?', a: 'Offset = log₂(64) = 6 bits; Lines = 64KB/64B = 1024 → Index = 10 bits; Tag = 32 − 16 = 16 bits.' },
      { type: 'CSE DSA', q: 'Explain Prim\'s vs Kruskal\'s MST algorithms and their complexities.', a: 'Prim grows 1 tree from a vertex using Min-Heap O(E log V); Kruskal sorts edges and adds cheapest non-cycle edge using Union-Find O(E log E).' },
      { type: 'CSE 8086', q: '8086 has CS = 2000H, IP = 0150H. Compute the 20-bit Physical Address.', a: '(2000H × 10H) + 0150H = 20150H.' },
      { type: 'English', q: 'Identify clause: "I know WHERE HE LIVES" vs "The server THAT CRASHED is fixed."', a: '1) Noun Clause (object of know). 2) Adjective/Relative Clause (modifies server).' }
    ]
  },
  {
    id: 'pp-2012-bb', year: 2012, category: 'Bank/BPSC',
    org: 'Bangladesh Bank — Assistant Director (IT / Systems)',
    authority: 'Bangladesh Bank • Screening MCQ + Written',
    questions: [
      { type: 'CSE DBMS', q: 'Difference between Clustered and Non-Clustered Index; max Clustered Indexes per table?', a: 'Clustered physically orders table rows (max 1 per table, usually PK); Non-Clustered is a separate B+ Tree lookup structure (many allowed).' },
      { type: 'CSE Networks', q: 'Difference between Hub, Switch, and Router in terms of Collision & Broadcast Domains.', a: 'Hub = 1 collision, 1 broadcast; Switch = 1 collision per port, 1 broadcast (unless VLAN); Router = separates BOTH collision & broadcast domains.' },
      { type: 'CSE OS', q: 'What is Convoy Effect in FCFS and how does Aging solve Starvation in Priority Scheduling?', a: 'Convoy Effect: short jobs wait behind 1 huge CPU burst. Aging gradually increases priority of waiting jobs so none starve forever.' },
      { type: 'CSE OOP', q: 'What is the Diamond Problem in C++ and how do Java & C++ solve it?', a: 'Ambiguity from inheriting 2 copies of a grandparent class. C++ solves via Virtual Inheritance; Java disallows multiple class inheritance and uses Interfaces.' },
      { type: 'Math', q: 'Car goes at 40 km/h and returns at 60 km/h. Average speed?', a: '2xy/(x+y) = (2×40×60)/100 = 48 km/h (NOT 50!).' },
      { type: 'GK', q: 'Bangladesh Constitution adoption date, effective date, Parts & Articles?', a: 'Adopted 4 Nov 1972, Effective 16 Dec 1972; 11 Parts, 153 Articles.' }
    ]
  },
  {
    id: 'pp-2011-petro', year: 2011, category: 'Petrobangla/Gas',
    org: 'Petrobangla & Power Sector — Technical Officer (CSE)',
    authority: 'BUET Pattern • Core CSE + General',
    questions: [
      { type: 'CSE C', q: 'Difference between malloc() and calloc(), and what is a Dangling Pointer?', a: 'malloc allocates uninitialized garbage; calloc zero-initializes. Dangling pointer points to already-freed memory (fix: set ptr = NULL).' },
      { type: 'CSE Networks', q: 'Compare IPv4 vs IPv6 (Address size, Header, Broadcast vs Multicast).', a: 'IPv4 = 32-bit, variable header, uses broadcast & NAT; IPv6 = 128-bit, fixed 40B header, no broadcast (uses multicast/anycast), built-in IPsec support.' },
      { type: 'CSE DSA', q: 'Difference between Stack and Queue with 2 real CS applications each.', a: 'Stack (LIFO): Recursion call frames, Infix→Postfix, DFS, Undo. Queue (FIFO): BFS, CPU/Printer scheduling, IO Buffers.' },
      { type: 'CSE DBMS', q: 'Compare UNION vs UNION ALL and WHERE vs HAVING.', a: 'UNION removes duplicates; UNION ALL keeps all. WHERE filters rows before GROUP BY; HAVING filters grouped aggregates.' },
      { type: 'Math', q: '60L mixture has Milk:Water = 2:1. How much water to add to make ratio 1:2?', a: 'Milk=40L, Water=20L → For 1:2 need 80L water → Add 80 − 20 = 60 Liters.' },
      { type: 'Bangla', q: '‘আনারস’ ও ‘চাবি’ কোন ভাষার শব্দ? ‘ভিক্ষুককে ভিক্ষা দাও’ কোন কারক?', a: 'পর্তুগিজ শব্দ। ‘ভিক্ষুককে’ = সম্প্রদান কারকে ৪র্থী বিভক্তি (স্বত্ব ত্যাগ করে দান)।' }
    ]
  },
  {
    id: 'pp-2010-bpsc', year: 2010, category: 'Bank/BPSC',
    org: 'BPSC Non-Cadre — Assistant Programmer (Ministries)',
    authority: 'BPSC • Classic Written + MCQ',
    questions: [
      { type: 'CSE DSA', q: 'What is Hashing Collision? Compare Separate Chaining vs Linear Probing.', a: 'Two keys mapping to same bucket. Chaining stores linked list per bucket; Linear Probing probes next empty slot (causes Primary Clustering).' },
      { type: 'CSE OS', q: 'Explain Virtual Memory & Demand Paging.', a: 'Virtual Memory runs programs larger than physical RAM by keeping active pages in RAM and swapping inactive pages on disk, loading pages only on Page Fault.' },
      { type: 'CSE DLD', q: 'JK Flip-Flop truth table for (0,0), (0,1), (1,0), (1,1) & MOD-16 counter flip-flops.', a: '00=Hold, 01=Reset(0), 10=Set(1), 11=Toggle(Q\'). MOD-16 requires 4 Flip-Flops (2⁴=16).' },
      { type: 'CSE SE', q: 'What is Regression Testing and Alpha vs Beta Testing?', a: 'Regression re-tests existing features after changes. Alpha = internal dev/QA testing; Beta = real external end-users testing pre-release.' },
      { type: 'English', q: 'Correct: "One of my friend live in Khulna" & "She prefers C++ than Java."', a: '1) "One of my friends lives in Khulna." 2) "She prefers C++ to Java."' },
      { type: 'GK', q: '1st Bir Sreshtho martyr, youngest Bir Sreshtho & 1st country to recognize Bangladesh?', a: '1st martyr: Munshi Abdur Rouf; Youngest: Hamidur Rahman; 1st recognizing country: Bhutan (6 Dec 1971, India same day).' }
    ]
  },
  {
    id: 'pp-2008-bank', year: 2008, category: 'Bank/BPSC',
    org: 'Bangladesh Bank & Govt Corporations — Programmer (2008)',
    authority: 'BPSC / BB • Foundation CSE & Aptitude',
    questions: [
      { type: 'CSE C', q: 'Explain Call by Value vs Call by Reference in C with a swap example.', a: 'Call by Value passes copies (originals unchanged); Call by Reference passes addresses (&a, &b) using pointers (*x, *y) to mutate originals.' },
      { type: 'CSE DBMS', q: 'Define Primary Key, Candidate Key, Super Key, and Foreign Key.', a: 'Super Key = any unique column set; Candidate Key = minimal Super Key; Primary Key = chosen Candidate Key (NOT NULL); Foreign Key = references another table\'s PK.' },
      { type: 'CSE Networks', q: 'Explain CSMA/CD (Ethernet) vs CSMA/CA (Wi-Fi) and Firewall role.', a: 'Ethernet detects collisions (CSMA/CD); Wi-Fi avoids collisions (CSMA/CA). Firewall filters inbound/outbound traffic by IP/port/protocol rules.' },
      { type: 'CSE COA', q: 'Von Neumann vs Harvard Architecture & 4-step Instruction Cycle.', a: 'Von Neumann shares 1 memory/bus for instructions+data; Harvard uses separate memories/buses. Cycle: Fetch → Decode → Execute → Store/Write-back.' },
      { type: 'Math', q: '10 engineers shake hands once with everyone. Total handshakes? And x + 1/x = 5 → x² + 1/x² = ?', a: 'Handshakes = 10×9/2 = 45. x² + 1/x² = 5² − 2 = 23.' },
      { type: 'Bangla', q: 'বাংলা সাহিত্যের ১ম সার্থক উপন্যাস ও ১ম মহাকাব্য কোনটি, এবং রচয়িতা কে?', a: '১ম উপন্যাস: দুর্গেশনন্দিনী (বঙ্কিমচন্দ্র, ১৮৬৫); ১ম মহাকাব্য: মেঘনাদবধ কাব্য (মাইকেল মধুসূদন দত্ত, ১৮৬১)।' }
    ]
  },
  {
    id: 'pp-2006-foundation', year: 2006, category: 'KUET/University',
    org: 'Classic Foundation Era (2006–2007) — University / BPSC / Gas Corp AP',
    authority: 'BPSC / University Boards • Evergreen CSE Fundamentals',
    questions: [
      { type: 'CSE C', q: 'Write C code to compute Factorial both iteratively and recursively, and state complexity.', a: 'Iterative: loop 1..n → Time O(n), Space O(1). Recursive: return n<=1 ? 1 : n*fact(n-1); → Time O(n), Stack Space O(n).' },
      { type: 'CSE DSA', q: 'Difference between BFS and DFS (data structure, complexity, shortest path).', a: 'BFS uses Queue, O(V+E), finds unweighted shortest path. DFS uses Stack/Recursion, O(V+E), finds cycles & topological order.' },
      { type: 'CSE DLD', q: 'State De Morgan\'s Laws and range of 8-bit 2\'s complement signed numbers.', a: '(A+B)\' = A\'·B\' and (A·B)\' = A\'+B\'. 8-bit 2\'s complement range: −128 to +127.' },
      { type: 'CSE OS', q: 'Compare FCFS, SJF, and Round Robin CPU scheduling algorithms.', a: 'FCFS = simple, Convoy Effect; SJF = optimal min Avg WT, starvation risk; Round Robin = time quantum fair sharing, best response time.' },
      { type: 'CSE GK', q: 'Father of Computer, 1st Programmer, WWW Inventor & 5 Computer Generations.', a: 'Charles Babbage, Ada Lovelace, Tim Berners-Lee. Generations: 1.Vacuum Tubes, 2.Transistors, 3.ICs, 4.Microprocessors, 5.AI/ULSI.' },
      { type: 'Math', q: 'HCF = 12, LCM = 144, one number = 36. Find the other number.', a: '(12 × 144) / 36 = 48.' }
    ]
  }
];
