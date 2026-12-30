// ============================================================================
// MATH NOTES PDF FULL MCQ PACK — Pages 9–28 of "গণিত MCQ নোট.pdf"
// 115 Verified Solved Math MCQs pushed into PDF_SPECIAL_MCQS & MCQ_BANK
// ============================================================================

(function () {
  const MATH_PDF_MCQS = [
    // ==================== PAGES 9–13 ====================
    {
      id: 'mcq-pdfmath-1', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'কোন ভগ্নাংশটি ক্ষুদ্রতম?',
      options: ['৫/৬', '১২/১৫', '১১/১৪', '১৭/১১'], ans: 2,
      exp: '৫/৬ ≈ ০.৮৩৩, ১২/১৫ = ০.৮০, ১১/১৪ ≈ ০.৭৮৬, ১৭/১১ ≈ ১.৫৪৫। সুতরাং ক্ষুদ্রতম ভগ্নাংশ ১১/১৪।'
    },
    {
      id: 'mcq-pdfmath-2', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '০.৪৭̇ (আবৃত্ত দশমিক, ৭-এর ওপর পৌনঃপুনিক) কে সাধারণ ভগ্নাংশে পরিণত করলে কত হবে?',
      options: ['৪৭/৯০', '৪৩/৯০', '৪৩/৯৯', '৪৭/৯৯'], ans: 1,
      exp: 'আবৃত্ত দশমিক ০.৪৭̇ = (৪৭ - ৪)/৯০ = ৪৩/৯০।'
    },
    {
      id: 'mcq-pdfmath-3', subject: 'Math', topic: 'Logarithms', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'log₂ 8 = কত?',
      options: ['4', '3', '2', '1'], ans: 1,
      exp: 'log₂ 8 = log₂ (2³) = 3 × log₂ 2 = 3 × 1 = 3।'
    },
    {
      id: 'mcq-pdfmath-4', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'x³ + x²y এবং x²y + xy² এর ল.সা.গু কোনটি?',
      options: ['xy', 'x + y', 'xy(x + y)', 'x²y(x + y)'], ans: 3,
      exp: '১ম রাশি = x²(x + y), ২য় রাশি = xy(x + y)। সুতরাং ল.সা.গু = x²y(x + y)।'
    },
    {
      id: 'mcq-pdfmath-5', subject: 'Math', topic: 'Mensuration', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'একটি আয়তাকার ঘরের দৈর্ঘ্য প্রস্থ অপেক্ষা ৪ মিটার বেশি। ঘরটির পরিসীমা ৩২ মিটার হলে ঘরটির দৈর্ঘ্য কত?',
      options: ['৬ মিটার', '১০ মিটার', '১৮ মিটার', '১২ মিটার'], ans: 1,
      exp: 'ধরি প্রস্থ = x মিটার, দৈর্ঘ্য = x + ৪ মিটার। পরিসীমা ২(x + x + ৪) = ৩২ ⇒ ৪x + ৮ = ৩২ ⇒ x = ৬। সুতরাং দৈর্ঘ্য = ৬ + ৪ = ১০ মিটার।'
    },
    {
      id: 'mcq-pdfmath-6', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'x - 1/x = 7 হলে, x³ - (1/x)³ এর মান কত?',
      options: ['334', '154', '364', '512'], ans: 2,
      exp: 'x³ - (1/x)³ = (x - 1/x)³ + 3(x - 1/x) = 7³ + 3(7) = 343 + 21 = 364।'
    },
    {
      id: 'mcq-pdfmath-7', subject: 'Math', topic: 'Percentage', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'কোন সংখ্যার ৬০% থেকে ৬০ বিয়োগ করলে ফলাফল হবে ৬০। তবে সংখ্যাটি কত?',
      options: ['২৫০', '১০০', '২০০', '৩০০'], ans: 2,
      exp: 'ধরি সংখ্যাটি x। প্রশ্নমতে, x এর ৬০% - ৬০ = ৬০ ⇒ (৬০/১০০)x = ১২০ ⇒ x = (১২০ × ১০০)/৬০ = ২০০।'
    },
    {
      id: 'mcq-pdfmath-8', subject: 'Math', topic: 'Logarithms', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'log₂ (1/32) এর মান কত?',
      options: ['1/25', '-5', '1/5', '-1/5'], ans: 1,
      exp: 'log₂ (1/32) = log₂ (2⁻⁵) = -5 × log₂ 2 = -5।'
    },
    {
      id: 'mcq-pdfmath-9', subject: 'Math', topic: 'Mensuration', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'একটি রম্বসের কর্ণদ্বয় যথাক্রমে ৪ সে.মি. এবং ৬ সে.মি. হলে, রম্বসের ক্ষেত্রফল কত বর্গ সে.মি.?',
      options: ['৬', '৮', '১২', '২৪'], ans: 2,
      exp: 'রম্বসের ক্ষেত্রফল = (১/২) × কর্ণদ্বয়ের গুণফল = (১/২) × ৪ × ৬ = ১২ বর্গ সে.মি.।'
    },
    {
      id: 'mcq-pdfmath-10', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '(4x² - 16) এবং (6x² + 24x + 24) এর গ.সা.গু কত?',
      options: ['x + 2', 'x + 4', 'x - 2', '2(x + 2)'], ans: 3,
      exp: '১ম রাশি = 4(x + 2)(x - 2), ২য় রাশি = 6(x + 2)²। সুতরাং গ.সা.গু = 2(x + 2)।'
    },
    {
      id: 'mcq-pdfmath-11', subject: 'Math', topic: 'Geometry', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '(x - 4)² + (y + 3)² = 100 বৃত্তের কেন্দ্রের স্থানাঙ্ক কত?',
      options: ['(0, 0)', '(4, -3)', '(-4, 3)', '(10, 10)'], ans: 1,
      exp: '(x - h)² + (y - k)² = r² বৃত্তের কেন্দ্র (h, k)। এখানে (x - 4)² + {y - (-3)}² = 10² হওয়ায় কেন্দ্র (4, -3)।'
    },
    {
      id: 'mcq-pdfmath-12', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'দুইটি সংখ্যার যোগফল ৪৮ এবং তাদের গুণফল ৪৩২। তবে বড় সংখ্যাটি কত?',
      options: ['৩৬', '৩৭', '৩৮', '৪০'], ans: 0,
      exp: '(a - b)² = (a + b)² - 4ab = ৪৮² - ৪(৪৩২) = ২৩০৪ - ১৭২৮ = ৫৭৬ ⇒ a - b = ২৪। a + b = ৪৮ ও a - b = ২৪ যোগ করে ২a = ৭২ ⇒ বড় সংখ্যাটি ৩৬।'
    },
    {
      id: 'mcq-pdfmath-13', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '0, 1, 2 এবং 3 দ্বারা গঠিত চার অঙ্কের বৃহত্তম এবং ক্ষুদ্রতম সংখ্যার বিয়োগফল কত?',
      options: ['3147', '2287', '2987', '2187'], ans: 3,
      exp: 'বৃহত্তম সংখ্যা = ৩২১০ এবং ক্ষুদ্রতম সংখ্যা = ১০২৩। বিয়োগফল = ৩২১০ - ১০২৩ = ২১৮৭।'
    },
    {
      id: 'mcq-pdfmath-14', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'নিচের ভগ্নাংশগুলোর মধ্যে কোনটি সবচেয়ে ছোট?',
      options: ['২/১১', '৩/১১', '২/১৩', '৪/১৩'], ans: 2,
      exp: '২/১১ ≈ ০.১৮২, ৩/১১ ≈ ০.২৭৩, ২/১৩ ≈ ০.১৫৪, ৪/১৩ ≈ ০.৩০৮। সুতরাং ২/১৩ সবচেয়ে ছোট।'
    },
    {
      id: 'mcq-pdfmath-15', subject: 'Math', topic: 'Series (AP)', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '1² + 2² + 3² + ...... + x² = কত?',
      options: ['x(x+1)(x+1)/12', 'x(x+1)(2x+1)/6', 'x(x+1)(x+1)/10', 'x(x-1)(2x-1)/6'], ans: 1,
      exp: 'প্রথম x সংখ্যক স্বাভাবিক সংখ্যার বর্গের সমষ্টির সূত্র = x(x+1)(2x+1)/6।'
    },
    {
      id: 'mcq-pdfmath-16', subject: 'Math', topic: 'Series (AP)', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '1 থেকে শুরু করে x পর্যন্ত স্বাভাবিক সংখ্যার যোগফল কত?',
      options: ['x(x+1)(2x+1)/6', 'x(x+1)/2', 'x(x+1)/6', '{x(x+1)/2}²'], ans: 1,
      exp: '১ থেকে x পর্যন্ত ক্রমিক স্বাভাবিক সংখ্যার যোগফল = x(x+1)/2।'
    },
    {
      id: 'mcq-pdfmath-17', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'যদি দুটি সংখ্যার সমষ্টি ২০ এবং তাদের গুণফল ৯৬ হয়, তবে সংখ্যা দুটির ব্যস্তানুপাতিক সংখ্যার যোগফল কত?',
      options: ['১/৮', '১/৬', '৩/৮', '৫/২৪'], ans: 3,
      exp: 'সংখ্যা দুটি x ও y হলে, 1/x + 1/y = (x + y)/xy = ২০/৯৬ = ৫/২৪।'
    },
    {
      id: 'mcq-pdfmath-18', subject: 'Math', topic: 'Ratio & Proportion', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '৩, ৯ ও ৪ এর চতুর্থ সমানুপাতিক কত?',
      options: ['৪', '১৪', '১৬', '১২'], ans: 3,
      exp: '৩ : ৯ = ৪ : x ⇒ ৩/৯ = ৪/x ⇒ x = (৯ × ৪)/৩ = ১২।'
    },
    {
      id: 'mcq-pdfmath-19', subject: 'Math', topic: 'Geometry', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'একটি মিনারের পাদদেশ হতে ২০ মিটার দূরের একটি স্থান হতে মিনারটির শীর্ষবিন্দুর উন্নতি কোণ ৩০° হলে মিনারটির উচ্চতা কত?',
      options: ['20√3 মিটার', '20/√3 মিটার', '20 মিটার', '10√3 মিটার'], ans: 1,
      exp: 'tan 30° = উচ্চতা/ভূমি = h/20 ⇒ 1/√3 = h/20 ⇒ h = 20/√3 মিটার।'
    },
    {
      id: 'mcq-pdfmath-20', subject: 'Math', topic: 'Geometry', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'বৃত্তের কেন্দ্র ছেদকারী জ্যাকে কী বলা হয়?',
      options: ['ব্যাস', 'ব্যাসার্ধ', 'বৃত্তচাপ', 'পরিধি'], ans: 0,
      exp: 'বৃত্তের কেন্দ্র দিয়ে গমনকারী জ্যাকে ব্যাস বলে। এটিই বৃত্তের বৃহত্তম জ্যা।'
    },
    {
      id: 'mcq-pdfmath-21', subject: 'Math', topic: 'Geometry', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'দুটি সন্নিহিত কোণের সমষ্টি দুই সমকোণ হলে, একটিকে অপরটির কী বলে?',
      options: ['সন্নিহিত কোণ', 'সরলকোণ', 'পূরক কোণ', 'সম্পূরক কোণ'], ans: 3,
      exp: 'দুটি কোণের সমষ্টি ১৮০° (দুই সমকোণ) হলে একটিকে অপরটির সম্পূরক কোণ বলে।'
    },
    {
      id: 'mcq-pdfmath-22', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'a + b = 7 এবং a² + b² = 25 হলে, ab এর মান কত?',
      options: ['12', '10', '6', 'কোনটিই নয়'], ans: 0,
      exp: 'a² + b² = (a + b)² - 2ab ⇒ 25 = 49 - 2ab ⇒ 2ab = 24 ⇒ ab = 12।'
    },
    {
      id: 'mcq-pdfmath-23', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'a - 1/a = 3 হলে, a³ - 1/a³ এর মান কত?',
      options: ['9', '18', '27', '36'], ans: 3,
      exp: 'a³ - 1/a³ = (a - 1/a)³ + 3(a - 1/a) = 3³ + 3(3) = 27 + 9 = 36।'
    },
    {
      id: 'mcq-pdfmath-24', subject: 'Math', topic: 'Geometry', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'নিম্নের কোনটি বৃত্তের সমীকরণ?',
      options: ['ax² + bx + c = 0', 'y² = ax', 'x² + y² = 16', 'y² = 2x + 7'], ans: 2,
      exp: 'মূলবিন্দু (0, 0) কেন্দ্র ও r ব্যাসার্ধবিশিষ্ট বৃত্তের সমীকরণ x² + y² = r²। এখানে x² + y² = 4² একটি বৃত্ত।'
    },
    {
      id: 'mcq-pdfmath-25', subject: 'Math', topic: 'Mensuration', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'একটি আয়তক্ষেত্রের দৈর্ঘ্য প্রস্থের দ্বিগুণ। আয়তক্ষেত্রটির ক্ষেত্রফল ১২৫০ বর্গমিটার হলে এর দৈর্ঘ্য কত?',
      options: ['৩০ মিটার', '৪০ মিটার', '৫০ মিটার', '৬০ মিটার'], ans: 2,
      exp: 'ধরি প্রস্থ x ও দৈর্ঘ্য ২x। ক্ষেত্রফল ২x² = ১২৫০ ⇒ x² = ৬২৫ ⇒ x = ২৫। সুতরাং দৈর্ঘ্য = ২ × ২৫ = ৫০ মিটার।'
    },
    {
      id: 'mcq-pdfmath-26', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'একটি সংখ্যা ৩০১ হতে যত বড় ৩৮১ হতে তত ছোট। সংখ্যাটি কত?',
      options: ['৩৪০', '৩৪১', '৩৪২', '৩৪৪'], ans: 1,
      exp: 'সংখ্যাটি = (৩০১ + ৩৮১)/২ = ৬৮২/২ = ৩৪১।'
    },
    {
      id: 'mcq-pdfmath-27', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'নিচের কোনটি ক্ষুদ্রতম সংখ্যা?',
      options: ['০.৩', '√০.৩', '১/৩', '২/৫'], ans: 0,
      exp: '√০.৩ ≈ ০.৫৪৮, ১/৩ ≈ ০.৩৩৩, ২/৫ = ০.৪০। সুতরাং ক্ষুদ্রতম সংখ্যা ০.৩।'
    },
    {
      id: 'mcq-pdfmath-28', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'নিচের কোনটি মৌলিক সংখ্যা?',
      options: ['৯১', '৮৭', '৬৩', '৫৯'], ans: 3,
      exp: '৯১ = ৭×১৩, ৮৭ = ৩×২৯, ৬৩ = ৭×৯; কিন্তু ৫৯ শুধুমাত্র ১ ও ৫৯ দ্বারা বিভাজ্য। তাই ৫৯ মৌলিক সংখ্যা।'
    },
    {
      id: 'mcq-pdfmath-29', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'কোন লঘিষ্ঠ সংখ্যার সাথে ২ যোগ করলে যোগফল ১২, ১৮ এবং ২৪ দ্বারা বিভাজ্য হবে?',
      options: ['৮৯', '৭০', '১৭০', '১৪২'], ans: 1,
      exp: '১২, ১৮ ও ২৪ এর ল.সা.গু = ৭২। নির্ণেয় লঘিষ্ঠ সংখ্যা = ৭২ - ২ = ৭০।'
    },
    {
      id: 'mcq-pdfmath-30', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '১.১, ০.০১ ও ০.০০১১ এর সমষ্টি কত?',
      options: ['০.০১১১১', '১.১১১১', '১১.১১০১', '১.১০১১১'], ans: 1,
      exp: '১.১ + ০.০১ + ০.০০১১ = ১.১১১১।'
    },

    // ==================== PAGES 14–18 ====================
    {
      id: 'mcq-pdfmath-31', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '১.১৬ এর সাধারণ ভগ্নাংশ কোনটি?',
      options: ['১ (১/৬)', '১ (৮/৪৫)', '১ (১৬/৯৯)', '১ (৪/২৫)'], ans: 3,
      exp: '১.১৬ = ১১৬/১০০ = ২৯/২৫ = ১ (৪/২৫)।'
    },
    {
      id: 'mcq-pdfmath-32', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'পরপর তিনটি সংখ্যার গুণফল ১২০ হলে তাদের যোগফল কত হবে?',
      options: ['৯', '১২', '১৪', '১৫'], ans: 3,
      exp: '৪ × ৫ × ৬ = ১২০। সুতরাং সংখ্যা তিনটি ৪, ৫ ও ৬ এবং এদের যোগফল = ৪ + ৫ + ৬ = ১৫।'
    },
    {
      id: 'mcq-pdfmath-33', subject: 'Math', topic: 'Percentage', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'দুইটি ক্রমিক ছাড় ২০% এবং ১৫% এককালীন কত ছাড়ের সমান?',
      options: ['৩০%', '৩২%', '৩৪%', '৩৫%'], ans: 1,
      exp: 'সূত্র: a + b + (ab/100) = -২০ - ১৫ + (২০×১৫)/১০০ = -৩৫ + ৩ = -৩২। অর্থাৎ এককালীন ৩২% ছাড়ের সমান।'
    },
    {
      id: 'mcq-pdfmath-34', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '৩০ কে ১/২ দিয়ে ভাগ করে ১০ যোগ করলে কত হবে?',
      options: ['২৫', '৪৫', '৫৫', '৭০'], ans: 3,
      exp: '{৩০ ÷ (১/২)} + ১০ = (৩০ × ২) + ১০ = ৬০ + ১০ = ৭০।'
    },
    {
      id: 'mcq-pdfmath-35', subject: 'Math', topic: 'Series (AP)', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '1² + 2² + 3² + ...... + 50² = কত?',
      options: ['৩৫৭২৫', '৪২৯২৫', '৪৫৫০০', '৪৭২২৫'], ans: 1,
      exp: 'সমষ্টি = n(n+1)(2n+1)/6 = (৫০ × ৫১ × ১০১)/৬ = ২৫ × ১৭ × ১০১ = ৪২৯২৫।'
    },
    {
      id: 'mcq-pdfmath-36', subject: 'Math', topic: 'Profit & Loss', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '৪ টাকায় ৫টি করে কিনে ৫ টাকায় ৪টি করে বিক্রয় করলে শতকরা কত লাভ হবে?',
      options: ['৪৫%', '৪৮.৫০%', '৫২.৭৫%', '৫৬.২৫%'], ans: 3,
      exp: '১টির ক্রয়মূল্য ৪/৫ = ০.৮০ টাকা এবং বিক্রয়মূল্য ৫/৪ = ১.২৫ টাকা। লাভ = ০.৪৫ টাকা ⇒ শতকরা লাভ = (০.৪৫/০.৮০) × ১০০% = ৫৬.২৫%।'
    },
    {
      id: 'mcq-pdfmath-37', subject: 'Math', topic: 'Time & Work', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'যদি একটি কাজ ৯ জন লোক ১২ দিনে করতে পারে, অতিরিক্ত ৩ জন লোক নিয়োগ করলে কাজটি কতদিনে শেষ হবে?',
      options: ['৭ দিন', '৯ দিন', '১০ দিন', '১২ দিন'], ans: 1,
      exp: 'মোট লোক = ৯ + ৩ = ১২ জন। কাজটি শেষ হতে সময় লাগবে = (৯ × ১২)/১২ = ৯ দিন।'
    },
    {
      id: 'mcq-pdfmath-38', subject: 'Math', topic: 'Average', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'পিতা, মাতা ও পুত্রের বয়সের গড় ৩৭ বছর। আবার পিতা ও পুত্রের বয়সের গড় ৩৫ বছর। মাতার বয়স কত?',
      options: ['৩৮ বছর', '৪১ বছর', '৪৫ বছর', '৪৮ বছর'], ans: 1,
      exp: 'তিনজনের মোট বয়স = ৩৭ × ৩ = ১১১ বছর। পিতা ও পুত্রের মোট বয়স = ৩৫ × ২ = ৭০ বছর। মাতার বয়স = ১১১ - ৭০ = ৪১ বছর।'
    },
    {
      id: 'mcq-pdfmath-39', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'যদি (x - y)² = 14 এবং xy = 2 হয়, তবে x² + y² = কত?',
      options: ['12', '14', '16', '18'], ans: 3,
      exp: 'x² + y² = (x - y)² + 2xy = 14 + 2(2) = 14 + 4 = 18।'
    },
    {
      id: 'mcq-pdfmath-40', subject: 'Math', topic: 'Mensuration', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'বৃত্তের ব্যাস তিনগুণ বৃদ্ধি পেলে ক্ষেত্রফল কতগুণ বৃদ্ধি পাবে?',
      options: ['৪ গুণ', '৯ গুণ', '১২ গুণ', '১৬ গুণ'], ans: 1,
      exp: 'বৃত্তের ক্ষেত্রফল = πr²। ব্যাস বা ব্যাসার্ধ n গুণ বৃদ্ধি পেলে ক্ষেত্রফল n² গুণ বৃদ্ধি পায়। এখানে ৩² = ৯ গুণ।'
    },
    {
      id: 'mcq-pdfmath-41', subject: 'Math', topic: 'Geometry', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'একটি সমদ্বিবাহু সমকোণী ত্রিভুজের অতিভুজের দৈর্ঘ্য ১২ সে.মি. হলে, ত্রিভুজটির ক্ষেত্রফল কত বর্গ সে.মি.?',
      options: ['৩৬', '৪৮', '৫৬', '৭২'], ans: 0,
      exp: 'সমান বাহু x হলে, x² + x² = ১২² ⇒ ২x² = ১৪৪ ⇒ x² = ৭২। ক্ষেত্রফল = (১/২) × x² = (১/২) × ৭২ = ৩৬ বর্গ সে.মি.।'
    },
    {
      id: 'mcq-pdfmath-42', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '৬০ থেকে ৮০ এর মধ্যবর্তী বৃহত্তম ও ক্ষুদ্রতম মৌলিক সংখ্যার অন্তর কত?',
      options: ['৮', '১২', '১৮', '১৪০'], ans: 2,
      exp: '৬০ থেকে ৮০-এর মধ্যে ক্ষুদ্রতম মৌলিক সংখ্যা ৬১ এবং বৃহত্তম মৌলিক সংখ্যা ৭৯। অন্তর = ৭৯ - ৬১ = ১৮।'
    },
    {
      id: 'mcq-pdfmath-43', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'x² - y² + 2y - 1 এর একটি উৎপাদক কোনটি?',
      options: ['x + y + 1', 'x + y', 'x + y - 1', 'x - y - 1'], ans: 2,
      exp: 'x² - y² + 2y - 1 = x² - (y - 1)² = (x + y - 1)(x - y + 1)। সুতরাং একটি উৎপাদক x + y - 1।'
    },
    {
      id: 'mcq-pdfmath-44', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'x² - 8x - 8y + 16 + y² এর সঙ্গে কত যোগ করলে যোগফল একটি পূর্ণবর্গ হবে?',
      options: ['-2xy', '8xy', '6xy', '2xy'], ans: 3,
      exp: '(x + y - 4)² = x² + y² + 16 + 2xy - 8x - 8y। প্রদত্ত রাশিতে 2xy কম আছে, তাই 2xy যোগ করলে পূর্ণবর্গ হবে।'
    },
    {
      id: 'mcq-pdfmath-45', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'x + y = 8 এবং x - y = 6 হলে, x² + y² এর মান কত?',
      options: ['40', '60', '50', '80'], ans: 2,
      exp: '2(x² + y²) = (x + y)² + (x - y)² = 8² + 6² = 64 + 36 = 100 ⇒ x² + y² = 50।'
    },
    {
      id: 'mcq-pdfmath-46', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'a + 1/a = √3 হলে, a² + 1/a² এর মান কত?',
      options: ['6', '4', '2', '1'], ans: 3,
      exp: 'a² + 1/a² = (a + 1/a)² - 2 = (√3)² - 2 = 3 - 2 = 1।'
    },
    {
      id: 'mcq-pdfmath-47', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '৭২ সংখ্যাটির মোট ভাজক (গুণনীয়ক) কয়টি আছে?',
      options: ['৯টি', '১০টি', '১১টি', '১২টি'], ans: 3,
      exp: '৭২ = ২³ × ৩²। মোট ভাজক সংখ্যা = (৩ + ১) × (২ + ১) = ৪ × ৩ = ১২টি।'
    },
    {
      id: 'mcq-pdfmath-48', subject: 'Math', topic: 'Time & Work', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'ক এবং খ একত্রে একটি কাজ ১২ দিনে করতে পারে। ক একা কাজটি ২০ দিনে পারে, খ একা কাজটি কত দিনে পারবে?',
      options: ['২৫ দিনে', '৩০ দিনে', '৩৫ দিনে', '৪০ দিনে'], ans: 1,
      exp: 'খ ১ দিনে করে = (১/১২) - (১/২০) = (৫ - ৩)/৬০ = ২/৬০ = ১/৩০ অংশ। সুতরাং খ একা কাজটি ৩০ দিনে পারবে।'
    },
    {
      id: 'mcq-pdfmath-49', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '(√3 · √5)⁴ এর মান কত?',
      options: ['30', '60', '225', '15'], ans: 2,
      exp: '(√3 · √5)⁴ = (√15)⁴ = (15^(1/2))⁴ = 15² = 225।'
    },
    {
      id: 'mcq-pdfmath-50', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'যদি p একটি মৌলিক সংখ্যা হয়, তবে √p কী ধরনের সংখ্যা?',
      options: ['একটি স্বাভাবিক সংখ্যা', 'একটি পূর্ণ সংখ্যা', 'একটি মূলদ সংখ্যা', 'একটি অমূলদ সংখ্যা'], ans: 3,
      exp: 'কোনো মৌলিক সংখ্যাই পূর্ণবর্গ নয়, তাই তার বর্গমূল √p সর্বদা একটি অমূলদ সংখ্যা।'
    },
    {
      id: 'mcq-pdfmath-51', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'কোন সংখ্যার ১/২ অংশের সাথে ৬ যোগ করলে যোগফল সংখ্যাটির ২/৩ অংশ হবে। সংখ্যাটি কত?',
      options: ['৫৩', '৬৩', '৩৬', '৩৫'], ans: 2,
      exp: 'ধরি সংখ্যাটি x। (x/2) + 6 = 2x/3 ⇒ (2x/3) - (x/2) = 6 ⇒ x/6 = 6 ⇒ x = ৩৬।'
    },
    {
      id: 'mcq-pdfmath-52', subject: 'Math', topic: 'Speed & Distance', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'লঞ্চ ও স্রোতের গতিবেগ যথাক্রমে ১৮ কি.মি. ও ৬ কি.মি.। নদীপথে ৪৮ কি.মি. অতিক্রম করে পুনরায় ফিরে আসতে মোট কত সময় লাগবে?',
      options: ['১০ ঘণ্টা', '৫ ঘণ্টা', '৬ ঘণ্টা', '৮ ঘণ্টা'], ans: 2,
      exp: 'অনুকূলে বেগ = ১৮ + ৬ = ২৪ কি.মি./ঘণ্টা (সময় ৪৮/২৪ = ২ ঘণ্টা)। প্রতিকূলে বেগ = ১৮ - ৬ = ১২ কি.মি./ঘণ্টা (সময় ৪৮/১২ = ৪ ঘণ্টা)। মোট সময় = ২ + ৪ = ৬ ঘণ্টা।'
    },
    {
      id: 'mcq-pdfmath-53', subject: 'Math', topic: 'Time & Work', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '১২ জন শ্রমিক ৩ দিনে ৭২০ টাকা আয় করে। তবে ৯ জন শ্রমিক সমপরিমাণ টাকা আয় করবে কত দিনে?',
      options: ['৫ দিনে', '৪ দিনে', '৬ দিনে', '৩ দিনে'], ans: 1,
      exp: '১২ জন আয় করে ৩ দিনে ⇒ ১ জন করে (৩ × ১২) দিনে ⇒ ৯ জন করবে (৩ × ১২)/৯ = ৪ দিনে।'
    },
    {
      id: 'mcq-pdfmath-54', subject: 'Math', topic: 'Profit & Loss', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'টাকায় ৩টি করে কিনে টাকায় ২টি করে বিক্রি করলে শতকরা কত লাভ হবে?',
      options: ['৫০%', '৩০%', '৩৩%', '৩১%'], ans: 0,
      exp: '১টির ক্রয়মূল্য ১/৩ টাকা ও বিক্রয়মূল্য ১/২ টাকা। লাভ = (১/২ - ১/৩) = ১/৬ টাকা। শতকরা লাভ = {(১/৬)/(১/৩)} × ১০০% = ৫০%।'
    },
    {
      id: 'mcq-pdfmath-55', subject: 'Math', topic: 'Ratio & Proportion', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'একটি জারে দুধ ও পানির অনুপাত ৫ : ১। দুধের পরিমাণ যদি পানি অপেক্ষা ৮ লিটার বেশি হয়, তবে পানির পরিমাণ কত?',
      options: ['২ লিটার', '৪ লিটার', '৬ লিটার', '১০ লিটার'], ans: 0,
      exp: 'অনুপাতের পার্থক্য = ৫ - ১ = ৪ ভাগ = ৮ লিটার ⇒ ১ ভাগ (পানি) = ৮/৪ = ২ লিটার।'
    },
    {
      id: 'mcq-pdfmath-56', subject: 'Math', topic: 'Average', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'পিতা ও মাতার বয়সের গড় ৪৫ বছর। আবার পিতা, মাতা ও এক পুত্রের বয়সের গড় ৩৬ বছর। পুত্রের বয়স কত?',
      options: ['৯ বছর', '১৪ বছর', '১৫ বছর', '১৮ বছর'], ans: 3,
      exp: 'পিতা ও মাতার মোট বয়স = ৪৫ × ২ = ৯০ বছর। তিনজনের মোট বয়স = ৩৬ × ৩ = ১০৮ বছর। পুত্রের বয়স = ১০৮ - ৯০ = ১৮ বছর।'
    },
    {
      id: 'mcq-pdfmath-57', subject: 'Math', topic: 'Geometry', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'বৃত্তের পরিধি ও ব্যাসের অনুপাত কত?',
      options: ['৩', '২২/৭', '২৫/৯', '৫'], ans: 1,
      exp: 'বৃত্তের পরিধি ও ব্যাসের অনুপাত একটি ধ্রুবক π, যার আসন্ন মান ২২/৭।'
    },
    {
      id: 'mcq-pdfmath-58', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '√2 সংখ্যাটি কী ধরনের সংখ্যা?',
      options: ['একটি স্বাভাবিক সংখ্যা', 'একটি পূর্ণ সংখ্যা', 'একটি মূলদ সংখ্যা', 'একটি অমূলদ সংখ্যা'], ans: 3,
      exp: 'পূর্ণবর্গ নয় এমন স্বাভাবিক সংখ্যার বর্গমূল অমূলদ সংখ্যা। তাই √2 একটি অমূলদ সংখ্যা।'
    },
    {
      id: 'mcq-pdfmath-59', subject: 'Math', topic: 'Mensuration', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '১ মিটার কত ইঞ্চির সমান?',
      options: ['৩৯.৪৭ ইঞ্চি', '৩৭.৩৯ ইঞ্চি', '৩৯.৩৭ ইঞ্চি', '৩৭.৪৯ ইঞ্চি'], ans: 2,
      exp: 'পরিমাপের আদর্শ একক অনুযায়ী ১ মিটার = ৩৯.৩৭ ইঞ্চি।'
    },
    {
      id: 'mcq-pdfmath-60', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'x + 1/x = √3 হলে, x³ + 1/x³ এর মান কত?',
      options: ['2', '8', '0', '6'], ans: 2,
      exp: 'x³ + 1/x³ = (x + 1/x)³ - 3(x + 1/x) = (√3)³ - 3√3 = 3√3 - 3√3 = 0।'
    },

    // ==================== PAGES 19–23 ====================
    {
      id: 'mcq-pdfmath-61', subject: 'Math', topic: 'Time & Work', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '৩ দিনে একটি কাজের ১/২৭ অংশ শেষ হলে ঐ কাজের ৩ গুণ কাজ করতে কত দিন লাগবে?',
      options: ['৮১ দিন', '৯ দিন', '২৪৩ দিন', '২৭ দিন'], ans: 2,
      exp: '১/২৭ অংশ কাজ হয় ৩ দিনে ⇒ সম্পূর্ণ কাজ হয় ৩ × ২৭ = ৮১ দিনে। সুতরাং ৩ গুণ কাজ করতে লাগবে ৮১ × ৩ = ২৪৩ দিন।'
    },
    {
      id: 'mcq-pdfmath-62', subject: 'Math', topic: 'Geometry', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'একটি ৪৮ মিটার লম্বা খুঁটি ভেঙে গিয়ে সম্পূর্ণ বিচ্ছিন্ন না হয়ে ভূমির সাথে ৩০° কোণ উৎপন্ন করে। খুঁটিটি কত উঁচুতে ভেঙেছিল?',
      options: ['১৪ মিটার', '১৬ মিটার', '১৮ মিটার', '২০ মিটার'], ans: 1,
      exp: 'ধরি h মিটার উঁচুতে ভেঙেছিল, ভাঙা অংশ = (৪৮ - h) মিটার। sin 30° = h/(৪৮ - h) ⇒ ১/২ = h/(৪৮ - h) ⇒ ৩h = ৪৮ ⇒ h = ১৬ মিটার।'
    },
    {
      id: 'mcq-pdfmath-63', subject: 'Math', topic: 'Mensuration', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'একটি আয়তাকার ঘরের দৈর্ঘ্য বিস্তারের দ্বিগুণ। এর ক্ষেত্রফল ৫১২ বর্গমিটার হলে, পরিসীমা কত?',
      options: ['৯৮ মিটার', '৯৬ মিটার', '৯৪ মিটার', '৯২ মিটার'], ans: 1,
      exp: 'ধরি বিস্তার x ও দৈর্ঘ্য ২x। ক্ষেত্রফল ২x² = ৫১২ ⇒ x² = ২৫৬ ⇒ x = ১৬, দৈর্ঘ্য = ৩২। পরিসীমা = ২(১৬ + ৩২) = ৯৬ মিটার।'
    },
    {
      id: 'mcq-pdfmath-64', subject: 'Math', topic: 'Geometry', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'y = 3x + 2, y = -3x + 2 এবং y = -2 দ্বারা গঠিত জ্যামিতিক চিত্র কোনটি?',
      options: ['একটি সমকোণী ত্রিভুজ', 'একটি সমবাহু ত্রিভুজ', 'একটি সমদ্বিবাহু ত্রিভুজ', 'একটি বিষমবাহু ত্রিভুজ'], ans: 2,
      exp: 'সরলরেখা তিনটির ছেদবিন্দু (0, 2), (-4/3, -2) ও (4/3, -2)। শীর্ষবিন্দু থেকে অপর দুই বিন্দুর দূরত্ব সমান (4√10/3) কিন্তু ভূমি 8/3 ভিন্ন। তাই এটি সমদ্বিবাহু ত্রিভুজ।'
    },
    {
      id: 'mcq-pdfmath-65', subject: 'Math', topic: 'Simple Interest', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '৬% হারে নয় মাসে ১০,০০০ টাকার উপর সরল সুদ কত হবে?',
      options: ['৫০০ টাকা', '৬০০ টাকা', '৪৫০ টাকা', '৬৫০ টাকা'], ans: 2,
      exp: 'সুদ = (আসল × হার × মাস)/(১০০ × ১২) = (১০০০০ × ৬ × ৯)/(১০০ × ১২) = ৪৫০ টাকা।'
    },
    {
      id: 'mcq-pdfmath-66', subject: 'Math', topic: 'Series (AP)', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '1 + 2 + 3 + 4 + ...... + 99 = কত?',
      options: ['4650', '4750', '4850', '4950'], ans: 3,
      exp: 'সমষ্টি = n(n+1)/2 = (৯৯ × ১০০)/২ = ৪৯৫০।'
    },
    {
      id: 'mcq-pdfmath-67', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'x + y = 6 এবং xy = 6 হলে, (x - y)² এর মান কত?',
      options: ['-12', '12', '10', '8'], ans: 1,
      exp: '(x - y)² = (x + y)² - 4xy = 6² - 4(6) = 36 - 24 = 12।'
    },
    {
      id: 'mcq-pdfmath-68', subject: 'Math', topic: 'Series (AP)', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '১ + ৩ + ৫ + ...... + ৩১ সমান কত?',
      options: ['২৫৮', '২৫৬', '২৫৪', '২৫২'], ans: 1,
      exp: 'পদসংখ্যা n = {(৩১ - ১)/২} + ১ = ১৬। প্রথম nটি বিজোড় সংখ্যার সমষ্টি = n² = ১৬² = ২৫৬।'
    },
    {
      id: 'mcq-pdfmath-69', subject: 'Math', topic: 'Profit & Loss', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'এক ব্যক্তি একটি দ্রব্য ১২০০ টাকায় কিনে ১৫% লাভে বিক্রয় করল। ক্রেতা ঐ দ্রব্য তৃতীয় এক ব্যক্তির কাছে ৫% ক্ষতিতে বিক্রয় করল। শেষ বিক্রয়মূল্য কত?',
      options: ['১২৮০ টাকা', '১২৮১ টাকা', '১৩১০ টাকা', '১৩১১ টাকা'], ans: 3,
      exp: '১৫% লাভে ১ম বিক্রয়মূল্য = ১২০০ × ১.১৫ = ১৩৮০ টাকা। ৫% ক্ষতিতে শেষ বিক্রয়মূল্য = ১৩৮০ × ০.৯৫ = ১৩১১ টাকা।'
    },
    {
      id: 'mcq-pdfmath-70', subject: 'Math', topic: 'Percentage', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'চালের দাম ২৫% বেড়ে যাওয়ায় এক ব্যক্তি চালের ব্যবহার এমনভাবে কমালেন যেন ব্যয় অপরিবর্তিত থাকে। তিনি চালের ব্যবহার শতকরা কত কমালেন?',
      options: ['২০%', '১৬%', '১৮%', '১৫%'], ans: 0,
      exp: 'শর্টকাট: {বৃদ্ধি / (১০০ + বৃদ্ধি)} × ১০০% = (২৫/১২৫) × ১০০% = ২০%।'
    },
    {
      id: 'mcq-pdfmath-71', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'এক ব্যক্তি মোট সম্পত্তির ৩/৭ অংশ ব্যয় করার পরে অবশিষ্টের ৫/১২ অংশ ব্যয় করে দেখলেন তাঁর নিকট ১০০০ টাকা আছে। মোট সম্পত্তির মূল্য কত?',
      options: ['২০০০ টাকা', '২৩০০ টাকা', '২৫০০ টাকা', '৩০০০ টাকা'], ans: 3,
      exp: '১ম ব্যয়ের পর অবশিষ্ট = ৪/৭ অংশ। এর ৫/১২ ব্যয় করলে অবশিষ্ট থাকে (৪/৭) × (৭/১২) = ১/৩ অংশ। ১/৩ অংশ = ১০০০ টাকা ⇒ মোট সম্পত্তি = ৩০০০ টাকা।'
    },
    {
      id: 'mcq-pdfmath-72', subject: 'Math', topic: 'Mensuration', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'একটি ত্রিভুজের তিনটি বাহুর দৈর্ঘ্য ৫, ৬ ও ৭ মিটার। নিকটতম বর্গমিটারে ত্রিভুজটির ক্ষেত্রফল কত?',
      options: ['১৬ বর্গমিটার', '১৫ বর্গমিটার', '১৭ বর্গমিটার', '১৪ বর্গমিটার'], ans: 1,
      exp: 'অর্ধপরিসীমা s = (৫ + ৬ + ৭)/২ = ৯। ক্ষেত্রফল = √{৯(৯-৫)(৯-৬)(৯-৭)} = √২১৬ ≈ ১৪.৭ ≈ ১৫ বর্গমিটার।'
    },
    {
      id: 'mcq-pdfmath-73', subject: 'Math', topic: 'Mensuration', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'একটি আয়তক্ষেত্রের দৈর্ঘ্য প্রস্থের ৩ গুণ। ক্ষেত্রফল ৩০০ বর্গমিটার হলে তার পরিসীমা কত?',
      options: ['৭০ মিটার', '৭৫ মিটার', '৮০ মিটার', '৯০ মিটার'], ans: 2,
      exp: 'ধরি প্রস্থ x ও দৈর্ঘ্য ৩x। ক্ষেত্রফল ৩x² = ৩০০ ⇒ x = ১০, দৈর্ঘ্য = ৩০। পরিসীমা = ২(৩০ + ১০) = ৮০ মিটার।'
    },
    {
      id: 'mcq-pdfmath-74', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'x + y = 7 এবং xy = 10 হলে, (x - y)² এর মান কত?',
      options: ['3', '6', '9', '12'], ans: 2,
      exp: '(x - y)² = (x + y)² - 4xy = 7² - 4(10) = 49 - 40 = 9।'
    },
    {
      id: 'mcq-pdfmath-75', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '2x² + x - 15 এর উৎপাদক কোনটি?',
      options: ['(x + 3)(2x - 5)', '(x - 3)(2x - 5)', '(x - 3)(2x + 4)', '(x + 3)(2x + 5)'], ans: 0,
      exp: '2x² + x - 15 = 2x² + 6x - 5x - 15 = 2x(x + 3) - 5(x + 3) = (x + 3)(2x - 5)।'
    },
    {
      id: 'mcq-pdfmath-76', subject: 'Math', topic: 'Ratio & Proportion', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'টিপুর বোনের বয়স টিপুর বয়স ও তাঁর বাবার বয়সের মধ্য-সমানুপাতী। টিপুর বয়স ১২ বছর এবং বাবার বয়স ৪৮ বছর হলে বোনের বয়স কত?',
      options: ['১৬ বছর', '২৪ বছর', '১৮ বছর', '২০ বছর'], ans: 1,
      exp: 'মধ্য-সমানুপাতী = √(১২ × ৪৮) = √৫৭৬ = ২৪ বছর।'
    },
    {
      id: 'mcq-pdfmath-77', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '২০০২ সংখ্যাটি নিচের কোন সংখ্যাগুচ্ছের ল.সা.গু নয়?',
      options: ['১৩, ৭৭, ৯১, ১৪৩', '৭, ২২, ২৬, ৯১', '২৬, ৭৭, ১৪৩, ১৫৪', '২, ৭, ১১, ১৩'], ans: 0,
      exp: '২০০২ = ২ × ৭ × ১১ × ১৩। প্রথম গুচ্ছে কোনো জোড় সংখ্যা নেই, তাই এদের ল.সা.গু ১০০১ (২০০২ নয়)।'
    },
    {
      id: 'mcq-pdfmath-78', subject: 'Math', topic: 'Average', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'একজন শ্রমিক প্রতিদিন প্রথম ৮ ঘণ্টা কাজের জন্য ঘণ্টায় ১০ টাকা এবং পরবর্তী সময়ের জন্য ঘণ্টায় ১৫ টাকা মজুরি পায়। দৈনিক ১০ ঘণ্টা কাজ করলে ঘণ্টাপ্রতি গড় মজুরি কত?',
      options: ['১১ টাকা', '১২ টাকা', '১২.৫০ টাকা', '১৩ টাকা'], ans: 0,
      exp: 'মোট মজুরি = (৮ × ১০) + (২ × ১৫) = ৮০ + ৩০ = ১১০ টাকা। ঘণ্টাপ্রতি গড় মজুরি = ১১০/১০ = ১১ টাকা।'
    },
    {
      id: 'mcq-pdfmath-79', subject: 'Math', topic: 'Percentage', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '৬০ জন ছাত্রের মধ্যে ৪২ জন ফেল করলে পাসের হার কত?',
      options: ['২৫%', '২৮%', '৩০%', '৩২%'], ans: 2,
      exp: 'পাস করেছে = ৬০ - ৪২ = ১৮ জন। পাসের হার = (১৮/৬০) × ১০০% = ৩০%।'
    },
    {
      id: 'mcq-pdfmath-80', subject: 'Math', topic: 'Speed & Distance', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'ঢাকা থেকে চট্টগ্রামের দূরত্ব ১৮৫ মাইল। একটি বাস ২ ঘণ্টায় প্রথম ৮৫ মাইল যাওয়ার পর পরবর্তী ১০০ মাইল কত সময়ে গেলে গড়ে ঘণ্টায় ৫০ মাইল যাওয়া হবে?',
      options: ['১০০ মিনিট', '১০২ মিনিট', '১১০ মিনিট', '১১২ মিনিট'], ans: 1,
      exp: 'ঘণ্টায় ৫০ মাইল বেগে ১৮৫ মাইল যেতে মোট সময় = (১৮৫/৫০) × ৬০ = ২২২ মিনিট। অবশিষ্ট সময় = ২২২ - ১২০ = ১০২ মিনিট।'
    },
    {
      id: 'mcq-pdfmath-81', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '২ এবং ৩২ এর মধ্যে মৌলিক সংখ্যা কয়টি?',
      options: ['১১টি', '৯টি', '৮টি', '১০টি'], ans: 3,
      exp: '২ ও ৩২-এর মধ্যবর্তী মৌলিক সংখ্যাগুলো হলো: ৩, ৫, ৭, ১১, ১৩, ১৭, ১৯, ২৩, ২৯, ৩১ — মোট ১০টি।'
    },
    {
      id: 'mcq-pdfmath-82', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'নিচের কোনটি ক্ষুদ্রতম?',
      options: ['১/১১', '৩/৩১', '২/২১', '√০.০২'], ans: 0,
      exp: '১/১১ ≈ ০.০৯০৯, ৩/৩১ ≈ ০.০৯৬৮, ২/২১ ≈ ০.০৯৫২ এবং √০.০২ ≈ ০.১৪১৪। সুতরাং ক্ষুদ্রতম ১/১১।'
    },
    {
      id: 'mcq-pdfmath-83', subject: 'Math', topic: 'Ratio & Proportion', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '৭২ কেজি ওজনবিশিষ্ট একটি মিশ্রণ A-এর ১৭ ভাগ, B-এর ৩ ভাগ এবং C-এর ৪ ভাগ দ্বারা গঠিত। মিশ্রণে B কতটুকু আছে?',
      options: ['৯ কেজি', '১২ কেজি', '১৭ কেজি', '৫১ কেজি'], ans: 0,
      exp: 'অনুপাতের যোগফল = ১৭ + ৩ + ৪ = ২৪। মিশ্রণে B = ৭২ × (৩/২৪) = ৯ কেজি।'
    },
    {
      id: 'mcq-pdfmath-84', subject: 'Math', topic: 'Geometry', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'একটি সমদ্বিবাহু ত্রিভুজের ভূমি ১৬ একক এবং অপর প্রত্যেক বাহু ১০ একক। ত্রিভুজটির ক্ষেত্রফল কত বর্গ একক?',
      options: ['২৪', '৩৬', '৪৮', '৫০'], ans: 2,
      exp: 'উচ্চতা h = √(১০² - ৮²) = √৩৬ = ৬ একক। ক্ষেত্রফল = (১/২) × ১৬ × ৬ = ৪৮ বর্গ একক।'
    },
    {
      id: 'mcq-pdfmath-85', subject: 'Math', topic: 'Probability', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '২০ সদস্যবিশিষ্ট একটি ফুটবল দল থেকে একজন অধিনায়ক ও একজন সহ-অধিনায়ক কতভাবে নির্বাচন করা যাবে?',
      options: ['২০', '১৯০', '৩৮০', '৭৬০'], ans: 2,
      exp: 'অধিনায়ক নির্বাচন ২০ ভাবে এবং বাকি ১৯ জন থেকে সহ-অধিনায়ক ১৯ ভাবে। পদ দুটি ভিন্ন হওয়ায় মোট বিন্যাস = ২০ × ১৯ = ৩৮০ ভাবে।'
    },
    {
      id: 'mcq-pdfmath-86', subject: 'Math', topic: 'Series (AP)', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'কোনো সমান্তর ধারায় প্রথম দুটি সংখ্যা ৫ ও ১৭ হলে, তৃতীয় সংখ্যাটি কত?',
      options: ['২২', '২৫', '২৯', '৮৫'], ans: 2,
      exp: 'সাধারণ অন্তর d = ১৭ - ৫ = ১২। সুতরাং তৃতীয় পদ = ১৭ + ১২ = ২৯।'
    },
    {
      id: 'mcq-pdfmath-87', subject: 'Math', topic: 'Percentage', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '১/২ এর শতকরা কত ৩/৪ হবে?',
      options: ['১২০%', '১২৫%', '১৪০%', '১৫০%'], ans: 3,
      exp: '(১/২) এর x% = ৩/৪ ⇒ x/২০০ = ৩/৪ ⇒ x = (৩ × ২০০)/৪ = ১৫০%।'
    },
    {
      id: 'mcq-pdfmath-88', subject: 'Math', topic: 'Percentage', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'কোনো স্কুলে ৭০% শিক্ষার্থী ইংরেজিতে এবং ৮০% বাংলায় পাস করেছে, কিন্তু ১০% উভয় বিষয়ে ফেল করেছে। উভয় বিষয়ে ৩০০ জন পাস করলে মোট পরীক্ষার্থী কতজন?',
      options: ['৪০০ জন', '৫০০ জন', '৫৬০ জন', '৭৬০ জন'], ans: 1,
      exp: 'কমপক্ষে এক বিষয়ে পাস = ১০০% - ১০% = ৯০%। উভয় বিষয়ে পাস = ৭০% + ৮০% - ৯০% = ৬০%। প্রশ্নমতে ৬০% = ৩০০ ⇒ ১০০% = ৫০০ জন।'
    },
    {
      id: 'mcq-pdfmath-89', subject: 'Math', topic: 'Percentage', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'কোনো পরীক্ষায় ৮০% গণিত এবং ৭০% বাংলায় পাস করল। উভয় বিষয়ে পাস করল ৬০%। উভয় বিষয়ে শতকরা কতজন ফেল করল?',
      options: ['১৫%', '১০%', '১২%', '১১%'], ans: 1,
      exp: 'অন্তত এক বিষয়ে পাস = ৮০% + ৭০% - ৬০% = ৯০%। সুতরাং উভয় বিষয়ে ফেল = ১০০% - ৯০% = ১০%।'
    },
    {
      id: 'mcq-pdfmath-90', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'কোন কোন স্বাভাবিক সংখ্যা দ্বারা ৩৪৬ কে ভাগ করলে প্রতি ক্ষেত্রে ৩১ অবশিষ্ট থাকে?',
      options: ['৩৫, ৪৫, ৬৩, ১০৫, ৩১৫', '৩৫, ৪০, ৬৫, ১১০, ৩১৫', '৩৫, ৪৫, ৭০, ১০৫, ৩১৫', '৩৫, ৪৫, ৬৩, ১১০, ৩১৫'], ans: 0,
      exp: '৩৪৬ - ৩১ = ৩১৫। ৩১৫-এর ৩১ অপেক্ষা বড় গুণনীয়কগুলো হলো ৩৫, ৪৫, ৬৩, ১০৫ ও ৩১৫।'
    },
    {
      id: 'mcq-pdfmath-91', subject: 'Math', topic: 'Profit & Loss', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'একটি দ্রব্য ৩৮০ টাকায় বিক্রয় করায় ২০ টাকা ক্ষতি হলো। ক্ষতির শতকরা হার কত?',
      options: ['৪%', '৬%', '৫%', '৭%'], ans: 2,
      exp: 'ক্রয়মূল্য = ৩৮০ + ২০ = ৪০০ টাকা। ক্ষতির হার = (২০/৪০০) × ১০০% = ৫%।'
    },
    {
      id: 'mcq-pdfmath-92', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'একটি প্রকৃত ভগ্নাংশের হর ও লবের অন্তর ২। হর ও লব উভয় থেকে ৩ বিয়োগ করলে যে ভগ্নাংশ পাওয়া যায় তার সঙ্গে ১/৪ যোগ করলে যোগফল ১ হয়। ভগ্নাংশটি কত?',
      options: ['৭/৯', '৯/১১', '১১/১৩', '১৩/১৫'], ans: 1,
      exp: '৯/১১-এর হর ও লবের অন্তর ২। উভয় থেকে ৩ বিয়োগ করলে (৯-৩)/(১১-৩) = ৬/৮ = ৩/৪, যার সাথে ১/৪ যোগ করলে ১ হয়।'
    },

    // ==================== PAGES 24–28 ====================
    {
      id: 'mcq-pdfmath-93', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'x + y = 12 এবং x - y = 2 হলে xy এর মান কত?',
      options: ['35', '140', '70', '144'], ans: 0,
      exp: 'xy = {(x + y)² - (x - y)²}/4 = (12² - 2²)/4 = (144 - 4)/4 = 35।'
    },
    {
      id: 'mcq-pdfmath-94', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'এক ব্যক্তি তার স্ত্রীর চেয়ে ৫ বছরের বড়। স্ত্রীর বয়স ছেলের বয়সের ৪ গুণ। ৫ বছর পর ছেলের বয়স ১২ বছর হলে বর্তমানে ঐ ব্যক্তির বয়স কত?',
      options: ['৬৫ বছর', '২৮ বছর', '৩৩ বছর', '৫৩ বছর'], ans: 2,
      exp: 'বর্তমানে ছেলের বয়স = ১২ - ৫ = ৭ বছর। স্ত্রীর বয়স = ৭ × ৪ = ২৮ বছর। ব্যক্তির বর্তমান বয়স = ২৮ + ৫ = ৩৩ বছর।'
    },
    {
      id: 'mcq-pdfmath-95', subject: 'Math', topic: 'Ratio & Proportion', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '৬০ মিটার দীর্ঘ একটি বাঁশকে ৩ : ৭ : ১০ অনুপাতে ভাগ করলে টুকরাগুলোর দৈর্ঘ্য কত?',
      options: ['৮ মিটার; ২২ মিটার; ৩০ মিটার', '১০ মিটার; ২০ মিটার; ৩০ মিটার', '৯ মিটার; ২১ মিটার; ৩০ মিটার', '১২ মিটার; ২০ মিটার; ২৮ মিটার'], ans: 2,
      exp: 'অনুপাতের যোগফল = ৩ + ৭ + ১০ = ২০। টুকরাগুলো = ৬০×(৩/২০) = ৯ মি., ৬০×(৭/২০) = ২১ মি. এবং ৬০×(১০/২০) = ৩০ মি.।'
    },
    {
      id: 'mcq-pdfmath-96', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'একটি সংখ্যা ৬৫০ থেকে যত বড় ৮২০ থেকে তত ছোট। সংখ্যাটি কত?',
      options: ['৭৩০', '৭৩৫', '৮০০', '৭৮০'], ans: 1,
      exp: 'সংখ্যাটি = (৬৫০ + ৮২০)/২ = ১৪৭০/২ = ৭৩৫।'
    },
    {
      id: 'mcq-pdfmath-97', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'দুইটি ক্রমিক সংখ্যার বর্গের অন্তর ১৯৯ হলে বড় সংখ্যাটি কত?',
      options: ['৭০', '৮০', '৯০', '১০০'], ans: 3,
      exp: 'বড় সংখ্যাটি = (অন্তর + ১)/২ = (১৯৯ + ১)/২ = ১০০। (যাচাই: ১০০² - ৯৯² = ১৯৯।)'
    },
    {
      id: 'mcq-pdfmath-98', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'নিচের কোন সংখ্যাটি বৃহত্তম?',
      options: ['০.৩', '√০.৩', '২/৫', '১/৩'], ans: 1,
      exp: '০.৩ = ০.৩০০, √০.৩ ≈ ০.৫৪৮, ২/৫ = ০.৪০০, ১/৩ ≈ ০.৩৩৩। সুতরাং বৃহত্তম সংখ্যা √০.৩।'
    },
    {
      id: 'mcq-pdfmath-99', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'একটি ক্লাসে ৩০ জন ছাত্র আছে। তাদের মধ্যে ১৮ জন ফুটবল খেলে, ১৪ জন ক্রিকেট খেলে এবং ৫ জন কিছুই খেলে না। কতজন উভয়টিই খেলে?',
      options: ['৩ জন', '৫ জন', '৭ জন', '৯ জন'], ans: 2,
      exp: 'অন্তত একটি খেলা খেলে = ৩০ - ৫ = ২৫ জন। উভয় খেলা খেলে = ১৮ + ১৪ - ২৫ = ৭ জন।'
    },
    {
      id: 'mcq-pdfmath-100', subject: 'Math', topic: 'Ratio & Proportion', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'একটি সোনার গহনার ওজন ১৬ গ্রাম। এতে সোনা ও তামার অনুপাত ৩ : ১। এতে কী পরিমাণ সোনা মেশালে অনুপাত ৪ : ১ হবে?',
      options: ['৮ গ্রাম', '৬ গ্রাম', '৩ গ্রাম', '৪ গ্রাম'], ans: 3,
      exp: 'সোনা = ১৬×(৩/৪) = ১২ গ্রাম, তামা = ৪ গ্রাম। ৪ : ১ অনুপাতে ৪ গ্রাম তামার সাথে সোনা লাগবে ১৬ গ্রাম। অতিরিক্ত সোনা = ১৬ - ১২ = ৪ গ্রাম।'
    },
    {
      id: 'mcq-pdfmath-101', subject: 'Math', topic: 'Time & Work', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '৮ জন লোক একটি কাজ ১২ দিনে করতে পারে। দুজন লোক কমিয়ে দিলে কাজটি সমাধা করতে শতকরা কত দিন বেশি লাগবে?',
      options: ['২৫%', '৩৩ (১/৩)%', '৫০%', '৬৬ (২/৩)%'], ans: 1,
      exp: '৬ জনে কাজটি করে = (৮ × ১২)/৬ = ১৬ দিনে। বেশি লাগে = ১৬ - ১২ = ৪ দিন। শতকরা বেশি লাগে = (৪/১২) × ১০০% = ৩৩ (১/৩)%।'
    },
    {
      id: 'mcq-pdfmath-102', subject: 'Math', topic: 'Ratio & Proportion', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'কুকুর যে সময়ে ৪ বার লাফ দেয়, খরগোশ সে সময়ে ৫ বার লাফ দেয়। খরগোশ ৪ লাফে যতদূর যায়, কুকুর ৩ লাফে ততদূর যায়। কুকুর ও খরগোশের গতিবেগের অনুপাত কত?',
      options: ['১৫ : ১৬', '২০ : ১৬', '১৬ : ১৫', '১২ : ২০'], ans: 2,
      exp: 'কুকুরের ৩ লাফ = খরগোশের ৪ লাফ ⇒ কুকুরের ১ লাফ = ৪/৩ খরগোশের লাফ। একই সময়ে কুকুর যায় ৪×(৪/৩) = ১৬/৩ ও খরগোশ যায় ৫। অনুপাত = ১৬ : ১৫।'
    },
    {
      id: 'mcq-pdfmath-103', subject: 'Math', topic: 'Simple Interest', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'বার্ষিক ৪ (১/২)% সরল সুদে কত টাকা বিনিয়োগ করলে ৪ বছরে সুদে-আসলে ৮২৬ টাকা হবে?',
      options: ['৪৫৮ টাকা', '৬৫০ টাকা', '৭০০ টাকা', '৭২৫ টাকা'], ans: 2,
      exp: '৪.৫% হারে ৪ বছরে ১০০ টাকার সুদ = ১৮ টাকা ⇒ সুদাসল ১১৮ টাকা। সুদাসল ৮২৬ টাকা হলে আসল = (১০০/১১৮) × ৮২৬ = ৭০০ টাকা।'
    },
    {
      id: 'mcq-pdfmath-104', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'পিতার বর্তমান বয়স পুত্রের বয়সের চারগুণ। ৬ বছর পূর্বে পিতার বয়স পুত্রের বয়সের দশগুণ ছিল। পিতা ও পুত্রের বর্তমান বয়স কত?',
      options: ['৫৬ এবং ১৪ বছর', '৩২ এবং ৮ বছর', '৩৬ এবং ৯ বছর', '৪০ এবং ১০ বছর'], ans: 2,
      exp: 'ধরি পুত্র x ও পিতা ৪x। প্রশ্নমতে, ৪x - ৬ = ১০(x - ৬) ⇒ ৬x = ৫৪ ⇒ x = ৯। সুতরাং পিতা ৩৬ বছর ও পুত্র ৯ বছর।'
    },
    {
      id: 'mcq-pdfmath-105', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'x/y এর সাথে কত যোগ করলে যোগফল 2y/x হবে?',
      options: ['(2y² - x²)/xy', '(x² + 2y²)/xy', '(x² - 2y²)/xy', '(x² - y²)/xy'], ans: 0,
      exp: 'নির্ণেয় রাশি = (2y/x) - (x/y) = (2y² - x²)/xy।'
    },
    {
      id: 'mcq-pdfmath-106', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'x² + y² = 8 এবং xy = 7 হলে, (x + y)² এর মান কত?',
      options: ['14', '16', '22', '30'], ans: 2,
      exp: '(x + y)² = x² + y² + 2xy = 8 + 2(7) = 8 + 14 = 22।'
    },
    {
      id: 'mcq-pdfmath-107', subject: 'Math', topic: 'Speed & Distance', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'ঢাকা ও চট্টগ্রামের দূরত্ব ৩০০ কি.মি.। ঢাকা হতে একটি ট্রেন সকাল ৭টায় ছেড়ে গিয়ে বিকেল ৩টায় চট্টগ্রাম পৌঁছে। ট্রেনটির গড় গতি ঘণ্টায় কত ছিল?',
      options: ['২৪.৫ কি.মি.', '৩৭.৫ কি.মি.', '৪২.০ কি.মি.', '৪৫.০ কি.মি.'], ans: 1,
      exp: 'সকাল ৭টা থেকে বিকেল ৩টা পর্যন্ত মোট সময় = ৮ ঘণ্টা। গড় গতিবেগ = ৩০০/৮ = ৩৭.৫ কি.মি./ঘণ্টা।'
    },
    {
      id: 'mcq-pdfmath-108', subject: 'Math', topic: 'Ratio & Proportion', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'দুইটি সংখ্যার অনুপাত ৫ : ৮। উভয়ের সাথে ২ যোগ করলে অনুপাতটি ২ : ৩ হয়। সংখ্যা দুটি কী কী?',
      options: ['৭ ও ১১', '১২ ও ১৮', '১০ ও ২৪', '১০ ও ১৬'], ans: 3,
      exp: 'ধরি সংখ্যাদ্বয় ৫x ও ৮x। (৫x + ২)/(৮x + ২) = ২/৩ ⇒ ১৬x + ৪ = ১৫x + ৬ ⇒ x = ২। সুতরাং সংখ্যা দুটি ১০ ও ১৬।'
    },
    {
      id: 'mcq-pdfmath-109', subject: 'Math', topic: 'Geometry', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'একটি সরলরেখার উপর অঙ্কিত বর্গ ঐ সরলরেখার অর্ধেকের উপর অঙ্কিত বর্গের কত গুণ?',
      options: ['দ্বিগুণ', 'তিনগুণ', 'চারগুণ', 'পাঁচগুণ'], ans: 2,
      exp: 'সরলরেখা x হলে এর উপর বর্গ x² এবং অর্ধেকের উপর বর্গ (x/2)² = x²/4। অনুপাত = x² ÷ (x²/4) = ৪ গুণ।'
    },
    {
      id: 'mcq-pdfmath-110', subject: 'Math', topic: 'Average', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'x ও y এর মানের গড় ৯ এবং z = ১২ হলে, x, y এবং z এর মানের গড় কত হবে?',
      options: ['৬', '৯', '১০', '১২'], ans: 2,
      exp: 'x + y = ৯ × ২ = ১৮। সুতরাং x + y + z = ১৮ + ১২ = ৩০ ⇒ গড় = ৩০/৩ = ১০।'
    },
    {
      id: 'mcq-pdfmath-111', subject: 'Math', topic: 'Series (AP)', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '১ থেকে ১০০ পর্যন্ত ক্রমিক স্বাভাবিক সংখ্যাসমূহের যোগফল কত?',
      options: ['৪৯৯৯', '৫৫০১', '৫০৫০', '৫০০১'], ans: 2,
      exp: 'সমষ্টি = n(n+1)/2 = (১০০ × ১০১)/২ = ৫০৫০।'
    },
    {
      id: 'mcq-pdfmath-112', subject: 'Math', topic: 'Geometry', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'একটি বাড়ী ৪০ ফুট উঁচু। একটি মইয়ের তলদেশ দেয়াল থেকে ৯ ফুট দূরে রাখা আছে এবং শীর্ষ বাড়ীর ছাদ ছুঁয়ে আছে। মইটি কত ফুট লম্বা?',
      options: ['৪৮ ফুট', '৪১ ফুট', '৪৪ ফুট', '৪৩ ফুট'], ans: 1,
      exp: 'পিথাগোরাসের উপপাদ্য অনুযায়ী, মইয়ের দৈর্ঘ্য = √(৪০² + ৯²) = √(১৬০০ + ৮১) = √১৬৮১ = ৪১ ফুট।'
    },
    {
      id: 'mcq-pdfmath-113', subject: 'Math', topic: 'Time & Work', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'তিনটি মেশিন একটি কাজ যথাক্রমে ৪, ৫, ৬ ঘণ্টায় করতে পারে। দুটি মেশিন সর্বোচ্চ ক্ষমতায় কাজ করে এক ঘণ্টায় কতটুকু কাজ করতে পারবে?',
      options: ['১১/৩০', '৯/২০', '৩/৫', '১১/১৫'], ans: 1,
      exp: 'সর্বোচ্চ ক্ষমতার দুটি মেশিন (৪ ও ৫ ঘণ্টার) ১ ঘণ্টায় করে = (১/৪) + (১/৫) = (৫ + ৪)/২০ = ৯/২০ অংশ।'
    },
    {
      id: 'mcq-pdfmath-114', subject: 'Math', topic: 'Percentage', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'একটি পরীক্ষায় ৩০% পরীক্ষার্থী পাস করেছে। যারা ফেল করেছে তাদের ১২ জন কোর্সে অংশগ্রহণ করেছে এবং ৩০ জন অংশগ্রহণ করে নি। মোট পরীক্ষার্থী কতজন?',
      options: ['৬০ জন', '৮০ জন', '১০০ জন', '১২০ জন'], ans: 0,
      exp: 'ফেল করেছে = ৭০% = ১২ + ৩০ = ৪২ জন। সুতরাং মোট পরীক্ষার্থী = (৪২/৭০) × ১০০ = ৬০ জন।'
    },
    {
      id: 'mcq-pdfmath-115', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'কোন ভগ্নাংশটি ২/৩ থেকে বড়?',
      options: ['৩৩/৫০', '৮/১১', '৩/৫', '১৩/২৭'], ans: 1,
      exp: '২/৩ ≈ ০.৬৬৭। ৩৩/৫০ = ০.৬৬, ৮/১১ ≈ ০.৭২৭, ৩/৫ = ০.৬০, ১৩/২৭ ≈ ০.৪৮১। সুতরাং ৮/১১ ভগ্নাংশটি ২/৩ থেকে বড়।'
    },
    {
      id: 'mcq-pdfmath-116', subject: 'Math', topic: 'Series (AP)', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '১২ ও ৯৬ এর মধ্যে (এই দুটি সংখ্যাসহ) কয়টি সংখ্যা ৪ দ্বারা বিভাজ্য?',
      options: ['২১', '২৩', '২৪', '২২'], ans: 3,
      exp: 'পদসংখ্যা = {(৯৬ - ১২)/৪} + ১ = (৮৪/৪) + ১ = ২১ + ১ = ২২টি।'
    },
    {
      id: 'mcq-pdfmath-117', subject: 'Math', topic: 'Average', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '৬, ৮, ১০ এর গাণিতিক গড় ৭, ৯ এবং কোন সংখ্যার গাণিতিক গড়ের সমান?',
      options: ['৫', '৮', '৬', '১০'], ans: 1,
      exp: '৬ + ৮ + ১০ = ২৪ এবং ৭ + ৯ + x = ২৪ ⇒ ১৬ + x = ২৪ ⇒ x = ৮।'
    },
    {
      id: 'mcq-pdfmath-118', subject: 'Math', topic: 'Algebra', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'যদি x + 5y = 16 এবং x = -3y হয়, তাহলে y এর মান কত?',
      options: ['-24', '-2', '8', '2'], ans: 2,
      exp: 'x = -3y বসিয়ে পাই, -3y + 5y = 16 ⇒ 2y = 16 ⇒ y = 8।'
    },
    {
      id: 'mcq-pdfmath-119', subject: 'Math', topic: 'Simple Interest', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'সরল সুদের হার শতকরা কত টাকা হলে যেকোনো মূলধন ৮ বছরে সুদে-আসলে তিনগুণ হবে?',
      options: ['১২.৫০ টাকা', '২০ টাকা', '২৫ টাকা', '১৫ টাকা'], ans: 2,
      exp: 'আসল P হলে ৩ গুণ অর্থাৎ সুদাসল ৩P ⇒ সুদ ২P। হার r = (২P × ১০০)/(P × ৮) = ২৫% (২৫ টাকা)।'
    },
    {
      id: 'mcq-pdfmath-120', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: '(.1 × .01 × .001) / (.2 × .02 × .002) এর মান কত?',
      options: ['১/৮০', '১/৮০০', '১/৮০০০', '১/৮'], ans: 3,
      exp: '(.১/.২) × (.০১/.০২) × (.০০১/.০০২) = (১/২) × (১/২) × (১/২) = ১/৮।'
    },
    {
      id: 'mcq-pdfmath-121', subject: 'Math', topic: 'Number System', exam: 'General', bookId: 'math_notes', pdfCat: 'Math Notes (PDF)',
      q: 'দুইটি সংখ্যার গুণফল ১৫৩৬। সংখ্যা দুইটির ল.সা.গু ৯৬ হলে গ.সা.গু কত?',
      options: ['১৬', '২৪', '৩২', '১২'], ans: 0,
      exp: 'গ.সা.গু = দুইটি সংখ্যার গুণফল / ল.সা.গু = ১৫৩৬ / ৯৬ = ১৬।'
    }
  ];

  if (typeof PDF_SPECIAL_MCQS !== 'undefined') {
    PDF_SPECIAL_MCQS.push(...MATH_PDF_MCQS);
  }
  if (typeof MCQ_BANK !== 'undefined') {
    MCQ_BANK.push(...MATH_PDF_MCQS);
  }
})();
