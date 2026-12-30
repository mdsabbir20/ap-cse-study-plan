// ============================================================================
// BILINGUAL (EN / বাংলা) DICTIONARY & TOPIC NORMALIZER
// - EN mode: English UI (Bangla subject stays in Bengali)
// - BN mode: Full Bengali UI + Bengali chapter labels & helper labels
// ============================================================================

const TOPIC_NORMALIZE_MAP = {
  // Bangla merges
  'ণ-ত্ব বিধান': 'ণ-ত্ব ও ষ-ত্ব বিধান',
  'বর্ণমালা': 'ধ্বনি ও বর্ণ',
  // CSE merges
  'C Bitwise': 'C Programming',
  'C Dynamic Memory': 'C Programming',
  'C Recursion': 'C Programming',
  'C Short-Circuit': 'C Programming',
  'C Storage Classes': 'C Programming',
  'C Strings': 'C Programming',
  'C Struct/Union': 'C Programming',
  'C++ OOP': 'OOP',
  'Web Tech': 'Web & Cloud',
  // English merges
  'Comparison Error': 'Error Detection',
  'Correlatives': 'Error Detection',
  'Dangling Modifier': 'Error Detection',
  'Few vs Little': 'Error Detection',
  'Parallelism': 'Error Detection',
  'Redundancy': 'Error Detection',
  'Uncountable Nouns': 'Error Detection',
  'Gerund/Phrase': 'Error Detection',
  'Grammar': 'Tense & Usage',
  'Analogy': 'Vocabulary',
  // Math merges
  'Successive %': 'Percentage',
  'Average Speed': 'Speed & Distance',
  'Chain Rule': 'Time & Work',
  'Alligation / Mixture': 'Ratio & Proportion',
  'Ratio & Mixture': 'Ratio & Proportion',
  'LCM & HCF': 'Number System',
  'Divisibility': 'Number System',
  'Quadratic Roots': 'Algebra',
  'Exponents': 'Algebra',
  'Surds & Indices': 'Algebra',
  'Permutation': 'Combinatorics',
  'Simple & Compound Interest': 'Compound Interest',
  'Series (GP)': 'Series (AP)',
  'Analytical (Mirror Clock)': 'Analytical (Clock)',
  'Analytical (Blood Relation)': 'Analytical Reasoning',
  'Analytical (Coding)': 'Analytical Reasoning',
  'Analytical (Data Sufficiency)': 'Analytical Reasoning',
  'Analytical (Odd One Out)': 'Analytical Reasoning',
  'Analytical (Seating)': 'Analytical Reasoning',
  'Analytical (Series)': 'Analytical Reasoning',
  'Analytical (Syllogism)': 'Analytical Reasoning',
  'Number Series': 'Analytical Reasoning'
};

