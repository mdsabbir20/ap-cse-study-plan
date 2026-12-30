// ============================================================================
// DEDICATED NON-IT JOB PREPARATION TRACKS DATA
// Tracks: NSI (AD/FO/JFO/Watcher) • Primary Assistant Teacher • Headmaster (প্রধান শিক্ষক) • BCS/General
// Includes: Track Study Modules + Headmaster Past Papers + 40 Headmaster MCQs
// ============================================================================

const NONIT_TRACK_STUDY_GUIDES = {
  nsi: {
    id: 'nsi',
    icon: '🕵️',
    title: 'NSI Job Preparation (AD, FO, JFO & Watcher)',
    shortTitle: 'NSI Preparation',
    accent: '#0f766e',
    tag: 'National Security Intelligence • 100 Marks MCQ',
    desc: 'Assistant Director (AD), Field Officer (FO), Junior Field Officer (JFO), Watcher Constable & Office Assistant — Dedicated Study, Practice & 100-Q Mock Test.',
    blueprint: [
      'Exam Format: 100 Marks MCQ • Time: 60 Minutes • Negative Marking: -0.25 per wrong answer',
      'Subject Split: বাংলা (20–25) • English (20–25) • Math & Analytical (20–25) • GK, Security, Border & Current Affairs (25–30)',
      'Safe Cut-off Target: 72–78+ out of 100 for AD/FO; 68–74+ for JFO/Watcher'
    ],
    sourceRe: /nsi/i,
    paperCat: 'NSI',
    mockType: 'nonit_nsi',
    guides: [
      {
        title: '🕵️ NSI সংস্থা ও জাতীয় নিরাপত্তা পরিচিতি (Must-Know)',
        badge: 'NSI Core GK',
        content:
`• পূর্ণরূপ: National Security Intelligence (জাতীয় নিরাপত্তা গোয়েন্দা সংস্থা)
• প্রতিষ্ঠা: ২৯ ডিসেম্বর ১৯৭২ | সদর দপ্তর: সেগুনবাগিচা, ঢাকা
• নিয়ন্ত্রণকারী কর্তৃপক্ষ: প্রধানমন্ত্রীর / প্রধান উপদেষ্টার কার্যালয়
• মূল দায়িত্ব: অভ্যন্তরীণ ও বহিরাগত নিরাপত্তা গোয়েন্দা তথ্য সংগ্রহ, কাউন্টার-ইন্টেলিজেন্স, গুরুত্বপূর্ণ স্থাপনা (KPI) নিরাপত্তা ও জাতীয় স্বার্থ রক্ষা।
• অন্যান্য গোয়েন্দা সংস্থা: DGFI (সামরিক গোয়েন্দা, ১৯৭৭), SB (Special Branch — পুলিশ), DB (Detective Branch), CTTC (কাউন্টার টেরোরিজম)।`
      },
      {
        title: '🌍 বিশ্বখ্যাত গোয়েন্দা ও আন্তর্জাতিক নিরাপত্তা সংস্থা',
        badge: 'Intelligence & Security',
        content:
`• CIA & FBI = যুক্তরাষ্ট্র | MI6 (SIS) & MI5 = যুক্তরাজ্য | Mossad = ইসরায়েল
• RAW & IB = ভারত | ISI = পাকিস্তান | FSB (পূর্বের KGB) = রাশিয়া | MSS = চীন | DGSE = ফ্রান্স
• INTERPOL: সদর দপ্তর লিঁও, ফ্রান্স (বাংলাদেশ সদস্য ১৪ অক্টোবর ১৯৭৬)
• UNSC (নিরাপত্তা পরিষদ): ৫ স্থায়ী সদস্য (USA, UK, France, Russia, China — ভেটো ক্ষমতা) + ১০ অস্থায়ী সদস্য
• ICJ (আন্তর্জাতিক বিচার আদালত): দ্য হেগ, নেদারল্যান্ডস | BIMSTEC সচিবালয়: ঢাকা`
      },
      {
        title: '🗺️ বাংলাদেশের সীমান্ত, ছিটমহল ও ভূ-রাজনীতি (NSI Favorite)',
        badge: 'Border & Geography',
        content:
`• মোট সীমান্ত দৈর্ঘ্য: ৫,১৩৮ কিমি (স্থল ৪,৪২৭ কিমি + জল ৭১১ কিমি)
• ভারতের সাথে সীমান্ত: ৪,১৫৬ কিমি (ভারতের ৫টি রাজ্য: পশ্চিমবঙ্গ, আসাম, মেঘালয়, ত্রিপুরা, মিজোরাম; বাংলাদেশের ৩০টি জেলা)
• মিয়ানমারের সাথে সীমান্ত: ২৭১ কিমি (বাংলাদেশের ৩টি জেলা: রাঙ্গামাটি, বান্দরবান, কক্সবাজার)
• ভারত ও মিয়ানমার উভয়ের সাথে সীমান্তযুক্ত একমাত্র জেলা: রাঙ্গামাটি
• একমাত্র পাহাড়ি দ্বীপ: মহেশখালী | একমাত্র প্রবাল দ্বীপ: সেন্টমার্টিন
• সমুদ্রসীমা বিজয়: মিয়ানমার (১৪ মার্চ ২০১২, ITLOS) ও ভারত (৭ জুলাই ২০১৪, PCA)`
      },
      {
        title: '📜 সংবিধানের নিরাপত্তা ও মৌলিক অধিকার অনুচ্ছেদ',
        badge: 'Constitution',
        content:
`• অনুচ্ছেদ ৭: সংবিধানের প্রাধান্য | ২৭: আইনের দৃষ্টিতে সমতা | ৩২: জীবন ও ব্যক্তি-স্বাধীনতার অধিকার
• অনুচ্ছেদ ৩৩: গ্রেপ্তার ও আটক সম্পর্কে রক্ষাকবচ | ৩৬: চলাফেরার স্বাধীনতা | ৩৭: সমাবেশের স্বাধীনতা
• অনুচ্ছেদ ৩৯: চিন্তা, বিবেক ও বাক্-স্বাধীনতা | ১০২: হাইকোর্টের রিট এখতিয়ার
• অনুচ্ছেদ ১১৮: নির্বাচন কমিশন | ১২৭: মহাহিসাব নিরীক্ষক | ১৩৭: সরকারি কর্ম কমিশন (BPSC) | ১৪১ক: জরুরি অবস্থা ঘোষণা`
      },
      {
        title: '🧠 NSI Math & Analytical Mental Ability Shortcuts',
        badge: 'Math & IQ',
        content:
`• দিক নির্ণয় (Direction): উত্তর-দক্ষিণ লম্ব হলে সরাসরি দূরত্ব = √(a² + b²) [৩-৪-৫, ৫-১২-১৩, ৮-১৫-১৭ ট্রিপলেট]
• আয়নায় ঘড়ি (Mirror Time): ১১:৬০ − প্রদত্ত সময় | ঘড়ির কোণ: |30H − 5.5M|
• কাজ ও সময়: M₁D₁ = M₂D₂ | একত্রে: ab/(a+b) | লাভ-ক্ষতি: একই SP (+x%, -x%) = (x²/100)% ক্ষতি
• ভেন ডায়াগ্রাম (পাস-ফেল): উভয় বিষয়ে ফেল = 100 − (A + B − Both)
• ২ বছরের CI − SI পার্থক্য: P(R/100)² | km/h × (5/18) = m/s`
      },
      {
        title: '✍️ NSI High-Yield English & Bangla Focus',
        badge: 'Bangla & English',
        content:
`• NSI English Traps: Clandestine (Secret), Vigilant (Watchful), Surveillance (বানান), Liaison (বানান), Accused OF, Proficient IN, Look INTO (investigate), Hardly had...WHEN, No sooner had...THAN, Subjunctive (insist/demand + that + S + V1).
• NSI বাংলা ফোকাস: সন্ধি (প্রত্যুষ, রবীন্দ্র, নাবিক), সমাস (মনমাঝি, আশীবিষ, উপকূল), কারক (সম্প্রদানে ৪র্থী, ব্যতিহার কর্তা), বাগধারা (কাকনিদ্রা, তাসের ঘর), শুদ্ধ বানান (সান্ত্বনা, মুমূর্ষু, পিপীলিকা, সমীচীন)।`
      }
    ]
  },

  primary: {
    id: 'primary',
    icon: '🏫',
    title: 'Primary Assistant Teacher (প্রাথমিক সহকারী শিক্ষক)',
    shortTitle: 'Primary Teacher',
    accent: '#2563eb',
    tag: 'DPE • 80 Marks MCQ • 60 Minutes',
    desc: 'সরকারি প্রাথমিক বিদ্যালয় সহকারী শিক্ষক নিয়োগ (১ম, ২য় ও ৩য় ধাপ) — বাংলা ২০, ইংরেজি ২০, গণিত ২০ ও সাধারণ জ্ঞান ২০।',
    blueprint: [
      'Exam Format: 80 Marks MCQ • Time: 60 Minutes • Negative Marking: -0.25 per wrong answer',
      'Exact Split: বাংলা (20) + English (20) + গণিত (20) + সাধারণ জ্ঞান ও বিজ্ঞান (20)',
      'Viva: 20 Marks (Total 100) • Safe MCQ Score Target: 62–68+ out of 80'
    ],
    sourceRe: /primary/i,
    paperCat: 'Primary',
    mockType: 'nonit_primary',
    guides: [
      {
        title: '📖 প্রাথমিক বাংলা ২০ নম্বরের নিশ্চিত কমন টপিক',
        badge: 'Bangla (20 Marks)',
        content:
`• ধ্বনি ও বর্ণ: পূর্ণমাত্রা ৩২, অর্ধমাত্রা ৮, মাত্রাহীন ১০ | মৌলিক স্বরধ্বনি ৭টি | যুক্তবর্ণ (ক্ষ=ক্+ষ, জ্ঞ=জ্+ঞ, হ্ম=হ্+ম)
• সন্ধি ও সমাস: স্বাধীনতা=স্ব+অধীনতা, সঞ্চয়=সম্+চয়, গবাক্ষ=গো+অক্ষ | উপকূল (অব্যয়ীভাব), চৌরাস্তা (দ্বিগু)
• কারক ও বিভক্তি: তিলে তৈল হয় (অপাদানে ৭মী), তিলে তৈল আছে (অধিকরণে ৭মী)
• বানান ও বাগধারা: মুমূর্ষু, পিপীলিকা, বিভীষিকা, সমীচীন | চাঁদের হাট, অরণ্যে রোদন, ডুমুরের ফুল
• সাহিত্য: চর্যাপদ (১৯০৭), রবীন্দ্রনাথ (সঞ্চয়িতা), নজরুল (সঞ্চিতা, অগ্নিবীণা), জসীমউদ্‌দীন (নকশী কাঁথার মাঠ), মুক্তিযুদ্ধভিত্তিক উপন্যাস।`
      },
      {
        title: '✍️ Primary English 20-Mark Golden Rules',
        badge: 'English (20 Marks)',
        content:
`• SVA: Slow and steady WINS; One of my friends IS; Neither...nor (nearer subject)
• Prepositions: Die OF (disease), Die FROM (overwork), Good AT, Senior/Junior/Prefer TO, Look forward TO + V-ing
• Voice & Narration: Who taught you? → By whom were you taught? | Seized WITH panic | Universal truth tense unchanged
• Spelling & Plural: Accommodation, Committee, Lieutenant, Questionnaire | Datum→Data, Crisis→Crises, Basis→Bases
• Idioms & Vocab: Once in a blue moon (rarely), A bed of roses (easy life), Optimist ↔ Pessimist.`
      },
      {
        title: '🧮 প্রাথমিক গণিত ২০ নম্বরের শর্টকাট সূত্র',
        badge: 'Math (20 Marks)',
        content:
`• মৌলিক সংখ্যা: ১–১০০ পর্যন্ত ২৫টি (১–৫০: ১৫টি, ৫১–১০০: ১০টি) | ২ একমাত্র জোড় মৌলিক সংখ্যা
• ল.সা.গু × গ.সা.গু = দুটি সংখ্যার গুণফল | দশমিক গুণ: মোট দশমিক ঘর গুনে বসান (০.১×০.০১×০.০০১ = ০.০০০০০১)
• শতকরা পরিবর্তন: x + y + xy/100 (দৈর্ঘ্য +২০%, প্রস্থ −২০% ⇒ −৪%)
• গড় ও বয়স: সমষ্টি = গড় × সংখ্যা | ৫ বছর পর পিতা-পুত্রের সমষ্টি = বর্তমান + ১০
• ধারা ও জ্যামিতি: ১+২+...+n = n(n+1)/2 | ত্রিভুজের ৩ কোণ = ১৮০° | বহুভুজের কোণ = (n−2)×180°`
      },
      {
        title: '🌍 প্রাথমিক সাধারণ জ্ঞান ও প্রাথমিক শিক্ষা তথ্য',
        badge: 'GK & Science (20 Marks)',
        content:
`• বাধ্যতামূলক প্রাথমিক শিক্ষা আইন: পাস ১৯৯০, সারাদেশে কার্যকর ১ জানুয়ারি ১৯৯৩
• বৃহত্তম জেলা: রাঙ্গামাটি | ক্ষুদ্রতম জেলা: নারায়ণগঞ্জ | জাতীয় পতাকা অনুপাত: ৫:৩ (ডিজাইনার কামরুল হাসান)
• পদ্মা সেতু: দৈর্ঘ্য ৬.১৫ কিমি, স্প্যান ৪১টি, উদ্বোধন ২৫ জুন ২০২২ | মেট্রোরেল উদ্বোধন: ২৮ ডিসেম্বর ২০২২
• সাধারণ বিজ্ঞান: ভিটামিন A (রাতকানা), C (স্কার্ভি), D (রিকেটস/সূর্যালোক) | বায়ুমণ্ডলে নাইট্রোজেন ৭৮.০৮% | সার্বজনীন দাতা O−`
      }
    ]
  },

  headmaster: {
    id: 'headmaster',
    icon: '🎓',
    title: 'Headmaster Job Preparation (সরকারি প্রাথমিক প্রধান শিক্ষক)',
    shortTitle: 'Headmaster (প্রধান শিক্ষক)',
    accent: '#7c3aed',
    tag: 'BPSC Non-Cadre (Grade 10/11) • 90 Marks MCQ',
    desc: 'সরকারি প্রাথমিক বিদ্যালয় প্রধান শিক্ষক (BPSC নন-ক্যাডার) — বাংলা, ইংরেজি, গণিত, সাধারণ জ্ঞান + প্রাথমিক শিক্ষা নীতি, পেডাগজি ও বিদ্যালয় ব্যবস্থাপনা।',
    blueprint: [
      'Exam Authority: বাংলাদেশ সরকারি কর্ম কমিশন (BPSC) — Non-Cadre',
      'Exam Format: 90 Marks MCQ • Time: 60 Minutes • Negative Marking: -0.25 per wrong answer',
      'Key Areas: বাংলা (20–25) • English (20–25) • গণিত ও মানসিক দক্ষতা (20) • সাধারণ জ্ঞান, প্রাথমিক শিক্ষা নীতি ও বিদ্যালয় প্রশাসন (25)'
    ],
    sourceRe: /headmaster/i,
    paperCat: 'Headmaster',
    mockType: 'nonit_headmaster',
    guides: [
      {
        title: '🏫 প্রাথমিক শিক্ষা প্রশাসন, DPE, NAPE ও PTI পরিচিতি',
        badge: 'Education Admin',
        content:
`• প্রাথমিক ও গণশিক্ষা মন্ত্রণালয় (MoPME): প্রাথমিক শিক্ষা পরিচালনা করে (প্রাথমিক শিক্ষা অধিদপ্তর — DPE প্রতিষ্ঠিত ১৯৮১ সালে)
• NAPE (National Academy for Primary Education): সদর দপ্তর ময়মনসিংহ — প্রাথমিক শিক্ষকদের প্রশিক্ষণ ও কারিকুলাম উন্নয়ন
• PTI (Primary Teachers Training Institute): বাংলাদেশে ৬৭টি পিটিআই আছে; প্রদত্ত প্রশিক্ষণ: DPED / BTPT (Basic Training for Primary Teachers)
• URC (Upazila Resource Centre): উপজেলা পর্যায়ে শিক্ষকদের বিষয়ভিত্তিক প্রশিক্ষণ ও একাডেমিক সহায়তা
• NCTB: জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (প্রতিষ্ঠা ১৯৮৩) — বিনামূল্যে পাঠ্যবই বিতরণ (১ জানুয়ারি বই উৎসব)`
      },
      {
        title: '📋 বিদ্যালয় ব্যবস্থাপনা (SMC), SLIP ও প্রধান শিক্ষকের দায়িত্ব',
        badge: 'School Management',
        content:
`• SMC (School Managing Committee): সরকারি প্রাথমিক বিদ্যালয়ের পরিচালনা কমিটি — মোট সদস্য ১১ জন (মেয়াদ ৩ বছর), প্রধান শিক্ষক পদাধিকারবলে সদস্য-সচিব।
• PTA (Parent-Teacher Association): অভিভাবক-শিক্ষক সমিতি — বিদ্যালয় ও অভিভাবকের মধ্যে সেতুবন্ধন।
• SLIP (School Level Improvement Plan): বিদ্যালয় পর্যায়ে উন্নয়ন পরিকল্পনা বাস্তবায়ন ও তহবিল ব্যয়।
• প্রধান শিক্ষকের প্রধান কাজ: একাডেমিক সুপারভিশন, লেসন প্ল্যান যাচাই, হাজিরা ও রেজিস্টার সংরক্ষণ, শিক্ষক-অভিভাবক সমন্বয় ও শিশুবান্ধব পরিবেশ নিশ্চিতকরণ।`
      },
      {
        title: '📜 জাতীয় শিক্ষানীতি ২০১০ ও বাধ্যতামূলক প্রাথমিক শিক্ষা আইন',
        badge: 'Education Policy',
        content:
`• সংবিধানের অনুচ্ছেদ ১৭: অবৈতনিক ও বাধ্যতামূলক শিক্ষার রাষ্ট্রীয় মূলনীতি।
• বাধ্যতামূলক প্রাথমিক শিক্ষা আইন: ১৯৯০ সালে পাস; ১৯৯২ সালে ৬৮ উপজেলায় এবং ১ জানুয়ারি ১৯৯৩ থেকে সারাদেশে কার্যকর।
• প্রাথমিক বিদ্যালয় জাতীয়করণ: ১৯৭৩ সালে বঙ্গবন্ধু ৩৬,১৬৫টি প্রাথমিক বিদ্যালয় জাতীয়করণ করেন; ২০১৩ সালে আরও ২৬,১৯৩টি বেসরকারি প্রাথমিক বিদ্যালয় জাতীয়করণ হয়।
• জাতীয় শিক্ষানীতি ২০১০: প্রাথমিক শিক্ষার স্তর ১ম থেকে ৮ম শ্রেণি পর্যন্ত উন্নীতকরণ, প্রাক-প্রাথমিক শিক্ষা চালু (৫+ বছর বয়স) এবং একীভূত শিক্ষা (Inclusive Education) নিশ্চিতকরণ।`
      },
      {
        title: '🧒 শিশু মনোবিজ্ঞান ও পেডাগজি (Child Pedagogy & Teaching)',
        badge: 'Pedagogy',
        content:
`• শিক্ষার ৩টি ক্ষেত্র (Bloom's Taxonomy): Cognitive (জ্ঞানমূলক), Affective (অনুভূতিমূলক), Psychomotor (মনোপেশিজ)।
• শিখন পদ্ধতি: শিশুকেন্দ্রিক শিক্ষা (Child-Centered), আনন্দময় শিখন (Joyful Learning), অংশগ্রহণমূলক পদ্ধতি (Participatory), দলীয় কাজ ও প্রদর্শন পদ্ধতি।
• মূল্যায়ন (Assessment): ধারাবাহিক মূল্যায়ন (Formative/Continuous Assessment — শ্রেণিকক্ষে তাৎক্ষণিক ফিডব্যাক) ও সামষ্টিক মূল্যায়ন (Summative Assessment — বার্ষিক/সাময়িক পরীক্ষা)।
• একীভূত শিক্ষা (Inclusive Education): বিশেষ চাহিদাসম্পন্ন ও সকল শ্রেণির শিশুকে একই মূলধারার বিদ্যালয়ে সমান সুযোগে পাঠদান।`
      },
      {
        title: '📚 Headmaster বাংলা, English ও গণিত High-Yield Focus',
        badge: 'Core Subjects',
        content:
`• বাংলা: ব্যাকরণ (সন্ধি, সমাস, কারক, উপসর্গ, বাগধারা, বানান শুদ্ধি) + বাংলা সাহিত্য (রবীন্দ্রনাথ, নজরুল, শরৎচন্দ্র, বঙ্কিমচন্দ্র, জসীমউদ্‌দীন, বেগম রোকেয়া)।
• English: Right Form of Verbs, Prepositions, Voice, Narration, Transformation, Spelling, Synonyms/Antonyms & Translation।
• গণিত: শতকরা, লাভ-ক্ষতি, সরল মুনাফা, গড়, অনুপাত, কাজ-সময়, বীজগণিতের মান নির্ণয় ও প্রাথমিক জ্যামিতি।`
      }
    ]
  },

  bcs: {
    id: 'bcs',
    icon: '🏛️',
    title: 'BCS, NTRCA, Bank & General Govt Jobs',
    shortTitle: 'BCS & General',
    accent: '#d97706',
    tag: 'BPSC • NTRCA • Combined Bank • Ministry',
    desc: '৪০তম–৪৬তম বিসিএস প্রিলিমিনারি, ১৮তম–১৭তম নিবন্ধন (NTRCA), সমন্বিত ব্যাংক ও মন্ত্রণালয় নিয়োগ প্রস্তুতি।',
    blueprint: [
      'BCS Preliminary: 200 Marks • 2 Hours • -0.50 Negative Marking',
      'NTRCA Preliminary: 100 Marks • 1 Hour • -0.25 Negative Marking (25 each Bangla/Eng/Math/GK)',
      'Combined Bank: 100 Marks • 1 Hour • -0.25 Negative Marking (Focus: English, Math & GK)'
    ],
    sourceRe: /bcs|ntrca|bank|ministry/i,
    paperCat: 'BCS',
    mockType: 'nonit_full',
    guides: [
      {
        title: '🏛️ BCS & BPSC High-Yield Roadmap (Bangla & English)',
        badge: 'BCS Core',
        content:
`• বাংলা (৩৫ নম্বর): ব্যাকরণ ১৫ (ধ্বনি, সন্ধি, সমাস, কারক, প্রকৃতি-প্রত্যয়, বানান) + সাহিত্য ২০ (প্রাচীন যুগ চর্যাপদ, মধ্যযুগ শ্রীকৃষ্ণকীর্তন/মঙ্গলকাব্য, আধুনিক যুগ ফোর্ট উইলিয়াম থেকে সমকালীন)।
• English (৩৫ নম্বর): Grammar 20 (Parts of Speech, Clauses, SVA, Conditionals, Voice, Narration, Prepositions) + Literature 15 (Shakespeare, Romantic Poets, Victorian & Modern writers).`
      },
      {
        title: '🧮 BCS, Bank & NTRCA Math Speed Formula Bank',
        badge: 'Math & Mental',
        content:
`• Percentage Price Rise: [R/(100+R)]×100% | Simple Interest Double/n-times: RT = 100(n−1)
• Boat & Stream: Boat u=(D+U)/2, Stream v=(D−U)/2 | Pipes (1 In, 1 Out): ab/(b−a)
• Algebra: x²+1/x² = (x+1/x)² − 2 | x³+1/x³ = (x+1/x)³ − 3(x+1/x)
• Probability: Favorable / Total | Polygon Diagonals: n(n−3)/2 | Clock: |30H − 5.5M|`
      },
      {
        title: '🌍 Bangladesh, International & 2024–2026 Current Affairs',
        badge: 'GK Digest',
        content:
`• মুক্তিযুদ্ধ (১১ সেক্টর, ৭ বীরশ্রেষ্ঠ, মুজিবনগর সরকার ১৭ এপ্রিল ১৯৭১) ও সংবিধান (১৬ ডিসেম্বর ১৯৭২, ১৫৩ অনুচ্ছেদ, ১৭ সংশোধনী)।
• সাম্প্রতিক ২০২৪–২৬: জুলাই গণঅভ্যুত্থান (৫ আগস্ট ২০২৪), অন্তর্বর্তী সরকার (৮ আগস্ট ২০২৪), ১৩তম জাতীয় সংসদ নির্বাচন (১২ ফেব্রুয়ারি ২০২৬), LDC উত্তরণ (২৪ নভেম্বর ২০২৯), BRICS নতুন সদস্য ইন্দোনেশিয়া (২০২৫)।`
      }
    ]
  }
};

