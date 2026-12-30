// ============================================================================
// 1500+ VOCABULARY MASTER PACK — COMPLETE ALL 12 PAGES (249 WORDS)
// Digitized verbatim from: 1500+- Vocabulary .pdf (Pages 1–12)
// Adds all remaining words, full reference tables, and Synonym + Antonym MCQs.
// ============================================================================

const FULL_VOCAB_ROWS = [
  // ==================== PAGE 1 (21 words) ====================
  ['ACTIVE', 'সক্রিয়', 'Energetic, Lively', 'Inactive'],
  ['IMPOVERISHED', 'দরিদ্র/দারিদ্র্যপীড়িত', 'Destitute, Poor', 'Wealthy'],
  ['KINDNESS', 'দয়া/সদয়তা', 'Benevolence, Compassion', 'Cruelty'],
  ['POLITE', 'ভদ্র', 'Courteous, Civil', 'Rude'],
  ['ACCIDENTAL', 'আকস্মিক/অনিচ্ছাকৃত', 'Unintentional, Inadvertent', 'Intentional'],
  ['ADEQUATE', 'পর্যাপ্ত', 'Sufficient, Enough', 'Inadequate'],
  ['COURTEOUS', 'ভদ্র/শিষ্ট', 'Polite, Civil', 'Rude'],
  ['DESPISE', 'ঘৃণা করা', 'Scorn, Detest', 'Admire'],
  ['FEASIBLE', 'সম্ভবপর', 'Practicable, Possible', 'Impossible'],
  ['FRAGILE', 'ভঙ্গুর', 'Delicate, Brittle', 'Durable'],
  ['FRIENDLY', 'বন্ধুত্বপূর্ণ', 'Amicable, Cordial', 'Hostile'],
  ['FRUGAL', 'মিতব্যয়ী', 'Thrifty, Economical', 'Extravagant'],
  ['INDOLENT', 'অলস', 'Lazy, Idle', 'Industrious'],
  ['INTENTIONAL', 'ইচ্ছাকৃত', 'Deliberate, Purposeful', 'Accidental'],
  ['JOVIAL', 'প্রফুল্ল', 'Merry, Cheerful', 'Gloomy'],
  ['MEDICAL', 'চিকিৎসাবিষয়ক', 'Clinical, Therapeutic', 'Nonmedical'],
  ['PENSIVE', 'চিন্তামগ্ন', 'Thoughtful, Reflective', 'Carefree'],
  ['SHRINKING', 'সংকুচিত/কমে যাওয়া', 'Decreasing, Contracting', 'Expanding'],
  ['ABNORMAL', 'অস্বাভাবিক', 'Unusual, Atypical', 'Normal'],
  ['ALLURING', 'মোহনীয়', 'Attractive, Enticing', 'Repellent'],
  ['APPROPRIATE', 'উপযুক্ত', 'Suitable, Proper', 'Inappropriate'],

  // ==================== PAGE 2 (20 words) ====================
  ['ASTUTE', 'চতুর/বিচক্ষণ', 'Shrewd, Clever', 'Foolish'],
  ['CAREER', 'পেশাজীবন', 'Profession, Vocation', '—'],
  ['DIFFICULT', 'কঠিন', 'Hard, Arduous', 'Easy'],
  ['DISCRETE', 'পৃথক', 'Separate, Distinct', 'Continuous'],
  ['ELEGANT', 'মার্জিত', 'Graceful, Stylish', 'Awkward'],
  ['INTRICATE', 'জটিল', 'Complex, Complicated', 'Simple'],
  ['MAGNIFICENT', 'চমৎকার', 'Splendid, Grand', 'Ordinary'],
  ['MATERIAL', 'উপাদান/বস্তু; পার্থিব', 'Substance, Physical', 'Spiritual'],
  ['POLITICIAN', 'রাজনীতিবিদ', 'Statesman, Legislator', '—'],
  ['PRELUDE', 'ভূমিকা/সূচনা', 'Introduction, Opening', 'Epilogue'],
  ['PRIOR', 'পূর্ববর্তী', 'Previous, Former', 'Later'],
  ['PRODIGAL', 'অপব্যয়ী', 'Extravagant, Wasteful', 'Thrifty'],
  ['REVERENT', 'শ্রদ্ধাশীল', 'Respectful, Devout', 'Irreverent'],
  ['SAVAGE', 'বর্বর/হিংস্র', 'Brutal, Ferocious', 'Civilized'],
  ['SLUGGISH', 'মন্থর', 'Slow, Lethargic', 'Energetic'],
  ['SUPERFICIAL', 'অগভীর', 'Shallow, Cursory', 'Profound'],
  ['TACIT', 'অনুচ্চারিত/নীরব', 'Implicit, Unspoken', 'Explicit'],
  ['UNFRIENDLY', 'বন্ধুত্বহীন', 'Hostile, Inimical', 'Friendly'],
  ['ABLAZE', 'জ্বলন্ত', 'Burning, Aflame', 'Extinguished'],
  ['ADEPT', 'দক্ষ', 'Expert, Skilled', 'Inept'],

  // ==================== PAGE 3 (21 words) ====================
  ['ANALOGOUS', 'সাদৃশ্যপূর্ণ', 'Similar, Comparable', 'Dissimilar'],
  ['ANTIPATHY', 'তীব্র অপছন্দ', 'Aversion, Hostility', 'Sympathy'],
  ['ANXIETY', 'উদ্বেগ', 'Worry, Apprehension', 'Calm'],
  ['AUDACIOUS', 'দুঃসাহসী', 'Bold, Daring', 'Timid'],
  ['AVERT', 'প্রতিরোধ/এড়ানো', 'Prevent, Avoid', 'Invite'],
  ['BENEVOLENT', 'দয়ালু', 'Kind, Charitable', 'Malevolent'],
  ['COARSE', 'রুক্ষ/স্থূল', 'Rough, Crude', 'Fine'],
  ['CONSUME', 'ভোগ/খরচ করা', 'Use Up, Devour', 'Save'],
  ['CONTAMINATION', 'দূষণ', 'Pollution, Taint', 'Purity'],
  ['CONTRACTION', 'সংকোচন', 'Shrinkage, Reduction', 'Expansion'],
  ['CURRICULUM', 'পাঠ্যক্রম', 'Syllabus, Course', '—'],
  ['DEFENCE', 'প্রতিরক্ষা', 'Protection, Safeguard', 'Attack'],
  ['DEROGATORY', 'অবমাননাকর', 'Disparaging, Insulting', 'Complimentary'],
  ['DESCRIBE', 'বর্ণনা করা', 'Depict, Explain', 'Conceal'],
  ['ECCENTRIC', 'খেয়ালি', 'Odd, Unconventional', 'Conventional'],
  ['EXCESS', 'অতিরিক্ত/আধিক্য', 'Surplus, Abundance', 'Deficiency'],
  ['FACILITATE', 'সহজ করা', 'Ease, Help', 'Hinder'],
  ['FICTITIOUS', 'কাল্পনিক', 'Imaginary, Fabricated', 'Real'],
  ['FLAVOUR', 'স্বাদ', 'Taste, Savor', 'Tastelessness'],
  ['FLEXIBLE', 'নমনীয়', 'Adaptable, Pliable', 'Rigid'],
  ['FLOUT', 'অমান্য করা', 'Disobey, Defy', 'Obey'],

  // ==================== PAGE 4 (20 words) ====================
  ['FORTHCOMING', 'আসন্ন', 'Upcoming, Impending', 'Past'],
  ['FREQUENTLY', 'ঘনঘন', 'Often, Repeatedly', 'Rarely'],
  ['HARMONIOUS', 'সুরেলা/সামঞ্জস্যপূর্ণ', 'Concordant, Peaceful', 'Discordant'],
  ['HOARD', 'সঞ্চয় করে রাখা', 'Stockpile, Store', 'Spend'],
  ['INDULGE', 'প্রশ্রয় দেওয়া/মেতে ওঠা', 'Gratify, Pamper', 'Restrain'],
  ['INIMICAL', 'শত্রুভাবাপন্ন', 'Hostile, Adverse', 'Friendly'],
  ['MEAGER', 'অপ্রতুল/স্বল্প', 'Scanty, Sparse', 'Abundant'],
  ['OCCUPY', 'দখল/ব্যস্ত রাখা', 'Inhabit, Engage', 'Vacate'],
  ['OUTCOME', 'ফলাফল', 'Result, Consequence', 'Cause'],
  ['PACIFY', 'শান্ত করা', 'Appease, Calm', 'Agitate'],
  ['PRECURSOR', 'অগ্রদূত/পূর্বসূরি', 'Forerunner, Predecessor', 'Successor'],
  ['PRIVATE', 'ব্যক্তিগত', 'Personal, Confidential', 'Public'],
  ['PUNISHMENT', 'শাস্তি', 'Penalty, Chastisement', 'Reward'],
  ['QUEER', 'অদ্ভুত', 'Strange, Peculiar', 'Ordinary'],
  ['REDEMPTION', 'মুক্তি/পরিত্রাণ', 'Salvation, Deliverance', 'Damnation'],
  ['RETICENT', 'স্বল্পভাষী', 'Reserved, Taciturn', 'Talkative'],
  ['SALIENT', 'প্রধান', 'Prominent, Notable', 'Inconspicuous'],
  ['TEDIOUS', 'একঘেয়ে', 'Boring, Tiresome', 'Interesting'],
  ['TEMPORAL', 'সাময়িক', 'Temporary, Worldly', 'Eternal'],
  ['TRAGIC', 'বিয়োগান্ত/দুঃখজনক', 'Disastrous, Calamitous', 'Comic'],

  // ==================== PAGE 5 (21 words) ====================
  ['TYRANNY', 'স্বৈরাচার', 'Despotism, Oppression', 'Democracy'],
  ['USUAL', 'প্রচলিত', 'Customary, Normal', 'Unusual'],
  ['ABDUCT', 'অপহরণ করা', 'Kidnap, Seize', 'Release'],
  ['ARROGANT', 'অহংকারী', 'Haughty, Conceited', 'Humble'],
  ['ATROCITY', 'নৃশংসতা', 'Brutality, Cruelty', 'Kindness'],
  ['BLASPHEMOUS', 'ধর্মনিন্দামূলক', 'Sacrilegious, Irreverent', 'Reverent'],
  ['BOOMING', 'দ্রুত সমৃদ্ধিশীল', 'Prosperous, Flourishing', 'Declining'],
  ['BOOST', 'বাড়ানো/উৎসাহ দেওয়া', 'Increase, Enhance', 'Reduce'],
  ['COMPLY', 'মেনে চলা', 'Obey, Conform', 'Disobey'],
  ['CONJUGAL', 'দাম্পত্য', 'Marital, Wedded', '—'],
  ['CONSTRUCT', 'নির্মাণ করা', 'Build, Create', 'Destroy'],
  ['CONVICTION', 'দৃঢ় বিশ্বাস/দণ্ডাদেশ', 'Belief, Sentence', 'Doubt'],
  ['DRIZZLING', 'গুঁড়ি গুঁড়ি বৃষ্টি', 'Raining Lightly', 'Pouring'],
  ['ELIMINATE', 'বিলুপ্ত/বাদ দেওয়া', 'Remove, Eradicate', 'Retain'],
  ['EXHAUSTED', 'ক্লান্ত/নিঃশেষিত', 'Tired, Depleted', 'Refreshed'],
  ['FERTILE', 'উর্বর', 'Productive, Fecund', 'Barren'],
  ['FRAIL', 'দুর্বল/ভঙ্গুর', 'Weak, Delicate', 'Strong'],
  ['INCEPTION', 'সূচনা', 'Beginning, Commencement', 'Conclusion'],
  ['INCOMPETENT', 'অযোগ্য', 'Inept, Incapable', 'Competent'],
  ['LIVELY', 'প্রাণবন্ত', 'Vivacious, Animated', 'Dull'],
  ['NOTABLE', 'উল্লেখযোগ্য', 'Remarkable, Prominent', 'Insignificant'],

  // ==================== PAGE 6 (20 words) ====================
  ['POSTERITY', 'ভবিষ্যৎ প্রজন্ম', 'Descendants, Future Generations', 'Ancestors'],
  ['SANGUINE', 'আশাবাদী', 'Optimistic, Hopeful', 'Pessimistic'],
  ['SEVERE', 'তীব্র/কঠোর', 'Harsh, Intense', 'Mild'],
  ['STUPENDOUS', 'অসাধারণ বিশাল', 'Enormous, Colossal', 'Tiny'],
  ['SUBSISTENCE', 'জীবিকা/বেঁচে থাকার ন্যূনতম উপায়', 'Livelihood, Sustenance', 'Luxury'],
  ['TRANSIENT', 'ক্ষণস্থায়ী', 'Temporary, Fleeting', 'Permanent'],
  ['TUMULT', 'হট্টগোল/অশান্তি', 'Uproar, Commotion', 'Peace'],
  ['CARELESS', 'অসতর্ক', 'Negligent, Heedless', 'Careful'],
  ['ORDINARY', 'সাধারণ', 'Usual, Common', 'Extraordinary'],
  ['DEPRESSED', 'বিষণ্ণ', 'Sad, Dejected', 'Cheerful'],
  ['DISRESPECTFUL', 'অসম্মানজনক', 'Rude, Discourteous', 'Respectful'],
  ['HONEST', 'সৎ', 'Truthful, Sincere', 'Dishonest'],
  ['INDIFFERENT', 'উদাসীন', 'Apathetic, Unconcerned', 'Concerned'],
  ['SEPARATE', 'পৃথক', 'Distinct, Divide', 'Unite'],
  ['SOBER', 'সংযত/মাতাল নয়', 'Temperate, Serious', 'Drunk'],
  ['THOUGHTFUL', 'চিন্তাশীল', 'Considerate, Pensive', 'Thoughtless'],
  ['CASUAL', 'অনানুষ্ঠানিক/আকস্মিক', 'Informal, Accidental', 'Formal'],
  ['CERTAIN', 'নিশ্চিত', 'Sure, Definite', 'Uncertain'],
  ['COMMOTION', 'হট্টগোল', 'Tumult, Disturbance', 'Calm'],
  ['DISLIKE', 'অপছন্দ করা', 'Detest, Hate', 'Like'],

  // ==================== PAGE 7 (22 words) ====================
  ['GENTLE', 'নম্র/মৃদু', 'Mild, Kind', 'Harsh'],
  ['HOSTILE', 'শত্রুভাবাপন্ন', 'Inimical, Antagonistic', 'Friendly'],
  ['LAVISH', 'অমিতব্যয়ী/প্রচুর', 'Generous, Extravagant', 'Stingy'],
  ['OBESE', 'স্থূলকায়', 'Overweight, Corpulent', 'Slim'],
  ['RESPECT', 'সম্মান', 'Esteem, Regard', 'Disrespect'],
  ['RESPECTFUL', 'শ্রদ্ধাশীল', 'Courteous, Reverent', 'Disrespectful'],
  ['SIMILAR', 'সাদৃশ্যপূর্ণ', 'Alike, Analogous', 'Different'],
  ['SOUND', 'শব্দ/সুস্থ/যুক্তিসঙ্গত', 'Noise, Healthy, Valid', 'Unsound'],
  ['STABLE', 'স্থিতিশীল', 'Steady, Firm', 'Unstable'],
  ['STUPID', 'বোকা', 'Foolish, Dull', 'Intelligent'],
  ['SUFFICIENT', 'পর্যাপ্ত', 'Adequate, Enough', 'Insufficient'],
  ['ABILITY', 'ক্ষমতা', 'Capacity', 'Inability'],
  ['DANGEROUS', 'বিপজ্জনক', 'Hazardous, Risky', 'Safe'],
  ['DELICATE', 'কোমল/ভঙ্গুর', 'Fragile, Tender', 'Tough'],
  ['ECONOMIC', 'অর্থনৈতিক', 'Financial, Monetary', 'Uneconomic'],
  ['ECONOMICAL', 'মিতব্যয়ী', 'Thrifty, Frugal', 'Wasteful'],
  ['ELDERLY', 'বয়স্ক', 'Aged, Old', 'Young'],
  ['EPILOGUE', 'উপসংহার', 'Conclusion, Afterword', 'Prologue'],
  ['EXPENSIVE', 'দামি', 'Costly, Dear', 'Cheap'],
  ['FAMOUS', 'বিখ্যাত', 'Renowned, Noted', 'Unknown'],
  ['GENERATE', 'উৎপন্ন করা', 'Produce, Create', 'Destroy'],
  ['GENEROUS', 'উদার', 'Liberal, Charitable', 'Stingy'],

  // ==================== PAGE 8 (21 words) ====================
  ['INCREASE', 'বৃদ্ধি করা', 'Raise, Augment', 'Decrease'],
  ['INTELLIGENT', 'বুদ্ধিমান', 'Clever, Bright', 'Stupid'],
  ['LESSEN', 'কমানো', 'Reduce, Diminish', 'Increase'],
  ['MERGE', 'একীভূত করা', 'Combine, Amalgamate', 'Separate'],
  ['ORDERLY', 'সুশৃঙ্খল', 'Neat, Organized', 'Disorderly'],
  ['PATHETIC', 'করুণ/দুঃখজনক', 'Pitiful, Miserable', 'Admirable'],
  ['PLENTY', 'প্রচুরতা', 'Abundance, Ample Supply', 'Scarcity'],
  ['RECOLLECT', 'স্মরণ করা', 'Remember, Recall', 'Forget'],
  ['RELATED', 'সম্পর্কিত', 'Connected, Associated', 'Unrelated'],
  ['RESERVED', 'সংরক্ষিত/স্বল্পভাষী', 'Restrained, Reticent', 'Outgoing'],
  ['SENSIBLE', 'বুদ্ধিমান/যুক্তিসঙ্গত', 'Reasonable, Prudent', 'Foolish'],
  ['SPEND', 'ব্যয় করা', 'Expend, Use', 'Save'],
  ['SPIRITUAL', 'আধ্যাত্মিক', 'Religious, Divine', 'Material'],
  ['SPOKEN', 'মৌখিক/বলা', 'Oral, Verbal', 'Written'],
  ['STEAL', 'চুরি করা', 'Rob, Pilfer', 'Return'],
  ['STRANGE', 'অদ্ভুত', 'Odd, Unusual', 'Familiar'],
  ['STRONG', 'শক্তিশালী', 'Powerful, Sturdy', 'Weak'],
  ['STYLISH', 'রুচিশীল', 'Fashionable, Elegant', 'Unstylish'],
  ['SYMPATHETIC', 'সহানুভূতিশীল', 'Compassionate, Kind', 'Hostile'],
  ['TALKATIVE', 'বাকপটু', 'Loquacious, Chatty', 'Reticent'],
  ['TEMPORARY', 'সাময়িক', 'Transient, Brief', 'Permanent'],

  // ==================== PAGE 9 (21 words) ====================
  ['TEMPTING', 'লোভনীয়', 'Alluring, Attractive', 'Repulsive'],
  ['UNUSUAL', 'অস্বাভাবিক', 'Strange, Uncommon', 'Usual'],
  ['ABRUPT', 'আকস্মিক/রূঢ়', 'Sudden, Brusque', 'Gradual'],
  ['ABSTAIN', 'বিরত থাকা', 'Refrain, Desist', 'Indulge'],
  ['ABUSE', 'অপব্যবহার/নির্যাতন', 'Misuse, Maltreat', 'Respect'],
  ['ACCUSE', 'অভিযোগ করা', 'Charge, Blame', 'Acquit'],
  ['ADVERSITY', 'দুর্দশা', 'Hardship, Misfortune', 'Prosperity'],
  ['AMBASSADOR', 'রাষ্ট্রদূত', 'Envoy, Diplomat', '—'],
  ['ANGELIC', 'দেবদূতের মতো', 'Heavenly, Saintly', 'Devilish'],
  ['ANGER', 'রাগ', 'Fury, Wrath', 'Calm'],
  ['ANIMATED', 'প্রাণবন্ত', 'Lively, Spirited', 'Lifeless'],
  ['ANTAGONISTIC', 'বিরোধী', 'Hostile, Opposing', 'Friendly'],
  ['APATHETIC', 'উদাসীন', 'Indifferent, Unconcerned', 'Enthusiastic'],
  ['AROUSE', 'জাগ্রত/উদ্দীপ্ত করা', 'Awaken, Stimulate', 'Suppress'],
  ['ARTICULATE', 'স্পষ্টভাবে প্রকাশ করতে সক্ষম', 'Eloquent, Expressive', 'Inarticulate'],
  ['ASSAULT', 'আক্রমণ', 'Attack, Strike', 'Defence'],
  ['ATTRACTIVE', 'আকর্ষণীয়', 'Appealing, Alluring', 'Repulsive'],
  ['AWKWARD', 'বেমানান/অদক্ষ', 'Clumsy, Ungainly', 'Graceful'],
  ['BETTERMENT', 'উন্নতি', 'Improvement, Advancement', 'Decline'],
  ['BLOODY', 'রক্তাক্ত', 'Bloodstained, Violent', 'Peaceful'],
  ['BOISTEROUS', 'উচ্ছৃঙ্খল/হইচইপূর্ণ', 'Rowdy, Noisy', 'Quiet'],

  // ==================== PAGE 10 (22 words) ====================
  ['BRIGHT', 'উজ্জ্বল/বুদ্ধিমান', 'Brilliant, Clever', 'Dull'],
  ['CAPACITY', 'ক্ষমতা', 'Ability, Capability', 'Incapacity'],
  ['CEASE', 'বন্ধ করা', 'Stop, Halt', 'Continue'],
  ['CHANGING', 'পরিবর্তনশীল', 'Altering, Shifting', 'Constant'],
  ['CLOSELY', 'ঘনিষ্ঠভাবে', 'Nearly, Intimately', 'Loosely'],
  ['CLOSEST', 'নিকটতম', 'Nearest', 'Farthest'],
  ['COLLECTION', 'সংগ্রহ', 'Assemblage, Set', 'Dispersal'],
  ['COMFORT', 'আরাম', 'Ease, Solace', 'Discomfort'],
  ['COMMON', 'সাধারণ', 'Usual, Ordinary', 'Rare'],
  ['COMMUNICATIVE', 'যোগাযোগপ্রবণ', 'Expressive, Talkative', 'Reserved'],
  ['COMPLICATED', 'জটিল', 'Intricate, Complex', 'Simple'],
  ['COMPLICATION', 'জটিলতা', 'Difficulty, Problem', 'Simplification'],
  ['COMPOSURE', 'আত্মসংযম/স্থিরতা', 'Calmness, Poise', 'Agitation'],
  ['COMPREHENSION', 'বোধগম্যতা', 'Understanding, Grasp', 'Misunderstanding'],
  ['CONCEAL', 'লুকানো', 'Hide, Disguise', 'Reveal'],
  ['CONTINUATION', 'ধারাবাহিকতা', 'Extension, Persistence', 'Cessation'],
  ['CONTROLLED', 'নিয়ন্ত্রিত', 'Regulated, Restrained', 'Uncontrolled'],
  ['CONVENTION', 'রীতি/প্রথা', 'Custom, Tradition', 'Innovation'],
  ['COSTLY', 'ব্যয়বহুল', 'Expensive, Dear', 'Cheap'],
  ['CRUCIAL', 'গুরুত্বপূর্ণ', 'Vital, Essential', 'Trivial'],
  ['CRUEL', 'নিষ্ঠুর', 'Brutal, Harsh', 'Kind'],
  ['DARING', 'দুঃসাহসী', 'Bold, Audacious', 'Timid'],

  // ==================== PAGE 11 (20 words) ====================
  ['DECENT', 'শালীন/ভদ্র', 'Respectable, Proper', 'Indecent'],
  ['DEFAME', 'মানহানি করা', 'Slander, Vilify', 'Praise'],
  ['DELIBERATE', 'ইচ্ছাকৃত/ভেবেচিন্তে', 'Intentional, Purposeful', 'Accidental'],
  ['DENSITY', 'ঘনত্ব', 'Concentration, Compactness', 'Rarity'],
  ['DESTITUTE', 'নিঃস্ব', 'Impoverished, Penniless', 'Affluent'],
  ['DICTATORSHIP', 'স্বৈরতন্ত্র', 'Tyranny, Autocracy', 'Democracy'],
  ['DISCORDANT', 'বেসুরো/বিরোধপূর্ণ', 'Inharmonious, Conflicting', 'Harmonious'],
  ['DISGRACE', 'অসম্মান', 'Shame, Dishonor', 'Honor'],
  ['DISOBEDIENCE', 'অবাধ্যতা', 'Defiance, Insubordination', 'Obedience'],
  ['DISOBEY', 'অমান্য করা', 'Defy, Violate', 'Obey'],
  ['DISTURBANCE', 'অশান্তি', 'Commotion, Disruption', 'Peace'],
  ['DISTURBING', 'উদ্বেগজনক', 'Troubling, Unsettling', 'Reassuring'],
  ['DIVERSE', 'বৈচিত্র্যময়', 'Varied, Assorted', 'Uniform'],
  ['DIVERSIFIED', 'বৈচিত্র্যপূর্ণ', 'Varied, Mixed', 'Uniform'],
  ['DIVIDE', 'ভাগ করা', 'Separate, Split', 'Unite'],
  ['DIVINELY', 'ঈশ্বরীয়ভাবে', 'Heavenly', 'Worldly'],
  ['DIVORCE', 'বিবাহবিচ্ছেদ', 'Separation', 'Marriage'],
  ['DRAINED', 'নিঃশেষিত', 'Exhausted, Depleted', 'Replenished'],
  ['DREAMY', 'স্বপ্নময়', 'Visionary, Fanciful', 'Practical'],
  ['EERIE', 'ভৌতিক/ভীতিকর', 'Spooky, Uncanny', 'Ordinary'],

  // ==================== PAGE 12 (20 words) ====================
  ['ELASTIC', 'স্থিতিস্থাপক', 'Flexible, Resilient', 'Rigid'],
  ['ELUSIVE', 'ধরাছোঁয়ার বাইরে', 'Evasive, Slippery', 'Obvious'],
  ['ENDLESS', 'অন্তহীন', 'Infinite, Perpetual', 'Finite'],
  ['ENDURANCE', 'সহনশক্তি', 'Stamina, Persistence', 'Weakness'],
  ['ENERGETIC', 'উদ্যমী', 'Vigorous, Active', 'Lethargic'],
  ['ENTERTAINMENT', 'বিনোদন', 'Amusement, Recreation', 'Boredom'],
  ['ERECT', 'খাড়া/স্থাপন করা', 'Upright, Raise', 'Lower'],
  ['EXPLOIT', 'শোষণ/কৌশলে ব্যবহার', 'Utilize, Abuse', 'Protect'],
  ['EXPLOSIVE', 'বিস্ফোরক', 'Volatile, Detonating', 'Stable'],
  ['EXTINCT', 'বিলুপ্ত', 'Vanished, Obsolete', 'Existing'],
  ['EXTRAVAGANT', 'অপব্যয়ী', 'Lavish, Wasteful', 'Frugal'],
  ['FAILURE', 'ব্যর্থতা', 'Defeat, Unsuccess', 'Success'],
  ['FEARFUL', 'ভীত', 'Afraid, Frightened', 'Brave'],
  ['FLATTER', 'তোষামোদ করা', 'Praise, Compliment', 'Insult'],
  ['FORBIDDEN', 'নিষিদ্ধ', 'Banned, Prohibited', 'Allowed'],
  ['FORERUNNER', 'অগ্রদূত', 'Precursor, Predecessor', 'Successor'],
  ['FORGET', 'ভুলে যাওয়া', 'Overlook, Neglect', 'Remember'],
  ['FREEDOM', 'স্বাধীনতা', 'Liberty, Independence', 'Slavery'],
  ['FRIVOLOUS', 'তুচ্ছ', 'Trivial, Silly', 'Serious'],
  ['FRUSTRATED', 'হতাশ', 'Disappointed, Thwarted', 'Satisfied']
];