const TOPIC_BN_MAP = {
  // CSE
  'C Programming': 'সি প্রোগ্রামিং (C Programming)',
  'C Pointers': 'সি পয়েন্টার (C Pointers)',
  'DSA': 'ডাটা স্ট্রাকচার ও অ্যালগরিদম (DSA)',
  'DBMS': 'ডাটাবেস ম্যানেজমেন্ট (DBMS)',
  'DBMS & SQL': 'ডাটাবেস ও এসকিউএল (SQL)',
  'Operating Systems': 'অপারেটিং সিস্টেম (OS)',
  'Computer Networks': 'কম্পিউটার নেটওয়ার্ক (CN)',
  'DLD': 'ডিজিটাল লজিক ডিজাইন (DLD)',
  'COA': 'কম্পিউটার আর্কিটেকচার (COA)',
  'OOP': 'অবজেক্ট ওরিয়েন্টেড প্রোগ্রামিং (OOP)',
  'Software Engg': 'সফটওয়্যার ইঞ্জিনিয়ারিং',
  'Compiler': 'কম্পাইলার ডিজাইন',
  'TOC': 'থিওরি অব কম্পিউটেশন (TOC)',
  'Discrete Math': 'ডিসক্রিট ম্যাথ',
  'Web & Cloud': 'ওয়েব ও ক্লাউড প্রযুক্তি',
  'Cyber Security': 'সাইবার সিকিউরিটি',
  // English
  'Prepositions': 'Prepositions (পদান্বয়ী অব্যয়)',
  'Vocabulary': 'Vocabulary (সমার্থক ও বিপরীত শব্দ)',
  'Idioms': 'Idioms & Phrases (বাগধারা)',
  'Phrasal Verbs': 'Phrasal Verbs',
  'One-Word Substitution': 'One-Word Substitution (এককথায় প্রকাশ)',
  'Spelling': 'Spelling (বানান শুদ্ধি)',
  'Subject-Verb Agreement': 'Subject-Verb Agreement',
  'Tense & Usage': 'Tense ও Right Form of Verbs',
  'Conditionals': 'Conditionals (শর্তসাপেক্ষ বাক্য)',
  'Voice Change': 'Voice Change (বাচ্য পরিবর্তন)',
  'Narration': 'Narration (উক্তি পরিবর্তন)',
  'Clauses': 'Clauses (বাক্যাংশ)',
  'Causative Verbs': 'Causative Verbs',
  'Subjunctive': 'Subjunctive Mood',
  'Error Detection': 'Error Detection (ভুল সংশোধন)',
  'Tag Questions': 'Tag Questions',
  // Math
  'Percentage': 'শতকরা (Percentage)',
  'Profit & Loss': 'লাভ ও ক্ষতি (Profit & Loss)',
  'Simple Interest': 'সরল মুনাফা (Simple Interest)',
  'Compound Interest': 'চক্রবৃদ্ধি মুনাফা (Compound Interest)',
  'Ratio & Proportion': 'অনুপাত, সমানুপাত ও মিশ্রণ',
  'Time & Work': 'সময় ও কাজ (Time & Work)',
  'Pipes & Cisterns': 'নল ও চৌবাচ্চা',
  'Speed & Distance': 'গতিবেগ, সময় ও ট্রেন',
  'Boat & Stream': 'নৌকা ও স্রোত',
  'Average': 'গড় (Average)',
  'Age Problems': 'বয়স সংক্রান্ত অঙ্ক',
  'Number System': 'সংখ্যা পদ্ধতি, ল.সা.গু ও গ.সা.গু',
  'Algebra': 'বীজগণিত ও দ্বিঘাত সমীকরণ',
  'Series (AP)': 'ধারা (সমান্তর ও গুণোত্তর)',
  'Logarithms': 'লগারিদম ও সূচক',
  'Combinatorics': 'বিন্যাস ও সমাবেশ',
  'Probability': 'সম্ভাব্যতা (Probability)',
  'Geometry': 'জ্যামিতি (Geometry)',
  'Mensuration': 'পরিমিতি (Mensuration)',
  'Venn Diagram': 'ভেন ডায়াগ্রাম (Venn Diagram)',
  'Partnership': 'অংশীদারিত্ব (Partnership)',
  'Discount': 'ছাড় / ডিসকাউন্ট',
  'Analytical (Clock)': 'ঘড়ি ও আয়না (Clock)',
  'Analytical (Direction)': 'দিক নির্ণয় (Direction)',
  'Analytical (Calendar)': 'ক্যালেন্ডার (Calendar)',
  'Analytical Reasoning': 'মানসিক দক্ষতা ও যুক্তি',
  // GK
  'Petrobangla Special': 'পেট্রোবাংলা ও জ্বালানি স্পেশাল',
  'Energy Sector GK': 'জ্বালানি ও বিদ্যুৎ খাত',
  'KUET Special': 'কুয়েট ও প্রকৌশল বিশ্ববিদ্যালয়',
  'Constitution': 'বাংলাদেশের সংবিধান',
  'Liberation War': 'মুক্তিযুদ্ধ ১৯৭১',
  'Bangladesh Affairs': 'বাংলাদেশ বিষয়াবলি',
  'MP3 Bangladesh Digest': 'MP3 বাংলাদেশ ডাইজেস্ট',
  'Recent BD GK (2024-26)': 'সাম্প্রতিক বাংলাদেশ (২০২৪–২৬)',
  'International': 'আন্তর্জাতিক বিষয়াবলি',
  'Recent World GK (2024-26)': 'সাম্প্রতিক বিশ্ব (২০২৪–২৬)',
  'General Science': 'সাধারণ বিজ্ঞান',
  'ICT GK': 'তথ্য ও যোগাযোগ প্রযুক্তি (ICT)',
  'General Science & ICT': 'সাধারণ বিজ্ঞান ও আইসিটি'
};

