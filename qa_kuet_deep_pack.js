// KUET Pattern Deep Engineering CSE Question Pack (+90 Hard Core CSE MCQs)
// Tagged specifically for KUET (University Engineering Committee Pattern) — DLD, COA, 8086, Discrete, TOC, Compiler & Hard Algorithms

MCQ_BANK.push(
  // ==================== KUET DLD — DIGITAL LOGIC DESIGN (20) ====================
  {
    id: 'mcq-kuet-1', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: '[KUET Pattern] Convert decimal fraction (0.625)₁₀ into binary:',
    options: ['(0.101)₂', '(0.110)₂', '(0.011)₂', '(0.111)₂'],
    ans: 0,
    exp: 'Multiply by 2: 0.625×2=1.25 (1), 0.25×2=0.50 (0), 0.50×2=1.00 (1) → (0.101)₂! (Check: 1/2 + 0 + 1/8 = 0.625).'
  },
  {
    id: 'mcq-kuet-2', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: '[KUET Pattern] Convert Octal (752)₈ directly to Hexadecimal:',
    options: ['(1EA)₁₆', '(1FA)₁₆', '(2EA)₁₆', '(1DA)₁₆'],
    ans: 0,
    exp: 'Octal → Binary (3-bit): 7(111) 5(101) 2(010) = 111101010₂. Group 4-bit from right: 0001(1) 1110(E) 1010(A) = 1EA₁₆!'
  },
  {
    id: 'mcq-kuet-3', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: '[KUET Pattern] In 8-bit 2\'s complement arithmetic, when does Signed Overflow occur during addition of two numbers?',
    options: ['Whenever Carry-out is 1', 'When adding two positives yields a negative OR adding two negatives yields a positive (Carry-in to MSB ≠ Carry-out of MSB)', 'Whenever result is 0', 'When adding positive + negative'],
    ans: 1,
    exp: 'Overflow flag OF = C_in(MSB) ⊕ C_out(MSB)! Adding opposite signs can NEVER overflow.'
  },
  {
    id: 'mcq-kuet-4', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: '[KUET Pattern] What is the Excess-3 (XS-3) code of decimal digit 5?',
    options: ['0101', '1000 (5 + 3 = 8)', '0111', '1001'],
    ans: 1,
    exp: 'Excess-3 adds 3 to each BCD digit: 5 + 3 = 8 = 1000₂! (Self-complementing code — 1\'s complement gives 9\'s complement!).'
  },
  {
    id: 'mcq-kuet-5', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: '[KUET Pattern] Simplify the Boolean expression: A + A\'B',
    options: ['A', 'B', 'A + B', 'AB'],
    ans: 2,
    exp: 'Distributive Law: A + A\'B = (A + A\')(A + B) = 1 · (A + B) = A + B! (One of the most useful Boolean identities!)'
  },
  {
    id: 'mcq-kuet-6', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: '[KUET Pattern] By the Consensus Theorem, AB + A\'C + BC simplifies to:',
    options: ['AB + A\'C (the redundant BC term vanishes!)', 'AB + BC', 'A + B + C', 'ABC'],
    ans: 0,
    exp: 'Consensus Theorem: XY + X\'Z + YZ = XY + X\'Z — eliminates hazards/glitches and simplifies expressions fast!'
  },
  {
    id: 'mcq-kuet-7', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: '[KUET Pattern] How many cells does a 4-variable K-Map have, and how many variables are eliminated when you form a group (octet) of 8 ones?',
    options: ['8 cells, eliminates 2 variables', '16 cells, eliminates 3 variables (leaves 1 literal)', '16 cells, eliminates 2 variables', '32 cells, eliminates 4 variables'],
    ans: 1,
    exp: 'n-variable K-Map has 2ⁿ cells (2⁴=16). A group of 2^k cells eliminates k variables → 8 = 2³ eliminates 3 variables!'
  },
  {
    id: 'mcq-kuet-8', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: '[KUET Pattern] What is the Carry-Out equation of a Full Adder with inputs A, B, and C_in?',
    options: ['A ⊕ B ⊕ C_in', 'AB + BC_in + AC_in', 'A + B + C_in', 'A · B · C_in'],
    ans: 1,
    exp: 'Full Adder: Sum = A ⊕ B ⊕ C_in; Carry_out = AB + C_in(A ⊕ B) = AB + BC_in + AC_in.'
  },
  {
    id: 'mcq-kuet-9', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: '[KUET Pattern] How many Half Adders and OR gates are needed to build ONE Full Adder?',
    options: ['1 Half Adder + 1 OR gate', '2 Half Adders + 1 OR gate', '2 Half Adders + 1 AND gate', '3 Half Adders'],
    ans: 1,
    exp: '1 Full Adder = 2 Half Adders + 1 OR gate (combining their two carry outputs).'
  },
  {
    id: 'mcq-kuet-10', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: '[KUET Pattern] Why is a Carry Look-Ahead Adder (CLA) much faster than a Ripple Carry Adder?',
    options: ['Uses fewer wires', 'Computes all carry bits in parallel using Generate (G_i = A_i B_i) and Propagate (P_i = A_i ⊕ B_i) logic', 'Uses serial flip-flops', 'Ignores carries'],
    ans: 1,
    exp: 'Ripple Carry waits O(n) for carries to ripple stage-by-stage; CLA computes carries in O(log n) / constant gate delay!'
  },
  {
    id: 'mcq-kuet-11', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: '[KUET Pattern] A 3-to-8 Line Decoder has how many inputs and how many active outputs for a given input combination?',
    options: ['8 inputs, 3 outputs', '3 inputs, 8 output lines (exactly 1 output active at a time)', '3 inputs, 3 outputs', '4 inputs, 8 outputs'],
    ans: 1,
    exp: 'An n-to-2ⁿ decoder activates exactly ONE of its 2ⁿ output lines corresponding to the binary minterm of its n inputs.'
  },
  {
    id: 'mcq-kuet-12', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: '[KUET Pattern] How many 2:1 Multiplexers are required to construct an 8:1 Multiplexer?',
    options: ['4', '6', '7 (N − 1)', '8'],
    ans: 2,
    exp: 'Tree of 2:1 MUXes for an N:1 MUX ALWAYS needs (N − 1) MUXes → 8 − 1 = 7 (4 + 2 + 1)!'
  },
  {
    id: 'mcq-kuet-13', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: '[KUET Pattern] What is the Race-Around Condition in a level-triggered JK Flip-Flop (J=1, K=1), and how is it eliminated?',
    options: ['Output stuck at 0; solved by resistor', 'Output toggles uncontrollably multiple times within one clock pulse; eliminated by Master-Slave or Edge-Triggered JK Flip-Flop', 'Inputs short-circuit; solved by NOT gate', 'Memory overflow'],
    ans: 1,
    exp: 'If clock pulse width > propagation delay while J=K=1, Q oscillates rapidly. Edge-triggering / Master-Slave restricts toggling to once per clock edge!'
  },
  {
    id: 'mcq-kuet-14', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: '[KUET Pattern] What is the difference between a Mealy Machine and a Moore Machine (Sequential FSMs)?',
    options: ['No difference', 'Moore output depends ONLY on Present State; Mealy output depends on BOTH Present State AND Present Input', 'Mealy has no clock', 'Moore uses fewer states always'],
    ans: 1,
    exp: 'Moore = f(State) (synchronous, glitch-free, often 1 extra state); Mealy = f(State, Input) (faster response, fewer states).'
  },
  {
    id: 'mcq-kuet-15', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: '[KUET Pattern] A 4-bit Ring Counter vs a 4-bit Johnson (Twisted Ring) Counter has how many distinct states respectively?',
    options: ['4 states and 8 states (n and 2n)', '16 states and 8 states', '8 states and 16 states', '4 states and 16 states'],
    ans: 0,
    exp: 'n-bit Ring Counter = n states (4); n-bit Johnson Counter (feeds Q\' back to D0) = 2n states (8)!'
  },
  {
    id: 'mcq-kuet-16', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: '[KUET Pattern] Which logic gate outputs 1 ONLY when its two inputs are EQUAL (Equivalence / Bit Comparator gate)?',
    options: ['XOR', 'XNOR', 'NAND', 'NOR'],
    ans: 1,
    exp: 'XOR outputs 1 when inputs DIFFER (A ≠ B); XNOR outputs 1 when inputs MATCH (A == B)!'
  },
  {
    id: 'mcq-kuet-17', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: '[KUET Pattern] What is the minimum number of 2-input NOR gates required to build an AND gate?',
    options: ['1', '2', '3', '4'],
    ans: 2,
    exp: 'By De Morgan: A·B = (A\' + B\')\' → 2 NOR gates invert A and B, 3rd NOR combines them = 3 NOR gates! (Just like OR takes 3 NANDs!)'
  },
  {
    id: 'mcq-kuet-18', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: '[KUET Pattern] In IEEE 754 Single-Precision (32-bit) Floating Point format, how are the 32 bits allocated?',
    options: ['1 Sign, 8 Exponent (bias 127), 23 Mantissa', '1 Sign, 11 Exponent, 20 Mantissa', '1 Sign, 7 Exponent, 24 Mantissa', '2 Sign, 8 Exponent, 22 Mantissa'],
    ans: 0,
    exp: 'IEEE 754 32-bit float = 1 Sign + 8 Exponent (excess-127) + 23 Fraction. (64-bit double = 1 + 11 [bias 1023] + 52!).'
  },
  {
    id: 'mcq-kuet-19', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: '[KUET Pattern] A Shift Register shifts an unsigned binary number 1 bit to the LEFT (filling 0 on right). What arithmetic operation does this perform?',
    options: ['Division by 2', 'Multiplication by 2', 'Addition of 1', '1\'s Complement'],
    ans: 1,
    exp: 'Left shift by 1 = ×2; Right shift by 1 = ÷2.'
  },
  {
    id: 'mcq-kuet-20', subject: 'CSE', topic: 'DLD', exam: 'KUET',
    q: '[KUET Pattern] How many distinct Boolean functions can be formed with n = 3 binary variables?',
    options: ['8', '16', '256 (2^(2³) = 2⁸)', '64'],
    ans: 2,
    exp: 'Truth table has 2ⁿ rows (8 rows for n=3), each row can be 0 or 1 → 2^(2ⁿ) = 2⁸ = 256 Boolean functions!'
  },

  // ==================== KUET COA & 8086 MICROPROCESSOR (18) ====================
  {
    id: 'mcq-kuet-21', subject: 'CSE', topic: 'COA', exam: 'KUET',
    q: '[KUET Pattern] In a 4-way Set-Associative Cache of 32 KB with 64-byte blocks and 32-bit physical addresses, how many bits are needed for Set Index?',
    options: ['9 bits', '7 bits (128 sets)', '6 bits', '8 bits'],
    ans: 1,
    exp: 'Total lines = 32KB / 64B = 512 lines. 4-way → Sets = 512 / 4 = 128 = 2⁷ → Set Index = 7 bits! (Offset=6, Tag=32-13=19).'
  },
  {
    id: 'mcq-kuet-22', subject: 'CSE', topic: 'COA', exam: 'KUET',
    q: '[KUET Pattern] Which Cache Miss type occurs the VERY FIRST time a memory block is ever accessed (cannot be eliminated even with infinite cache)?',
    options: ['Capacity Miss', 'Conflict Miss', 'Compulsory (Cold Start) Miss', 'Coherence Miss'],
    ans: 2,
    exp: '3 C\'s of Cache Misses: Compulsory (1st access), Capacity (cache too small), Conflict (mapping collision — reduced by set associativity).'
  },
  {
    id: 'mcq-kuet-23', subject: 'CSE', topic: 'COA', exam: 'KUET',
    q: '[KUET Pattern] Which Addressing Mode is ideal for implementing relocatable code & loops/arrays using an Offset + Index Register?',
    options: ['Immediate Addressing', 'Indexed / Base-Register Addressing', 'Implied Addressing', 'Direct Addressing'],
    ans: 1,
    exp: 'Indexed (EA = Base + IndexReg) accesses arrays A[i]; PC-Relative (EA = PC + Offset) enables position-independent branches!'
  },
  {
    id: 'mcq-kuet-24', subject: 'CSE', topic: 'COA', exam: 'KUET',
    q: '[KUET Pattern] In a 5-stage non-stalling instruction pipeline with 10 ns per stage, how long does it take to execute 100 instructions?',
    options: ['5,000 ns', '1,040 ns ((k + n − 1) × clock)', '1,000 ns', '500 ns'],
    ans: 1,
    exp: 'Pipeline time = (k + n − 1) × T_stage = (5 + 100 − 1) × 10 = 104 × 10 = 1,040 ns! (Non-pipelined = 5,000 ns → ~4.8× speedup!).'
  },
  {
    id: 'mcq-kuet-25', subject: 'CSE', topic: 'COA', exam: 'KUET',
    q: '[KUET Pattern] By Amdahl\'s Law, if 60% of a program is parallelizable and you run it on infinitely many cores (S_parallel → ∞), what is the MAXIMUM possible speedup?',
    options: ['1.67×', '2.5× (1 / (1 − 0.6))', '6×', 'Infinite'],
    ans: 1,
    exp: 'Amdahl\'s Law: Max Speedup = 1 / (1 − f) = 1 / 0.4 = 2.5×! The 40% sequential bottleneck caps overall speedup.'
  },
  {
    id: 'mcq-kuet-26', subject: 'CSE', topic: 'COA', exam: 'KUET',
    q: '[KUET Pattern] Which CPU bus is UNIDIRECTIONAL (only CPU → Memory/IO) vs BIDIRECTIONAL?',
    options: ['Data Bus is unidirectional, Address Bus is bidirectional', 'Address Bus is unidirectional; Data Bus is bidirectional', 'Both unidirectional', 'Control Bus is unidirectional only'],
    ans: 1,
    exp: 'CPU outputs target addresses on the unidirectional Address Bus, while reading/writing data on the bidirectional Data Bus.'
  },
  {
    id: 'mcq-kuet-27', subject: 'CSE', topic: 'COA', exam: 'KUET',
    q: '[KUET Pattern] What is Little-Endian byte ordering (used in x86/ARM CPUs) when storing 32-bit hex 0x12345678 starting at address 1000?',
    options: ['1000: 12, 1001: 34, 1002: 56, 1003: 78', '1000: 78, 1001: 56, 1002: 34, 1003: 12 (LSB at lowest address)', 'Reversed bits', 'Random'],
    ans: 1,
    exp: 'Little-Endian puts the Least Significant Byte (78) at the LOWEST memory address! (Big-Endian = Network Byte Order puts MSB 12 first).'
  },
  {
    id: 'mcq-kuet-28', subject: 'CSE', topic: 'COA', exam: 'KUET',
    q: '[KUET Pattern] In a CPU, what does the MAR (Memory Address Register) and MDR (Memory Data Register) hold?',
    options: ['MAR holds instruction opcode; MDR holds PC', 'MAR holds the memory address to read/write; MDR buffers the data transferred to/from RAM', 'Both hold ALU flags', 'Disk sector numbers'],
    ans: 1,
    exp: 'MAR connects to Address Bus; MDR connects to Data Bus during every RAM read/write cycle.'
  },
  {
    id: 'mcq-kuet-29', subject: 'CSE', topic: 'COA', exam: 'KUET',
    q: '[KUET Pattern] What is Spatial Locality vs Temporal Locality in Cache Memory design?',
    options: ['Same thing', 'Temporal = recently accessed data will likely be accessed again soon; Spatial = nearby memory addresses (e.g. array[i+1]) will likely be accessed next', 'Spatial = RAM size', 'Temporal = clock speed'],
    ans: 1,
    exp: 'Temporal locality justifies caching recently used items (LRU); Spatial locality justifies fetching an entire Cache Block/Line (e.g., 64 bytes) at once!'
  },
  {
    id: 'mcq-kuet-30', subject: 'CSE', topic: 'COA', exam: 'KUET',
    q: '[KUET Pattern] In Intel 8086, what is the size of the BIU Instruction Prefetch Queue?',
    options: ['2 bytes', '4 bytes', '6 bytes', '16 bytes'],
    ans: 2,
    exp: '8086 BIU prefetches up to 6 bytes ahead while EU decodes/executes (8088 has a 4-byte queue).'
  },
  {
    id: 'mcq-kuet-31', subject: 'CSE', topic: 'COA', exam: 'KUET',
    q: '[KUET Pattern] In Intel 8086, which segment register is paired by default with Stack Pointer (SP) and Base Pointer (BP)?',
    options: ['CS', 'DS', 'SS (Stack Segment)', 'ES'],
    ans: 2,
    exp: '8086 Default Pairs: CS:IP (code), SS:SP & SS:BP (stack), DS:SI/BX (data), ES:DI (string destination).'
  },
  {
    id: 'mcq-kuet-32', subject: 'CSE', topic: 'COA', exam: 'KUET',
    q: '[KUET Pattern] In Intel 8086, how many total flags exist in the 16-bit Flag Register, and which flag becomes 1 when an ALU result is 0?',
    options: ['16 flags; Carry Flag', '9 active flags (6 Status + 3 Control); Zero Flag (ZF = 1)', '8 flags; Sign Flag', '4 flags; Parity Flag'],
    ans: 1,
    exp: '8086 has 6 status flags (CF, PF, AF, ZF, SF, OF) + 3 control flags (TF, IF, DF). ZF = 1 whenever result == 0!'
  },
  {
    id: 'mcq-kuet-33', subject: 'CSE', topic: 'COA', exam: 'KUET',
    q: '[KUET Pattern] In 8086 assembly, which register acts as the implicit loop counter for LOOP and String (REP) instructions?',
    options: ['AX', 'BX', 'CX (Count Register)', 'DX'],
    ans: 2,
    exp: 'AX = Accumulator, BX = Base, CX = Count (used automatically by LOOP & shift counts), DX = Data / I/O port.'
  },
  {
    id: 'mcq-kuet-34', subject: 'CSE', topic: 'COA', exam: 'KUET',
    q: '[KUET Pattern] What is the difference between a Maskable Interrupt (INTR) and Non-Maskable Interrupt (NMI) in 8086?',
    options: ['No difference', 'INTR can be disabled/ignored via CLI (IF=0); NMI has highest priority (e.g. power failure) and CANNOT be disabled', 'NMI is software only', 'INTR resets CPU'],
    ans: 1,
    exp: 'NMI (Type 2 interrupt) always interrupts CPU for critical hardware faults; INTR can be masked by clearing Interrupt Flag (IF).'
  },
  {
    id: 'mcq-kuet-35', subject: 'CSE', topic: 'COA', exam: 'KUET',
    q: '[KUET Pattern] Which type of Control Unit is faster (fixed hardware gates, used in RISC) vs more flexible (control store ROM, used in CISC)?',
    options: ['Microprogrammed = faster; Hardwired = flexible', 'Hardwired = faster (RISC); Microprogrammed = flexible/easier to modify (CISC)', 'Both identical', 'Neither uses logic gates'],
    ans: 1,
    exp: 'Hardwired uses combinational logic (super fast, hard to change); Microprogrammed reads microinstructions from control memory.'
  },
  {
    id: 'mcq-kuet-36', subject: 'CSE', topic: 'COA', exam: 'KUET',
    q: '[KUET Pattern] A Zero-Address Instruction architecture (PUSH, POP, ADD with no explicit operand addresses) uses which CPU organization?',
    options: ['Accumulator-based', 'Stack-based Organization', 'Register-Register (RISC)', 'Memory-Memory'],
    ans: 1,
    exp: 'Stack machines (like JVM bytecode!) pop top 2 operands implicitly, execute ADD, and push result back onto the stack.'
  },
  {
    id: 'mcq-kuet-37', subject: 'CSE', topic: 'COA', exam: 'KUET',
    q: '[KUET Pattern] What is a RAW (Read After Write) Data Hazard in pipelining?',
    options: ['True Dependency: Instruction 2 tries to READ a register before Instruction 1 has WRITTEN its new value', 'Output dependency (WAW)', 'Anti-dependency (WAR)', 'Branch target miss'],
    ans: 0,
    exp: 'RAW is a true data dependency — solved by Data Forwarding (EX→EX bypass) or inserting a 1-cycle stall bubble for load-use hazard.'
  },
  {
    id: 'mcq-kuet-38', subject: 'CSE', topic: 'COA', exam: 'KUET',
    q: '[KUET Pattern] Memory-Mapped I/O vs Isolated (Port-Mapped) I/O — which statement is TRUE?',
    options: ['Memory-Mapped uses special IN/OUT instructions', 'Memory-Mapped shares the SAME address space & standard MOV/LOAD/STORE instructions with RAM; Isolated uses dedicated IN/OUT instructions', 'Isolated is used in ARM', 'No difference'],
    ans: 1,
    exp: 'x86 supports Isolated I/O (IN/OUT instructions); ARM/MIPS/RISC-V use Memory-Mapped I/O.'
  },

  // ==================== KUET DISCRETE MATH, TOC & COMPILER (22) ====================
  {
    id: 'mcq-kuet-39', subject: 'CSE', topic: 'Discrete Math', exam: 'KUET',
    q: '[KUET Pattern] What is the Contrapositive of the logical statement "If a graph is a tree, then it is connected" (p → q)?',
    options: ['If connected, then tree (q → p)', 'If NOT connected, then NOT a tree (¬q → ¬p)', 'If NOT a tree, then NOT connected (¬p → ¬q)', 'p ∧ ¬q'],
    ans: 1,
    exp: 'Contrapositive (¬q → ¬p) is ALWAYS logically equivalent to (p → q)! Converse (q→p) and Inverse (¬p→¬q) are NOT equivalent.'
  },
  {
    id: 'mcq-kuet-40', subject: 'CSE', topic: 'Discrete Math', exam: 'KUET',
    q: '[KUET Pattern] How many edges does a Complete Graph K_n with n = 8 vertices have?',
    options: ['16', '28 (n(n−1)/2)', '56', '64'],
    ans: 1,
    exp: 'Every pair of vertices is connected: |E| = n(n − 1)/2 = (8 × 7)/2 = 28 edges.'
  },
  {
    id: 'mcq-kuet-41', subject: 'CSE', topic: 'Discrete Math', exam: 'KUET',
    q: '[KUET Pattern] By Euler\'s Formula for a connected Planar Graph, V − E + F = ?',
    options: ['0', '1', '2', 'V − 1'],
    ans: 2,
    exp: 'Euler\'s Planar Graph Formula: V − E + F = 2 (where F includes the outer infinite region!). Also every planar graph is 4-colorable.'
  },
  {
    id: 'mcq-kuet-42', subject: 'CSE', topic: 'Discrete Math', exam: 'KUET',
    q: '[KUET Pattern] A graph is Bipartite (2-colorable) if and only if it contains:',
    options: ['No cycles at all', 'No ODD-length cycles', 'No even-length cycles', 'An Euler circuit'],
    ans: 1,
    exp: 'Theorem: A graph is Bipartite (Chromatic number ≤ 2) ⇔ it has NO odd cycles (checkable in O(V+E) with BFS 2-coloring!).'
  },
  {
    id: 'mcq-kuet-43', subject: 'CSE', topic: 'Discrete Math', exam: 'KUET',
    q: '[KUET Pattern] How many total functions exist from a set A of size 3 to a set B of size 4, and how many are Injective (One-to-One)?',
    options: ['64 total (4³) and 24 injective (⁴P₃)', '81 total and 12 injective', '12 total and 6 injective', '64 total and 4 injective'],
    ans: 0,
    exp: 'Total functions A→B = |B|^|A| = 4³ = 64. Injective = 4 × 3 × 2 = 24. (Bijections exist only if |A|=|B|, count = n!).'
  },
  {
    id: 'mcq-kuet-44', subject: 'CSE', topic: 'Discrete Math', exam: 'KUET',
    q: '[KUET Pattern] What is the Chromatic Number of a Complete Graph K_5 vs any Tree with ≥2 vertices?',
    options: ['5 and 2', '4 and 2', '5 and 3', '2 and 5'],
    ans: 0,
    exp: 'K_n requires n distinct colors (5); every Tree with ≥2 vertices is Bipartite so it needs exactly 2 colors!'
  },
  {
    id: 'mcq-kuet-45', subject: 'CSE', topic: 'Discrete Math', exam: 'KUET',
    q: '[KUET Pattern] Using Pigeonhole Principle, what is the minimum number of socks you must pull blindly from a drawer of 3 colors to GUARANTEE a matching pair?',
    options: ['2', '3', '4 (k + 1)', '6'],
    ans: 2,
    exp: '3 colors (holes) → 3 + 1 = 4 socks guarantees at least 2 of the same color!'
  },
  {
    id: 'mcq-kuet-46', subject: 'CSE', topic: 'Discrete Math', exam: 'KUET',
    q: '[KUET Pattern] Which logical formula is a TAUTOLOGY (always True regardless of p, q)?',
    options: ['p ∧ ¬p', 'p ∨ ¬p', 'p → ¬p', 'p ∧ q'],
    ans: 1,
    exp: 'p ∨ ¬p (Law of Excluded Middle) is ALWAYS True (Tautology); p ∧ ¬p is ALWAYS False (Contradiction).'
  },
  {
    id: 'mcq-kuet-47', subject: 'CSE', topic: 'TOC', exam: 'KUET',
    q: '[KUET Pattern] Are DFA (Deterministic Finite Automaton) and NFA (Non-Deterministic Finite Automaton) equivalent in language recognition power?',
    options: ['No, NFA recognizes more languages', 'YES — every NFA can be converted to an equivalent DFA via Subset Construction (same Regular Languages!)', 'DFA is more powerful', 'Neither handles loops'],
    ans: 1,
    exp: 'NFA, ε-NFA, DFA, and Regular Expressions all recognize the EXACT SAME class of Regular Languages! (Though an n-state NFA may need up to 2ⁿ DFA states).'
  },
  {
    id: 'mcq-kuet-48', subject: 'CSE', topic: 'TOC', exam: 'KUET',
    q: '[KUET Pattern] What is the MINIMUM number of states required in a DFA over {0, 1} that accepts all strings divisible by 3 (or length divisible by 3)?',
    options: ['2 states', '3 states (remainders 0, 1, 2)', '4 states', '6 states'],
    ans: 1,
    exp: 'Tracking remainder mod k requires exactly k states (q0 accept, q1, q2) → 3 states!'
  },
  {
    id: 'mcq-kuet-49', subject: 'CSE', topic: 'TOC', exam: 'KUET',
    q: '[KUET Pattern] Which lemma is used to PROVE that a language (such as {0ⁿ1ⁿ} or {a^p | p is prime}) is NOT Regular?',
    options: ['Master Theorem', 'Pumping Lemma for Regular Languages', 'Cook-Levin Theorem', 'Euler\'s Lemma'],
    ans: 1,
    exp: 'Pumping Lemma proves non-regularity by contradiction (cannot prove a language IS regular!).'
  },
  {
    id: 'mcq-kuet-50', subject: 'CSE', topic: 'TOC', exam: 'KUET',
    q: '[KUET Pattern] Regular Languages are closed under which operations?',
    options: ['Union only', 'Union, Concatenation, Kleene Star, Intersection, and Complementation (ALL of them!)', 'Neither Intersection nor Complement', 'Union & Star only'],
    ans: 1,
    exp: 'Regular languages are closed under Union, Intersection, Complement, Concatenation, Star, Reversal! (Note: CFLs are NOT closed under Intersection or Complement!).'
  },
  {
    id: 'mcq-kuet-51', subject: 'CSE', topic: 'TOC', exam: 'KUET',
    q: '[KUET Pattern] What is the Halting Problem (proven by Alan Turing in 1936)?',
    options: ['Slow CPU bug', 'It is UNDECIDABLE (no algorithm/Turing Machine can exist that determines for EVERY arbitrary program+input whether it halts or loops forever)', 'NP-Complete problem', 'Solved in O(n²)'],
    ans: 1,
    exp: 'Halting Problem is Recursively Enumerable (recognizable) but NOT Recursive (Undecidable)!'
  },
  {
    id: 'mcq-kuet-52', subject: 'CSE', topic: 'TOC', exam: 'KUET',
    q: '[KUET Pattern] What is an Ambiguous Context-Free Grammar (CFG)?',
    options: ['A grammar with no terminals', 'A grammar that produces TWO OR MORE distinct Parse Trees (or Leftmost Derivations) for the same input string', 'A regular expression', 'A grammar with ε'],
    ans: 1,
    exp: 'Ambiguity (like E → E+E | E*E | id without precedence) breaks compiler parsing because expression meaning isn\'t unique!'
  },
  {
    id: 'mcq-kuet-53', subject: 'CSE', topic: 'Compiler', exam: 'KUET',
    q: '[KUET Pattern] Which Compiler Phase detects "Undeclared variable" or "Type mismatch (adding string + int)" errors?',
    options: ['Lexical Analysis', 'Syntax Analysis (Parser)', 'Semantic Analysis', 'Code Generation'],
    ans: 2,
    exp: 'Lexical = invalid tokens; Syntax = grammar/missing semicolon; Semantic = type checking, scope & undeclared identifiers!'
  },
  {
    id: 'mcq-kuet-54', subject: 'CSE', topic: 'Compiler', exam: 'KUET',
    q: '[KUET Pattern] What problem prevents Top-Down Recursive Descent / LL(1) parsers from parsing a grammar directly?',
    options: ['Right recursion', 'Left Recursion (e.g. A → Aα | β) — causes infinite loop!', 'Terminal symbols', 'Comments'],
    ans: 1,
    exp: 'Left Recursion causes Top-Down LL parsers to loop forever; eliminate via A → βA\', A\' → αA\' | ε. (Bottom-up LR parsers handle Left Recursion easily!)'
  },
  {
    id: 'mcq-kuet-55', subject: 'CSE', topic: 'Compiler', exam: 'KUET',
    q: '[KUET Pattern] Which data structure is maintained across ALL compiler phases to store identifier names, types, scopes, and memory offsets?',
    options: ['Parse Tree', 'Symbol Table (typically Hash Table)', 'DAG', 'Flow Graph'],
    ans: 1,
    exp: 'The Symbol Table is populated during Lexical/Syntax analysis and consulted through Semantic Analysis & Code Generation.'
  },
  {
    id: 'mcq-kuet-56', subject: 'CSE', topic: 'Compiler', exam: 'KUET',
    q: '[KUET Pattern] Replacing "x = 3 + 5;" with "x = 8;" at compile time is which Compiler Optimization technique?',
    options: ['Dead Code Elimination', 'Constant Folding', 'Loop Unrolling', 'Strength Reduction'],
    ans: 1,
    exp: 'Constant Folding evaluates constant expressions at compile time! (Strength Reduction replaces x*2 with x<<1; Dead Code removes unreachable code).'
  },
  {
    id: 'mcq-kuet-57', subject: 'CSE', topic: 'Compiler', exam: 'KUET',
    q: '[KUET Pattern] Compare Bottom-Up Parsers in order of increasing power: LR(0), SLR(1), LALR(1), CLR(1)/LR(1). Which is MOST powerful?',
    options: ['LL(1)', 'SLR(1)', 'LALR(1)', 'CLR(1) / Canonical LR(1)'],
    ans: 3,
    exp: 'Power hierarchy: LL(1) < LR(0) < SLR(1) < LALR(1) (used by Yacc/Bison!) < CLR(1).'
  },
  {
    id: 'mcq-kuet-58', subject: 'CSE', topic: 'Compiler', exam: 'KUET',
    q: '[KUET Pattern] What is Three-Address Code (TAC) in a Compiler?',
    options: ['3-byte machine instruction', 'An Intermediate Representation (IR) where each instruction has at most ONE operator and up to 3 operands (e.g. t1 = b * c)', 'IPv4 subnet', 'Assembly macro'],
    ans: 1,
    exp: 'TAC (e.g. t1 = a + b; t2 = t1 * c;) makes machine-independent optimization & target code generation clean.'
  },
  {
    id: 'mcq-kuet-59', subject: 'CSE', topic: 'TOC', exam: 'KUET',
    q: '[KUET Pattern] Which Regular Expression matches all binary strings containing AT LEAST ONE "1"?',
    options: ['(0+1)*', '0*1(0+1)*', '1*0*', '(01)*'],
    ans: 1,
    exp: '0* (zero or more 0s), then mandatory 1, then (0+1)* (anything after) guarantees at least one 1!'
  },
  {
    id: 'mcq-kuet-60', subject: 'CSE', topic: 'Compiler', exam: 'KUET',
    q: '[KUET Pattern] What does a Linker do after the Compiler produces object files (.o / .obj)?',
    options: ['Checks syntax errors', 'Resolves external symbol references across object files & libraries to produce a single executable binary', 'Loads program into RAM only', 'Runs garbage collection'],
    ans: 1,
    exp: 'Pipeline: Preprocessor → Compiler → Assembler (.o) → Linker (executable) → Loader (loads into RAM).'
  },

  // ==================== KUET HARD ALGORITHMS, NP-COMPLETE, SE & LINUX (30) ====================
  {
    id: 'mcq-kuet-61', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: '[KUET Pattern] What is the difference between P, NP, and NP-Complete problems?',
    options: ['NP means "Not Polynomial"', 'P = solvable in polynomial time; NP = solution VERIFIABLE in polynomial time; NP-Complete = hardest problems in NP (both in NP and NP-Hard)', 'All NP problems are undecidable', 'P and NP are unrelated'],
    ans: 1,
    exp: 'Classic trap: NP stands for "Nondeterministic Polynomial time" (verifiable in poly time), NOT "Non-Polynomial"! Examples of NP-Complete: SAT, TSP decision, 3-Coloring, Clique, Vertex Cover.'
  },
  {
    id: 'mcq-kuet-62', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: '[KUET Pattern] Which was the FIRST problem proven to be NP-Complete (Cook-Levin Theorem, 1971)?',
    options: ['Traveling Salesman Problem', 'Boolean Satisfiability Problem (SAT)', 'Knapsack Problem', 'Dijkstra'],
    ans: 1,
    exp: 'Stephen Cook proved SAT is NP-Complete; every other NP problem reduces to SAT in polynomial time!'
  },
  {
    id: 'mcq-kuet-63', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: '[KUET Pattern] What is the time complexity of 0/1 Knapsack with n items and capacity W using Dynamic Programming?',
    options: ['O(n log n)', 'O(n × W) (Pseudo-polynomial)', 'O(n²)', 'O(W log W)'],
    ans: 1,
    exp: 'DP table has n×W states → O(nW) (pseudo-polynomial in the numeric value of W, exponential in bit-length of W!).'
  },
  {
    id: 'mcq-kuet-64', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: '[KUET Pattern] What is the DP time complexity of Matrix Chain Multiplication for n matrices?',
    options: ['O(n²)', 'O(n³)', 'O(2ⁿ)', 'O(n log n)'],
    ans: 1,
    exp: 'O(n²) subproblems (i..j), each trying O(n) split points k → O(n³) time & O(n²) space!'
  },
  {
    id: 'mcq-kuet-65', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: '[KUET Pattern] In Activity Selection (Greedy), how should activities be sorted to pick the MAXIMUM number of non-overlapping activities?',
    options: ['By earliest start time', 'By earliest FINISH time', 'By shortest duration', 'By latest start time'],
    ans: 1,
    exp: 'Sorting by earliest FINISH time leaves maximum remaining timeline for subsequent activities → proven optimal Greedy choice in O(n log n)!'
  },
  {
    id: 'mcq-kuet-66', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: '[KUET Pattern] What is the amortized time complexity of appending to a Dynamic Array (C++ std::vector / Java ArrayList) that doubles capacity when full?',
    options: ['O(n)', 'O(1) amortized', 'O(log n)', 'O(n²)'],
    ans: 1,
    exp: 'Resizing copies 1 + 2 + 4 + ... + n = 2n elements across n pushes → 2n / n = O(1) amortized per push!'
  },
  {
    id: 'mcq-kuet-67', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: '[KUET Pattern] What is the time complexity of finding the Edit Distance (Levenshtein Distance) between two strings of lengths m and n?',
    options: ['O(m + n)', 'O(m × n)', 'O(m log n)', 'O(2^m)'],
    ans: 1,
    exp: 'DP computes min(insert, delete, replace) over (m+1)×(n+1) grid in O(m × n) time.'
  },
  {
    id: 'mcq-kuet-68', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: '[KUET Pattern] Which algorithm paradigm solves the N-Queens problem and Sudoku by exploring candidates and undoing invalid choices?',
    options: ['Greedy', 'Backtracking', 'Divide and Conquer', 'Hashing'],
    ans: 1,
    exp: 'Backtracking systematically builds solutions incrementally and prunes/backtracks immediately upon constraint violation.'
  },
  {
    id: 'mcq-kuet-69', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: '[KUET Pattern] Using Disjoint Set Union (DSU) with BOTH Path Compression and Union by Rank, what is the amortized time per operation?',
    options: ['O(log n)', 'O(α(n)) ≈ O(1) (Inverse Ackermann function, ≤ 4 in practice)', 'O(n)', 'O(√n)'],
    ans: 1,
    exp: 'Path Compression + Union by Rank achieves practically constant O(α(n)) time per find/union!'
  },
  {
    id: 'mcq-kuet-70', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: '[KUET Pattern] In a B-Tree of order m (max m children), every internal node (except root) must have at least how many children?',
    options: ['1', '⌈m / 2⌉', 'm − 1', '2'],
    ans: 1,
    exp: 'A B-Tree of order m keeps every non-root internal node at least half full: ⌈m/2⌉ to m children (⌈m/2⌉ − 1 to m − 1 keys).'
  },
  {
    id: 'mcq-kuet-71', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: '[KUET Pattern] What is the worst-case time complexity of Strassen\'s Matrix Multiplication vs standard O(n³) multiplication?',
    options: ['O(n²)', 'O(n^2.807) (7 recursive multiplications instead of 8!)', 'O(n log n)', 'O(n^2.5)'],
    ans: 1,
    exp: 'Strassen reduces 8 sub-matrix multiplications to 7 → T(n) = 7T(n/2) + O(n²) → O(n^(log₂ 7)) ≈ O(n^2.807).'
  },
  {
    id: 'mcq-kuet-72', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: '[KUET Pattern] What is the average vs worst-case time complexity of Quickselect (finding k-th smallest element in unsorted array)?',
    options: ['Avg O(n log n), Worst O(n²)', 'Avg O(n), Worst O(n²)', 'Always O(log n)', 'Always O(n)'],
    ans: 1,
    exp: 'Quickselect only recurses into ONE partition side → n + n/2 + n/4 + ... = 2n = O(n) average time!'
  },
  {
    id: 'mcq-kuet-73', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: '[KUET Pattern] In Rabin-Karp string matching, why is a Rolling Hash used?',
    options: ['To encrypt text', 'To compute the hash of the next sliding window of length m in O(1) time instead of O(m)', 'To sort characters', 'To compress strings'],
    ans: 1,
    exp: 'Rolling hash updates window hash in O(1) by subtracting outgoing char and adding incoming char → O(n + m) average matching!'
  },
  {
    id: 'mcq-kuet-74', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: '[KUET Pattern] In a Directed Graph, which DFS edge type ALWAYS proves the presence of a Cycle?',
    options: ['Tree Edge', 'Forward Edge', 'Back Edge (edge pointing to an ancestor currently on recursion stack)', 'Cross Edge'],
    ans: 2,
    exp: 'A directed graph has a cycle if and only if DFS encounters a Back Edge to a currently active (gray) vertex!'
  },
  {
    id: 'mcq-kuet-75', subject: 'CSE', topic: 'DSA', exam: 'KUET',
    q: '[KUET Pattern] What is the space complexity of Depth-First Search (DFS) on a balanced tree of n nodes vs Breadth-First Search (BFS)?',
    options: ['DFS = O(log n) [height], BFS = O(n) [widest level]', 'DFS = O(n), BFS = O(log n)', 'Both O(1)', 'Both O(n²)'],
    ans: 0,
    exp: 'DFS stores only the current root-to-leaf path O(h) = O(log n); BFS stores an entire level (up to n/2 leaves) = O(n)!'
  },
  {
    id: 'mcq-kuet-76', subject: 'CSE', topic: 'Software Engg', exam: 'KUET',
    q: '[KUET Pattern] What is COCOMO (Constructive Cost Model by Barry Boehm) used for in Software Engineering?',
    options: ['UI wireframing', 'Estimating software project Effort (person-months), Cost, and Development Time from KLOC', 'Database indexing', 'Network routing'],
    ans: 1,
    exp: 'COCOMO classifies projects into Organic, Semi-detached, and Embedded modes to estimate Effort = a × (KLOC)^b.'
  },
  {
    id: 'mcq-kuet-77', subject: 'CSE', topic: 'Software Engg', exam: 'KUET',
    q: '[KUET Pattern] In a Level-0 DFD (Context Diagram), how many processes are drawn to represent the entire software system?',
    options: ['0', 'Exactly 1 single process bubble connected to external entities', '5 processes', 'One per database table'],
    ans: 1,
    exp: 'Context Diagram (Level-0 DFD) shows the entire system as ONE bubble + external entities + high-level data flows (no data stores yet!).'
  },
  {
    id: 'mcq-kuet-78', subject: 'CSE', topic: 'Software Engg', exam: 'KUET',
    q: '[KUET Pattern] In Integration Testing, what are "Stubs" vs "Drivers"?',
    options: ['Same thing', 'Stubs = dummy lower-level callees used in Top-Down testing; Drivers = dummy upper-level callers used in Bottom-Up testing', 'Stubs are used in Bottom-Up', 'Drivers are hardware only'],
    ans: 1,
    exp: 'Memory hack: Top-Down goes DOWN to Stubs; Bottom-Up goes UP using Drivers!'
  },
  {
    id: 'mcq-kuet-79', subject: 'CSE', topic: 'Software Engg', exam: 'KUET',
    q: '[KUET Pattern] What is a Functional Requirement vs a Non-Functional Requirement (NFR) in SRS?',
    options: ['No difference', 'Functional = WHAT the system does (login, generate bill); Non-Functional = HOW WELL it performs (latency <200ms, 99.9% uptime, security)', 'NFRs are optional bugs', 'Functional = hardware'],
    ans: 1,
    exp: 'NFRs (Quality Attributes): Performance, Scalability, Availability, Security, Maintainability, Usability.'
  },
  {
    id: 'mcq-kuet-80', subject: 'CSE', topic: 'Software Engg', exam: 'KUET',
    q: '[KUET Pattern] Which testing level verifies that a freshly deployed build is stable enough for full QA testing (quick sanity check of core flows)?',
    options: ['Smoke Testing (Build Verification Testing)', 'Load Testing', 'Mutation Testing', 'Fuzz Testing'],
    ans: 0,
    exp: 'Smoke Testing catches catastrophic build failures immediately before wasting QA hours.'
  },
  {
    id: 'mcq-kuet-81', subject: 'CSE', topic: 'Operating Systems', exam: 'KUET',
    q: '[KUET Pattern] In Linux, what does the command "cron" / "crontab -e" configure?',
    options: ['Firewall rules', 'Scheduled recurring background jobs (e.g. nightly DB backups at 2:00 AM)', 'File compression', 'User passwords'],
    ans: 1,
    exp: 'Crontab 5 fields: Minute Hour DayOfMonth Month DayOfWeek (e.g. "0 2 * * * /backup.sh" runs daily at 2:00 AM).'
  },
  {
    id: 'mcq-kuet-82', subject: 'CSE', topic: 'Operating Systems', exam: 'KUET',
    q: '[KUET Pattern] In Linux, what does "tar -czvf backup.tar.gz /var/www" do?',
    options: ['Extracts a zip file', 'Creates (-c) a gzip-compressed (-z) verbose (-v) archive file (-f) of /var/www', 'Deletes /var/www', 'Uploads via FTP'],
    ans: 1,
    exp: 'To create: tar -czvf; To extract: tar -xzvf! Super common in KUET & Govt Linux Practical exams.'
  },
  {
    id: 'mcq-kuet-83', subject: 'CSE', topic: 'Operating Systems', exam: 'KUET',
    q: '[KUET Pattern] In Linux shell piping, what does "ps aux | grep nginx | wc -l" output?',
    options: ['Restarts nginx', 'Counts the number of lines matching "nginx" in the running process list', 'Deletes nginx logs', 'Shows disk size'],
    ans: 1,
    exp: 'Pipe (|) sends stdout of one command into stdin of the next; wc -l counts lines!'
  },
  {
    id: 'mcq-kuet-84', subject: 'CSE', topic: 'Operating Systems', exam: 'KUET',
    q: '[KUET Pattern] In Linux, what is the difference between "kill <pid>" (SIGTERM 15) and "kill -9 <pid>" (SIGKILL 9)?',
    options: ['No difference', 'SIGTERM politely asks process to clean up & exit; SIGKILL forces immediate kernel termination (cannot be caught/ignored)', 'kill -9 pauses process', 'SIGTERM reboots OS'],
    ans: 1,
    exp: 'Always try SIGTERM (15) first so databases flush buffers cleanly; use SIGKILL (-9) only for frozen processes.'
  },
  {
    id: 'mcq-kuet-85', subject: 'CSE', topic: 'Web & Cloud', exam: 'KUET',
    q: '[KUET Pattern] In HTML5 / CSS3, what are the 4 layers of the CSS Box Model from innermost to outermost?',
    options: ['Margin → Border → Padding → Content', 'Content → Padding → Border → Margin', 'Border → Content → Padding → Margin', 'Padding → Content → Margin → Border'],
    ans: 1,
    exp: 'Inside → Out: Content → Padding → Border → Margin! (box-sizing: border-box includes padding & border inside width).'
  },
  {
    id: 'mcq-kuet-86', subject: 'CSE', topic: 'Web & Cloud', exam: 'KUET',
    q: '[KUET Pattern] What is the difference between localStorage, sessionStorage, and Cookies in web browsers?',
    options: ['All expire on tab close', 'localStorage persists forever (~5MB, client-only); sessionStorage clears on tab close; Cookies (~4KB) are sent automatically with every HTTP request', 'Cookies hold 100MB', 'localStorage is sent in HTTP headers'],
    ans: 1,
    exp: 'Only Cookies travel automatically in HTTP headers; localStorage/sessionStorage stay strictly in client-side JS.'
  },
  {
    id: 'mcq-kuet-87', subject: 'CSE', topic: 'Web & Cloud', exam: 'KUET',
    q: '[KUET Pattern] What is a Closure in JavaScript?',
    options: ['Closing a browser tab', 'An inner function that remembers and accesses variables from its outer lexical scope even after the outer function has returned', 'A CSS syntax error', 'A JSON parser'],
    ans: 1,
    exp: 'Closures enable private state, function factories, currying, and async callbacks in JavaScript.'
  },
  {
    id: 'mcq-kuet-88', subject: 'CSE', topic: 'Web & Cloud', exam: 'KUET',
    q: '[KUET Pattern] What is GraphQL\'s main advantage over traditional REST APIs?',
    options: ['Replaces SQL databases', 'Clients request the EXACT fields they need in a single query — eliminating Over-fetching and Under-fetching', 'Requires no internet', 'Uses XML only'],
    ans: 1,
    exp: 'GraphQL exposes a single typed schema endpoint where clients specify exact nested fields in 1 round-trip.'
  },
  {
    id: 'mcq-kuet-89', subject: 'CSE', topic: 'Web & Cloud', exam: 'KUET',
    q: '[KUET Pattern] What is a CDN (Content Delivery Network — e.g. Cloudflare) used for during high-traffic university result publication?',
    options: ['Writing SQL queries', 'Caching static assets/pages on geographically close edge servers to slash latency & absorb massive traffic/DDoS spikes', 'Compiling C code', 'Replacing RAM'],
    ans: 1,
    exp: 'CDNs offload 80–95% of read traffic from origin servers during admission/result peaks!'
  },
  {
    id: 'mcq-kuet-90', subject: 'CSE', topic: 'DBMS', exam: 'KUET',
    q: '[KUET Pattern] What is a Materialized View vs a Standard SQL View?',
    options: ['Identical', 'Standard View runs its SELECT query dynamically on every access; Materialized View physically stores the precomputed result on disk (faster reads, needs periodic REFRESH)', 'Materialized View cannot use JOINs', 'Standard View stores rows on disk'],
    ans: 1,
    exp: 'Materialized Views supercharge heavy analytics/reporting dashboards at the cost of refresh lag & disk space.'
  }
);