// Append Headmaster Solved Past Papers into NONIT_PAST_PAPERS_ARCHIVE
if (typeof NONIT_PAST_PAPERS_ARCHIVE !== 'undefined') {
  NONIT_PAST_PAPERS_ARCHIVE.unshift(
    {
      id: 'npp-2024-hm1', year: 2024, category: 'Headmaster',
      org: 'Govt Primary School Headmaster (BPSC Non-Cadre — Latest Pattern)',
      authority: 'BPSC • 90 Marks MCQ • 60 Minutes (-0.25 Negative Marking)',
      questions: [
        { type: 'Education Admin', q: 'সরকারি প্রাথমিক বিদ্যালয়ের ব্যবস্থাপনা কমিটি (SMC)-এর মোট সদস্য কতজন এবং প্রধান শিক্ষক এতে কোন পদে থাকেন?', a: 'মোট সদস্য ১১ জন (মেয়াদ ৩ বছর)। প্রধান শিক্ষক পদাধিকারবলে সদস্য-সচিব থাকেন।' },
        { type: 'Education Policy', q: 'বাংলাদেশের সংবিধানের কত নম্বর অনুচ্ছেদে ‘অবৈতনিক ও বাধ্যতামূলক শিক্ষা’র কথা বলা হয়েছে?', a: 'অনুচ্ছেদ ১৭ (রাষ্ট্রীয় মূলনীতি)।' },
        { type: 'Bangla', q: '‘অমিত্রাক্ষর ছন্দ’ বাংলা সাহিত্যে কে প্রবর্তন করেন? এবং ‘দম্পতি’ কোন সমাস?', a: 'মাইকেল মধুসূদন দত্ত। জায়া ও পতি = দম্পতি (দ্বন্দ্ব সমাস)।' },
        { type: 'English', q: 'Fill in: "Education is the backbone ____ a nation." & Passive of "Respect the teachers."', a: '1) "of". 2) "Let the teachers be respected."' },
        { type: 'Math', q: 'কোনো বিদ্যালয়ে ৪০০ জন শিক্ষার্থীর মধ্যে ১৫% অনুপস্থিত থাকলে উপস্থিত শিক্ষার্থীর সংখ্যা কত?', a: 'উপস্থিত = ৮৫% ⇒ ৪০০ × (৮৫/১০০) = ৩৪০ জন।' },
        { type: 'GK', q: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (NAPE) কোথায় অবস্থিত এবং প্রাথমিক শিক্ষা অধিদপ্তর (DPE) কবে প্রতিষ্ঠিত হয়?', a: 'NAPE ময়মনসিংহে অবস্থিত। DPE প্রতিষ্ঠিত হয় ১৯৮১ সালে।' }
      ]
    },
    {
      id: 'npp-2019-hm2', year: 2019, category: 'Headmaster',
      org: 'Govt Primary School Headmaster Recruitment (BPSC Non-Cadre)',
      authority: 'BPSC • 90 Marks MCQ • 60 Minutes',
      questions: [
        { type: 'Pedagogy', q: 'শ্রেণিকক্ষে পাঠদান চলাকালীন শিক্ষার্থীদের দুর্বলতা চিহ্নিত করে তাৎক্ষণিক উন্নয়নের জন্য কোন মূল্যায়ন করা হয়?', a: 'ধারাবাহিক বা গাঠনিক মূল্যায়ন (Formative / Continuous Assessment)।' },
        { type: 'Education Admin', q: 'SLIP-এর পূর্ণরূপ কী এবং এর মূল উদ্দেশ্য কী?', a: 'School Level Improvement Plan — বিদ্যালয়ের নিজস্ব চাহিদা অনুযায়ী উন্নয়ন পরিকল্পনা ও মানসম্মত শিক্ষা নিশ্চিতকরণ।' },
        { type: 'Bangla', q: '‘গীতাঞ্জলি’ কাব্যগ্রন্থের জন্য রবীন্দ্রনাথ ঠাকুর কত সালে নোবেল পুরস্কার পান এবং এর ইংরেজি অনুবাদের ভূমিকা কে লেখেন?', a: '১৯১৩ সালে। ইংরেজি অনুবাদ "Song Offerings"-এর ভূমিকা লেখেন আইরিশ কবি W. B. Yeats।' },
        { type: 'English', q: 'Correct spelling: "Questionnaire / Curriculum" & Antonym of "Diligent"?', a: 'Questionnaire, Curriculum. Antonym of Diligent (পরিশ্রমী) = Lazy / Indolent.' },
        { type: 'Math', q: 'একটি শ্রেণিতে ছাত্র ও ছাত্রীর অনুপাত ৩:৫। মোট শিক্ষার্থী ৬৪ জন হলে ছাত্রীর সংখ্যা কত?', a: '৩ + ৫ = ৮ একক = ৬৪ ⇒ ১ একক = ৮ ⇒ ছাত্রী = ৫ × ৮ = ৪০ জন।' }
      ]
    },
    {
      id: 'npp-2018-hm3', year: 2018, category: 'Headmaster',
      org: 'Govt Primary School Headmaster (BPSC Previous Question Bank)',
      authority: 'BPSC • 90–100 Marks MCQ',
      questions: [
        { type: 'Education Policy', q: '১৯৭৩ সালে বাংলাদেশে কতটি প্রাথমিক বিদ্যালয় জাতীয়করণ করা হয়েছিল?', a: '৩৬,১৬৫টি প্রাথমিক বিদ্যালয় (এবং ২০১৩ সালে আরও ২৬,১৯৩টি)।' },
        { type: 'Bangla', q: '‘বেগম রোকেয়া’ রচিত বিখ্যাত গ্রন্থ ‘অবরোধবাসিনী’ কত সালে প্রকাশিত হয় এবং ‘সুলতানার স্বপ্ন’ কী ধরনের রচনা?', a: 'অবরোধবাসিনী প্রকাশিত হয় ১৯৩১ সালে। ‘সুলতানার স্বপ্ন’ (Sultana\'s Dream) নারীবাদী কল্পবিজ্ঞানভিত্তিক রচনা।' },
        { type: 'English', q: 'Choose correct form: "If I ____ a teacher, I would inspire every child."', a: '"were" (2nd Conditional unreal present always uses "were").' },
        { type: 'Math', q: 'একটি বই ২০০ টাকায় কিনে ২৪০ টাকায় বিক্রয় করলে শতকরা কত লাভ হবে?', a: 'লাভ = ৪০ টাকা ⇒ শতকরা লাভ = (৪০ / ২০০) × ১০০% = ২০%।' }
      ]
    }
  );
}

// Append 40 Authentic Headmaster MCQs (Bangla, English, Math, GK + Primary Education/Pedagogy)
if (typeof MCQ_BANK !== 'undefined') {
  MCQ_BANK.push(
    // ==================== HEADMASTER EDUCATION ADMIN, POLICY & PEDAGOGY (GK — 16) ====================
    {
      id: 'mcq-ppgen-hm-gk-1', subject: 'GK', topic: 'MP3 Bangladesh Digest', exam: 'General',
      q: '[Headmaster 2024] সরকারি প্রাথমিক বিদ্যালয়ের ব্যবস্থাপনা কমিটি (SMC)-এর মোট সদস্য সংখ্যা কতজন?',
      options: ['৯ জন', '১১ জন', '১৩ জন', '১৫ জন'], ans: 1,
      exp: 'সরকারি প্রাথমিক বিদ্যালয়ের SMC-এর মোট সদস্য ১১ জন (মেয়াদ ৩ বছর) এবং প্রধান শিক্ষক পদাধিকারবলে সদস্য-সচিব।'
    },
    {
      id: 'mcq-ppgen-hm-gk-2', subject: 'GK', topic: 'MP3 Bangladesh Digest', exam: 'General',
      q: '[Headmaster 2024] জাতীয় প্রাথমিক শিক্ষা একাডেমি (NAPE) বাংলাদেশের কোন জেলায় অবস্থিত?',
      options: ['ঢাকা', 'ময়মনসিংহ', 'কুমিল্লা', 'রাজশাহী'], ans: 1,
      exp: 'NAPE (National Academy for Primary Education) ময়মনসিংহে অবস্থিত।'
    },
    {
      id: 'mcq-ppgen-hm-gk-3', subject: 'GK', topic: 'Constitution', exam: 'General',
      q: '[Headmaster 2024] বাংলাদেশের সংবিধানের কত নম্বর অনুচ্ছেদে ‘অবৈতনিক ও বাধ্যতামূলক শিক্ষা’র কথা উল্লেখ আছে?',
      options: ['অনুচ্ছেদ ১৫', 'অনুচ্ছেদ ১৬', 'অনুচ্ছেদ ১৭', 'অনুচ্ছেদ ১৮'], ans: 2,
      exp: 'সংবিধানের অনুচ্ছেদ ১৭-তে একই পদ্ধতির গণমুখী ও সার্বজনীন অবৈতনিক এবং বাধ্যতামূলক শিক্ষার কথা বলা হয়েছে।'
    },
    {
      id: 'mcq-ppgen-hm-gk-4', subject: 'GK', topic: 'MP3 Bangladesh Digest', exam: 'General',
      q: '[Headmaster 2019] প্রাথমিক শিক্ষা অধিদপ্তর (DPE) কত সালে প্রতিষ্ঠিত হয়?',
      options: ['১৯৭৩ সালে', '১৯৮১ সালে', '১৯৯০ সালে', '১৯৯২ সালে'], ans: 1,
      exp: 'প্রাথমিক শিক্ষা অধিদপ্তর (Directorate of Primary Education — DPE) ১৯৮১ সালে প্রতিষ্ঠিত হয়।'
    },
    {
      id: 'mcq-ppgen-hm-gk-5', subject: 'GK', topic: 'MP3 Bangladesh Digest', exam: 'General',
      q: '[Headmaster 2019] প্রাথমিক বিদ্যালয়ে ‘SLIP’ এর পূর্ণরূপ কী?',
      options: ['School Learning Improvement Program', 'School Level Improvement Plan', 'Student Level Inspection Plan', 'School Leadership Implementation Policy'], ans: 1,
      exp: 'SLIP = School Level Improvement Plan — বিদ্যালয়ভিত্তিক উন্নয়ন পরিকল্পনা।'
    },
    {
      id: 'mcq-ppgen-hm-gk-6', subject: 'GK', topic: 'MP3 Bangladesh Digest', exam: 'General',
      q: '[Headmaster 2024] ‘প্রাথমিক শিক্ষা বাধ্যতামূলক আইন’ সারাদেশে কবে থেকে কার্যকর হয়?',
      options: ['১ জানুয়ারি ১৯৯০', '১ জানুয়ারি ১৯৯২', '১ জানুয়ারি ১৯৯৩', '১ জুলাই ১৯৯৩'], ans: 2,
      exp: 'আইনটি ১৯৯০ সালে পাস হয়, ১৯৯২ সালে ৬৮টি উপজেলায় এবং ১ জানুয়ারি ১৯৯৩ থেকে সারাদেশে কার্যকর হয়।'
    },
    {
      id: 'mcq-ppgen-hm-gk-7', subject: 'GK', topic: 'MP3 Bangladesh Digest', exam: 'General',
      q: '[Headmaster 2018] ১৯৭৩ সালে স্বাধীন বাংলাদেশে একসাথে কতটি প্রাথমিক বিদ্যালয় জাতীয়করণ করা হয়েছিল?',
      options: ['২৬,১৯৩টি', '৩৬,১৬৫টি', '৪০,০০০টি', '৩২,৫০০টি'], ans: 1,
      exp: '১৯৭৩ সালে ৩৬,১৬৫টি প্রাথমিক বিদ্যালয় জাতীয়করণ করা হয় (এবং ২০১৩ সালে আরও ২৬,১৯৩টি)।'
    },
    {
      id: 'mcq-ppgen-hm-gk-8', subject: 'GK', topic: 'MP3 Bangladesh Digest', exam: 'General',
      q: '[Headmaster 2024] প্রাথমিক শিক্ষকদের প্রশিক্ষণের জন্য বাংলাদেশে মোট কতটি পিটিআই (PTI) রয়েছে?',
      options: ['৫৪টি', '৬৪টি', '৬৭টি', '৭২টি'], ans: 2,
      exp: 'বাংলাদেশে মোট ৬৭টি প্রাইমারি টিচার্স ট্রেনিং ইনস্টিটিউট (PTI) রয়েছে।'
    },
    {
      id: 'mcq-ppgen-hm-gk-9', subject: 'GK', topic: 'MP3 Bangladesh Digest', exam: 'General',
      q: '[Headmaster 2019] শ্রেণিকক্ষে পাঠদানের পাশাপাশি শিক্ষার্থীদের তাৎক্ষণিক অগ্রগতি যাচাই করাকে কোন মূল্যায়ন বলে?',
      options: ['সামষ্টিক মূল্যায়ন (Summative)', 'ধারাবাহিক / গাঠনিক মূল্যায়ন (Formative)', 'চূড়ান্ত মূল্যায়ন', 'বাহ্যিক মূল্যায়ন'], ans: 1,
      exp: 'পাঠদান চলাকালে শিক্ষার্থীদের শেখার ঘাটতি চিহ্নিত ও সংশোধনের জন্য ধারাবাহিক বা গাঠনিক মূল্যায়ন (Formative Assessment) করা হয়।'
    },
    {
      id: 'mcq-ppgen-hm-gk-10', subject: 'GK', topic: 'MP3 Bangladesh Digest', exam: 'General',
      q: '[Headmaster 2024] বিশেষ চাহিদাসম্পন্ন শিশুসহ সকল শিশুকে একই মূলধারার বিদ্যালয়ে পাঠদানকে কী বলে?',
      options: ['বিশেষ শিক্ষা', 'একীভূত শিক্ষা (Inclusive Education)', 'বৃত্তিমূলক শিক্ষা', 'উপানুষ্ঠানিক শিক্ষা'], ans: 1,
      exp: 'বৈষম্যহীনভাবে সকল শিশুকে একসাথে মূলধারার বিদ্যালয়ে শিক্ষাদানকে একীভূত শিক্ষা (Inclusive Education) বলে।'
    },
    {
      id: 'mcq-ppgen-hm-gk-11', subject: 'GK', topic: 'MP3 Bangladesh Digest', exam: 'General',
      q: '[Headmaster 2019] জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (NCTB) কত সালে প্রতিষ্ঠিত হয়?',
      options: ['১৯৭২ সালে', '১৯৭৮ সালে', '১৯৮৩ সালে', '১৯৯০ সালে'], ans: 2,
      exp: '১৯৮৩ সালে টেক্সটবুক বোর্ড ও কারিকুলাম ডেভেলপমেন্ট সেন্টার একীভূত হয়ে NCTB গঠিত হয়।'
    },
    {
      id: 'mcq-ppgen-hm-gk-12', subject: 'GK', topic: 'MP3 Bangladesh Digest', exam: 'General',
      q: '[Headmaster 2024] জাতীয় শিক্ষানীতি ২০১০ অনুযায়ী প্রাথমিক শিক্ষার স্তর কোন শ্রেণি পর্যন্ত নির্ধারণ করা হয়েছিল?',
      options: ['৫ম শ্রেণি', '৬ষ্ঠ শ্রেণি', '৭ম শ্রেণি', '৮ম শ্রেণি'], ans: 3,
      exp: 'জাতীয় শিক্ষানীতি ২০১০-এ প্রাথমিক শিক্ষাকে ১ম থেকে ৮ম শ্রেণি পর্যন্ত উন্নীত করার সুপারিশ করা হয়।'
    },
    {
      id: 'mcq-ppgen-hm-gk-13', subject: 'GK', topic: 'MP3 Bangladesh Digest', exam: 'General',
      q: '[Headmaster 2018] Bloom\'s Taxonomy অনুযায়ী শিখনের ক্ষেত্র (Domain) কয়টি?',
      options: ['২টি', '৩টি', '৪টি', '৫টি'], ans: 1,
      exp: '৩টি ক্ষেত্র: Cognitive (জ্ঞানমূলক), Affective (অনুভূতিমূলক) এবং Psychomotor (মনোপেশিজ)।'
    },
    {
      id: 'mcq-ppgen-hm-gk-14', subject: 'GK', topic: 'MP3 Bangladesh Digest', exam: 'General',
      q: '[Headmaster 2024] বাংলাদেশের প্রাথমিক বিদ্যালয়ে ‘PTA’ এর পূর্ণরূপ কী?',
      options: ['Primary Teachers Association', 'Parent-Teacher Association', 'Public Training Academy', 'Primary Teaching Authority'], ans: 1,
      exp: 'PTA = Parent-Teacher Association (অভিভাবক-শিক্ষক সমিতি)।'
    },
    {
      id: 'mcq-ppgen-hm-gk-15', subject: 'GK', topic: 'MP3 Bangladesh Digest', exam: 'General',
      q: '[Headmaster 2019] উপজেলা পর্যায়ে প্রাথমিক শিক্ষকদের বিষয়ভিত্তিক প্রশিক্ষণ ও সহায়তা প্রদানকারী কেন্দ্র কোনটি?',
      options: ['NAPE', 'URC (Upazila Resource Centre)', 'NAEM', 'BARD'], ans: 1,
      exp: 'URC (উপজেলা রিসোর্স সেন্টার) উপজেলা পর্যায়ে প্রাথমিক শিক্ষকদের বিষয়ভিত্তিক প্রশিক্ষণ দিয়ে থাকে।'
    },
    {
      id: 'mcq-ppgen-hm-gk-16', subject: 'GK', topic: 'MP3 Bangladesh Digest', exam: 'General',
      q: '[Headmaster 2024] বাংলাদেশে প্রতি বছর কোন তারিখে ‘পাঠ্যপুস্তক উৎসব’ (বই উৎসব) পালিত হয়?',
      options: ['১৬ ডিসেম্বর', '১ জানুয়ারি', '২১ ফেব্রুয়ারি', '২৬ মার্চ'], ans: 1,
      exp: 'প্রতি বছর ১ জানুয়ারি প্রাক-প্রাথমিক থেকে মাধ্যমিক স্তরের শিক্ষার্থীদের হাতে বিনামূল্যে নতুন পাঠ্যবই তুলে দেওয়া হয়।'
    },

    // ==================== HEADMASTER BANGLA (8) ====================
    {
      id: 'mcq-ppgen-hm-bn-1', subject: 'Bangla', topic: 'সমাস', exam: 'General',
      q: '[Headmaster 2024] ‘দম্পতি’ কোন সমাসের উদাহরণ?',
      options: ['কর্মধারয়', 'দ্বন্দ্ব', 'বহুব্রীহি', 'তৎপুরুষ'], ans: 1,
      exp: 'জায়া ও পতি = দম্পতি (দ্বন্দ্ব সমাস)।'
    },
    {
      id: 'mcq-ppgen-hm-bn-2', subject: 'Bangla', topic: 'বাংলা সাহিত্য', exam: 'General',
      q: '[Headmaster 2024] বাংলা সাহিত্যে ‘অমিত্রাক্ষর ছন্দ’ কে প্রবর্তন করেন?',
      options: ['রবীন্দ্রনাথ ঠাকুর', 'মাইকেল মধুসূদন দত্ত', 'ঈশ্বরচন্দ্র বিদ্যাসাগর', 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়'], ans: 1,
      exp: 'মাইকেল মধুসূদন দত্ত ‘তিলোত্তমাসম্ভব কাব্য’ (১৮৬০) ও ‘মেঘনাদবধ কাব্য’ (১৮৬১)-এ অমিত্রাক্ষর ছন্দ প্রবর্তন করেন।'
    },
    {
      id: 'mcq-ppgen-hm-bn-3', subject: 'Bangla', topic: 'বাংলা সাহিত্য', exam: 'General',
      q: '[Headmaster 2019] রবীন্দ্রনাথ ঠাকুর কত সালে ‘গীতাঞ্জলি’ কাব্যের জন্য নোবেল পুরস্কার লাভ করেন?',
      options: ['১৯১০', '১৯১২', '১৯১৩', '১৯১৫'], ans: 2,
      exp: 'রবীন্দ্রনাথ ঠাকুর ১৯১৩ সালে এশিয়ার প্রথম ব্যক্তি হিসেবে সাহিত্যে নোবেল পুরস্কার লাভ করেন।'
    },
    {
      id: 'mcq-ppgen-hm-bn-4', subject: 'Bangla', topic: 'বাংলা সাহিত্য', exam: 'General',
      q: '[Headmaster 2018] বেগম রোকেয়া রচিত ‘অবরোধবাসিনী’ গ্রন্থটি কত সালে প্রকাশিত হয়?',
      options: ['১৯০৫', '১৯২২', '১৯৩১', '১৯৩৫'], ans: 2,
      exp: 'নারী জাগরণের অগ্রদূত বেগম রোকেয়ার ‘অবরোধবাসিনী’ ১৯৩১ সালে প্রকাশিত হয়।'
    },
    {
      id: 'mcq-ppgen-hm-bn-5', subject: 'Bangla', topic: 'সন্ধি', exam: 'General',
      q: '[Headmaster 2024] ‘বিদ্যালয়’ শব্দের সঠিক সন্ধি বিচ্ছেদ কোনটি?',
      options: ['বিদ + আলয়', 'বিদ্যা + আলয়', 'বিদ্যা + লয়', 'বিদ্য + আলয়'], ans: 1,
      exp: 'আ + আ = আ ⇒ বিদ্যা + আলয় = বিদ্যালয়।'
    },
    {
      id: 'mcq-ppgen-hm-bn-6', subject: 'Bangla', topic: 'বানান শুদ্ধি', exam: 'General',
      q: '[Headmaster 2019] নিচের কোন বানানটি শুদ্ধ?',
      options: ['শ্মশান', 'স্মশান', 'শ্মষান', 'শমশান'], ans: 0,
      exp: 'সঠিক বানান: শ্মশান (তালব্য শ-এ ম-ফলা + তালব্য শ-এ আ-কার + ন)।'
    },
    {
      id: 'mcq-ppgen-hm-bn-7', subject: 'Bangla', topic: 'বাগধারা', exam: 'General',
      q: '[Headmaster 2024] ‘হাতেখড়ি’ বাগধারাটির অর্থ কী?',
      options: ['খড়ি সংগ্রহ করা', 'শিক্ষার আরম্ভ / শুভ সূচনা', 'হাত লেখা শেখা', 'কাজ শেষ করা'], ans: 1,
      exp: '‘হাতেখড়ি’ অর্থ কোনো বিদ্যা বা কাজের আনুষ্ঠানিক শুভ সূচনা।'
    },
    {
      id: 'mcq-ppgen-hm-bn-8', subject: 'Bangla', topic: 'এককথায় প্রকাশ', exam: 'General',
      q: '[Headmaster 2018] ‘যিনি ব্যাকরণ জানেন’ — এককথায় কী বলে?',
      options: ['ব্যাকরণবিদ', 'বৈয়াকরণ', 'ব্যাকরণিক', 'ভাষাবিদ'], ans: 1,
      exp: 'যিনি ব্যাকরণ জানেন = বৈয়াকরণ।'
    },

    // ==================== HEADMASTER ENGLISH (8) ====================
    {
      id: 'mcq-ppgen-hm-en-1', subject: 'English', topic: 'Prepositions', exam: 'General',
      q: '[Headmaster 2024] Education is the backbone ____ a nation.',
      options: ['to', 'for', 'of', 'in'], ans: 2,
      exp: '"Backbone of a nation" takes the preposition "of".'
    },
    {
      id: 'mcq-ppgen-hm-en-2', subject: 'English', topic: 'Voice Change', exam: 'General',
      q: '[Headmaster 2024] Passive form of: "Respect your teachers."',
      options: ['Your teachers are respected.', 'Let your teachers be respected.', 'Let respected your teachers.', 'Teachers should respect you.'], ans: 1,
      exp: 'Imperative passive: "Let + object + be + V3" → "Let your teachers be respected."'
    },
    {
      id: 'mcq-ppgen-hm-en-3', subject: 'English', topic: 'Conditionals', exam: 'General',
      q: '[Headmaster 2018] If I ____ a headmaster, I would make every classroom joyful.',
      options: ['am', 'was', 'were', 'had been'], ans: 2,
      exp: 'Unreal present (2nd Conditional) always takes "were" for all subjects.'
    },
    {
      id: 'mcq-ppgen-hm-en-4', subject: 'English', topic: 'Vocabulary', exam: 'General',
      q: '[Headmaster 2019] What is the antonym of "Diligent"?',
      options: ['Hardworking', 'Active', 'Indolent / Lazy', 'Careful'], ans: 2,
      exp: 'Diligent (hardworking) ↔ Indolent / Lazy.'
    },
    {
      id: 'mcq-ppgen-hm-en-5', subject: 'English', topic: 'Spelling', exam: 'General',
      q: '[Headmaster 2019] Choose the correctly spelled word:',
      options: ['Curriculam', 'Curriculum', 'Curiculum', 'Curricullum'], ans: 1,
      exp: 'Correct spelling: Curriculum (double r, single l, -um; plural: Curricula).'
    },
    {
      id: 'mcq-ppgen-hm-en-6', subject: 'English', topic: 'Spelling', exam: 'General',
      q: '[Headmaster 2024] Which is the correct spelling?',
      options: ['Questionaire', 'Questionnaire', 'Questionnair', 'Questioneer'], ans: 1,
      exp: 'Correct spelling: Questionnaire (double n, -aire).'
    },
    {
      id: 'mcq-ppgen-hm-en-7', subject: 'English', topic: 'Subject-Verb Agreement', exam: 'General',
      q: '[Headmaster 2024] The headmaster and secretary ____ present in the SMC meeting.',
      options: ['were', 'are', 'was', 'have'], ans: 2,
      exp: 'Only ONE article ("The") before two titles refers to the SAME person → singular verb "was".'
    },
    {
      id: 'mcq-ppgen-hm-en-8', subject: 'English', topic: 'Idioms', exam: 'General',
      q: '[Headmaster 2019] "A man of letters" means:',
      options: ['A postman', 'A scholar / learned person', 'A writer of letters', 'A strict teacher'], ans: 1,
      exp: '"A man of letters" means a learned or scholarly person.'
    },

    // ==================== HEADMASTER MATH (8) ====================
    {
      id: 'mcq-ppgen-hm-ma-1', subject: 'Math', topic: 'Percentage', exam: 'General',
      q: '[Headmaster 2024] কোনো বিদ্যালয়ে ৪০০ জন শিক্ষার্থীর মধ্যে ১৫% অনুপস্থিত থাকলে উপস্থিত শিক্ষার্থীর সংখ্যা কত?',
      options: ['৩২০ জন', '৩৩০ জন', '৩৪০ জন', '৩৬০ জন'], ans: 2,
      exp: 'অনুপস্থিত = ৪০০ × ১৫% = ৬০ জন ⇒ উপস্থিত = ৪০০ − ৬০ = ৩৪০ জন।'
    },
    {
      id: 'mcq-ppgen-hm-ma-2', subject: 'Math', topic: 'Ratio & Proportion', exam: 'General',
      q: '[Headmaster 2019] একটি শ্রেণিতে ছাত্র ও ছাত্রীর অনুপাত ৩ : ৫। মোট শিক্ষার্থী ৬৪ জন হলে ছাত্রীর সংখ্যা কত?',
      options: ['২৪ জন', '৩২ জন', '৩৬ জন', '৪০ জন'], ans: 3,
      exp: '৩ + ৫ = ৮ একক = ৬৪ ⇒ ১ একক = ৮ ⇒ ছাত্রী = ৫ × ৮ = ৪০ জন।'
    },
    {
      id: 'mcq-ppgen-hm-ma-3', subject: 'Math', topic: 'Profit & Loss', exam: 'General',
      q: '[Headmaster 2018] একটি বই ২০০ টাকায় কিনে ২৪০ টাকায় বিক্রয় করলে শতকরা কত লাভ হবে?',
      options: ['১৫%', '২০%', '২৫%', '৩০%'], ans: 1,
      exp: 'লাভ = ৪০ টাকা ⇒ শতকরা লাভ = (৪০ / ২০০) × ১০০% = ২০%।'
    },
    {
      id: 'mcq-ppgen-hm-ma-4', subject: 'Math', topic: 'Average', exam: 'General',
      q: '[Headmaster 2024] একজন শিক্ষকসহ ১০ জন ছাত্রের গড় বয়স ১৫ বছর। শিক্ষককে বাদ দিলে গড় বয়স ১২ বছর হয়। শিক্ষকের বয়স কত?',
      options: ['৪০ বছর', '৪২ বছর', '৪৫ বছর', '৪৮ বছর'], ans: 2,
      exp: '১১ জনের মোট বয়স = ১১×১৫ = ১৬৫ বছর; ১০ ছাত্রের মোট বয়স = ১০×১২ = ১২০ বছর ⇒ শিক্ষকের বয়স = ১৬৫ − ১২০ = ৪৫ বছর।'
    },
    {
      id: 'mcq-ppgen-hm-ma-5', subject: 'Math', topic: 'Simple Interest', exam: 'General',
      q: '[Headmaster 2019] বার্ষিক ৬% হার সুদে ৫০০ টাকার ৩ বছরের সরল সুদ কত টাকা?',
      options: ['৬০ টাকা', '৭৫ টাকা', '৯০ টাকা', '১২০ টাকা'], ans: 2,
      exp: 'I = PRT/100 = (500 × 6 × 3) / 100 = ৯০ টাকা।'
    },
    {
      id: 'mcq-ppgen-hm-ma-6', subject: 'Math', topic: 'Algebra', exam: 'General',
      q: '[Headmaster 2024] x − y = 4 এবং xy = 12 হলে x² + y² এর মান কত?',
      options: ['২৮', '৩৬', '৪০', '৪৮'], ans: 2,
      exp: 'x² + y² = (x − y)² + 2xy = 16 + 24 = ৪০।'
    },
    {
      id: 'mcq-ppgen-hm-ma-7', subject: 'Math', topic: 'Geometry', exam: 'General',
      q: '[Headmaster 2018] একটি সমবাহু ত্রিভুজের প্রতিটি কোণের মান কত ডিগ্রি?',
      options: ['৪৫°', '৬০°', '৯০°', '১২০°'], ans: 1,
      exp: 'সমবাহু ত্রিভুজের তিনটি কোণ সমান = ১৮০° / ৩ = ৬০°।'
    },
    {
      id: 'mcq-ppgen-hm-ma-8', subject: 'Math', topic: 'Number System', exam: 'General',
      q: '[Headmaster 2024] ২টি ক্রমিক সংখ্যার বর্গের অন্তর ৩৭ হলে বড় সংখ্যাটি কত?',
      options: ['১৮', '১৯', '২০', '২১'], ans: 1,
      exp: 'শর্টকাট: বড় সংখ্যা = (অন্তর + ১) / ২ = (৩৭ + ১) / ২ = ১৯।'
    }
  );
}