const I18N_UI = {
  en: {
    brandTitle: 'Assistant Programmer (CSE) Prep Hub',
    brandSub: 'Petrobangla (BUET Pattern) & KUET • 16,600+ MCQs • Rule-by-Rule Mastery • 20-Yr Papers',
    tabHome: '🏠 Home',
    tabTracks: '🕵️ NSI • Primary • Headmaster',
    tabSubjects: '🎯 Subjects',
    tabPdfSpecial: '📚 PDF Special',
    tabPapers: '📜 20-Yr Papers',
    papersTabNonIt: '📜 Past Papers',
    tabCompleted: '✅ Completed',
    tabWrong: '❌ Wrong Vault',
    tabExam: '⏱️ Timed Mock',
    tabPlan: '📅 Plan & Syllabus',
    tabViva: '🎤 Viva & Practical',
    tabResources: '💾 Strategy & Backup',
    cheatSheetBtn: '📋 Cheat Sheet',
    fixWeakestBtn: '🎯 Fix My Weakest Chapter (10-Q Drill)',
    homeTracksEyebrow: 'Dedicated Job Exam Tracks • Study + Practice + Timed Test',
    homeTracksHeading: '🕵️ NSI, Primary, Headmaster, Bank & BCS Preparation Modules',
    homeTracksCta: 'Open All Exam Tracks →',
    trackSubtabStudy: '📖 Study Module & Past Papers',
    trackSubtabPractice: '❓ Track Practice MCQs',
    trackSubtabTest: '⏱️ Track Timed Tests',
    subtabEasy: '💡 Easy Learn (সহজে বুঝো)',
    customExamTitle: '🎯 Custom Subject / Chapter-Wise Timed Exam Builder',
    customExamSub: 'Select any Subject or Chapter and take a custom timed exam:',
    examHistoryTitle: '📜 Past Mock Exam History',
    planRoadmapTitle: '🚀 30-Day Progressive Unlock Roadmap & Study Plan',
    resourcesBooksTitle: '📚 Optional Reference Booklist',
    resourcesTipsTitle: '🧠 Exam Hall & Study Strategy',
    resourcesBackupTitle: '💾 Save / Backup Your Progress',
    loginModalTitle: 'Sign In to Track Your Progress',
    gkNonItName: 'General Knowledge (GK)',
    themeDark: '🌙 Dark',
    themeLight: '☀️ Light',
    wrongRetestBtn: '⏱️ Timed Re-Test on Wrong Qs',
    clearWrongBtn: '🗑 Clear Vault',
    customSubjLbl: 'Subject',
    customTopicLbl: 'Chapter / Topic',
    customCountLbl: 'Questions',
    customTimeLbl: 'Time Limit',
    customNegLbl: 'Negative Marking',
    startCustomExamBtn: '🚀 Start Custom Exam',
    clearHistoryBtn: 'Clear History',
    exportBtn: '⬇ Export Progress (JSON)',
    importBtn: '⬆ Import Backup',
    resetProgressBtn: '🗑 Reset All Progress',
    loginUserLbl: 'Username or Email',
    loginPwdLbl: 'Password',
    loginSubmitBtn: '🔐 Sign In to My Account',
    continueGuestBtn: 'Continue as Guest',
    guestBadge: '👤 Guest Mode',
    signInBtn: '🔐 Sign In',
    signOutBtn: '🚪 Sign Out',
    guestBannerText: '👤 <strong>Guest Mode Active</strong> — Explore freely! Sign in with your personal account to save your progress privately.',
    homeEyebrow: 'Complete All-in-One Job Preparation • 3,000+ MCQs Every Subject',
    homeHeading: '🎯 Choose a Subject Module to Start Learning',
    homeMockCta: '⏱️ Take Timed Mock →',
    homeQuickSearchPh: '🔍 Quick find any topic, rule, SQL, subnetting, কারক, Petrobangla...',
    heroEyebrow: 'Overall Job Prep Progress',
    heroNextDay: 'Go to Next Study Day →',
    statFlashcards: '⚡ Flashcards Memorized',
    statChapters: '📘 Deep Chapters Read',
    statMcq: '❓ MCQ Score (16,600+ Qs)',
    statRevision: '★ Starred for Revision',
    reviewStarred: 'Review starred →',
    countdownTitle: '⏳ Exam Countdowns',
    countdownSub: 'Set dates once announced:',
    routineTitle: '⏰ Daily 4.5-Hour Formula',
    advisorEyebrow: 'Live Smart Study Advisor',
    advisorTitle: '🧠 Personalized Next-Step Suggestions',
    subtabRules: '📖 Rules & Examples',
    subtabMcq: '❓ Chapter MCQs',
    subtabFlashcards: '⚡ Fast Flashcards',
    subtabShortcuts: '🧠 Shortcuts & Tricks',
    subtabNotes: '📘 Deep Notes',
    subtabWritten: '✍️ Written Q&A',
    papersEyebrow: '20-Year Question Bank (2006–2025) • 100% In-App, No Links',
    papersTitle: '📜 Past Papers — Question Bank & Solutions',
    papersSub: 'Petrobangla, Titas, BAPEX, GTCL, KUET, RUET, CUET, BUET Pattern, PGCB, BPDB, DESCO, BCC, BPSC, BCS & Bangladesh Bank — all questions directly inside this app.',
    papersMockBtn: '⏱️ Past Paper Mock (40 Qs • 30 min)',
    ppViewMcq: 'Past MCQ Practice',
    ppViewPaper: 'Year-wise Question Papers',
    ppViewWr: 'Written Solutions',
    completedTitle: '✅ Completed Study Tracker — Everything You Finished',
    completedSub: 'Every Past Paper, Deep Chapter, Flashcard, Shortcut, Syllabus Topic, Study Day, Written Solution, Viva & MCQ you complete appears here.',
    wrongTitle: '❌ Wrong Answers Vault — Re-Practice Until 100% Perfect',
    wrongSub: 'Any MCQ you miss in Practice or Timed Mock Exams is auto-saved here. Answer it correctly to clear it from your vault.',
    examTitle: '⏱️ Timer-Wise Live Mock Exam (Petrobangla & KUET Pattern)',
    planTitle: '📅 60-Day Study Plan & Complete 67-Topic Syllabus',
    planRoadmapSub: 'Complete Day 1 to unlock Day 2 — every day splits all 5 subjects (CSE, Bangla, English, Math, GK) cleanly.',
    vivaTitle: '🎤 Practical Lab Test & Viva Voce Mastery',
    vivaChecklistSub: 'Verify every item below before heading to your Practical or Viva board:',
    homeRmSub: 'Jump straight into today\'s Study & Timed Test for each subject — zero searching.',
    rmHeroSub: 'Complete both 📖 Study and ❓ Practice / ⏱️ Test for each subject to unlock the next day automatically!',
    subjNames: {
      CSE: 'CSE Subjective',
      Bangla: 'বাংলা (Bangla)',
      English: 'English',
      Math: 'Math & Analytical',
      GK: 'GK & Energy Sector'
    }
  },
  bn: {
    brandTitle: 'অ্যাসিস্ট্যান্ট প্রোগ্রামার (CSE) প্রস্তুতি হাব',
    brandSub: 'পেট্রোবাংলা (বুয়েট প্যাটার্ন) ও কুয়েট • ১৬,৬০০+ MCQ • নিয়মভিত্তিক গাইড • ২০ বছরের প্রশ্ন',
    tabHome: '🏠 হোম',
    tabTracks: '🕵️ NSI • প্রাথমিক • প্রধান শিক্ষক',
    tabSubjects: '🎯 বিষয়সমূহ',
    tabPdfSpecial: '📚 পিডিএফ স্পেশাল',
    tabPapers: '📜 ২০ বছরের প্রশ্ন',
    papersTabNonIt: '📜 বিগত প্রশ্নব্যাংক',
    tabCompleted: '✅ সম্পন্ন',
    tabWrong: '❌ ভুলের তালিকা',
    tabExam: '⏱️ লাইভ মক টেস্ট',
    tabPlan: '📅 প্ল্যান ও সিলেবাস',
    tabViva: '🎤 ভাইভা ও প্র্যাকটিক্যাল',
    tabResources: '💾 কৌশল ও ব্যাকআপ',
    cheatSheetBtn: '📋 শর্টকাট শিট',
    fixWeakestBtn: '🎯 দুর্বল অধ্যায় ঠিক করো (১০ প্রশ্ন)',
    homeTracksEyebrow: 'আলাদা চাকরির প্রস্তুতি ট্র্যাক • স্টাডি + প্র্যাকটিস + টাইমড টেস্ট',
    homeTracksHeading: '🕵️ NSI, প্রাথমিক, প্রধান শিক্ষক, ব্যাংক ও বিসিএস প্রস্তুতি মডিউল',
    homeTracksCta: 'সব এক্সাম ট্র্যাক দেখুন →',
    trackSubtabStudy: '📖 স্টাডি মডিউল ও বিগত প্রশ্নপত্র',
    trackSubtabPractice: '❓ ট্র্যাক প্র্যাকটিস MCQ',
    trackSubtabTest: '⏱️ ট্র্যাক টাইমড টেস্ট',
    subtabEasy: '💡 সহজে বুঝো (Easy Learn)',
    customExamTitle: '🎯 কাস্টম বিষয় / অধ্যায়ভিত্তিক টাইমড এক্সাম',
    customExamSub: 'যেকোনো বিষয় বা অধ্যায় বেছে নিয়ে নিজের টাইমারে পরীক্ষা দিন:',
    examHistoryTitle: '📜 পূর্বের মক টেস্টের ফলাফল',
    planRoadmapTitle: '🚀 ৩০ দিনের ধাপে ধাপে স্টাডি রোডম্যাপ ও প্ল্যান',
    resourcesBooksTitle: '📚 সহায়ক বইয়ের তালিকা',
    resourcesTipsTitle: '🧠 পরীক্ষার হল ও পড়াশোনার কৌশল',
    resourcesBackupTitle: '💾 অগ্রগতি সেভ / ব্যাকআপ করুন',
    loginModalTitle: 'আপনার অ্যাকাউন্টে সাইন ইন করুন',
    gkNonItName: 'সাধারণ জ্ঞান (GK)',
    themeDark: '🌙 ডার্ক',
    themeLight: '☀️ লাইট',
    wrongRetestBtn: '⏱️ ভুল প্রশ্নে টাইমড টেস্ট',
    clearWrongBtn: '🗑 ভল্ট খালি করুন',
    customSubjLbl: 'বিষয়',
    customTopicLbl: 'অধ্যায় / টপিক',
    customCountLbl: 'প্রশ্ন সংখ্যা',
    customTimeLbl: 'সময়সীমা',
    customNegLbl: 'নেগেটিভ মার্কিং',
    startCustomExamBtn: '🚀 কাস্টম এক্সাম শুরু করুন',
    clearHistoryBtn: 'ইতিহাস মুছুন',
    exportBtn: '⬇ ব্যাকআপ ডাউনলোড (JSON)',
    importBtn: '⬆ ব্যাকআপ ইমপোর্ট করুন',
    resetProgressBtn: '🗑 সব অগ্রগতি রিসেট করুন',
    loginUserLbl: 'ইউজারনেম বা ইমেইল',
    loginPwdLbl: 'পাসওয়ার্ড',
    loginSubmitBtn: '🔐 অ্যাকাউন্টে সাইন ইন করুন',
    continueGuestBtn: 'গেস্ট হিসেবে চালিয়ে যান',
    guestBadge: '👤 গেস্ট মোড',
    signInBtn: '🔐 সাইন ইন',
    signOutBtn: '🚪 লগ আউট',
    guestBannerText: '👤 <strong>গেস্ট মোড চালু আছে</strong> — আপনার অগ্রগতি আলাদাভাবে সেভ রাখতে ব্যক্তিগত অ্যাকাউন্টে সাইন ইন করুন।',
    homeEyebrow: 'সম্পূর্ণ চাকরির প্রস্তুতি • প্রতিটি বিষয়ে ৩,০০০+ প্রশ্ন',
    homeHeading: '🎯 পড়া শুরু করতে একটি বিষয় বেছে নিন',
    homeMockCta: '⏱️ লাইভ মক টেস্ট দিন →',
    homeQuickSearchPh: '🔍 যেকোনো অধ্যায়, নিয়ম, SQL, কারক, সন্ধি, পেট্রোবাংলা খুঁজুন...',
    heroEyebrow: 'সামগ্রিক প্রস্তুতির অগ্রগতি',
    heroNextDay: 'পরবর্তী দিনের পড়া →',
    statFlashcards: '⚡ ফ্ল্যাশকার্ড মুখস্থ',
    statChapters: '📘 বিস্তারিত অধ্যায় পড়া',
    statMcq: '❓ MCQ স্কোর (১৬,৬০০+ প্রশ্ন)',
    statRevision: '★ রিভিশনের জন্য স্টার্ড',
    reviewStarred: 'স্টার্ড টপিক দেখুন →',
    countdownTitle: '⏳ পরীক্ষার কাউন্টডাউন',
    countdownSub: 'তারিখ ঘোষণা হলে এখানে সেট করুন:',
    routineTitle: '⏰ দৈনিক ৪.৫ ঘণ্টার রুটিন',
    advisorEyebrow: 'স্মার্ট স্টাডি উপদেষ্টা',
    advisorTitle: '🧠 আপনার অগ্রগতি অনুযায়ী পরবর্তী করণীয়',
    subtabRules: '📖 নিয়ম ও উদাহরণ',
    subtabMcq: '❓ অধ্যায়ভিত্তিক MCQ',
    subtabFlashcards: '⚡ ফ্ল্যাশকার্ড',
    subtabShortcuts: '🧠 শর্টকাট ও ট্রিকস',
    subtabNotes: '📘 বিস্তারিত নোট',
    subtabWritten: '✍️ লিখিত প্রশ্নোত্তর',
    papersEyebrow: 'বিগত ২০ বছরের প্রশ্নব্যাংক (২০০৬–২০২৫) • শতভাগ ইন-অ্যাপ',
    papersTitle: '📜 বিগত ২০ বছরের প্রশ্নব্যাংক ও সমাধান',
    papersSub: 'পেট্রোবাংলা, তিতাস, বাপেক্স, জিটিসিএল, কুয়েট, বুয়েট প্যাটার্ন, পিজিসিবি, বিপিডিবি, ডেসকো, বিসিএস, বিপিএসসি ও বাংলাদেশ ব্যাংক — সব প্রশ্ন সরাসরি এখানেই।',
    papersMockBtn: '⏱️ বিগত প্রশ্নের মক টেস্ট (৪০ প্রশ্ন • ৩০ মিনিট)',
    ppViewMcq: 'বিগত MCQ প্র্যাকটিস',
    ppViewPaper: 'সালভিত্তিক প্রশ্নপত্র',
    ppViewWr: 'লিখিত সমাধান',
    completedTitle: '✅ সম্পন্ন পড়াশোনার তালিকা — যা যা শেষ করেছেন',
    completedSub: 'যত বিগত প্রশ্নপত্র, অধ্যায়, ফ্ল্যাশকার্ড, শর্টকাট, সিলেবাস, স্টাডি ডে, লিখিত, ভাইভা ও MCQ সম্পন্ন করবেন সব আলাদাভাবে এখানে দেখাবে।',
    wrongTitle: '❌ ভুল উত্তরের ভল্ট — ১০০% নিখুঁত না হওয়া পর্যন্ত প্র্যাকটিস',
    wrongSub: 'প্র্যাকটিস বা লাইভ মক টেস্টে যেকোনো MCQ ভুল হলেই এখানে অটো-সেভ হবে। আবার সঠিক উত্তর দিলে ভল্ট থেকে সরে যাবে।',
    examTitle: '⏱️ টাইমারসহ লাইভ মক এক্সাম (পেট্রোবাংলা ও কুয়েট প্যাটার্ন)',
    planTitle: '📅 ৬০ দিনের স্টাডি প্ল্যান ও সম্পূর্ণ সিলেবাস',
    planRoadmapSub: 'দিন ১ সম্পন্ন করলেই দিন ২ আনলক হবে — প্রতিটি দিনে ৫টি বিষয় (CSE, বাংলা, English, Math, GK) ভাগ করে দেওয়া আছে।',
    vivaTitle: '🎤 প্র্যাকটিক্যাল ল্যাব টেস্ট ও ভাইভা বোর্ড প্রস্তুতি',
    vivaChecklistSub: 'প্র্যাকটিক্যাল বা ভাইভা বোর্ডে যাওয়ার আগে নিচের সবগুলো যাচাই করে নিন:',
    homeRmSub: 'সরাসরি এখান থেকেই আজকের প্রতিটি বিষয়ের স্টাডি ও টেস্ট শুরু করুন — কোনো মেনু খুঁজতে হবে না।',
    rmHeroSub: 'প্রতিটি বিষয়ের 📖 স্টাডি এবং ❓ প্র্যাকটিস / ⏱️ টেস্ট সম্পন্ন করলেই পরবর্তী দিন অটোমেটিক আনলক হবে!',
    subjNames: {
      CSE: 'সিএসই (CSE)',
      Bangla: 'বাংলা (Bangla)',
      English: 'ইংরেজি (English)',
      Math: 'গণিত ও মানসিক দক্ষতা',
      GK: 'সাধারণ জ্ঞান ও জ্বালানি'
    }
  }
};