(function initFullVocabPack() {
  // Helper: pick 3 distinct, non-empty distractors that never collide with correct answer
  function pickDistractors(colIndex, correctVal, seedIdx) {
    const used = new Set([correctVal.toLowerCase()]);
    const result = [];
    const len = FULL_VOCAB_ROWS.length;
    const strides = [13, 29, 47, 7, 19, 37, 53, 1];
    let step = 0;
    for (let s = 0; s < strides.length && result.length < 3; s++) {
      let cursor = (seedIdx + strides[s]) % len;
      for (let tries = 0; tries < len && result.length < 3; tries++) {
        const candidate = FULL_VOCAB_ROWS[(cursor + tries * (step + 3)) % len][colIndex];
        if (candidate && candidate !== '—' && candidate !== '-') {
          const norm = candidate.toLowerCase();
          if (!used.has(norm)) {
            used.add(norm);
            result.push(candidate);
            break;
          }
        }
      }
      step++;
    }
    return result;
  }

  // Helper: format rows into aligned monospaced study table
  function formatVocabTable(rows) {
    const header =
      'WORD           | বাংলা অর্থ                 | SYNONYM                    | ANTONYM\n' +
      '---------------+---------------------------+----------------------------+------------------';
    const lines = rows.map(([w, bn, syn, ant]) =>
      `${w.padEnd(14)} | ${bn.padEnd(25)} | ${syn.padEnd(26)} | ${ant}`
    );
    return `${header}\n${lines.join('\n')}`;
  }

  // Detect already-existing Synonym and Antonym MCQs in PDF_SPECIAL_MCQS to prevent duplicates
  const existingSynWords = new Set();
  const existingAntWords = new Set();

  if (typeof PDF_SPECIAL_MCQS !== 'undefined' && Array.isArray(PDF_SPECIAL_MCQS)) {
    for (const m of PDF_SPECIAL_MCQS) {
      if (m.bookId !== 'vocab1500' || typeof m.q !== 'string') continue;
      const synMatch = m.q.match(/synonym of "([^"]+)"/i);
      if (synMatch) existingSynWords.add(synMatch[1].toUpperCase());
      const antMatch = m.q.match(/antonym of "([^"]+)"/i);
      if (antMatch) existingAntWords.add(antMatch[1].toUpperCase());
    }
  }

  const existingVocabSet = new Set(
    typeof VOCAB_PDF_ROWS !== 'undefined' && Array.isArray(VOCAB_PDF_ROWS)
      ? VOCAB_PDF_ROWS.map(r => r[0].toUpperCase())
      : []
  );

  // Deduplicate FULL_VOCAB_ROWS by word (keeping first occurrence if any)
  const seenWords = new Set();
  const uniqueRows = [];
  for (const row of FULL_VOCAB_ROWS) {
    const key = row[0].toUpperCase();
    if (!seenWords.has(key)) {
      seenWords.add(key);
      uniqueRows.push(row);
    }
  }

  // Generate BOTH Synonym and Antonym MCQs for every word missing them
  const generatedMcqs = [];
  uniqueRows.forEach((row, idx) => {
    const [word, bn, syn, ant] = row;
    const key = word.toUpperCase();

    if (syn && syn !== '—' && !existingSynWords.has(key)) {
      const dist = pickDistractors(2, syn, idx);
      const pos = idx % 4;
      const opts = [...dist];
      opts.splice(pos, 0, syn);
      generatedMcqs.push({
        id: `mcq-pdfsp-vocfull-s-${idx + 1}`,
        subject: 'English',
        topic: 'Vocabulary',
        exam: 'General',
        bookId: 'vocab1500',
        pdfCat: '1500+ Vocabulary',
        q: `[1500+ Vocab] What is the synonym of "${word}"?`,
        options: opts,
        ans: pos,
        exp: `${word} (${bn}) — Synonym: ${syn} | Antonym: ${ant}.`
      });
    }

    if (ant && ant !== '—' && ant !== '-' && !existingAntWords.has(key)) {
      const dist = pickDistractors(3, ant, idx + 5);
      const pos = (idx + 2) % 4;
      const opts = [...dist];
      opts.splice(pos, 0, ant);
      generatedMcqs.push({
        id: `mcq-pdfsp-vocfull-a-${idx + 1}`,
        subject: 'English',
        topic: 'Vocabulary',
        exam: 'General',
        bookId: 'vocab1500',
        pdfCat: '1500+ Vocabulary',
        q: `[1500+ Vocab] What is the antonym of "${word}"?`,
        options: opts,
        ans: pos,
        exp: `${word} (${bn}) — Antonym: ${ant} | Synonym: ${syn}.`
      });
    }
  });

  // Push generated MCQs into PDF_SPECIAL_MCQS and MCQ_BANK
  if (typeof PDF_SPECIAL_MCQS !== 'undefined' && Array.isArray(PDF_SPECIAL_MCQS)) {
    PDF_SPECIAL_MCQS.push(...generatedMcqs);
  }
  if (typeof MCQ_BANK !== 'undefined' && Array.isArray(MCQ_BANK)) {
    MCQ_BANK.push(...generatedMcqs);
  }

  // Append extra full word tables as new note(s) inside vocab1500 book
  const extraRows = uniqueRows.filter(r => !existingVocabSet.has(r[0].toUpperCase()));
  const mid = Math.ceil(extraRows.length / 2);
  const extraNotes = [
    {
      title: `📘 Part 3: Complete Remaining Vocabulary Table (1–${mid}) — All 12 Pages`,
      badge: `Extra ${mid} Words`,
      content: formatVocabTable(extraRows.slice(0, mid))
    },
    {
      title: `📘 Part 4: Complete Remaining Vocabulary Table (${mid + 1}–${extraRows.length}) — All 12 Pages`,
      badge: `Extra ${extraRows.length - mid} Words`,
      content: formatVocabTable(extraRows.slice(mid))
    }
  ];

  if (typeof PDF_BOOKS !== 'undefined' && Array.isArray(PDF_BOOKS)) {
    const vocabBook = PDF_BOOKS.find(b => b.id === 'vocab1500');
    if (vocabBook && Array.isArray(vocabBook.notes)) {
      const startIdx = vocabBook.notes.length;
      vocabBook.notes.push(...extraNotes);
      vocabBook.desc = `সকল ১২ পাতার সম্পূর্ণ ${uniqueRows.length}টি Word + বাংলা অর্থ + Synonym + Antonym টেবিল এবং ৪৯০+ ভোকাবুলারি প্র্যাকটিস MCQ ও ডাইনামিক টেস্ট।`;

      if (typeof PDF_SPECIAL_STUDY_NOTES !== 'undefined' && Array.isArray(PDF_SPECIAL_STUDY_NOTES)) {
        extraNotes.forEach((n, i) => {
          PDF_SPECIAL_STUDY_NOTES.push({
            id: `${vocabBook.id}-n-${startIdx + i}`,
            bookId: vocabBook.id,
            category: vocabBook.title,
            subject: vocabBook.subject,
            cseOnly: Boolean(vocabBook.cseOnly),
            icon: vocabBook.icon,
            badge: n.badge,
            title: n.title,
            summary: vocabBook.desc,
            content: n.content
          });
        });
      }
    }
  }
})();