// ==================== FULL APP BILINGUAL UI TRANSLATOR (EN <-> BN) ====================
// Translates ALL dynamic & static UI chrome (buttons, headings, badges, filters, labels)
// cleanly & losslessly while preserving actual exam questions, options & code untouched.
const I18N_UI_PAIRS = [
  // Roadmap & Home
  ['30-Day Guided Study Plan', '৩০ দিনের গাইডেড স্টাডি প্ল্যান'],
  ['Active Now: Day', 'এখন চালু: দিন'],
  ['Active Today: Day', 'আজকের পড়া: দিন'],
  ['Open Full 30-Day Roadmap →', 'সম্পূর্ণ ৩০ দিনের রোডম্যাপ খুলুন →'],
  ['Direct ekhan thekei protiti subject-er Study & Test start koro — kono menu khujte hobe na!', 'সরাসরি এখান থেকেই প্রতিটি বিষয়ের স্টাডি ও টেস্ট শুরু করুন — কোনো মেনু খুঁজতে হবে না!'],
  ['Days Done', 'দিন সম্পন্ন'],
  ['All-in-One Guided Study & Test Roadmap • Zero Searching', 'অল-ইন-ওয়ান গাইডেড স্টাডি ও টেস্ট রোডম্যাপ'],
  ['Back to Day', 'ফিরে যান — দিন'],
  ['Combined Test', 'সম্মিলিত টেস্ট'],
  ['Mini-Test', 'মিনি-টেস্ট'],
  ['Mark Done', 'সম্পন্ন করুন'],
  ['Up Next', 'পরবর্তী'],
  ['Locked', 'লক করা'],
  ['Reopen Day', 'আবার খুলুন — দিন'],
  ['Unlock Day', 'আনলক করুন — দিন'],
  ['All 30 Days', 'সব ৩০ দিন'],
  ['All 60 Days', 'সব ৬০ দিন'],
  ['30-Day Roadmap', '৩০ দিনের রোডম্যাপ'],
  ['60-Day Schedule', '৬০ দিনের রুটিন'],
  ['67-Topic Syllabus', 'সিলেবাস চেকলিস্ট'],
  ['Week 1: Foundation (1–8)', 'সপ্তাহ ১: ভিত্তি (১–৮)'],
  ['Week 2: Systems & High-Yield (9–16)', 'সপ্তাহ ২: মূল বিষয় (৯–১৬)'],
  ['Week 3: Advanced & Past Papers (17–24)', 'সপ্তাহ ৩: বিগত প্রশ্ন (১৭–২৪)'],
  ['Week 4: Mocks, Written & Viva (25–30)', 'সপ্তাহ ৪: মক ও রিভিশন (২৫–৩০)'],
  ['Phase 1: Foundation (1–20)', 'ধাপ ১: ভিত্তি (১–২০)'],
  ['Phase 2: Systems & Core (21–40)', 'ধাপ ২: মূল বিষয় (২১–৪০)'],
  ['Phase 3: Written & Past Papers (41–52)', 'ধাপ ৩: বিগত প্রশ্ন (৪১–৫২)'],
  ['Phase 4: Mocks & Viva (53–60)', 'ধাপ ৪: মক ও রিভিশন (৫৩–৬০)'],
  ['Phase 1: Foundation', 'ধাপ ১: ভিত্তি'],
  ['Phase 2: Core Non-IT Mastery', 'ধাপ ২: মূল বিষয় দক্ষতা'],
  ['Phase 2: Systems & Core', 'ধাপ ২: সিস্টেম ও মূল বিষয়'],
  ['Phase 3: Past Papers & Speed', 'ধাপ ৩: বিগত প্রশ্ন ও গতি'],
  ['Phase 3: Written & Past Papers', 'ধাপ ৩: লিখিত ও বিগত প্রশ্ন'],
  ['Phase 4: Final Mocks & Revision', 'ধাপ ৪: ফাইনাল মক ও রিভিশন'],
  ['Phase 4: Mocks & Viva', 'ধাপ ৪: মক ও ভাইভা'],
  // Subject Modules & Tracks
  ['Rules Mastered:', 'নিয়ম সম্পন্ন:'],
  ['MCQs Correct:', 'সঠিক MCQ:'],
  ['Flashcards:', 'ফ্ল্যাশকার্ড:'],
  ['Notes:', 'নোটস:'],
  ['Written:', 'লিখিত:'],
  ['Study Guides:', 'স্টাডি গাইড:'],
  ['Solved Papers:', 'সমাধানকৃত প্রশ্নপত্র:'],
  ['Track MCQs:', 'ট্র্যাক MCQ:'],
  ['Start Full', 'শুরু করুন — সম্পূর্ণ'],
  ['Exam Blueprint & Cut-Off Strategy', 'পরীক্ষার মানবণ্টন ও কাট-অফ কৌশল'],
  ['High-Yield Study Guides', 'গুরুত্বপূর্ণ স্টাডি গাইড'],
  ['Solved Previous Exam Papers', 'বিগত পরীক্ষার সমাধানকৃত প্রশ্নপত্র'],
  ['Subject-Wise 10-Min Mini Tests (15 Qs Each)', 'বিষয়ভিত্তিক ১০ মিনিটের মিনি টেস্ট (প্রতিটি ১৫ প্রশ্ন)'],
  ['Full Exam Pattern', 'পূর্ণাঙ্গ পরীক্ষার প্যাটার্ন'],
  ['Latest & Previous Qs', 'সর্বশেষ ও বিগত প্রশ্ন'],
  ['Start Full Mock', 'পূর্ণাঙ্গ মক টেস্ট শুরু করুন'],
  ['Start Track Drill', 'ট্র্যাক ড্রিল শুরু করুন'],
  ['Timed Test', 'টাইমড টেস্ট'],
  ['Study Mode', 'স্টাডি মোড'],
  ['Show all answers', 'সব উত্তর দেখান'],
  ['Show Answer', 'উত্তর দেখুন'],
  ['Hide Answer', 'উত্তর লুকান'],
  ['Show All Answers', 'সব উত্তর দেখুন'],
  ['Hide All Answers', 'সব উত্তর লুকান'],
  ['Show Solution', 'সমাধান দেখুন'],
  ['Hide Solution', 'সমাধান লুকান'],
  ['Mark as Completed', 'সম্পন্ন হিসেবে চিহ্নিত করুন'],
  ['Completed', 'সম্পন্ন'],
  ['Pending', 'বাকি আছে'],
  ['Mastered', 'আয়ত্ত হয়েছে'],
  ['Mark Understood', 'বুঝেছি চিহ্নিত করুন'],
  ['Practice MCQs', 'MCQ প্র্যাকটিস'],
  // Filters & Controls
  ['All Chapters', 'সব অধ্যায়'],
  ['All Topics', 'সব টপিক'],
  ['All Status', 'সব অবস্থা'],
  ['All Subjects (Mixed)', 'সব বিষয় (মিশ্র)'],
  ['All 4 Non-IT Subjects (Mixed)', 'সব ৪টি নন-আইটি বিষয় (মিশ্র)'],
  ['All General Exams', 'সব সাধারণ পরীক্ষা'],
  ['All Papers', 'সব প্রশ্নপত্র'],
  ['All Mistakes', 'সব ভুল প্রশ্ন'],
  ['All Questions', 'সব প্রশ্ন'],
  ['All Formats (MCQ & Written)', 'সব ধরন (MCQ ও লিখিত)'],
  ['Unanswered Only', 'শুধু উত্তর না দেওয়া'],
  ['Not Answered', 'উত্তর দেওয়া হয়নি'],
  ['Wrong Only', 'শুধু ভুলগুলো'],
  ['Correct Only', 'শুধু সঠিকগুলো'],
  ['Skipped Only', 'শুধু বাদ দেওয়া'],
  ['Pending Only', 'শুধু বাকিগুলো'],
  ['Completed Only', 'শুধু সম্পন্নগুলো'],
  ['Marked for Revision', 'রিভিশনের জন্য স্টার্ড'],
  ['High-Yield Only', 'শুধু গুরুত্বপূর্ণ'],
  ['Expand All', 'সব খুলুন'],
  ['Collapse All', 'সব বন্ধ করুন'],
  ['Reset Filters', 'ফিল্টার রিসেট'],
  ['Load 20 More', 'আরো ২০টি দেখুন'],
  ['Load 30 More', 'আরো ৩০টি দেখুন'],
  ['Move Back to Study', 'আবার পড়ার তালিকায় নিন'],
  ['Remove from Vault', 'ভল্ট থেকে সরান'],
  ['Mastered — Remove from Vault', 'আয়ত্ত হয়েছে — ভল্ট থেকে সরান'],
  // Timed Mock & Exam Lobby
  ['Real Exam Hall Simulator', 'বাস্তব পরীক্ষার হল সিমুলেটর'],
  ['Countdown timer, negative marking, question navigator palette, subject-wise score analytics & saved history!', 'কাউন্টডাউন টাইমার, নেগেটিভ মার্কিং, প্রশ্ন নেভিগেটর ও ফলাফল বিশ্লেষণসহ লাইভ পরীক্ষা!'],
  ['NSI Job Preparation Full Mock', 'NSI জব প্রস্তুতি পূর্ণাঙ্গ মক টেস্ট'],
  ['BCS Preliminary Pattern Mock', 'বিসিএস প্রিলিমিনারি প্যাটার্ন মক টেস্ট'],
  ['Primary Assistant Teacher Mock', 'প্রাথমিক সহকারী শিক্ষক পূর্ণাঙ্গ মক টেস্ট'],
  ['Headmaster (প্রধান শিক্ষক) Full Mock', 'প্রধান শিক্ষক (BPSC) পূর্ণাঙ্গ মক টেস্ট'],
  ['Bangladesh Bank (AD / Officer) Full Mock', 'বাংলাদেশ ব্যাংক (AD / অফিসার) পূর্ণাঙ্গ মক টেস্ট'],
  ['NTRCA & Bank Standard Mock', 'NTRCA ও ব্যাংক স্ট্যান্ডার্ড মক টেস্ট'],
  ['15-Minute Non-IT Speed Drill', '১৫ মিনিটের নন-আইটি স্পিড ড্রিল'],
  ['15-Minute Rapid Speed Test', '১৫ মিনিটের দ্রুত স্পিড টেস্ট'],
  ['Start NSI 100-Q Mock', 'NSI ১০০ প্রশ্নের মক শুরু করুন'],
  ['Start BCS Mock', 'বিসিএস মক শুরু করুন'],
  ['Start Primary Mock', 'প্রাইমারি মক শুরু করুন'],
  ['Start Headmaster Mock', 'প্রধান শিক্ষক মক শুরু করুন'],
  ['Start BB 100-Q Mock', 'বাংলাদেশ ব্যাংক মক শুরু করুন'],
  ['Start 50-Q Standard Mock', '৫০ প্রশ্নের মক শুরু করুন'],
  ['Start 15-Min Non-IT Drill', '১৫ মিনিটের ড্রিল শুরু করুন'],
  ['Start 15-Min Blitz', '১৫ মিনিটের ব্লিটজ শুরু করুন'],
  ['Start Petrobangla Mock', 'পেট্রোবাংলা মক শুরু করুন'],
  ['Start KUET Mock', 'কুয়েট মক শুরু করুন'],
  ['Question Navigator', 'প্রশ্ন নেভিগেটর'],
  ['Submit Exam', 'পরীক্ষা জমা দিন'],
  ['Detailed Answer Sheet Review', 'বিস্তারিত উত্তরপত্র পর্যালোচনা'],
  ['No timed exams completed yet. Pick a preset or custom chapter exam above!', 'এখনো কোনো টাইমড এক্সাম দেওয়া হয়নি। উপর থেকে যেকোনো একটি মক টেস্ট শুরু করুন!'],
  ['Job Readiness:', 'চাকরির প্রস্তুতি:'],
  ['Automatic Mistake Notebook', 'স্বয়ংক্রিয় ভুলের খাতা'],
  ['Mastered & Completed Archive', 'সম্পন্ন পড়াশোনার আর্কাইভ'],
  ['Personal Study Account', 'ব্যক্তিগত স্টাডি অ্যাকাউন্ট'],
  ['Overall Job Prep Progress', 'সামগ্রিক চাকরির প্রস্তুতি'],
  ['Past MCQs', 'বিগত MCQ'],
  ['Your Score', 'আপনার স্কোর'],
  ['Papers Done', 'প্রশ্নপত্র সম্পন্ন'],
  ['Paper Solved Qs', 'সমাধানকৃত প্রশ্ন'],
  ['New Random Exam (Fresh Qs)', 'নতুন র‍্যান্ডম এক্সাম (ফ্রেশ প্রশ্ন)'],
  ['Back to Exam Lobby', 'এক্সাম লবিতে ফিরে যান'],
  ['CSE Viva & Practical (With Answers)', 'CSE ভাইভা ও প্র্যাকটিক্যাল (উত্তরসহ)'],
  ['View Code & Answers →', 'কোড ও উত্তর দেখুন →'],
  ['Clean Visual Cards & Tables • Responsive Layout', 'ক্লিন ভিজ্যুয়াল কার্ড ও টেবিল • রেসপন্সিভ লেআউট'],
  ['PDF Special Library — Choose a Book to Study, Practice or Test', 'পিডিএফ স্পেশাল লাইব্রেরি — স্টাডি, প্র্যাকটিস বা টেস্টের জন্য বই বেছে নিন'],
  ['All-PDF Dynamic Mock', 'সব পিডিএফ ডাইনামিক মক'],
  ['Notes Read', 'নোট পড়া হয়েছে'],
  ['Mark Read', 'পড়া সম্পন্ন'],
  ['Study Done', 'স্টাডি সম্পন্ন'],
  ['Practice/Test', 'প্র্যাকটিস/টেস্ট'],
  ['Total Tasks', 'মোট টাস্ক'],
  ['Complete', 'সম্পন্ন'],
  ['Expand', 'খুলুন'],
  ['Collapse', 'সংকুচিত'],
  ['Written Solutions', 'লিখিত সমাধান'],
  ['Exam Type', 'পরীক্ষার ধরন'],
  ['Organization', 'প্রতিষ্ঠান']
];

const I18N_WORD_PAIRS = [
  ['Study', 'স্টাডি'],
  ['Practice', 'প্র্যাকটিস'],
  ['Test', 'টেস্ট'],
  ['Quit', 'বাদ দিন'],
  ['Subject', 'বিষয়'],
  ['Exam', 'পরীক্ষা'],
  ['Questions', 'প্রশ্ন'],
  ['Minutes', 'মিনিট']
].map(([en, bn]) => [new RegExp(`\\b${en}\\b`, 'g'), bn]);

(function setupBilingualObserver() {
  const SKIP_SELECTOR = 'script, style, code, pre, textarea, input, .mcq-q, .mcq-opt, .mcq-exp, .pp-q-text, .pp-ans-box, .written-q, .written-ans-box, .ai-messages, .easy-steps, .easy-plain, .easy-analogy, .easy-shortcut, .easy-trap, .shortcut-card pre, .pdf-note-body, .pdf-point-card, .pdf-note-table, .cse-vp-card, .viva-a, .rule-body-box, .rule-examples-list, .rule-trap-box, .topic-tip, .rm-ring-pct';
  let isApplying = false;
  let rafPending = false;

  function translateEnToBn(orig) {
    let out = orig;
    for (let i = 0; i < I18N_UI_PAIRS.length; i++) {
      const [en, bn] = I18N_UI_PAIRS[i];
      if (out.includes(en)) out = out.split(en).join(bn);
    }
    for (let i = 0; i < I18N_WORD_PAIRS.length; i++) {
      const [re, bn] = I18N_WORD_PAIRS[i];
      out = out.replace(re, bn);
    }
    return out;
  }

  function translateTree(root, lang) {
    if (!root) return;
    isApplying = true;
    try {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          const el = node.parentElement;
          if (!el) return NodeFilter.FILTER_REJECT;
          if (el.hasAttribute('data-i18n')) return NodeFilter.FILTER_REJECT;
          if (el.closest(SKIP_SELECTOR)) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      const nodes = [];
      let cur;
      while ((cur = walker.nextNode())) nodes.push(cur);
      for (const n of nodes) {
        if (n._i18nOrig === undefined) n._i18nOrig = n.nodeValue;
        // In EN mode, ALWAYS restore the exact untouched original text (never corrupt Bengali words!)
        const target = lang === 'bn' ? translateEnToBn(n._i18nOrig) : n._i18nOrig;
        if (n.nodeValue !== target) n.nodeValue = target;
      }
    } finally {
      isApplying = false;
    }
  }

  window.applyFullBilingualUI = function (lang) {
    translateTree(document.body, lang === 'bn' ? 'bn' : 'en');
  };

  if (typeof MutationObserver !== 'undefined') {
    const obs = new MutationObserver(() => {
      if (isApplying || rafPending) return;
      rafPending = true;
      setTimeout(() => {
        rafPending = false;
        const lang = document.documentElement.lang === 'bn' ? 'bn' : 'en';
        translateTree(document.body, lang);
      }, 35);
    });
    const startObs = () => {
      if (document.body) obs.observe(document.body, { childList: true, subtree: true });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startObs);
    else startObs();
  }
})();

