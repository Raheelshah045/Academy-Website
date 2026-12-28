import React, { useState, useEffect, Suspense } from 'react';
import LazySection from './components/LazySection';
import HeroCarousel from './components/HeroCarousel';
import { Menu, X, Phone, Clock, Users, Award, BookOpen, Star, CheckCircle, ChevronRight, MessageCircle, Mail, Globe, Shield, CreditCard, UserPlus, Newspaper, ChevronDown, Facebook, Instagram, Youtube, Linkedin, ArrowLeft, ArrowRight, Bot, Sparkles, Send } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';
import { Routes, Route, useNavigate, useLocation, useParams, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import BLOGS from './data/blogsDB';

// --- DATABASE CONFIG ---
// Get these from your Supabase dashboard: Settings -> API
const SUPABASE_URL = 'https://fvyifgusqzlzoolrhpgv.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ2eWlmZ3VzcXpsem9vbHJocGd2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE3NzkwNzIsImV4cCI6MjA4NzM1NTA3Mn0.FRWaBEcSQifqO0FGcRvoA1IDtPjUnsQkT2e981gjxFI';
const supabase = (SUPABASE_URL && SUPABASE_KEY) ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

// --- STATIC DATA ---
const TAGLINES = [
  "Master Quran Recitation with Tajweed",
  "The Best Place to Start Your Quran Journey",
  "Expert Teachers for Kids and Adults",
  "Flexible Timings for Your Busy Schedule",
  "Learn with Precision, Love with Passion"
];


const REGION_CONFIGS = {
  'USA': {
    name: 'USA',
    currency: 'USD',
    symbol: '$',
    timezones: 'EST/PST',
    paymentMethods: 'Stripe/PayPal',
    multiplier: 1.25,
    h1: "Best Online Quran Academy USA",
    seoTitle: "Best Online Quran Academy USA | Online Quran Teacher New York & Texas",
    seoDesc: "Searching for the best online Quran classes for kids in the USA? We offer 1-on-1 sessions for New York, Texas, California & Chicago with expert tutors. 3-day free trial!",
    keywords: ["online quran academy usa", "learn quran online usa", "hifz classes online usa", "online quran classes for kids in usa with tajweed", "best online quran tutor new york", "affordable quran classes monthly fee usd", "Online Quran Academy USA", "Online Quran Teacher New York", "Quran Academy for Kids in Texas", "Arabic Teacher for Kids in USA", "Online Quran Center Chicago", "Quran Classes Houston"],
    langCode: "en-us",
    slug: "usa"
  },
  'UK': {
    name: 'UK',
    currency: 'GBP',
    symbol: '£',
    timezones: 'GMT',
    paymentMethods: 'Direct Transfer/Stripe',
    multiplier: 1,
    h1: "Best Online Quran Classes UK",
    seoTitle: "Best Online Quran Classes UK | Quran Teacher London & Manchester",
    seoDesc: "Struggling to find a reliable Quran tutor in the UK? Expert classes for London, Manchester & Birmingham. 1-on-1 sessions scheduled around school hours. Book today!",
    keywords: ["online quran classes uk", "quran teacher london", "quran classes for kids uk", "online quran classes uk fees", "one to one quran lessons manchester", "Best Quran Classes in London", "Learn Quran Online Manchester", "Quran Tutor for Kids in Birmingham"],
    langCode: "en-gb",
    slug: "uk"
  },
  'UAE': {
    name: 'UAE',
    currency: 'AED',
    symbol: 'Dhs ',
    timezones: 'GST',
    paymentMethods: 'Stripe/Bank Transfer',
    multiplier: 4.6,
    h1: "Professional Online Quran Classes UAE",
    seoTitle: "Professional Online Quran Classes UAE | Online Quran Tutor Dubai",
    seoDesc: "Join Almaas Online Quran Academy in UAE. Expert tutors for Dubai, Abu Dhabi, and Sharjah. Flexible timings and expert teachers from the comfort of home.",
    keywords: ["online quran classes uae", "quran tutor dubai", "learn quran with tajweed abu dhabi", "personalized quran classes dubai for adults", "online quran teacher sharjah", "quran and islamic studies for kids uae"],
    langCode: "en-ae",
    slug: "uae"
  },
  'Canada': { 
    name: 'Canada', 
    currency: 'CAD', 
    symbol: 'C$', 
    timezones: 'EST/MST/PST', 
    paymentMethods: 'Interac/Stripe', 
    multiplier: 1.7, 
    langCode: "en-ca",
    slug: "quran-classes-canada",
    seoTitle: "Online Quran Tutor Canada | Best Quran School Toronto",
    seoDesc: "Looking for an expert Quran tutor in Canada? We offer personalized online Quran learning for kids and adults in Toronto and beyond. Register for a free trial!",
    keywords: ["quran tutor canada", "online islamic classes toronto", "learn quran online canada", "best quran teacher canada"]
  },
  'Australia': { 
    name: 'Australia', 
    currency: 'AUD', 
    symbol: 'A$', 
    timezones: 'AEST/AWST', 
    paymentMethods: 'Stripe/PayPal', 
    multiplier: 1.9, 
    langCode: "en-au",
    slug: "quran-classes-australia",
    seoTitle: "Online Quran School Australia | Quran Learning Sydney",
    seoDesc: "Best Online Quran School in Australia. Join 1-on-1 Quran classes in Sydney, Melbourne, and Perth with qualified teachers. Reliable Islamic education for kids.",
    keywords: ["online quran school australia", "quran learning sydney", "learn quran online australia", "online quran classes melbourne"]
  },
  'Europe': { name: 'Europe', currency: 'EUR', symbol: '€', timezones: 'CET/EET', paymentMethods: 'IBAN/Stripe', multiplier: 1.15, langCode: "en-eu", seoTitle: "Online Quran Academy Europe | English Speaking Quran Tutor Online", seoDesc: "Leading Online Quran Academy for students in Europe. Learn with English speaking tutors at your own pace. Start your Quran journey today!", keywords: ["online quran academy europe", "english speaking quran tutor online", "learn quran online europe"] }
};

const COURSE_TIER_MAPPING = {
  'qaida': 1, 'quran-reading': 1, 'tajweed': 1, 'hifz': 1,
  'translation': 2, 'tafseer': 2, 'arabic': 2, 'urdu': 2, 'seerat-un-nabi': 2, 'new-muslim': 2, 'farz-e-uloom': 2, 'short-shariah': 2,
  'dars-e-nizami': 3
};

const TIER_PRICES_GBP = {
  1: { "2 Days/Week": 20, "3 Days/Week": 25, "4 Days/Week": 30, "5 Days/Week": 35, "Weekend Special": 25 },
  2: { "2 Days/Week": 25, "3 Days/Week": 30, "4 Days/Week": 35, "5 Days/Week": 40, "Weekend Special": 30 },
  3: { "2 Days/Week": 50, "3 Days/Week": 60, "4 Days/Week": 70, "5 Days/Week": 80, "Weekend Special": 60 }
};

const getRegionalPrice = (gbpPrice, region, exchangeRates, REGION_CONFIGS) => {
  const config = REGION_CONFIGS[region] || REGION_CONFIGS['USA'];
  const currency = config.currency;
  const symbol = config.symbol;
  const rate = (exchangeRates && exchangeRates[currency]) ? exchangeRates[currency] : config.multiplier;
  return `${symbol}${Math.round(gbpPrice * rate)}`;
};

const COURSES = [
  { title: "Qaida for Beginners", value: "qaida" },
  { title: "Quran Reading", value: "quran-reading" },
  { title: "Quran Memorization (Hifz)", value: "hifz" },
  { title: "Quran Translation", value: "translation" },
  { title: "Quran Tafseer", value: "tafseer" },
  { title: "Tajweed & Tarteel", value: "tajweed" },
  { title: "Arabic Language", value: "arabic" },
  { title: "New Muslim Guide", value: "new-muslim" },
  { title: "Seerat un Nabi", value: "seerat-un-nabi" },
  { title: "Dars e Nizami", value: "dars-e-nizami" },
  { title: "Urdu Language Course", value: "urdu" },
  { title: "Short Shariah Course", value: "short-shariah" },
  { title: "Farz e Uloom", value: "farz-e-uloom" },
];

const FAQS = [
  { q: "What are the best online Quran classes for kids in the USA?", a: "The best classes are those that combine expert Tajweed instruction with engaging, child-friendly methods. At Almaas Academy, our USA-focused program offers 1-on-1 sessions scheduled for EST/PST, ensuring your child learns at their own pace without the pressure of a group setting." },
  { q: "Is learning Quran online effective for adults in Dubai?", a: "Absolutely. Our online platform provides high-quality video and audio, making it feel like the teacher is right next to you. For busy professionals in UAE, we offer flexible timings that work around work schedules and GST time zones." },
  { q: "What is the best way to choose an online Quran academy?", a: "Look for academies that offer qualified teachers with Ijazah, flexible scheduling in your local time zone, and a transparent pricing structure. Always start with a free trial to ensure the teaching style matches your learning needs." },
  { q: "Who can enroll in our online Quran lessons?", a: "Our classes are open to everyone, including toddlers (starting age 4), school-going children, university students, and busy adults. We have specialized modules for both beginners and advanced students." },
  { q: "How do I schedule classes around my UK school or work hours?", a: "We adapt to your schedule. Whether you need classes on weekend mornings (GMT) or weekday evenings after school, our tutors are available 24/7 to accommodate your specific routine." },
  { q: "Are your teachers qualified to teach Tajweed and Tarteel?", a: "Yes, all our teachers have completed formal training and hold certifications (Ijazah) in Tajweed. They are experts in correcting pronunciation (Makharij) and helping students reach a professional level of recitation." },
  { q: "Do I need a laptop for my online Quran classes?", a: "You can join using any device—laptop, tablet, or smartphone. However, for the best learning experience, we recommend a tablet or laptop with a stable internet connection and a pair of headphones." },
  { q: "What if I miss a class?", a: "Missed classes can be rescheduled depending on prior notice provided to the teacher or academy." },
  { q: "What time zones do you cover?", a: "Classes are available worldwide including the USA, UK, Canada, Australia, and Middle East. We adapt to your local time zone." },
  { q: "Do you offer a free trial class?", a: "Yes, we offer a free trial class so students can experience our teaching method before committing to enrollment." },
  { q: "What are the monthly fees?", a: "Fees vary depending on classes per week and course type. Please check our pricing section or contact us for a detailed fee structure." },
  { q: "How can I make payment?", a: "Payments can be made via bank transfer, online transfer, or various international payment methods." },
  { q: "Is online Quran learning safe for kids?", a: "Yes. Classes are conducted in a secure environment with monitored sessions and professional, vetted teachers." },
  { q: "How do you keep children engaged?", a: "We use interactive teaching, gentle correction, motivation techniques, and structured lesson plans tailored for younger minds." },
  { q: "Is learning the Quran online permissible in Islam?", a: "Yes. Seeking knowledge is obligatory in Islam. As long as proper Tajweed and teacher supervision are maintained, online learning is highly beneficial." },
  { q: "Will students learn proper Tajweed?", a: "Absolutely. Tajweed rules are applied and corrected live during every session to ensure accurate and beautiful recitation." },
  { q: "How long will it take to become fluent in Urdu?", a: "The duration depends on the student’s pace and starting level; typically, it takes between 3 to 12 months to achieve significant fluency." },
  { q: "Are the Urdu classes suitable for children?", a: "Yes, our Urdu Language Course is specifically designed for both children and adults, with personalized lessons for every age group." },
  { q: "What resources are provided for the Urdu course?", a: "We provide interactive exercises, reading and writing worksheets, vocabulary guides, and continuous teacher support for practical conversation." }
];

const COURSES_DETAILED = [
  {
    title: "Qaida for Beginners",
    slug: "qaida-basics",
    shortDesc: "A foundational course designed to help beginners learn the Arabic alphabet, basic pronunciation, and the rules of Quranic reading step by step, with clarity and ease.",
    fullDesc: "This foundational course is designed for beginners who are starting their Quran learning journey from the very beginning. Students learn Arabic letters, correct pronunciation, and letter formation in a simple, step-by-step manner. Special focus is given to clarity, repetition, and individual attention so learners build confidence before moving on to Quran reading. This course is suitable for children, adults, and new learners with no prior Arabic background.\n\n**Learning Guides:** Explore our latest resource on [10 Benefits of Learning the Quran](/blog/1) to understand why starting today is the best decision for your child.",
    image: "/images/quran-qaida-beginners-course.webp",
    altText: "Online Quran classes for kids in USA - Learn Noorani Qaida Online",
    whatYouLearn: [
      "Arabic alphabet (Huroof-e-Hijai)",
      "Correct pronunciation and articulation",
      "Joining letters and basic reading rules",
      "Practice with teacher supervision",
      "Strong base for Quran reading"
    ],
    duration: "2 – 3 Months",
    level: "Beginner",
    summary: "A perfect starting point for learning Arabic letters and pronunciation. Builds a strong foundation for smooth Quran reading.",
    cta: "Enroll Now and begin your Quran journey from the basics",
    whoFor: "This course is ideal for children as young as 4 years old, adults who have never learned Arabic, and new Muslims who want to begin their journey with the Quran from the very first letter. It is designed for absolute beginners who have zero prior knowledge of the Arabic language.",
    curriculumDepth: "The curriculum starts with the recognition of individual Arabic letters and their various shapes (beginning, middle, and end of words). We then move to the 'Makharij' (points of articulation) to ensure every letter is pronounced from its correct origin. Moving forward, students learn the signs of Harakaat (Fatha, Kasra, Damma), Tanween, Sukoon, and Shaddah. By the end of the course, students are able to join letters to form words and eventually read complete sentences from the Noorani Qaida.",
    benefitsExt: "Completing the Qaida course provides the essential foundation required for fluent Quran reading. Without this base, a student will struggle with the rules of Tajweed later on. It builds confidence in pronunciation, removes hesitation in reading, and instills a love for the Arabic language. Our teachers use an interactive and patient approach, ensuring that the student never feels overwhelmed by the new script."
  },
  {
    title: "Quran Reading",
    slug: "quran-reading",
    shortDesc: "A guided course designed to help learners read the Holy Quran fluently, focusing on correct pronunciation, smooth recitation, and building confidence in every verse.",
    fullDesc: "This course helps students read the Holy Quran fluently and confidently with correct pronunciation. Learners are guided step by step to improve flow, accuracy, and consistency in recitation. Teachers focus on correcting mistakes and strengthening reading skills through regular practice. Ideal for students who can read basic Arabic and want to improve Quran recitation.\n\n**Learning Guides:** Master your schedule with our latest guide on [How to Balance Secular Education and Quranic Studies](/blog/8).",
    image: "/images/online-quran-reading-course.webp",
    altText: "Online Quran Reading Course – Fluent and Confident Quran Recitation for Beginners",
    whatYouLearn: [
      "Fluent Quran reading",
      "Correct pronunciation of words",
      "Smooth recitation without hesitation",
      "Correction of common mistakes",
      "Confidence in reading aloud"
    ],
    duration: "3 – 6 Months",
    level: "Beginner to Intermediate",
    summary: "Improve your Quran reading with clarity and confidence. A guided course for smooth and correct recitation.",
    cta: "Enroll Now and start reading the Quran with confidence",
    whoFor: "This course is designed for students who have successfully completed the Qaida and can recognize Arabic letters and basic vowel signs. It is perfect for both children and adults who want to transition from reading individual words to reciting full verses (Ayahs) of the Quran with flow and accuracy.",
    curriculumDepth: "We begin with the smaller Surahs of Juz Amma to build momentum and correct any lingering foundational mistakes. The course emphasizes 'Tarteel' (slow and measured recitation) rather than speed. Students are taught how to pause correctly at the end of verses and how to sustain their breath during longer recitations. We also introduce basic Tajweed rules as they appear in the text to make the learning practical and immediate.",
    benefitsExt: "The primary benefit of this course is the ability to recite the Word of Allah independently and correctly. Fluent recitation allows the believer to connect more deeply with the Quran during daily prayers and personal study. It eliminates the fear of making mistakes and encourages regular interaction with the Holy Book, which is a source of immense blessings (Barakah) in one's life."
  },
  {
    title: "Quran Memorization (Hifz)",
    slug: "hifz-memorization",
    shortDesc: "A structured course that helps students memorize the Holy Quran with accuracy, daily revision plans, and expert guidance to retain and recite confidently.",
    fullDesc: "This structured course is designed to help students memorize the Holy Quran accurately and effectively. A disciplined system of daily lessons, revision plans, and continuous supervision ensures strong memorization and retention. Suitable for children and adults aspiring to become Hafiz or Hafiza.\n\n**Learning Guides:** Discover our proven [Memorizing Quran: Complete Step-by-Step Guide](/blog/3) or learn [How to Balance Secular Education and Quranic Studies](/blog/8) to fast-track your Hifz journey.",
    image: "/images/online-quran-memorization-hifz-classes.webp",
    altText: "Online Hifz Program – Online Quran Memorization for Kids at Home",
    whatYouLearn: [
      "Systematic Quran memorization",
      "Daily lesson and revision planning",
      "Strong retention techniques",
      "Tajweed during memorization",
      "Confident recitation from memory"
    ],
    duration: "Flexible (1–3 Years)",
    level: "Intermediate to Advanced",
    summary: "A complete and structured Hifz program. Focuses on accuracy, revision, and long-term retention.",
    cta: "Enroll Now and begin your journey to become a Hafiz/Hafiza",
    whoFor: `Becoming a 'Hafiz-ul-Quran' is one of the highest honors a Muslim can achieve. This course is for dedicated students—children and adults alike—who have a strong desire to preserve the Quran in their hearts. It requires commitment, discipline, and a love for the Word of Allah. Whether you want to memorize a few Surahs or the entire Quran, our teachers provide the specialized guidance needed for this sacred journey.`,
    curriculumDepth: `The Hifz curriculum is divided into three critical components that ensure both speed of memorization and strength of retention:`,
    benefitsExt: `The benefits of Hifz-ul-Quran are manifold, spanning spiritual, cognitive, and social dimensions. In the Hereafter, the Hafiz will be told to 'Recite and rise in status' in Jannah, with their final resting place being at the last verse they recite.`
  },
  {
    title: "Quran Translation",
    slug: "quran-translation",
    shortDesc: "A comprehensive course designed to help learners understand the meanings of Quranic verses through clear, word-by-word translation and spiritual reflection.",
    fullDesc: "This course helps learners understand the meanings of the Holy Quran through clear and easy word-by-word translation. Students develop an understanding of Quranic vocabulary and sentence structure while reflecting on the message of Allah. Ideal for learners who want to move beyond recitation and understand the Quran deeply.",
    image: "/images/quran-translation-course-online.webp",
    altText: "Online Quran Translation Course – Learn Word-by-Word Quran Meanings with Expert Teachers",
    whatYouLearn: [
      "Word-by-word Quran translation",
      "Quranic vocabulary",
      "Understanding verse meanings",
      "Spiritual reflection",
      "Practical life lessons from Quran"
    ],
    duration: "6 – 9 Months",
    level: "Intermediate",
    summary: "Understand the Quran beyond recitation. Learn meanings that guide daily life.",
    cta: "Enroll Now and understand the Quran deeply",
    whoFor: "This course is for those who find themselves reciting the Quran but not fully grasping the divine message. It is aimed at students who want to bridge the gap between recitation and comprehension. If you want to know what Allah is saying to you directly in your daily prayers, this course is for you.",
    curriculumDepth: "We use a word-for-word translation methodology. Instead of just learning a general summary, students learn the specific meaning of each Arabic word as it appears in the verse. We cover the core vocabulary of the Quran—over 80% of which repeats frequently. This allows the student to start recognizing patterns and meanings even when reading Surahs they haven't specifically studied yet.",
    benefitsExt: "Understanding the Quran transforms your 'Khushu' (focus) in Salah. When you know the meaning of the verses being recited, your heart connects with the prayer on a much deeper level. It turns the Quran from a book of recitation into a book of guidance (Hidayah) that you can apply to your daily decisions, ethics, and spirituality."
  },
  {
    title: "Tafseer ul Quran",
    slug: "quran-tafseer",
    shortDesc: "An in-depth course that explores the meanings, context, and wisdom behind Quranic verses helping learners connect deeply with the message of the Holy Quran.",
    fullDesc: "This advanced course provides detailed explanations of Quranic verses, including historical background, context, and wisdom. Students learn how Quranic teachings apply to real life and develop a deeper connection with Allah's message through authentic Tafseer.",
    image: "/images/quran-tafseer-course-online.webp",
    altText: "Online Quran Tafseer Course – In-Depth Quranic Explanation and Context by Expert Teachers",
    whatYouLearn: [
      "Detailed explanation of Quranic verses",
      "Shan-e-Nuzool (background of revelation)",
      "Quranic themes and wisdom",
      "Practical guidance for daily life",
      "Deep spiritual understanding"
    ],
    duration: "9 – 12 Months",
    level: "Advanced",
    summary: "Explore the deeper meanings of the Quran. Strengthen faith through understanding Allah's message.",
    cta: "Enroll Now and explore the deeper meanings of the Quran",
    whoFor: "Designed for intermediate and advanced students, this course is for those who want to dive into the deep ocean of Quranic wisdom. It is for seekers of knowledge who want to understand the 'Why' and 'How' behind the revelations.",
    curriculumDepth: "We study specific 'Surahs' in depth, looking at their 'Shan-e-Nuzool' (the context and circumstances under which they were revealed). We rely on authentic classical sources like Tafsir ibn Kathir and Tafsir al-Jalalayn, while making the lessons relevant to modern-day challenges. The course covers linguistic nuances, legal rulings (Ahkam) derived from verses, and the overarching themes of each Surah.",
    benefitsExt: "Tafseer provides the intellectual framework to understand Islam as a complete way of life. It resolves doubts, provides clarity on complex issues, and strengthens faith through knowledge. By understanding the wisdom of Allah, the student becomes more resilient in their faith and more capable of sharing the message of Islam with others."
  },
  {
    title: "Arabic Language",
    slug: "arabic-language",
    shortDesc: "A beginner-friendly course that builds a strong foundation in reading, writing, and understanding Arabic essential for deeper Quranic comprehension and daily use.",
    fullDesc: "This beginner-friendly Arabic language course builds a strong foundation in reading, writing, and understanding Arabic. Lessons are designed in a simple and practical way to help learners understand the Quran and use Arabic in daily Islamic life.",
    image: "/images/arabic-language-course-online.webp",
    altText: "Online Arabic Language Course – Learn Quranic Arabic for Beginners and Intermediate Students",
    whatYouLearn: [
      "Arabic reading and writing",
      "Basic grammar rules",
      "Essential vocabulary",
      "Sentence formation",
      "Improved Quran understanding"
    ],
    duration: "6 – 12 Months",
    level: "Beginner to Intermediate",
    summary: "Learn Arabic from scratch with ease. Enhance Quran understanding through language.",
    cta: "Enroll Now and start learning Arabic step by step",
    whoFor: "This course is for anyone who want to learn the language of the Quran. It's suitable for students who can already read Arabic script but want to understand the grammar and structure of the language.",
    curriculumDepth: "Our curriculum covers 'Nahw' (Syntax) and 'Sarf' (Morphology) in a simplified manner. We focus on 'Quranic Arabic'—prioritizing the vocabulary and grammatical structures found in the Holy Book. Students learn how to conjugate verbs, build sentences, and understand the role of different particles in the Arabic language.",
    benefitsExt: "Learning Arabic is the key to unlocking the true beauty of the Quranic miracle. It allows you to appreciate the linguistic precision and eloquence that no translation can ever fully capture. It is also the language of our Prophet (SAW) and the key to understanding Hadith and classical Islamic scholarship."
  },
  {
    title: "New Muslim",
    slug: "new-muslim-guide",
    shortDesc: "A supportive course tailored for new Muslims, covering the basics of Islam, daily prayers, Quran reading, and essential beliefs to help start your spiritual journey.",
    fullDesc: "This supportive course is designed for new Muslims to learn Islam in a clear, simple, and welcoming way. It covers essential beliefs, worship, and daily Islamic practices to help new Muslims feel confident and comfortable in their faith.",
    image: "/images/new-muslim-quran-course-online.webp",
    altText: "New Muslim Quran and Islam Course – Start Your Islamic Journey with Expert Guidance Online",
    whatYouLearn: [
      "Basic Islamic beliefs",
      "How to pray Salah",
      "Quran reading basics",
      "Daily Islamic practices",
      "Living Islam confidently"
    ],
    duration: "2 – 4 Months",
    level: "Beginner",
    summary: "A complete beginner guide for new Muslims. Learn Islam step by step with confidence.",
    cta: "Enroll Now and start your Islamic journey with confidence",
    whoFor: "Specifically designed for reverts (New Muslims), this course provides a safe, non-judgmental space to ask questions and learn the essentials. We know that entering a new faith can be overwhelming, so we take things one step at a time.",
    curriculumDepth: "We start with the 'Five Pillars' and the 'Six Articles of Faith'. A major focus is on practical worship: performing Wudu and learning the movements and recitations of Salah. We also cover basics of 'Halal and Haram' in food and ethics, and how to navigate social and family changes after embracing Islam.",
    benefitsExt: "This course gives you the confidence to practice your faith correctly from day one. It connects you with a knowledgeable mentor who can guide you through the initial challenges of your journey. Most importantly, it helps you build a strong, knowledge-based relationship with Allah."
  },
  {
    title: "Seerat un Nabi",
    slug: "seerat-un-nabi",
    shortDesc: "A heart-touching course that explores the life, character, and teachings of Prophet Muhammad (P.B.U.H), offering guidance and inspiration for everyday life.",
    fullDesc: "This course explores the blessed life of Prophet Muhammad ﷺ, highlighting his character, teachings, and struggles. Students learn practical lessons from Seerah that guide moral conduct and daily life while developing love for the Prophet ﷺ.",
    image: "/images/seerat-un-nabi-course-online.webp",
    altText: "Seerat un Nabi Online Course – Life and Teachings of Prophet Muhammad (PBUH) for All Ages",
    whatYouLearn: [
      "Life of Prophet Muhammad ﷺ",
      "His character and manners",
      "Key Seerah events",
      "Moral and spiritual lessons",
      "Practical guidance for life"
    ],
    duration: "3 – 5 Months",
    level: "Beginner to Intermediate",
    summary: "Learn from the life of the Prophet ﷺ. A source of guidance and inspiration.",
    cta: "Enroll Now and learn from the life of the Prophet ﷺ",
    whoFor: "This course is for every Muslim—child or adult—who wants to increase their love for the Prophet (SAW) by knowing him better. It's for those seeking a role model in their character, leadership, and family life.",
    curriculumDepth: "We follow the chronological life of the Prophet (SAW), from his birth in Makkah to the revelation, the migration to Madinah, and the establishment of the first Islamic society. We highlight his 'Shama-il' (his physical and character traits) and the 'Sunnah' (his way of life) as a practical guide for us today.",
    benefitsExt: "Studying the Seerah is a source of immense inspiration and comfort. It shows us how the Prophet (SAW) handled trials, practiced patience, and showed mercy. It transforms the Prophet (SAW) from a historical figure into a living guide for our own lives, strengthening our identity as members of his Ummah."
  },
  {
    title: "Tajweed and Tarteel",
    slug: "tajweed-rules",
    shortDesc: "A detailed course focused on perfecting Quranic pronunciation (Tajweed) and reciting with rhythm and beauty (Tarteel), following the rules of proper recitation.",
    fullDesc: "This course focuses on perfecting Quran recitation by teaching Tajweed rules and the beauty of Tarteel. Students learn correct pronunciation, articulation points, and rhythmic recitation. Recite the Quran as it was revealed.\n\n**Learning Guides:** Deep dive into our expert guide on [How to Improve Your Tajweed (Practical Tips)](/blog/2) or explore [Makharij for Beginners](/blog/2).",
    image: "/images/quran-tajweed-tarteel-course-online.webp",
    altText: "Online Tajweed Course – Learn Quran with Proper Pronunciation",
    whatYouLearn: [
      "Rules of Tajweed",
      "Makharij and letter characteristics",
      "Correct pronunciation",
      "Beautiful recitation style",
      "Confidence in reciting aloud"
    ],
    duration: "4 – 6 Months",
    level: "Intermediate to Advanced",
    summary: "Perfect your Quran recitation. Recite with accuracy, beauty, and confidence.",
    cta: "Enroll Now and beautify your Quran recitation",
    whoFor: `Reciting the Quran correctly is not just a skill; it is a duty to the Word of Allah. This course is for anyone who can already read the Quran but feels their pronunciation is not quite right, or their recitation lacks the beauty and rhythm it deserves.`,
    curriculumDepth: `The Tajweed and Tarteel curriculum is a deep dive into the 'Science of Recitation'. We follow a structured path that moves from basic sounds to advanced rhythmic beauty:`,
    benefitsExt: `The primary benefit of Tajweed is the preservation of the Quran's meaning. A small slip in pronunciation can change a word from 'heart' to 'dog', which is why learning Tajweed is so vital.`
  },
  {
    title: "Dars e Nizami",
    slug: "islamic-scholarship",
    shortDesc: "A traditional Islamic studies course covering core subjects like Fiqh, Hadith, Tafseer, and Arabic grammar designed to build strong scholarly foundations.",
    fullDesc: "Dars-e-Nizami is a traditional Islamic studies program covering major Islamic sciences. It is designed for serious students seeking scholarly knowledge in Fiqh, Hadith, Tafseer, and Arabic grammar.",
    image: "/images/dars-e-nizami-islamic-scholarship-course.webp",
    altText: "Dars e Nizami Islamic Studies Course Online – Traditional Islamic Scholarship with Expert Scholars",
    whatYouLearn: [
      "Fiqh and Islamic rulings",
      "Hadith studies",
      "Tafseer methodology",
      "Arabic grammar (Nahw & Sarf)",
      "Scholarly Islamic foundation"
    ],
    duration: "5 – 8 Years",
    level: "Advanced",
    summary: "A complete path to Islamic scholarship. Build deep knowledge of Islamic sciences.",
    cta: "Enroll Now and begin your scholarly Islamic journey",
    whoFor: "This is for the 'Tulab-ul-Ilm' (Students of Knowledge) who want to become future leaders, teachers, and scholars of Islam. It is a long-term commitment for those who want to study the religion systematically from its primary sources.",
    curriculumDepth: "The Dars-e-Nizami curriculum is the gold standard for Islamic scholarship. It includes advanced Arabic grammar, Logic (Mantiq), Islamic Jurisprudence (Fiqh), Principles of Fiqh (Usul al-Fiqh), Hadith studies (including the Sihah al-Sittah), and Tafseer. We offer this program in levels, allowing students to progress from foundational years to specialization.",
    benefitsExt: "Graduates of this program gain a deep, comprehensive understanding of Islam that allows them to provide guidance to their communities. It builds critical thinking, linguistic mastery, and a firm grounding in the Islamic intellectual tradition, enabling them to navigate modern challenges with classical wisdom."
  },
  {
    title: "Short Shariah",
    slug: "basic-fiqh",
    shortDesc: "A concise course introducing the basic principles of Islamic law, covering daily practices, ethics, and worship according to the teachings of the Quran and Sunnah.",
    fullDesc: "This concise course introduces the basic principles of Islamic law in a simple and practical way. It focuses on daily worship, ethics, and personal responsibilities according to Quran and Sunnah.",
    image: "/images/short-shariah-course-online.webp",
    altText: "Short Shariah Course Online – Learn Basic Islamic Law and Daily Practices with Qualified Teachers",
    whatYouLearn: [
      "Basic Shariah principles",
      "Halal and Haram rules",
      "Daily Islamic practices",
      "Ethics and manners",
      "Living by Sunnah"
    ],
    duration: "1 – 2 Months",
    level: "Beginner",
    summary: "Simple and practical Shariah learning. Guidance for everyday Islamic life.",
    cta: "Enroll Now and learn Shariah for daily life",
    whoFor: "For busy Muslims who want to ensure their daily lives are aligned with Islamic law but don't have the time for a full scholarly program. It's for those who want clear answers on the essentials of worship and social dealings.",
    curriculumDepth: "We cover the 'Fiqh of Worship' (the rulings of Salah, Zakat, Fasting, and Hajj) and the 'Fiqh of Transactions' (basic ethics of business and family law). The focus is on the most common issues a Muslim faces in their daily life in a modern environment.",
    benefitsExt: "This course provides peace of mind that your worship is valid and your earnings are Halal. It simplifies complex legal concepts into actionable knowledge, helping you live a life that is pleasing to Allah while fulfilling your worldly responsibilities."
  },
  {
    title: "Farz-e-Uloom",
    slug: "essential-knowledge",
    shortDesc: "An essential course covering the basic Islamic knowledge every Muslim must know like beliefs, prayer, purification, and daily obligations in light of the Shariah.",
    fullDesc: "This essential course covers the basic Islamic knowledge that every Muslim must know. It explains beliefs, worship, and obligations clearly to ensure correct practice in daily life.",
    image: "/images/farz-e-uloom-essential-islamic-knowledge.webp",
    altText: "Online Islamic Classes for Children – Learn Dua and Salah Online",
    whatYouLearn: [
      "Basic Islamic beliefs",
      "Purification and cleanliness",
      "Correct method of Salah",
      "Fasting and obligations",
      "Essential daily rulings"
    ],
    duration: "2 – 3 Months",
    level: "Beginner",
    summary: "Essential Islamic knowledge for every Muslim. Learn what is obligatory in daily life.",
    cta: "Enroll Now and complete your essential Islamic knowledge",
    whoFor: "Seeking the essential knowledge of religion is an individual obligation (Farz al-Ayn) upon every Muslim. This course is for everyone who wants to fulfill this obligation and ensure they have the minimum required knowledge to be a practicing Muslim.",
    curriculumDepth: "We cover 'Aqaid' (Beliefs) to ensure your Tawheed is sound, and 'Masail' (Rulings) regarding Taharah (Purification) and Salah. We also touch upon the basic rights of parents, neighbors, and fellow Muslims, as well as the 'sins of the heart' to avoid.",
    benefitsExt: "This course is your spiritual insurance. It protects you from the major mistakes that can nullify your worship. It gives you a firm footing in your faith and prepares you to face the challenges of life with a clear Islamic perspective."
  },
  {
    title: "Urdu Language Course",
    slug: "urdu-language",
    shortDesc: "A structured, deep-dive language course designed to take students from absolute basics to advanced fluency in Urdu. Perfect for non-native speakers who wish to connect with their heritage, academic goals, or professional needs.",
    fullDesc: "Our Urdu Language Course is one of the most comprehensive online programs available, focusing on the four core pillars of language mastery: speaking, reading, writing, and comprehension. Using a modern, interactive teaching methodology, we move beyond simple memorization to ensure students truly understand the nuances of the language. \n\nStarting with the unique Urdu script and phonetics, learners progress to building complex sentences, mastering essential grammar rules, and developing a rich vocabulary for daily use. All sessions are 1-on-1, allowing the teacher to adapt the pace and style to the student's individual learning curve. Whether you are a child starting from scratch or an adult looking to polish your formal Urdu skills, our certified native teachers provide the personalized guidance required for success.\n\n**Learning Guides:** Includes our exclusive [Complete Urdu Language Guide – Master Urdu Fast](/contact) which provides step-by-step instructions for effective retention and daily practice routines.",
    image: "/images/urdu-language-course-online.webp",
    bannerImage: "/images/urdu-language-course-banner.webp",
    altText: "Urdu Language Course for Kids and Adults – Learn to Speak, Read, and Write Urdu Online at Almaas Academy",
    whatYouLearn: [
      "Urdu Alphabet & Phonetics (Huroof-e-Tahajji)",
      "Correct Pronunciation & Articulation",
      "Building Core Vocabulary & Daily Phrases",
      "Grammar Essentials: Tenses, Nouns, & Verbs",
      "Reading Fluency with Graded Text",
      "Creative Writing & Formal Script Practice",
      "Interactive Speaking & Social Conversation",
      "Advanced Urdu: Poetry, Prose & Literature",
      "Regular Assessments & Progress Tracking",
      "Professional Completion Certificate"
    ],
    duration: "Flexible (3–12 Months)",
    level: "Beginner to Advanced",
    summary: "A complete journey from the first letter to advanced fluency. Master the beauty of Urdu with expert native teachers.",
    cta: "Enroll Now and join the thousands of students mastering the language of poetry and grace",
    whoFor: "This course is specifically curated for English-speaking students, including children who want to connect with their cultural roots and adults who require Urdu for personal interest, travel, or career advancement. It is perfect for those who have zero prior experience with the Arabic/Urdu script, as we start from the very foundation. It is also highly beneficial for students of Islamic history and South Asian literature who wish to access original texts.",
    curriculumDepth: "The curriculum is divided into three major phases: Foundations (Alphabet, basic sounds, and simple words), Intermediate (Grammar, sentence formation, and daily dialogs), and Advanced (Complex literature, poetry analysis, and formal presentation). Each phase is supported by digital worksheets, audio-visual aids, and real-time feedback. We emphasize practical application, so students start speaking simple sentences from the very first week.",
    benefitsExt: "Beyond linguistic proficiency, this course enhances cognitive flexibility and memory. For children, it builds a bridge to their family heritage and identity. For professionals, it opens doors to communication in one of the most widely spoken languages in South Asia. Graduates will not only be able to communicate effectively but will also gain a deep appreciation for the rich cultural nuances and beautiful literature that Urdu offers."
  }
];
const LogoImage = ({ className }) => (
  <img src="/images/almaas-online-quran-academy-logo.webp" alt="Almaas Online Quran Academy – Best Online Quran Academy for Kids and Adults" className={className} width="64" height="64" />
);


const Header = ({ scrolled, menuOpen, setMenuOpen, navigateTo, setShowPopup }) => {
  const location = useLocation();
  const isBlogDetail = location.pathname.startsWith('/blog/');
  if (isBlogDetail) return null;

  const isHome = location.pathname === '/' || location.pathname === '';
  
  // Pages that explicitly use the dark navy hero section at the top
  const isDarkHeroPage = isHome || ['/usa', '/uk', '/uae', '/usa/', '/uk/', '/uae/', '/ramadan-quran-classes'].includes(location.pathname);

  // Reversible Style - Old: ${scrolled ? 'bg-offwhite shadow-sm' : 'bg-offwhite/95'}
  const headerBg = scrolled 
    ? 'bg-white/70 backdrop-blur-md shadow-lg border-b border-white/20' 
    : (isDarkHeroPage ? 'bg-white/5 backdrop-blur-[6px] border-b border-white/5' : 'bg-white shadow-sm');

  const textColor = (scrolled || !isDarkHeroPage) ? 'text-navy' : 'text-white';
  const subTextColor = (scrolled || !isDarkHeroPage) ? 'text-darkgray' : 'text-white/70';

  return (
    <header className={`fixed w-full top-0 z-40 transition-all duration-500 ${headerBg} ${textColor}`}>
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 sm:gap-4">
            <LogoImage className="h-12 w-12 sm:h-16 sm:w-16" />
            <div>
              <div className={`text-lg sm:text-xl font-bold transition-colors ${textColor}`}>ALMAAS ONLINE</div>
              <p className={`text-xs sm:text-sm font-medium transition-colors ${subTextColor}`}>QURAN ACADEMY</p>
            </div>
          </div>
          <nav className="hidden lg:flex items-center gap-8">
            <button onClick={() => navigateTo('/')} className={`font-medium transition-colors hover:text-gold ${textColor}`}>Home</button>
            <button onClick={() => navigateTo('/courses')} className={`font-medium transition-colors hover:text-gold ${textColor}`}>Courses</button>
            <button onClick={() => navigateTo('/pricing')} className={`font-medium transition-colors hover:text-gold ${textColor}`}>Pricing</button>
            <button onClick={() => navigateTo('/blogs')} className={`font-medium transition-colors hover:text-gold ${textColor}`}>Blogs</button>
            <button onClick={() => navigateTo('/faq')} className={`font-medium transition-colors hover:text-gold ${textColor}`}>FAQ</button>
            <button onClick={() => navigateTo('/reviews')} className={`font-medium transition-colors hover:text-gold ${textColor}`}>Reviews</button>
            <button onClick={() => navigateTo('/contact')} className={`font-medium transition-colors hover:text-gold ${textColor}`}>Contact</button>
            <button onClick={() => setShowPopup(true)} className="bg-navy text-white px-6 py-3.5 md:py-2.5 rounded-lg font-bold shadow-lg hover:bg-navy/90 transition-all">Start Free Trial</button>
          </nav>
          <button onClick={() => setMenuOpen(!menuOpen)} className={`lg:hidden p-2 transition-colors ${textColor}`}>
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      {menuOpen && (
        <div className="lg:hidden mt-4 pb-4 bg-white/80 backdrop-blur-xl rounded-2xl border-2 border-navy/20 shadow-2xl">
          <div className="flex flex-col gap-2 p-4">
            <button onClick={() => navigateTo('/')} className="text-darkgray hover:text-navy py-3 px-4 rounded-lg text-left font-medium">Home</button>
            <button onClick={() => navigateTo('/courses')} className="text-darkgray hover:text-navy py-3 px-4 rounded-lg text-left font-medium">Courses</button>
            <button onClick={() => navigateTo('/pricing')} className="text-darkgray hover:text-navy py-3 px-4 rounded-lg text-left font-medium">Pricing</button>
            <button onClick={() => navigateTo('/blogs')} className="text-darkgray hover:text-navy py-3 px-4 rounded-lg text-left font-medium">Blogs</button>
            <button onClick={() => navigateTo('/faq')} className="text-darkgray hover:text-navy py-3 px-4 rounded-lg text-left font-medium">FAQ</button>
            <button onClick={() => navigateTo('/reviews')} className="text-darkgray hover:text-navy py-3 px-4 rounded-lg text-left font-medium">Reviews</button>
            <button onClick={() => navigateTo('/contact')} className="text-darkgray hover:text-navy py-3 px-4 rounded-lg text-left font-medium">Contact</button>
            <button onClick={() => setShowPopup(true)} className="bg-navy text-white px-6 py-3 rounded-lg font-bold mt-2">Start Free Trial</button>
          </div>
        </div>
      )}
    </div>
    </header>
  );
};

const Footer = ({ navigateTo }) => (
  <footer className="bg-[#050b1a] text-white/70 py-14 px-4 relative overflow-hidden border-t-2 border-gold/40">
    {/* Sophisticated Aesthetic Background */}
    <div className="absolute inset-0 opacity-20 group">
      {/* Mesh Gradient Base */}
      <div className="absolute inset-0 bg-[radial-gradient(at_0%_0%,#1a365d_0,transparent_50%),radial-gradient(at_50%_0%,#002147_0,transparent_50%),radial-gradient(at_100%_0%,#1a365d_0,transparent_50%)]"></div>
      
      {/* Islamic Geometric Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ 
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l15 15-15 15-15-15L30 0zm0 60l15-15-15-15-15 15 15 15zM0 30l15-15 15 15-15 15L0 30zm60 0l-15-15-15 15 15 15 15-15z' fill='%23d4af37' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        backgroundSize: '80px 80px'
      }}></div>
      
      {/* Abstract Golden Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gold/10 rounded-full blur-[120px] -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-navy/40 rounded-full blur-[100px] translate-y-1/2"></div>
    </div>

    <div className="max-w-7xl mx-auto relative z-10">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/5 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10 p-2 transform hover:rotate-3 transition-transform duration-500">
              <LogoImage className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="text-white font-black text-xl leading-none tracking-tight">ALMAAS <span className="text-gold">ONLINE</span></div>
              <div className="text-gold/50 text-[10px] font-black tracking-[0.4em] mt-2 uppercase">Quran Academy</div>
            </div>
          </div>
          <p className="text-sm leading-relaxed opacity-60 font-medium max-w-xs">
            Spreading the light of Quranic wisdom across the globe through expert-led, personalized online education for all generations.
          </p>
          <div className="flex gap-4">
            {[
              { icon: Facebook, href: "https://www.facebook.com/almaasonlinequranacademy", label: "Facebook", color: "hover:text-blue-500" },
              { icon: X, href: "https://x.com/Almaas_Academy?s=20", label: "X", color: "hover:text-white" },
              { icon: Instagram, href: "https://www.instagram.com/almaasonlinequranacademy", label: "Instagram", color: "hover:text-pink-500" },
              { icon: Youtube, href: "https://youtube.com/@almaasonlinequranacademy", label: "YouTube", color: "hover:text-red-500" },
              { icon: Linkedin, href: "https://www.linkedin.com/company/almaas-online-quran-academy/", label: "LinkedIn", color: "hover:text-blue-600" }
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className={`text-white/40 ${social.color} transition-all duration-300 hover:-translate-y-1`}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-black mb-8 text-xs uppercase tracking-[0.3em] flex items-center gap-3">
            <span className="w-6 h-px bg-gold/50"></span>
            Quick Links
          </h4>
          <div className="flex flex-col gap-4">
            {['Home', 'Courses', 'Pricing', 'Reviews', 'Blogs', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => navigateTo(item === 'Home' ? '/' : `/${item.toLowerCase()}`)}
                className="text-[13px] font-semibold hover:text-gold text-left transition-colors w-fit flex items-center gap-2 group"
              >
                <ChevronRight className="w-3 h-3 text-gold/30 group-hover:text-gold transition-colors" />
                {item}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-black mb-8 text-xs uppercase tracking-[0.3em] flex items-center gap-3">
            <span className="w-6 h-px bg-gold/50"></span>
            Policies
          </h4>
          <div className="flex flex-col gap-4">
            {[
              { name: 'Privacy Policy', path: '/privacy-policy' },
              { name: 'Terms & Conditions', path: '/terms-and-conditions' },
              { name: 'FAQ', path: '/faq' },
              { name: 'Support', path: '/contact' }
            ].map((item) => (
              <button
                key={item.name}
                onClick={() => navigateTo(item.path)}
                className="text-[13px] font-semibold hover:text-gold text-left transition-colors w-fit flex items-center gap-2 group"
              >
                <ChevronRight className="w-3 h-3 text-gold/30 group-hover:text-gold transition-colors" />
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-black mb-8 text-xs uppercase tracking-[0.3em] flex items-center gap-3">
            <span className="w-6 h-px bg-gold/50"></span>
            Contact
          </h4>
          <div className="space-y-6">
            <a href="tel:+923152267416" className="flex items-center gap-4 text-sm font-semibold hover:text-gold transition-colors group">
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-all duration-500">
                <Phone className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-white/30 uppercase tracking-widest leading-none mb-1">Call Us</span>
                +92 315 2267416
              </div>
            </a>
            <a href="mailto:contact@almaasonlinequranacademy.online" className="flex items-center gap-4 text-sm font-semibold hover:text-gold transition-colors group">
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-all duration-500">
                <Mail className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-white/30 uppercase tracking-widest leading-none mb-1">Email Us</span>
                Academic Support
              </div>
            </a>
            <div className="pt-2 flex items-center gap-3">
              <div className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-gold"></span>
              </div>
              <span className="text-[11px] font-black uppercase tracking-[0.2em] text-white/40">Available 24/7 Worldwide</span>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-6 opacity-30">
          <Globe className="w-4 h-4" />
          <Shield className="w-4 h-4" />
          <Award className="w-4 h-4" />
          <CheckCircle className="w-4 h-4" />
        </div>
        <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20">
          © 2026 ALMAAS ONLINE QURAN ACADEMY. SECURED BY SSL.
        </p>
      </div>
    </div>
  </footer>
);

const EnrollPopup = ({ showPopup, setShowPopup, handleSubmit, formStatus, COURSES }) => {
  if (!showPopup) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-navy/80 backdrop-blur-sm" onClick={() => setShowPopup(false)}></div>
      <div className="bg-navy rounded-3xl p-8 max-w-xl w-full relative z-10 border border-gold/20 shadow-2xl overflow-y-auto max-h-[90vh]">
        <button onClick={() => setShowPopup(false)} className="absolute top-6 right-6 text-white/50 hover:text-white transition">
          <X className="w-8 h-8" />
        </button>
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black text-white mb-2">Start Your Journey</h2>
          <p className="text-white/60">Fill the form for 3 FREE trial classes</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" name="_honeypot" style={{ display: 'none' }} />
          <div className="grid grid-cols-2 gap-4">
            <input type="text" name="firstName" placeholder="First Name" className="px-4 py-3 rounded-lg bg-offwhite/10 border border-white/20 text-white placeholder-white/60 focus:outline-none" required />
            <input type="text" name="lastName" placeholder="Last Name" className="px-4 py-3 rounded-lg bg-offwhite/10 border border-white/20 text-white placeholder-white/60 focus:outline-none" required />
          </div>
          <input type="email" name="email" placeholder="Email" className="w-full px-4 py-3 rounded-lg bg-offwhite/10 border border-white/20 text-white placeholder-white/60 focus:outline-none" required />
          <select name="course" className="w-full px-4 py-3 rounded-lg bg-offwhite/10 border border-white/20 text-white focus:outline-none" required>
            <option value="" className="text-gray-900">Select Course</option>
            {COURSES && COURSES.map((c, i) => <option key={i} value={c.value} className="text-gray-900">{c.title}</option>)}
          </select>
          <input type="tel" name="phone" placeholder="Phone" className="w-full px-4 py-3 rounded-lg bg-offwhite/10 border border-white/20 text-white placeholder-white/60 focus:outline-none" required />
          <textarea name="message" placeholder="Message" rows="3" className="w-full px-4 py-3 rounded-lg bg-offwhite/10 border border-white/20 text-white placeholder-white/60 focus:outline-none resize-none"></textarea>
          <button
            type="submit"
            disabled={formStatus.submitting}
            className="w-full bg-navy text-white md:bg-gradient-to-r md:from-gold md:to-amber-600 md:text-navy py-5 md:py-4 rounded-lg font-bold shadow-xl hover:from-gold hover:to-amber-500 transition disabled:opacity-50"
          >
            {formStatus.submitting ? 'Sending...' : 'Submit Form'}
          </button>
          {formStatus.success && (
            <div className="p-3 bg-green-500/20 text-green-200 rounded-lg text-center font-bold text-sm">
              Your request has been submitted. We will contact you soon.
            </div>
          )}
          {formStatus.error && (
            <div className="p-3 bg-red-500/20 text-red-200 rounded-lg text-center font-bold text-sm">
              {formStatus.error}
            </div>
          )}
        </form>
      </div>
    </div>
  );
};


const CoursesPage = ({ COURSES_DETAILED, navigateTo }) => (
  <div className="min-h-screen" style={{ background: 'linear-gradient(160deg, #FDFBF7 0%, #f3f0e8 50%, #FDFBF7 100%)' }}>
    <Helmet>
      <title>Our Quran Courses | Comprehensive Islamic Education Online</title>
      <meta name="description" content="Explore our range of online Quran and Islamic courses including Qaida, Hifz, Tajweed, and Arabic language for all ages." />
      <link rel="canonical" href="https://www.almaasonlinequranacademy.online/courses" />
    </Helmet>

    {/* Hero Header Section */}
    <div style={{ background: 'linear-gradient(135deg, #0A1D37 0%, #112649 60%, #0A1D37 100%)' }} className="pt-28 pb-16 px-4 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l15 15-15 15-15-15L30 0zm0 60l15-15-15-15-15 15 15 15zM0 30l15-15 15 15-15 15L0 30zm60 0l-15-15-15 15 15 15 15-15z' fill='%23C5A059' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        backgroundSize: '60px 60px'
      }}></div>
      {/* Glow blobs */}
      <div className="absolute top-0 left-1/4 w-80 h-80 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(197,160,89,0.15) 0%, transparent 70%)' }}></div>
      <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(197,160,89,0.10) 0%, transparent 70%)' }}></div>
      <div className="max-w-7xl mx-auto relative z-10 text-center">
        <h1 className="text-5xl font-black text-white mb-4">Our Courses</h1>
        <p className="text-lg mb-0" style={{ color: 'rgba(255,255,255,0.65)' }}>Explore our comprehensive Islamic education programs</p>
      </div>
    </div>

    {/* Courses List */}
    <div className="pb-24 px-4" style={{ paddingTop: '3.5rem' }}>
      <div className="max-w-7xl mx-auto">
        <div className="space-y-8">
          {COURSES_DETAILED.map((course, idx) => (
            <div
              key={idx}
              className="rounded-2xl overflow-hidden relative"
              style={{
                background: '#ffffff',
                border: '1px solid rgba(10,29,55,0.08)',
                boxShadow: '0 2px 16px rgba(10,29,55,0.06), 0 1px 3px rgba(10,29,55,0.04)',
                transition: 'transform 0.28s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.28s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 20px 48px rgba(10,29,55,0.14), 0 6px 16px rgba(10,29,55,0.08)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 16px rgba(10,29,55,0.06), 0 1px 3px rgba(10,29,55,0.04)';
              }}
            >
              {/* Top gold accent bar */}
              <div style={{ height: '4px', background: 'linear-gradient(90deg, #C5A059 0%, #e8c97a 50%, #C5A059 100%)' }}></div>

              <div className="md:flex">
                {/* Image column */}
                <div className="md:w-2/5 relative" style={{ minHeight: '300px' }}>
                  <div className="absolute inset-0 overflow-hidden">
                    <img
                      src={course.image}
                      alt={course.altText}
                      className="w-full h-full object-cover"
                      style={{ transition: 'transform 0.5s ease' }}
                      onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.07)'; }}
                      onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
                    />
                  </div>
                  {/* Dark gradient overlay bottom */}
                  <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(10,29,55,0.55) 0%, transparent 45%)' }}></div>
                  {/* Right fade toward content */}
                  <div className="absolute inset-0 pointer-events-none hidden md:block" style={{ background: 'linear-gradient(to right, transparent 70%, rgba(255,255,255,0.15) 100%)' }}></div>
                  {/* Gold numbered badge */}
                  <div
                    className="absolute top-4 left-4 flex items-center justify-center font-black text-white rounded-full z-10"
                    style={{
                      width: '46px', height: '46px', fontSize: '15px',
                      background: 'linear-gradient(135deg, #C5A059 0%, #a8843a 100%)',
                      boxShadow: '0 4px 14px rgba(197,160,89,0.55)',
                      border: '2.5px solid rgba(255,255,255,0.45)',
                    }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  {/* Duration chip */}
                  <div
                    className="absolute bottom-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-white z-10"
                    style={{ background: 'rgba(10,29,55,0.78)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.18)' }}
                  >
                    <Clock className="w-3.5 h-3.5" style={{ color: '#C5A059' }} />
                    {course.duration}
                  </div>
                </div>

                {/* Content column */}
                <div className="md:w-3/5 p-7 flex flex-col justify-between" style={{ minHeight: '300px' }}>
                  <div>
                    {/* Title + level badge row */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h3 className="text-2xl font-black leading-snug" style={{ color: '#0A1D37' }}>{course.title}</h3>
                      <span
                        className="flex-shrink-0 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider mt-0.5"
                        style={{
                          background: 'linear-gradient(135deg, rgba(197,160,89,0.18) 0%, rgba(197,160,89,0.06) 100%)',
                          color: '#7A5520',
                          border: '1px solid rgba(197,160,89,0.35)',
                        }}
                      >
                        {course.level}
                      </span>
                    </div>

                    {/* Short description */}
                    <p className="text-sm leading-relaxed mb-5" style={{ color: '#4B5563' }}>{course.shortDesc}</p>

                    {/* Gold divider */}
                    <div className="mb-4" style={{ height: '1px', background: 'linear-gradient(90deg, rgba(197,160,89,0.35) 0%, transparent 100%)' }}></div>

                    {/* What You Will Learn — pill tags */}
                    <div className="mb-5">
                      <div className="flex items-center gap-2 mb-3">
                        <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: '#C5A059' }} />
                        <span className="text-xs font-black uppercase tracking-widest" style={{ color: '#0A1D37' }}>What You Will Learn</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {course.whatYouLearn.map((item, i) => (
                          <span
                            key={i}
                            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
                            style={{
                              background: 'linear-gradient(135deg, #f9f6f0 0%, #f1ece0 100%)',
                              color: '#374151',
                              border: '1px solid rgba(197,160,89,0.28)',
                            }}
                          >
                            <span style={{ color: '#C5A059', fontWeight: 900, fontSize: '10px' }}>✦</span>
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Summary quote block */}
                    <div
                      className="flex items-start gap-3 px-4 py-3.5 rounded-xl mb-5"
                      style={{
                        background: 'linear-gradient(135deg, rgba(10,29,55,0.03) 0%, rgba(197,160,89,0.05) 100%)',
                        borderLeft: '3px solid #C5A059',
                      }}
                    >
                      <span className="text-3xl leading-none flex-shrink-0" style={{ color: '#C5A059', fontFamily: 'Georgia, serif', marginTop: '-4px' }}>“</span>
                      <p className="text-sm italic" style={{ color: '#4B5563' }}>{course.summary}</p>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={() => navigateTo(`/courses/${course.slug}`)}
                    className="self-start flex items-center gap-2 text-sm font-bold px-6 py-3 rounded-xl text-white"
                    style={{
                      background: 'linear-gradient(135deg, #0A1D37 0%, #112952 100%)',
                      boxShadow: '0 4px 16px rgba(10,29,55,0.3)',
                      transition: 'transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = 'scale(1.04)';
                      e.currentTarget.style.boxShadow = '0 8px 28px rgba(10,29,55,0.4)';
                      e.currentTarget.style.background = 'linear-gradient(135deg, #112952 0%, #1c3e76 100%)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = 'scale(1)';
                      e.currentTarget.style.boxShadow = '0 4px 16px rgba(10,29,55,0.3)';
                      e.currentTarget.style.background = 'linear-gradient(135deg, #0A1D37 0%, #112952 100%)';
                    }}
                  >
                    <BookOpen className="w-4 h-4" />
                    Learn More About {course.title}
                    <ChevronRight className="w-4 h-4" style={{ color: '#C5A059' }} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// --- PAGE COMPONENTS ---

const ReviewForm = ({ handleReviewSubmit, newReview, setNewReview, reviewStatus }) => (
  <div id="review-form" className="max-w-2xl mx-auto bg-navy rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
    <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
    <div className="relative z-10">
      <h3 className="text-3xl font-black text-white mb-2 text-center">Leave a Review</h3>
      <p className="text-white/70 text-center mb-8">Your feedback helps us improve our service</p>
      <form onSubmit={handleReviewSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <input type="text" placeholder="Your Name" className="bg-white/10 border border-white/20 rounded-xl px-6 py-4 text-white placeholder-white/50 focus:outline-none focus:border-gold" value={newReview.name} onChange={(e) => setNewReview({ ...newReview, name: e.target.value })} required />
          <div className="bg-white/10 border border-white/20 rounded-xl px-6 py-4 flex items-center justify-between"><span className="text-white/50 text-sm">Rating:</span><select className="bg-transparent text-gold font-bold focus:outline-none cursor-pointer" value={newReview.rating} onChange={(e) => setNewReview({ ...newReview, rating: parseInt(e.target.value) })}>{[5, 4, 3, 2, 1].map(n => <option key={n} value={n} className="bg-navy text-gold">{n} Stars</option>)}</select></div>
        </div>
        <textarea placeholder="Tell us about your experience..." rows="4" className="w-full bg-white/10 border border-white/20 rounded-xl px-6 py-4 text-white placeholder-white/50 focus:outline-none focus:border-gold resize-none" value={newReview.text} onChange={(e) => setNewReview({ ...newReview, text: e.target.value })} required></textarea>
        <button type="submit" disabled={reviewStatus.submitting} className="w-full bg-gold text-navy py-5 rounded-xl font-black text-xl hover:bg-gold/90 transition transform hover:-translate-y-1 shadow-2xl disabled:opacity-50">{reviewStatus.submitting ? 'Posting...' : 'Post My Review'}</button>
        {reviewStatus.success && <div className="p-4 bg-green-500/20 text-green-200 rounded-xl text-center font-bold">Thank you! Your review has been posted successfully.</div>}
      </form>
    </div>
  </div>
);

const TrustCredibilitySection = ({ selectedRegion, REGION_CONFIGS }) => {
  const currentRegion = REGION_CONFIGS[selectedRegion] || REGION_CONFIGS['USA'];
  const isWesternMarket = ['UK', 'USA', 'Canada', 'Australia'].includes(currentRegion.name);

  const credentials = [
    {
      icon: Award,
      title: "Ijazah Certified Tutors",
      desc: "Our teachers hold multiple Ijazahs in Quran recitation and Tajweed from world-renowned scholars, ensuring authentic learning."
    },
    {
      icon: MessageCircle,
      title: "Fluent English Speakers",
      desc: "Our tutors are native-level English speakers, ensuring clear communication and effective instruction for students worldwide."
    }
  ];

  return (
    <section className="py-24 px-4 bg-white border-y border-navy/5 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">
        <div className="inline-block bg-navy/5 text-navy px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-6">Expertise & Qualification</div>
        <h2 className="text-4xl md:text-5xl font-black text-navy mb-4">Highly Qualified & Vetted Tutors</h2>
        <p className="text-darkgray text-lg mb-16 max-w-2xl mx-auto">We hand-pick our teachers to ensure the highest standards of E-E-A-T (Experience, Expertise, Authoritativeness, and Trustworthiness) for your family.</p>

        {isWesternMarket && (
          <div className="mb-16 inline-flex flex-wrap items-center justify-center gap-4 bg-gold/5 border-2 border-gold/20 p-2 sm:p-1 pr-6 rounded-3xl sm:rounded-full text-navy font-black text-sm md:text-base group hover:border-gold/40 transition-colors">
            <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-navy shadow-lg"><Shield className="w-5 h-5" /></div>
            <span className="py-2">Tutors specialized in Western Student Pedagogy – 100% English Medium Instruction</span>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {credentials.map((cred, idx) => {
            const Icon = cred.icon;
            return (
              <div key={idx} className="bg-offwhite/50 p-10 rounded-[40px] border-2 border-transparent hover:border-gold/30 transition-all duration-300 shadow-sm hover:shadow-xl group relative overflow-hidden text-center">
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-gold/5 rounded-full blur-2xl group-hover:bg-gold/10 transition-colors"></div>
                <div className="w-20 h-20 bg-navy rounded-3xl flex items-center justify-center mb-8 mx-auto transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                  <Icon className="w-10 h-10 text-gold" />
                </div>
                <h3 className="text-2xl font-black text-navy mb-4">{cred.title}</h3>
                <p className="text-darkgray leading-relaxed text-sm md:text-base">{cred.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const MeetOurTeam = () => {
  const team = [
    {
      name: "Hafiz Syed Raheel Shah",
      role: "Founder & CEO",
      bio: "Hafiz-ul-Quran with eight years of teaching experience. Serving as Founder and CEO, he combines traditional scholarship with technical expertise, graduating in Computer Science from SZABIST University.",
      image: "/images/team/raheel.webp",
      link: "https://raheeljamal.vercel.app"
    },
    {
      name: "Hafiz Muhammad Huzaifa Ansari",
      role: "Aalim & Arabic Specialist",
      bio: "Aalim and Hafiz-ul-Quran with eight years of experience. Proficient in Arabic teaching and Shariah courses, he brings deep academic weight. Currently pursuing CMA qualifications.",
      image: "/images/team/huzaifa.webp"
    },
    {
      name: "Hafiz Usaid Siddiqui",
      role: "Senior Manager & Trainer",
      bio: "Hafiz-ul-Quran with five years of experience. Worked as a tutor, trainer, and senior manager in various online academies, overseeing pedagogical quality and staff training.",
      image: "/images/team/usaid.webp"
    },
    {
      name: "Hafiz Syed Subhan Shah",
      role: "Senior Quran Tutor",
      bio: "Hafiz-ul-Quran with five years of specialized experience. Having taught in numerous online academies, he brings a patient and effective approach to one-on-one student mentorship.",
      image: "/images/team/subhan.webp"
    }
  ];

  return (
    <section className="py-24 px-4 bg-offwhite relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent"></div>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="inline-block bg-navy/5 text-navy px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-8 border border-navy/10 shadow-sm backdrop-blur">
            Academic Excellence
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-navy mb-6 tracking-tight leading-none">
            Meet Our <span className="text-gold">Leadership</span>
          </h2>
          <div className="w-24 h-1.5 bg-gold mx-auto mb-6 rounded-full"></div>
          <p className="text-darkgray text-xl font-medium max-w-2xl mx-auto italic">
            Expert educators combining classical scholarship with modern digital pedagogical techniques.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {team.map((member, idx) => (
            <div 
              key={idx} 
              className="group bg-white rounded-[40px] overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-navy/5 flex flex-col h-full relative"
            >
              {/* Profile Image Wrapper */}
              <div className="h-80 bg-white relative overflow-hidden p-6 pb-0">
                <div className="w-full h-full rounded-[30px] overflow-hidden bg-offwhite/50 shadow-inner group-hover:shadow-2xl transition-shadow transition-transform">
                  <img
                    src={member.image}
                    alt={`${member.name} – ${member.role}`}
                    loading="lazy"
                    className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  />
                </div>
                {/* Float Badge */}
                <div className="absolute top-10 right-10 w-10 h-10 bg-gold/90 text-navy rounded-xl flex items-center justify-center shadow-lg rotate-12 group-hover:rotate-0 transition-transform">
                  <Star className="w-5 h-5 fill-navy" />
                </div>
              </div>

              <div className="p-8 pb-10 flex flex-col flex-1 text-center md:text-left">
                <div className="text-gold font-black text-xs uppercase tracking-[0.2em] mb-3">{member.role}</div>
                <h3 className="text-navy font-black text-2xl mb-4 leading-tight group-hover:text-amber-800 transition-colors">
                  {member.name}
                </h3>
                <div className="w-12 h-1 bg-gold/20 mb-4 rounded-full group-hover:w-20 transition-all duration-500"></div>
                <p className="text-darkgray line-clamp-4 text-sm font-medium leading-relaxed mb-8 opacity-80 flex-1 italic group-hover:opacity-100 transition-opacity">
                  "{member.bio}"
                </p>
                {member.link && (
                  <div className="mt-auto">
                    <a href={member.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-navy font-black text-xs uppercase tracking-widest hover:text-gold transition-all group/link">
                      Explore Portfolio 
                      <div className="w-8 h-8 bg-offwhite rounded-full flex items-center justify-center group-hover/link:bg-navy group-hover/link:text-white transition-all">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HomePage = ({ TAGLINES, currentTagline, counts, COURSES_DETAILED, navigateTo, setShowPopup, pricingPlans, FAQS, BLOGS, reviews, activeFaq, setActiveFaq, handleReviewSubmit, newReview, setNewReview, reviewStatus, handleSubmit, formStatus, COURSES, selectedPricingCourse, setSelectedPricingCourse, selectedRegion, REGION_CONFIGS }) => {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "EducationOrganization",
    "name": "Almaas Online Quran Academy",
    "url": "https://www.almaasonlinequranacademy.online/",
    "logo": "https://www.almaasonlinequranacademy.online/images/logo_v2.webp",
    "description": "Almaas Online Quran Academy is a premier educational institution specialized in Tajweed, Hifz, and comprehensive Islamic studies for children and adults worldwide.",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+92-315-2267416",
      "contactType": "customer service"
    },
    "sameAs": [
      "https://www.facebook.com/almaasonlinequranacademy",
      "https://www.instagram.com/almaasonlinequranacademy",
      "https://x.com/Almaas_Academy?s=20"
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Online Quran Academy | Learn Quran Online with Tajweed & Expert Tutors</title>
        <meta name="description" content="Join the best Online Quran Academy for 1-on-1 Quran Lessons with Tajweed. We offer Hifz classes, Islamic Studies, and Arabic for Kids & Adults in USA, UK, Canada & Australia. Start your free trial today!" />
        <link rel="canonical" href="https://www.almaasonlinequranacademy.online/" />
        <meta name="robots" content="index, follow" />
        <meta name="keywords" content="Online Quran Academy, Learn Quran Online, Best Online Quran Classes, Online Quran Tutor, Quran Teaching Online, Quran Classes for Kids, Quran Classes for Adults, One-on-One Quran Lessons, Professional Quran Teacher, Online Quran School, Live Quran Classes, Affordable Quran Classes" />
        <meta property="og:title" content="Online Quran Academy | Learn Quran Online with Tajweed & Expert Tutors" />
        <meta property="og:description" content="Discover the best Online Quran classes for kids and adults. One-on-one personalized Quran lessons scheduled worldwide. 24/7 flexibility. Start for free!" />
        <meta property="og:image" content="https://www.almaasonlinequranacademy.online/images/almaas-online-quran-academy-logo.webp" />
        <meta property="og:url" content="https://www.almaasonlinequranacademy.online/" />

        {/* Advanced Hreflang Implementation */}
        <link rel="alternate" hreflang="en-gb" href="https://www.almaasonlinequranacademy.online/uk/" />
        <link rel="alternate" hreflang="en-us" href="https://www.almaasonlinequranacademy.online/usa/" />
        <link rel="alternate" hreflang="en-ae" href="https://www.almaasonlinequranacademy.online/uae/" />
        <link rel="alternate" hreflang="en-ca" href="https://www.almaasonlinequranacademy.online/quran-classes-canada" />
        <link rel="alternate" hreflang="en-au" href="https://www.almaasonlinequranacademy.online/quran-classes-australia" />
        <link rel="alternate" hreflang="x-default" href="https://www.almaasonlinequranacademy.online/" />

        <script type="application/ld+json">{JSON.stringify(orgSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      {/* Hero Section – Dynamic Carousel */}
      <HeroCarousel setShowPopup={setShowPopup} navigateTo={navigateTo} />

      {/* About Section for SEO Expansion */}
      <section className="py-12 bg-white px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-black text-navy mb-6">About Almaas Online Quran Academy</h2>
          <p className="text-darkgray text-lg leading-relaxed mb-6">
            Welcome to Almaas Online Academy, the leading <strong>Low Cost Online Quran Academy</strong>. We provide professional and <strong>Affordable Quran Classes</strong> for students of all ages. Whether you are a beginner looking to <strong>Learn Quran Online</strong> with Tajweed or seeking <strong>Flexible Timings Quran Classes</strong>, our verified scholars are here to help you achieve your goals from the comfort of your home via <strong>Microsoft Teams</strong>.
          </p>

          <details className="group">
            <summary className="text-navy font-bold cursor-pointer hover:text-gold transition-colors list-none flex items-center justify-center gap-2">
              <span className="group-open:hidden">Read More About Our Mission</span>
              <span className="hidden group-open:inline">Show Less</span>
              <ChevronDown className="w-5 h-5 group-open:rotate-180 transition-transform" />
            </summary>
            <div className="mt-8 text-left space-y-4 text-darkgray animate-in fade-in slide-in-from-top-4 duration-500">
              <p>
                Our mission is to spread the light of the Holy Quran to every corner of the world. At Almaas Academy, we understand that every student has a unique learning pace. That's why we focus on personalized education where certified teachers provide individual attention to ensure proper Tajweed (pronunciation) and deep understanding.
              </p>
              <p>
                With a roster of highly qualified male and female teachers, we cater to a diverse global community. Whether you are a parent looking for a safe and engaging environment for your child to learn Qaida, or an adult seeking to perfect your recitation or memorize the Quran (Hifz), we have a structured curriculum tailored for you.
              </p>
              <p>
                We utilize the latest online teaching tools to make lessons interactive and effective. Our 24/7 availability ensures that you can fit your spiritual growth into your busy lifestyle, no matter where you are in the world. Join thousands of satisfied students and start your journey with the Book of Allah today.
              </p>
            </div>
          </details>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-4 bg-white relative overflow-hidden">
        {/* Dynamic Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-navy/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black text-navy mb-6 tracking-tight leading-none">
              Why Choose <span className="text-gold">Almaas Academy?</span>
            </h2>
            <div className="w-24 h-1.5 bg-gold mx-auto mb-6 rounded-full"></div>
            <p className="text-darkgray text-xl font-medium max-w-2xl mx-auto">We combine traditional Quranic teaching with modern technology to provide the best learning experience.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Award, title: "Verified Quran Scholars", desc: "All teachers are certified Ijazah holders from reputable Islamic universities with years of pedagogical experience.", color: "from-gold/20 to-gold/5" },
              { icon: Shield, title: "Affordable Monthly Fees", desc: "High-quality education should be accessible. We offer various plans with a 100% satisfaction guarantee.", color: "from-navy/10 to-navy/5" },
              { icon: Clock, title: "Total Timing Flexibility", desc: "Our global network of tutors allows us to offer 24/7 classes. Choose your own time slots from anywhere.", color: "from-gold/20 to-gold/5" },
              { icon: Users, title: "Personalized One-on-One", desc: "Focused individual attention on Microsoft Teams, allowing the student to progress at their own comfortable pace.", color: "from-navy/10 to-navy/5" },
              { icon: Globe, title: "Global Digital Campus", desc: "Learn from the comfort of your home. No commute, no stress—just pure Quranic learning on your device.", color: "from-gold/20 to-gold/5" },
              { icon: CheckCircle, title: "3 Free Trial Sessions", desc: "We are confident in our quality. Experience 3 full class sessions for free before making any commitment.", color: "from-navy/10 to-navy/5" }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="group relative p-1 transition-all duration-500 hover:scale-[1.03]">
                  <div className={`h-full bg-gradient-to-br ${item.color} border border-navy/5 rounded-[2.5rem] p-10 flex flex-col items-center text-center group-hover:border-gold/30 transition-all shadow-lg hover:shadow-2xl`}>
                    <div className="w-20 h-20 bg-navy group-hover:bg-gold rounded-3xl flex items-center justify-center mb-8 rotate-3 group-hover:rotate-0 transition-all duration-500 shadow-xl">
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-black text-navy mb-4 group-hover:text-amber-700 transition-colors">{item.title}</h3>
                    <p className="text-darkgray font-medium leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-4 bg-gradient-to-b from-white to-offwhite relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/30 to-transparent"></div>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black text-navy mb-6 tracking-tight leading-none">
              How It <span className="text-gold">Works</span>
            </h2>
            <div className="w-24 h-1.5 bg-gold mx-auto mb-6 rounded-full"></div>
            <p className="text-darkgray text-xl font-medium max-w-2xl mx-auto italic">Get started on your spiritual journey in 4 simple steps</p>
          </div>

          <div className="relative">
            {/* Connection Line (Desktop) */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-navy/5 hidden lg:block -translate-y-1/2 z-0"></div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 relative z-10">
              {[
                { num: "01", title: "Register for Free", desc: "Fill the quick form for your Free Trial Quran Session", icon: UserPlus },
                { num: "02", title: "Teams Setup", desc: "Our team helps you setup Microsoft Teams easily at home", icon: BookOpen },
                { num: "03", title: "Pick Your Plan", desc: "Choose from our Highly Affordable Quran Classes", icon: Clock },
                { num: "04", title: "Start Learning", desc: "Begin your one-to-one personalized Quran Class", icon: Star }
              ].map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div 
                    key={idx} 
                    className="group bg-white border border-navy/5 p-10 rounded-[2.5rem] text-center shadow-xl hover:shadow-2xl hover:scale-[1.05] hover:border-gold/50 transition-all duration-500 relative"
                  >
                    {/* Step Number Badge */}
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-navy text-white rounded-2xl flex items-center justify-center text-lg font-black shadow-lg rotate-12 group-hover:rotate-0 transition-transform duration-500 border-2 border-gold/30">
                      {step.num}
                    </div>

                    <div className="mb-8 relative">
                      <div className="w-24 h-24 bg-offwhite rounded-3xl flex items-center justify-center mx-auto group-hover:bg-navy transition-colors duration-500 shadow-inner">
                        <Icon className="w-12 h-12 text-navy group-hover:text-gold transition-colors duration-500" />
                      </div>
                      {/* Decorative Pulse */}
                      <div className="absolute inset-0 w-24 h-24 bg-navy/5 rounded-3xl mx-auto scale-110 animate-pulse -z-10 group-hover:bg-gold/10"></div>
                    </div>

                    <h3 className="text-2xl font-black text-navy mb-4 group-hover:text-gold transition-colors">{step.title}</h3>
                    <p className="text-darkgray font-medium leading-relaxed">{step.desc}</p>
                    
                    {/* Bottom Accent */}
                    <div className="mt-8 pt-6 border-t border-navy/5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-gold font-black text-sm uppercase tracking-widest">Step {step.num}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-24 px-4 bg-offwhite/50 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black text-navy mb-6 tracking-tight leading-none">
              Our <span className="text-gold">Courses</span>
            </h2>
            <div className="w-24 h-1.5 bg-gold mx-auto mb-6 rounded-full"></div>
            <p className="text-darkgray text-xl font-medium max-w-2xl mx-auto italic">Explore our comprehensive Quran learning programs for all ages and levels.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COURSES_DETAILED.slice(0, 6).map((course, idx) => (
              <div key={idx} className="bg-gradient-to-br from-navy/90 to-navy rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white hover:scale-105 transition-all duration-500 group">
                <div className="h-56 overflow-hidden relative">
                  <img src={course.image} alt={course.altText} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="bg-gold text-navy text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">Featured Course</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-black text-white group-hover:text-gold transition-colors mb-4">{course.title}</h3>
                  <p className="text-white/80 text-sm mb-8 leading-relaxed line-clamp-3">{course.shortDesc}</p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button onClick={() => setShowPopup(true)} className="flex-1 bg-gradient-to-r from-gold to-amber-600 hover:from-white hover:to-white hover:text-navy text-navy py-4 px-4 rounded-2xl font-bold transition-all shadow-lg active:scale-95">Start Now</button>
                    <button onClick={() => navigateTo(`/courses/${course.slug}`)} className="flex-1 bg-white/10 hover:bg-white/20 text-white py-4 px-4 rounded-2xl font-bold transition shadow-lg border border-white/20">Details</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Curriculum Expansion */}
          <div className="max-w-4xl mx-auto mt-20 p-10 bg-white rounded-[3rem] shadow-2xl border border-navy/5">
            <details className="group">
              <summary className="text-2xl font-black text-navy cursor-pointer list-none flex items-center justify-between">
                <span>Our Learning Philosophy</span>
                <div className="w-10 h-10 bg-offwhite rounded-full flex items-center justify-center group-open:rotate-180 transition-transform">
                  <ChevronDown className="w-6 h-6" />
                </div>
              </summary>
              <div className="mt-10 space-y-6 text-darkgray text-lg leading-relaxed">
                <p>
                  At Almaas Online Quran Academy, we believe in a holistic approach to education. We don't just teach reading; we foster a deep, spiritual connection with the Word of Allah.
                </p>
                <div className="grid md:grid-cols-2 gap-10 pt-6">
                  <div className="p-6 bg-offwhite rounded-3xl">
                    <h4 className="font-black text-navy mb-3 uppercase text-sm tracking-widest text-gold text-center md:text-left underline decoration-gold/30">For Beginners</h4>
                    <p className="text-base">Focusing on the 'Noorani Qaida' method with precise emphasis on 'Makharij' (articulation) from day one.</p>
                  </div>
                  <div className="p-6 bg-offwhite rounded-3xl">
                    <h4 className="font-black text-navy mb-3 uppercase text-sm tracking-widest text-gold text-center md:text-left underline decoration-gold/30">Hifz Program</h4>
                    <p className="text-base">Classical 'Dauri' method, combining new memorization with rigorous revision for high retention.</p>
                  </div>
                </div>
              </div>
            </details>
          </div>

          <div className="text-center mt-16">
            <button onClick={() => navigateTo('/courses')} className="bg-navy text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-gold hover:text-navy transition-all shadow-2xl inline-flex items-center gap-3 group">
              Explore All Courses <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 px-4 bg-offwhite relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-transparent via-navy/10 to-transparent"></div>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black text-navy mb-6 tracking-tight leading-none">
              Affordable <span className="text-gold">Pricing</span>
            </h2>
            <div className="w-24 h-1.5 bg-gold mx-auto mb-6 rounded-full"></div>
            <p className="text-darkgray text-xl font-medium max-w-2xl mx-auto italic">Highly affordable Quran plans designed for quality learning and consistency.</p>
          </div>

          <div className="max-w-xl mx-auto mb-20 px-4">
            <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl border border-navy/5 relative group">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-navy text-white px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg border border-gold/30">
                Step 1: Select Your Path
              </div>
              <label className="block text-navy/40 text-[10px] font-black uppercase tracking-[0.3em] mb-4 text-center">Customize Your Learning Experience</label>
              <div className="relative">
                <select
                  value={selectedPricingCourse}
                  onChange={(e) => setSelectedPricingCourse(e.target.value)}
                  className="w-full bg-offwhite border-2 border-transparent focus:border-gold rounded-2xl px-6 py-4 text-navy font-black text-lg focus:outline-none appearance-none cursor-pointer transition-all shadow-inner"
                >
                  {COURSES.map(course => <option key={course.value} value={course.value}>{course.title}</option>)}
                </select>
                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gold">
                  <ChevronDown className="w-6 h-6" />
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {pricingPlans.map((plan, idx) => (
              <div 
                key={idx} 
                className={`group rounded-[3rem] p-12 transition-all duration-500 hover:-translate-y-4 flex flex-col h-full relative overflow-hidden ${
                  plan.popular 
                  ? 'bg-navy text-white shadow-[0_30px_60px_-15px_rgba(10,29,55,0.4)] border-2 border-gold/40 scale-105' 
                  : 'bg-white text-navy shadow-xl border border-navy/5 hover:border-gold/30'
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 py-2 px-10 bg-gold text-navy font-black text-[10px] uppercase tracking-[0.2em] transform rotate-45 translate-x-10 translate-y-6 shadow-xl">
                    BEST VALUE
                  </div>
                )}

                <div className={`text-xs font-black uppercase tracking-[0.3em] mb-6 ${plan.popular ? 'text-gold' : 'text-navy/40'}`}>
                  {plan.tag}
                </div>
                
                <h3 className="text-3xl font-black mb-10 leading-tight">
                  {plan.name}
                </h3>

                <div className="flex flex-col items-start gap-2 mb-12 py-8 border-y border-navy/5 group-hover:border-gold/20 transition-all">
                  <div className="flex items-baseline gap-2">
                    <span className="text-6xl font-black">{plan.price}</span>
                    <span className={`text-xl font-bold ${plan.popular ? 'text-white/60' : 'text-navy/40'}`}>/mo</span>
                  </div>
                  <p className={`text-xs font-bold uppercase tracking-widest ${plan.popular ? 'text-gold' : 'text-gold'}`}>Customized Group Sessions</p>
                </div>

                <ul className="space-y-6 mb-12 flex-1">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${plan.popular ? 'bg-gold/20' : 'bg-navy/5'}`}>
                        <CheckCircle className={`w-4 h-4 ${plan.popular ? 'text-gold' : 'text-navy'}`} />
                      </div>
                      <span className="text-sm font-bold opacity-80 leading-relaxed">{f}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={() => setShowPopup(true)} 
                  className={`w-full py-5 rounded-2xl font-black text-xl transition-all shadow-2xl active:scale-95 ${
                    plan.popular 
                    ? 'bg-gold text-navy hover:bg-white hover:scale-105' 
                    : 'bg-navy text-white hover:bg-gold hover:text-navy hover:scale-105'
                  }`}
                >
                  Start 3 Free Trials
                </button>
                
                <p className={`mt-6 text-center text-[10px] font-black uppercase tracking-widest opacity-40`}>No Registration Fee Required</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Credibility Section */}
      <TrustCredibilitySection selectedRegion={selectedRegion} REGION_CONFIGS={REGION_CONFIGS} />

      {/* Meet Our Team Section */}
      <MeetOurTeam />

      {/* ===== BELOW-THE-FOLD: All wrapped in LazySection — only renders when user scrolls near ===== */}
      <LazySection rootMargin="150px">

        {/* FAQ Excerpt Section */}
        <section className="py-20 px-4 bg-offwhite/50">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-black text-navy mb-12">Got Questions?</h2>
            <div className="space-y-4 text-left">
              {FAQS.slice(0, 4).map((faq, idx) => (
                <div key={idx} className="bg-white border-2 border-navy/10 rounded-2xl overflow-hidden shadow-sm">
                  <button onClick={() => setActiveFaq(activeFaq === idx ? null : idx)} className="w-full p-6 text-left flex justify-between items-center hover:bg-navy/5 transition"><span className="text-navy font-bold text-lg">{faq.q}</span> <ChevronDown className={`w-6 h-6 transform transition ${activeFaq === idx ? 'rotate-180' : ''}`} /></button>
                  {activeFaq === idx && <div className="px-6 pb-6 text-darkgray leading-relaxed border-t border-navy/5 pt-4">{faq.a}</div>}
                </div>
              ))}
            </div>
            <button onClick={() => navigateTo('/faq')} className="mt-12 text-navy font-black flex items-center gap-2 mx-auto hover:text-gold transition text-lg">View All FAQs <ChevronRight className="w-6 h-6" /></button>
          </div>
        </section>

        {/* Blog Excerpt Section */}
        <section className="py-20 px-4 bg-offwhite">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black text-center mb-12">Latest <span className="text-navy">Insights</span></h2>
            <div className="grid md:grid-cols-3 gap-8">
              {BLOGS.slice(0, 3).map(blog => (
                <div key={blog.id} className="bg-white border-2 border-navy/10 hover:border-gold rounded-3xl overflow-hidden transition group shadow-lg flex flex-col">
                  <div className="h-56 bg-navy overflow-hidden transition-all aspect-video border-b-2 border-navy/5">
                    <img src={blog.image} alt={blog.title} loading="lazy" width="600" height="340" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                  </div>
                  <div className="p-8 flex flex-col flex-1">
                    <span className="text-gold font-bold text-xs uppercase tracking-widest mb-2">{blog.date}</span>
                    <h3 className="text-xl font-black text-navy mb-4 group-hover:text-gold transition-colors">{blog.title}</h3>
                    <p className="text-darkgray text-sm mb-6 line-clamp-3">{blog.excerpt}</p>
                    <div className="mt-auto">
                      <button onClick={() => navigateTo(`/blog/${blog.id}`)} className="text-navy font-black flex items-center gap-2 hover:text-gold transition">Read More <ChevronRight className="w-4 h-4" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <button onClick={() => navigateTo('/blogs')} className="bg-navy/5 text-navy px-8 py-3 rounded-xl font-black hover:bg-navy hover:text-white transition inline-flex items-center gap-2">Explore All Articles <ChevronRight className="w-5 h-5" /></button>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="py-20 px-4 bg-offwhite/50 border-t border-navy/5">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-black mb-4">What Our <span className="text-navy">Students Say</span></h2>
              <div className="flex justify-center text-gold gap-1 mb-4">{[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-gold" />)}</div>
              <p className="text-darkgray text-lg font-medium">Real feedback from our global community</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {reviews.slice(0, 6).map((review) => (
                <div key={review.id} className="bg-white p-8 rounded-3xl shadow-xl border border-navy/5 flex flex-col">
                  <div className="flex text-gold mb-4">{[...Array(5)].map((_, i) => <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-gold' : 'text-gray-300'}`} />)}</div>
                  <p className="text-darkgray italic mb-6 flex-1 text-lg">"{review.text}"</p>
                  <div className="flex items-center justify-between border-t border-navy/5 pt-4"><span className="font-bold text-navy">{review.name}</span> <span className="text-xs text-darkgray/50">{review.date}</span></div>
                </div>
              ))}
            </div>
            <div className="text-center mb-20"><button onClick={() => navigateTo('/reviews')} className="text-navy font-black flex items-center gap-2 mx-auto hover:text-gold transition text-lg">View All Reviews <ChevronRight className="w-6 h-6" /></button></div>
            {/* Inline Review Form */}
            <ReviewForm handleReviewSubmit={handleReviewSubmit} newReview={newReview} setNewReview={setNewReview} reviewStatus={reviewStatus} />
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-24 px-4 bg-navy text-white text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Start Your Quran Learning Journey Today</h2>
            <p className="text-xl mb-12 opacity-80 leading-relaxed">Join thousands of students worldwide and learn with expert teachers from the comfort of your home.</p>
            <div className="flex flex-col md:flex-row gap-6 justify-center">
              <button onClick={() => setShowPopup(true)} className="bg-gold text-navy px-12 py-5 rounded-2xl font-black text-2xl hover:scale-105 transition shadow-2xl">Book 3 Free Classes</button>
              <a href="https://wa.me/923350277160" target="_blank" rel="noopener noreferrer" className="bg-white/10 border-2 border-white/20 px-12 py-5 rounded-2xl font-black text-2xl hover:bg-white/20 transition flex items-center justify-center gap-3"><MessageCircle className="w-8 h-8" /> WhatsApp Us</a>
            </div>
          </div>
        </section>

      </LazySection>
    </div>
  );
};


// --- Per-course SEO metadata ---
const COURSE_SEO = {
  'qaida-basics': {
    title: 'Learn Noorani Qaida Online | Basic Quran Reading for Kids & Beginners',
    description: 'Start your Quran journey with our Foundation Quran Course. Learn Arabic alphabet for kids, Noorani Qaida online, and basic pronunciation with expert teachers.',
    faqs: [
      { q: 'How old should a child be to start Qaida?', a: 'Children as young as 4 years old can start our Qaida course. We have specialized teachers trained in teaching young learners with patience and interactive methods.' },
      { q: 'How long does the Qaida course take to complete?', a: 'Typically 2–3 months depending on the student\'s age, learning pace, and frequency of classes per week.' },
      { q: 'Do I need any prior knowledge to enroll in Qaida?', a: 'No prior knowledge is required. This course is designed for absolute beginners starting from zero.' },
    ],
    syllabus: ['Arabic alphabet recognition (Huroof-e-Hijai)', 'Makharij – correct articulation points', 'Harakaat: Fatha, Kasra, Damma', 'Tanween, Sukoon, Shaddah', 'Joining letters to form words', 'Reading complete sentences from Noorani Qaida'],
  },
  'quran-reading': {
    title: 'Online Quran Reading Course | Fluent & Confident Recitation – Almaas Academy',
    description: 'Improve your Quran reading with our guided online course. Learn fluent, accurate recitation with correct pronunciation from certified teachers. One-on-one classes for kids and adults.',
    faqs: [
      { q: 'What is the prerequisite for the Quran Reading course?', a: 'Students should have completed the Qaida or already be able to recognize Arabic letters and basic vowel signs.' },
      { q: 'How many classes per week are recommended?', a: 'We recommend at least 3 classes per week for steady progress. Weekend-only plans are also available.' },
      { q: 'Will I learn Tajweed in this course?', a: 'Basic Tajweed rules are introduced as they appear in the text. For full Tajweed mastery, our dedicated Tajweed & Tarteel course is recommended.' },
    ],
    syllabus: ['Review of Qaida fundamentals', 'Juz Amma – short Surahs for fluency', 'Pause (Waqf) and continuation rules', 'Basic Tajweed as applied in text', 'Confidence building in recitation', 'Consistent reading speed (Tarteel)'],
  },
  'hifz-memorization': {
    title: 'Online Hifz Program | Memorize Quran at Home with Private Hifz Tutor',
    description: 'Join our structured Online Hifz Program. Online Quran Memorization for Kids and Adults with daily revision plans, private tutors, and Tajweed focus. Become a Hafiz today.',
    faqs: [
      { q: 'Can adults memorize the Quran online?', a: 'Absolutely. Many adults successfully complete Hifz through our structured program. We provide customized plans based on your schedule and memorization speed.' },
      { q: 'What is the daily commitment required for Hifz?', a: 'A minimum of 30–60 minutes of new memorization and 30 minutes of revision daily is recommended for consistent progress.' },
      { q: 'How do you ensure the memorization is retained long-term?', a: 'We use a structured 3-part system: new lesson (Sabaq), recent revision (Sabqi), and old revision (Manzil). This is the proven classical method used globally.' },
    ],
    syllabus: ['Tajweed correction before starting Hifz', 'Daily new lesson (Sabaq): 5–10 lines', 'Recent revision (Sabqi): last 7 days', 'Old revision (Manzil): full Quran cycle', 'Teacher-supervised recitation testing', 'Completion certificate upon Khatam'],
  },
  'quran-translation': {
    title: 'Online Quran Translation Course | Word-by-Word Meaning – Almaas Academy',
    description: 'Learn the meaning of the Quran with our word-by-word translation course. Understand every verse with clarity under expert guidance. Online classes for kids and adults worldwide.',
    faqs: [
      { q: 'What language is the translation taught in?', a: 'Translation is primarily taught in English and Urdu, catering to our global student base.' },
      { q: 'Will I be able to understand Salah after this course?', a: 'Yes. A core goal of this course is that you understand the Surahs and duas recited in daily prayers, greatly improving your Khushu (focus) in Salah.' },
      { q: 'Is Arabic grammar taught in the Translation course?', a: 'Basic Quranic vocabulary is covered. For in-depth Arabic grammar, our Arabic Language course is the natural next step.' },
    ],
    syllabus: ['Core Quranic vocabulary (80% of repeated words)', 'Word-by-word breakdown of Juz Amma', 'Understanding Quranic sentence structure', 'Reflection exercises on key verses', 'Contextual meaning (Tafseer lite)', 'Application of meanings in daily Salah'],
  },
  'quran-tafseer': {
    title: 'Online Quran Tafseer Course | In-Depth Quranic Commentary – Almaas Academy',
    description: 'Study Quran Tafseer online with certified scholars. Explore the historical context, wisdom, and guidance of Quranic verses. Advanced course for dedicated learners seeking deep understanding.',
    faqs: [
      { q: 'Which Tafseer sources do you use?', a: 'We primarily use Tafseer ibn Kathir and Tafseer al-Jalalayn, supplemented with modern explanations to relate Quranic wisdom to contemporary life.' },
      { q: 'What level should I be before joining Tafseer?', a: 'Students should be fluent in reading the Quran and ideally have some understanding of basic Arabic vocabulary (Translation level).' },
      { q: 'Does the Tafseer course increase faith?', a: 'Almost universally, yes. Understanding the context and wisdom of the words of Allah directly strengthens Iman (faith) and provides clarity on complex Islamic concepts.' },
    ],
    syllabus: ['Shan-e-Nuzool (context of revelation)', 'Linguistic analysis of key Arabic terms', 'Cross-referencing Ayahs with Hadith', 'Ahkam (legal rulings) derived from verses', 'Overarching themes of selected Surahs', 'Applying Quranic guidance to modern life'],
  },
  'arabic-language': {
    title: 'Online Arabic Language Course | Learn Quranic Arabic – Almaas Academy',
    description: 'Learn Arabic online with our structured Quranic Arabic course. Master reading, writing, grammar (Nahw & Sarf) and vocabulary. Beginner to intermediate classes for all ages.',
    faqs: [
      { q: 'Is this Modern Standard Arabic or Quranic Arabic?', a: 'Our focus is Quranic Arabic (Classical Arabic), which is the language of the Holy Quran and the primary goal for Muslim students. Modern Standard Arabic elements are included where relevant.' },
      { q: 'How is Quranic Arabic different from conversational Arabic?', a: 'Quranic Arabic is the classical form of the language. While learning it improves overall comprehension, the primary goal is understanding the Quran, not everyday conversation.' },
      { q: 'How long before I can read the Quran with understanding?', a: 'After 6 months of consistent study, most students gain the ability to recognize a significant portion of Quranic vocabulary and understand basic sentence structures.' },
    ],
    syllabus: ['Arabic alphabet and script mastery', 'Nahw (Syntax) – sentence structure', 'Sarf (Morphology) – verb conjugation', 'Quranic vocabulary (top 500 words)', 'Reading and parsing Quranic verses', 'Building sentences in Classical Arabic'],
  },
  'new-muslim-guide': {
    title: 'Online Quran & Islam Course for New Muslims | Almaas Academy',
    description: 'A welcoming, step-by-step Islamic course for new Muslims. Learn Salah, Quran basics, Islamic beliefs, and daily practices with a patient certified teacher. Free trial available.',
    faqs: [
      { q: 'Is this course only for people who recently converted?', a: 'This course is primarily designed for reverts (new Muslims), but anyone seeking to learn the fundamentals of Islam from scratch is welcome.' },
      { q: 'Will I feel judged or rushed in this course?', a: 'Absolutely not. Our teachers are trained to provide a completely safe, non-judgmental, and welcoming environment. We go at your pace.' },
      { q: 'Do you have teachers who speak my language?', a: 'We have teachers fluent in English and Urdu. Please contact us to arrange a teacher based on your language preference.' },
    ],
    syllabus: ['The Five Pillars of Islam', 'The Six Articles of Faith (Aqeedah)', 'How to perform Wudu (ablution)', 'Step-by-step method of Salah', 'Basic Quranic recitation (Qaida)', 'Halal/Haram basics and Islamic ethics'],
  },
  'seerat-un-nabi': {
    title: 'Seerat un Nabi Course Online | Life of Prophet Muhammad (PBUH) – Almaas',
    description: 'Study the life and character of Prophet Muhammad (PBUH) online. Learn from his biography, moral teachings, and key events. A spiritually enriching course for Muslims of all ages.',
    faqs: [
      { q: 'Why should I study Seerah?', a: 'The Prophet Muhammad (PBUH) is the ultimate role model for every Muslim. Studying his life gives us practical guidance on character, leadership, family, and faith.' },
      { q: 'Is this course suitable for children?', a: 'Yes. We have age-appropriate versions of this course specifically tailored for younger students, making the stories of the Prophet (PBUH) engaging and inspiring.' },
      { q: 'What time period does the Seerah course cover?', a: 'The course covers the Prophet\'s life chronologically from his birth in Makkah, through the years of revelation, migration to Madinah, and the establishment of the Islamic state.' },
    ],
    syllabus: ['Early life of the Prophet (PBUH) in Makkah', 'The beginning of revelation (Wahy)', 'Persecution and patience of early Muslims', 'Hijrah (Migration) to Madinah', 'Key battles and Islamic constitution', 'Final sermon and the Prophet\'s legacy'],
  },
  'tajweed-rules': {
    title: 'Online Tajweed Course | Learn Quran with Proper Pronunciation & Tarteel',
    description: 'Master Tajweed and Tarteel with certified online teachers. Learn advanced Tajweed rules online, Makharij, and rhythmic recitation. Beautify your Quran today.',
    faqs: [
      { q: 'Is learning Tajweed obligatory (Fard)?', a: 'Scholars agree that applying Tajweed to avoid changing the meaning of words is obligatory (Fard al-Ayn) for every Muslim who recites the Quran.' },
      { q: 'I can already read Quran. Why do I need a Tajweed course?', a: 'Most self-taught reciters have pronunciation habits that need correction. A Tajweed course provides live feedback from a trained teacher to correct these errors systematically.' },
      { q: 'What is the difference between Tajweed and Tarteel?', a: 'Tajweed refers to the rules of pronunciation. Tarteel refers to the measured, rhythmic, and beautiful style of recitation. Both are covered in this course.' },
    ],
    syllabus: ['Makharij al-Huroof (articulation points)', 'Sifaat (characteristics of letters)', 'Rules of Noon & Meem Sakinah', 'Madd (elongation) rules', 'Waqf (pause) and Ibtida (resumption)', 'Tarteel practice with Quranic passages'],
  },
  'islamic-scholarship': {
    title: 'Dars e Nizami Online | Islamic Scholarship Program – Almaas Academy',
    description: 'Study Dars e Nizami online – the classical Islamic scholarship curriculum covering Fiqh, Hadith, Tafseer, and Arabic grammar. For dedicated students of Islamic sciences.',
    faqs: [
      { q: 'How long does the full Dars e Nizami program take?', a: 'The complete Dars e Nizami curriculum traditionally spans 7–8 years. We offer it in modular levels so students can progress at their own pace.' },
      { q: 'What career paths does this open?', a: 'Graduates of Dars e Nizami can become qualified scholars, Imams, Qadis, teachers, and community leaders with recognized Islamic authority.' },
      { q: 'Do I need to know Arabic before enrolling?', a: 'A strong foundation in Arabic grammar (Nahw & Sarf) is required before the advanced levels. We can help assess and build your readiness.' },
    ],
    syllabus: ['Nahw (Arabic Syntax) & Sarf (Morphology)', 'Mantiq (Islamic Logic)', 'Usul al-Fiqh (Principles of Islamic Law)', 'Fiqh (Islamic Jurisprudence)', 'Hadith studies (Sihah al-Sittah)', 'Tafseer methodology and application'],
  },
  'basic-fiqh': {
    title: 'Short Shariah Course Online | Basic Islamic Law & Daily Rulings – Almaas',
    description: 'Learn essential Shariah rulings for daily Muslim life. Our concise Short Shariah online course covers Salah, Zakat, fasting, Halal/Haram, and Islamic ethics. Beginner friendly.',
    faqs: [
      { q: 'Who is this Short Shariah course designed for?', a: 'This course is designed for busy Muslims who want clear, practical answers on essential Islamic rulings without committing to a long scholarly program.' },
      { q: 'What Madhab (school of thought) do you teach?', a: 'We primarily follow the Hanafi madhab but we make students aware of other scholarly opinions where they are commonly followed.' },
      { q: 'How quickly can I complete this course?', a: 'The course can be completed in 1–2 months with 2–3 classes per week, making it one of our most accessible programs.' },
    ],
    syllabus: ['Fiqh of Taharah (Purification)', 'Fiqh of Salah (Prayer rules & conditions)', 'Fiqh of Zakat (Charity obligations)', 'Fiqh of Fasting (Ramadan rules)', 'Halal & Haram in food and business', 'Rights of family, neighbors & community'],
  },
  'essential-knowledge': {
    title: 'Online Islamic Classes for Children | Learn Dua, Salah & Pillars of Islam',
    description: 'Join our Online Islamic Classes for Children. Learn essential Islamic knowledge, how to pray Salah, basic Islamic history, and the Seerah of Prophet Muhammad (PBUH).',
    faqs: [
      { q: 'What is Farz-e-Uloom?', a: 'Farz-e-Uloom (obligatory knowledge) refers to the minimum Islamic knowledge that is an individual duty (Farz al-Ayn) upon every Muslim to learn, such as correct Aqeedah, how to pray, and basic Islamic duties.' },
      { q: 'Is this course suitable for someone who grew up Muslim but never learned formally?', a: 'This is the most common student for this course. Many Muslims who grew up in the faith have gaps in foundational knowledge that this course addresses comprehensively.' },
      { q: 'How is this different from the Short Shariah course?', a: 'Farz-e-Uloom focuses specifically on the obligatory minimum knowledge, with more emphasis on Aqeedah (beliefs). Short Shariah is broader in its coverage of legal rulings.' },
    ],
    syllabus: ["Aqeedah (Islamic Beliefs) – the Six Pillars", 'Correct method of Wudu and Ghusl', 'Complete method of Salah (all 5 prayers)', 'Essentials of Fasting in Ramadan', 'Rights of parents, neighbors & Muslims', "Sins of the heart to avoid (Kibr, Hasad, etc.)"],
  },
  'urdu-language': {
    title: 'Online Urdu Language Course | Beginner to Advanced – Almaas Academy',
    description: 'Learn Urdu online with our comprehensive language course. Master speaking, reading, writing, and grammar under expert guidance. Structured classes for kids and adults worldwide.',
    faqs: [
      { q: 'Is this course suitable for someone who has no prior knowledge of Urdu?', a: 'Yes, our course is designed to take you from absolute basics (the alphabet and sounds) to advanced levels. No prior knowledge is required for beginners.' },
      { q: 'Will I be able to read and write Urdu after this course?', a: 'Yes. Our curriculum emphasizes all four components of language learning: speaking, reading, writing, and comprehension, ensuring you develop full literacy.' },
      { q: 'Does this course cover Urdu poetry and literature?', a: 'For our advanced students, we offer specialized modules focused on Urdu poetry, literature, and formal writing styles to enrich your cultural understanding.' },
    ],
    syllabus: [
      'Urdu alphabet & correct pronunciation',
      'Basic vocabulary & everyday phrases',
      'Urdu grammar (tenses & structures)',
      'Reading and writing practice exercises',
      'Interactive conversation sessions',
      'Advanced Urdu (poetry & literature)',
      'Regular progress monitoring & reports',
      'Certificate upon completion'
    ],
  },
};

const CourseDetailPage = ({ COURSES_DETAILED, navigateTo, setShowPopup }) => {
  const { slug } = useParams();
  const course = COURSES_DETAILED.find(c => c.slug === slug);
  if (!course) return <Navigate to="/courses" />;

  const seo = COURSE_SEO[slug] || {
    title: `${course.title} | Online Course – Almaas Online Quran Academy`,
    description: course.shortDesc,
    faqs: [],
    syllabus: course.whatYouLearn,
  };

  const related = COURSES_DETAILED.filter(c => c.slug !== slug).slice(0, 3);

  // JSON-LD structured data for Google
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": course.title,
    "description": course.shortDesc,
    "provider": {
      "@type": "Organization",
      "name": "Almaas Online Quran Academy",
      "sameAs": "https://www.almaasonlinequranacademy.online"
    },
    "educationalLevel": course.level,
    "timeRequired": course.duration,
    "url": `https://www.almaasonlinequranacademy.online/courses/${slug}`,
    "image": `https://www.almaasonlinequranacademy.online${course.image}`,
    "educationalCredentialAwarded": "Certificate of Completion",
    "occupationalCategory": "Religious Education",
    "offers": {
      "@type": "Offer",
      "category": "Education",
      "price": "25.00",
      "priceCurrency": "USD",
      "description": "3 Free Trial Classes Available on Microsoft Teams",
      "offeredBy": {
        "@type": "Organization",
        "name": "Almaas Online Quran Academy"
      }
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "24"
    }
  };

  return (
    <div className="min-h-screen bg-offwhite">
      <Helmet>
        <title>Online Quran Classes for Kids with Tajweed | Almaas Academy</title>
        <meta name="description" content="Flexible online Quran tutoring for children. Learn Noorani Qaida and Quran recitation from the comfort of your home in USA, UK, and Canada." />
        <link rel="canonical" href={`https://www.almaasonlinequranacademy.online/courses/${slug}`} />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Online Quran Classes for Kids with Tajweed | Almaas Academy" />
        <meta property="og:description" content="Flexible online Quran tutoring for children. Learn Noorani Qaida and Quran recitation from the comfort of your home in USA, UK, and Canada." />
        <meta property="og:image" content={`https://www.almaasonlinequranacademy.online${course.image}`} />
        <meta property="og:url" content={`https://www.almaasonlinequranacademy.online/courses/${slug}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <meta name="twitter:image" content={`https://www.almaasonlinequranacademy.online${course.image}`} />
        <link rel="icon" href="/favicon.ico?v=2" type="image/x-icon" />
        <link rel="apple-touch-icon" href="/images/almaas-online-quran-academy-logo.webp?v=2" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      {/* Hero Banner */}
      <div className="relative h-72 md:h-[420px]">
        {/* Navy placeholder shown instantly while WebP downloads */}
        <img
          src={course.bannerImage || course.image}
          alt={course.altText}
          loading="eager"
          decoding="async"
          style={{ backgroundColor: '#0A1D37' }}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-16">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-white/60 text-sm mb-4">
            <button onClick={() => navigateTo('/')} className="hover:text-gold transition">Home</button>
            <span>/</span>
            <button onClick={() => navigateTo('/courses')} className="hover:text-gold transition">Courses</button>
            <span>/</span>
            <span className="text-gold font-semibold">{course.title}</span>
          </nav>
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-4">{course.title}</h1>
          <div className="flex flex-wrap gap-3">
            <span className="bg-white/15 backdrop-blur text-white px-4 py-1.5 rounded-full text-sm font-semibold flex items-center gap-2"><Clock className="w-4 h-4" />{course.duration}</span>
            <span className="bg-white/15 backdrop-blur text-white px-4 py-1.5 rounded-full text-sm font-semibold flex items-center gap-2"><Award className="w-4 h-4" />{course.level}</span>
            <span className="bg-gold text-navy px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2"><Star className="w-4 h-4 fill-navy" />3 Free Trial Classes</span>
          </div>
        </div>
        <button onClick={() => navigateTo('/courses')} className="absolute top-6 left-6 bg-white/20 backdrop-blur text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-white/30 transition font-semibold text-sm">
          <ArrowLeft className="w-4 h-4" /> All Courses
        </button>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16 space-y-16">

        {/* Introduction */}
        <section className="bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-navy/5">
          <h2 className="text-3xl font-black text-navy mb-4">About This Course</h2>
          <p className="text-xl text-navy/80 italic font-medium mb-6 leading-relaxed">{course.shortDesc}</p>
          <div className="text-darkgray leading-relaxed text-lg">
            {course.fullDesc.split(/(\[.*?\]\(.*?\))/g).map((part, i) => {
              const match = part.match(/\[(.*?)\]\((.*?)\)/);
              if (match) {
                return (
                  <button
                    key={i}
                    onClick={() => navigateTo(match[2])}
                    className="text-navy font-bold underline decoration-gold/50 hover:text-gold transition-all"
                  >
                    {match[1]}
                  </button>
                );
              }
              return part;
            })}
          </div>
        </section>

        {/* Who It's For */}
        <section className="bg-gradient-to-br from-navy to-navy/90 rounded-3xl p-8 md:p-12 text-white shadow-2xl">
          <h2 className="text-3xl font-black mb-6 flex items-center gap-3"><Users className="w-8 h-8 text-gold" />Who This Course Is For</h2>
          <p className="text-white/85 leading-relaxed text-lg whitespace-pre-line">{course.whoFor}</p>
        </section>

        {/* Syllabus */}
        <section>
          <h2 className="text-3xl font-black text-navy mb-8 text-center">Course Syllabus & What You'll Learn</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {(seo.syllabus || course.whatYouLearn).map((item, i) => (
              <div key={i} className="flex items-start gap-4 bg-white p-5 rounded-2xl border-2 border-navy/8 shadow-sm hover:border-gold/50 transition group">
                <div className="w-9 h-9 bg-navy rounded-xl flex items-center justify-center text-gold font-black text-sm flex-shrink-0 group-hover:bg-gold group-hover:text-navy transition">{i + 1}</div>
                <span className="text-darkgray font-medium leading-snug mt-1">{item}</span>
              </div>
            ))}
          </div>
          {course.curriculumDepth && (
            <div className="mt-6 p-6 bg-navy/5 border-l-4 border-navy rounded-2xl">
              <p className="text-darkgray leading-relaxed whitespace-pre-line">{course.curriculumDepth}</p>
            </div>
          )}
        </section>

        {/* Benefits */}
        <section className="bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-navy/5">
          <h2 className="text-3xl font-black text-navy mb-6 flex items-center gap-3"><CheckCircle className="w-8 h-8 text-gold" />Benefits & Outcomes</h2>
          <p className="text-darkgray leading-relaxed text-lg whitespace-pre-line">{course.benefitsExt}</p>
        </section>

        {/* Teacher Info */}
        <section className="bg-offwhite border-2 border-navy/10 rounded-3xl p-8 md:p-12">
          <h2 className="text-3xl font-black text-navy mb-8 text-center">Your Teachers at Almaas Academy</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Award, title: "Ijazah Certified", desc: "All teachers hold authentic Ijazah (chain of transmission) in Quran recitation and Tajweed." },
              { icon: Globe, title: "Global Experience", desc: "Experienced in teaching students from the USA, UK, Canada, Australia, and 30+ countries worldwide." },
              { icon: Users, title: "Male & Female Teachers", desc: "Both male and female certified teachers available. Sisters and children can request female-only sessions." },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="text-center p-6 bg-white rounded-2xl shadow-sm border border-navy/5">
                  <div className="w-16 h-16 bg-navy rounded-2xl flex items-center justify-center mx-auto mb-4"><Icon className="w-8 h-8 text-gold" /></div>
                  <h3 className="font-black text-navy text-lg mb-2">{item.title}</h3>
                  <p className="text-darkgray text-sm leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Course-specific FAQ */}
        {seo.faqs && seo.faqs.length > 0 && (
          <section>
            <h2 className="text-3xl font-black text-navy mb-8 text-center">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {seo.faqs.map((faq, i) => (
                <details key={i} className="group bg-white border-2 border-navy/10 rounded-2xl overflow-hidden shadow-sm hover:border-navy/30 transition">
                  <summary className="p-6 text-navy font-bold text-lg cursor-pointer flex justify-between items-center list-none">
                    <span>{faq.q}</span>
                    <ChevronDown className="w-5 h-5 flex-shrink-0 group-open:rotate-180 transition-transform" />
                  </summary>
                  <div className="px-6 pb-6 text-darkgray leading-relaxed border-t border-navy/5 pt-4">{faq.a}</div>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="bg-navy rounded-3xl p-10 md:p-16 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="relative z-10">
            <h2 className="text-4xl font-black text-white mb-4">Ready to Start {course.title}?</h2>
            <p className="text-white/70 mb-8 text-lg">{course.cta}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => setShowPopup(true)} className="bg-gold text-navy px-12 py-4 rounded-xl font-black text-xl hover:scale-105 transition shadow-2xl">
                Book 3 Free Trial Classes
              </button>
              <a href="https://wa.me/923350277160" target="_blank" rel="noopener noreferrer" className="bg-white/10 border-2 border-white/20 px-12 py-4 rounded-xl font-black text-xl text-white hover:bg-white/20 transition flex items-center justify-center gap-3">
                <MessageCircle className="w-6 h-6" /> WhatsApp Us
              </a>
            </div>
          </div>
        </section>

        {/* Related Courses */}
        <section>
          <h2 className="text-3xl font-black text-navy mb-8 text-center">Explore More Courses</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((rc, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg border-2 border-navy/8 hover:border-gold/50 hover:shadow-xl transition group cursor-pointer" onClick={() => navigateTo(`/courses/${rc.slug}`)}>
                <div className="h-40 overflow-hidden">
                  <img src={rc.image} alt={rc.altText} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <h3 className="font-black text-navy text-lg mb-2">{rc.title}</h3>
                  <p className="text-darkgray text-sm line-clamp-2 mb-4">{rc.shortDesc}</p>
                  <span className="text-gold font-bold text-sm flex items-center gap-1">Learn More <ChevronRight className="w-4 h-4" /></span>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

const PricingPage = ({ pricingPlans, navigateTo, setShowPopup, COURSES, selectedPricingCourse, setSelectedPricingCourse }) => (
  <div className="min-h-screen bg-offwhite pt-24 pb-20 px-4">
    <Helmet>
      <title>Affordable Quran Class Pricing | Monthly Plans & Fees</title>
      <meta name="description" content="Check our flexible and affordable pricing plans for online Quran classes. Choose from 2 to 5 days a week schedules." />
      <link rel="canonical" href="https://www.almaasonlinequranacademy.online/pricing" />
    </Helmet>
    <div className="max-w-7xl mx-auto">
      <h1 className="text-5xl font-black text-navy text-center mb-4">Tuition Fees</h1>
      <p className="text-darkgray text-lg text-center mb-8">Invest in your spiritual future with our flexible plans</p>

      {/* Course Selection for Pricing */}
      <div className="max-w-md mx-auto mb-16 px-4">
        <div className="bg-navy rounded-2xl p-6 shadow-xl border-2 border-gold/20">
          <label className="block text-gold text-xs font-black uppercase tracking-widest mb-3 text-center text-white/90">Select Your Course for Pricing</label>
          <div className="relative">
            <select
              value={selectedPricingCourse}
              onChange={(e) => setSelectedPricingCourse(e.target.value)}
              className="w-full bg-offwhite/10 border-2 border-white/20 rounded-xl px-5 py-3 text-white font-bold focus:outline-none focus:border-gold appearance-none cursor-pointer"
            >
              {COURSES.map(course => <option key={course.value} value={course.value} className="bg-navy text-white font-medium">{course.title}</option>)}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gold"><ChevronDown className="w-5 h-5" /></div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {pricingPlans.map((plan, idx) => (
          <div key={idx} className={`rounded-3xl p-8 transition bg-navy text-white shadow-2xl relative border-2 border-gold/10 flex flex-col h-full ${plan.popular ? 'scale-105' : ''}`}>
            {plan.popular && <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-navy px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider shadow-lg">Most Popular</span>}
            <div className="text-sm font-bold opacity-80 mb-2 uppercase tracking-widest text-center">{plan.tag}</div>
            <h3 className="text-2xl font-black text-center mb-6">{plan.name}</h3>
            <div className="flex flex-col items-center gap-2 mb-8 py-6 border-y border-white/10">
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-black">{plan.price}</span>
                <span className="text-xl font-medium opacity-70">/mo</span>
              </div>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              {plan.features.map((f, i) => (
                <li key={i} className="flex items-center gap-3"><CheckCircle className="w-5 h-5 flex-shrink-0 text-gold" /> <span className="text-sm font-medium">{f}</span></li>
              ))}
            </ul>
            <button onClick={() => setShowPopup(true)} className="w-full py-4 rounded-xl font-black text-lg transition-all shadow-xl bg-gold text-navy hover:transform hover:-translate-y-1">Get Started Now</button>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const FAQPage = ({ FAQS, activeFaq, setActiveFaq, navigateTo }) => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(160deg, #FDFBF7 0%, #f3f0e8 50%, #FDFBF7 100%)' }}>
      <Helmet>
        <title>Frequently Asked Questions | Almaas Online Quran Academy</title>
        <meta name="description" content="Find answers to common questions about our online Quran classes, teaching methods, and enrollment process." />
        <link rel="canonical" href="https://www.almaasonlinequranacademy.online/faq" />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      {/* Hero Header */}
      <div style={{ background: 'linear-gradient(135deg, #0A1D37 0%, #112649 60%, #0A1D37 100%)' }} className="pt-28 pb-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l15 15-15 15-15-15L30 0zm0 60l15-15-15-15-15 15 15 15zM0 30l15-15 15 15-15 15L0 30zm60 0l-15-15-15 15 15 15 15-15z' fill='%23C5A059' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`, backgroundSize: '60px 60px' }}></div>
        <div className="absolute top-0 left-1/4 w-80 h-80 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(197,160,89,0.15) 0%, transparent 70%)' }}></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(197,160,89,0.10) 0%, transparent 70%)' }}></div>
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <h1 className="text-5xl font-black text-white mb-4">Frequently Asked Questions</h1>
          <p className="text-lg" style={{ color: 'rgba(255,255,255,0.65)' }}>Find answers to common questions about our online Quran classes</p>
        </div>
      </div>

      <div className="pb-20 px-4" style={{ paddingTop: '3.5rem' }}>
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="bg-white border-2 border-navy/10 rounded-2xl overflow-hidden shadow-sm">
                <button onClick={() => setActiveFaq(activeFaq === idx ? null : idx)} className="w-full p-6 text-left flex justify-between items-center hover:bg-navy/5 transition"><span className="text-navy font-bold text-lg">{faq.q}</span> <ChevronDown className={`w-6 h-6 transform transition ${activeFaq === idx ? 'rotate-180' : ''}`} /></button>
                {activeFaq === idx && <div className="px-6 pb-6 text-darkgray leading-relaxed border-t border-navy/5 pt-4">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const BlogPage = ({ BLOGS, navigateTo }) => (
  <div className="min-h-screen bg-offwhite">
    <Helmet>
      <title>Islamic Articles & Quran Learning Tips | Almaas Blogs</title>
      <meta name="description" content="Read our latest articles on Quran memorization, Tajweed tips, and the benefits of Islamic education." />
      <link rel="canonical" href="https://www.almaasonlinequranacademy.online/blogs" />
    </Helmet>
    <div className="pt-24 pb-20 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl font-black text-navy mb-4 text-center">Latest Articles</h1>
        <p className="text-darkgray text-center mb-12">Knowledge and insights from our educators</p>
        <div className="grid gap-8">
          {BLOGS.map(blog => (
            <article key={blog.id} className="bg-white border-2 border-navy/10 rounded-3xl p-8 hover:border-gold transition group shadow-lg">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-1/4 bg-navy rounded-2xl overflow-hidden group-hover:shadow-2xl transition-all aspect-square border-4 border-navy/5">
                  <img src={blog.image} alt={`${blog.title} – Helpful Insight from Almaas Online Quran Academy`} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                </div>
                <div className="md:w-3/4">
                  <span className="text-gold font-bold text-sm tracking-widest uppercase mb-2 block">{blog.date}</span>
                  <h2 className="text-3xl font-black text-navy mb-4 group-hover:text-gold transition-colors">{blog.title}</h2>
                  <p className="text-darkgray text-lg mb-6 leading-relaxed">{blog.excerpt}</p>
                  <button onClick={() => navigateTo(`/blog/${blog.id}`)} className="flex items-center gap-2 text-navy font-black hover:text-gold transition">Read Full Article <ChevronRight className="w-5 h-5" /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const BlogDetailPage = ({ BLOGS, navigateTo, setShowPopup }) => {
  const { id } = useParams();
  const blog = BLOGS.find(b => b.id === parseInt(id));
  if (!blog) return <Navigate to="/blogs" />;

  const faqSchema = blog.faqs ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": blog.faqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a
      }
    }))
  } : null;

  return (
    <div className="min-h-screen bg-offwhite">
      <Helmet>
        <title>{blog.title} | Almaas Online Quran Academy</title>
        <meta name="description" content={blog.seoDesc || blog.excerpt} />
        <link rel="canonical" href={`https://www.almaasonlinequranacademy.online/blog/${id}`} />
        <meta property="og:title" content={blog.title} />
        <meta property="og:description" content={blog.excerpt} />
        <meta property="og:image" content="https://www.almaasonlinequranacademy.online/images/almaas-online-quran-academy-logo.webp" />
        {faqSchema && <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>}
      </Helmet>
      <button onClick={() => navigateTo('/blogs')} className="fixed bottom-6 left-6 z-50 bg-navy text-white p-3.5 rounded-xl shadow-2xl hover:bg-navy/90 hover:scale-110 transition-all flex items-center justify-center group" aria-label="Back to Blogs">
        <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
      </button>
      <div className="pt-8 md:pt-12 pb-20 px-2 sm:px-4 lg:px-6 w-full max-w-full">
        <article className="w-full mx-auto bg-white rounded-2xl md:rounded-3xl p-4 sm:p-8 md:p-12 shadow-2xl overflow-hidden">
          <header className="mb-12 border-b pb-8 text-center"><span className="text-gold font-bold uppercase tracking-widest block mb-4 mx-auto">{blog.date}</span><h1 className="text-3xl md:text-5xl font-black text-navy leading-tight">{blog.title}</h1></header>

          {/* Aesthetic Image Display */}
          <div className="relative max-w-4xl mx-auto mb-16 md:mb-20 mt-8 px-4 md:px-8 flex justify-center items-center">
            {/* Geometric Accent Frame (Behind) */}
            <div className="absolute top-4 bottom-4 left-8 right-8 md:top-8 md:bottom-8 md:left-16 md:right-16 border-[6px] md:border-[10px] border-navy opacity-90 translate-x-3 translate-y-3 z-0"></div>
            
            {/* SVG Mask Definition */}
            <svg width="0" height="0" className="absolute block hidden">
              <defs>
                <clipPath id="aesthetic-shape" clipPathUnits="objectBoundingBox">
                  <path d="M0.06,0.18 C0.12,0.05 0.35,0.08 0.52,0.02 C0.68,-0.04 0.88,0.05 0.94,0.18 C1.00,0.31 0.93,0.48 0.98,0.65 C1.03,0.82 0.88,0.96 0.72,0.99 C0.56,1.02 0.42,0.90 0.25,0.95 C0.08,1.00 -0.02,0.85 0.02,0.68 C0.06,0.51 0.15,0.38 0.06,0.18 Z" />
                </clipPath>
              </defs>
            </svg>

            {/* Masked Image */}
            <div className="relative z-10 w-full h-[300px] md:h-[500px]">
              <img 
                src={blog.image} 
                alt={blog.title} 
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-[1.03]"
                style={{ clipPath: "url(#aesthetic-shape)" }}
              />
            </div>
          </div>

          <div className="space-y-8 blog-content">
            {blog.content.map((block, idx) => {
              if (block.type === 'p') return (
                <p key={idx} className="text-darkgray text-lg leading-relaxed">
                  {block.text.split(/(\[.*?\]\(.*?\))/g).map((part, i) => {
                    const match = part.match(/\[(.*?)\]\((.*?)\)/);
                    if (match) return <button key={i} onClick={() => navigateTo(match[2])} className="text-navy font-bold underline decoration-gold/50 hover:text-gold transition-all">{match[1]}</button>;
                    return part;
                  })}
                </p>
              );
              if (block.type === 'h2') return <h2 key={idx} className="text-3xl font-black text-navy mt-16 mb-6 pb-2 border-b-2 border-navy/5">{block.text}</h2>;
              if (block.type === 'h3') return <h3 key={idx} className="text-2xl font-black text-navy mt-12 mb-4">{block.text}</h3>;
              if (block.type === 'quote') return <div key={idx} className="bg-navy/5 border-l-4 border-gold p-8 my-8 italic"><p className="text-navy text-xl font-medium mb-2">{block.text}</p><cite className="text-darkgray/70 text-sm font-bold">— {block.source}</cite></div>;
              if (block.type === 'quran') return <div key={idx} className="bg-offwhite border-2 border-navy/10 rounded-2xl p-8 my-8 text-center"><p className="text-2xl font-black text-navy mb-4 italic" style={{ fontFamily: "'Amiri', serif" }}>“{block.text}”</p><p className="text-gold font-bold text-sm uppercase">{block.ref}</p></div>;
              return null;
            })}
          </div>

          <footer className="mt-16 pt-8 border-t text-center"><button onClick={() => setShowPopup(true)} className="bg-navy text-white px-10 py-4 rounded-xl font-black hover:scale-105 transition shadow-xl">Get Started with Your Demo</button></footer>
        </article>
      </div>
    </div>
  );
};
const ReviewsPage = ({ reviews, loadingReviews, navigateTo, handleReviewSubmit, newReview, setNewReview, reviewStatus, selectedRegion, REGION_CONFIGS }) => {
  const currentRegion = REGION_CONFIGS[selectedRegion] || REGION_CONFIGS['USA'];

  return (
    <div className="min-h-screen bg-offwhite">
      <Helmet>
        <title>Student Reviews & Testimonials | Almaas Academy Feedback</title>
        <meta name="description" content="Read what our students and parents say about their experience learning Quran online with Almaas Academy." />
        <link rel="canonical" href="https://www.almaasonlinequranacademy.online/reviews" />
      </Helmet>
      <div className="pt-24 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-black text-navy mb-4 text-center">Public Reviews</h1>
          <p className="text-darkgray text-lg text-center mb-12">What our students and parents say about Almaas Academy</p>
          {loadingReviews && (
            <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-navy"></div></div>
          )}
          <div className="grid gap-6">
            {!loadingReviews && reviews.map((review) => (
              <div key={review.id} className="bg-white p-8 rounded-3xl shadow-lg border border-navy/5">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-navy">{review.name}</h3>
                    <div className="flex text-gold mt-1">
                      {[...Array(5)].map((_, i) => (<Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-gold' : 'text-gray-300'}`} />))}
                    </div>
                  </div>
                  <span className="text-darkgray/50 text-sm font-medium">{review.date}</span>
                </div>
                <p className="text-darkgray text-lg italic leading-relaxed">"{review.text}"</p>
              </div>
            ))}
          </div>
          <div className="mt-16 bg-navy text-white p-12 rounded-3xl text-center mb-12">
            <h2 className="text-3xl font-black mb-4">Share Your Experience</h2>
            <p className="mb-8 opacity-80">Help others by sharing your journey with Almaas Academy</p>
            <button onClick={() => { const element = document.getElementById('review-form'); if (element) element.scrollIntoView({ behavior: 'smooth' }); }} className="bg-gold text-navy px-8 py-4 rounded-xl font-black hover:bg-gold/90 transition shadow-xl">Write a Review</button>
          </div>

          {/* Reviews Section */}
          <section className="py-24 px-4 bg-offwhite/50 border-t border-navy/5">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-black mb-4">What Students in <span className="text-navy">{currentRegion.name}</span> Say</h2>
                <div className="flex justify-center text-gold gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-gold" />)}
                </div>
                <p className="text-darkgray text-lg font-medium">Real feedback from your local community</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8 mb-12">
                {[...reviews]
                  .sort((a, b) => (a.location === currentRegion.name ? -1 : b.location === currentRegion.name ? 1 : 0))
                  .slice(0, 3)
                  .map((review) => (
                    <div key={review.id} className="bg-white p-8 rounded-3xl shadow-xl border border-navy/5 flex flex-col hover:border-gold transition-colors duration-300">
                      <div className="flex text-gold mb-4">
                        {[...Array(5)].map((_, i) => <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-gold' : 'text-gray-300'}`} />)}
                      </div>
                      <p className="text-darkgray italic mb-6 flex-1 text-lg">"{review.text}"</p>
                      <div className="flex items-center justify-between border-t border-navy/5 pt-4">
                        <div>
                          <span className="font-bold text-navy block">{review.name}</span>
                          <span className="text-xs text-gold font-bold">{review.location || 'Student'}</span>
                        </div>
                        <span className="text-xs text-darkgray/50">{review.date}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </section>
          {/* Review Form right here on the reviews page */}
          <ReviewForm handleReviewSubmit={handleReviewSubmit} newReview={newReview} setNewReview={setNewReview} reviewStatus={reviewStatus} />
        </div>
      </div>
    </div>
  );
};

const ContactPage = ({ handleSubmit, formStatus, courses, navigateTo }) => (
  <div className="min-h-screen bg-offwhite">
    <Helmet>
      <title>Contact Us | Book Your Free Quran Trial Class</title>
      <meta name="description" content="Get in touch with us to start your Quran learning journey. Book 3 free trial classes today!" />
      <link rel="canonical" href="https://www.almaasonlinequranacademy.online/contact" />
    </Helmet>
    {/* Page Header */}
    <section className="pt-32 pb-16 bg-navy text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/5 rounded-full -ml-32 -mb-32 blur-2xl"></div>
      <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
        <h1 className="text-5xl md:text-6xl font-black mb-4">Contact Us</h1>
        <p className="text-xl text-white/70 max-w-2xl mx-auto">Have questions? We're here to help you start your Quranic journey. Reach out to us anytime.</p>
      </div>
    </section>

    <div className="max-w-6xl mx-auto px-4 py-20">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Contact Info Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <a href="tel:+923152267416" className="block bg-white p-8 rounded-3xl shadow-xl border border-navy/5 transition hover:border-gold group">
            <div className="w-16 h-16 bg-navy/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-navy group-hover:text-gold transition-colors">
              <Phone className="w-8 h-8 text-navy group-hover:text-gold" />
            </div>
            <h3 className="text-xl font-black text-navy mb-2">Call Us</h3>
            <p className="text-darkgray mb-4">Available for direct inquiries 24/7.</p>
            <span className="text-lg font-bold text-navy group-hover:text-gold transition">+92 315 2267416</span>
          </a>

          <a href="https://wa.me/923350277160" target="_blank" rel="noopener noreferrer" className="block bg-white p-8 rounded-3xl shadow-xl border border-navy/5 transition hover:border-gold group">
            <div className="w-16 h-16 bg-navy/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
              <MessageCircle className="w-8 h-8 text-navy group-hover:text-white" />
            </div>
            <h3 className="text-xl font-black text-navy mb-2">WhatsApp</h3>
            <p className="text-darkgray mb-4">Swift support via text or voice.</p>
            <span className="text-lg font-bold text-navy group-hover:text-green-600 transition">+92 335 0277160</span>
          </a>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl border border-navy/5">
            <div className="mb-10">
              <h2 className="text-3xl font-black text-navy mb-2">Send a Message</h2>
              <p className="text-darkgray">Book your 3 free classes or ask any questions.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <input type="text" name="_honeypot" style={{ display: 'none' }} />

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-navy/60 ml-1">First Name</label>
                  <input type="text" name="firstName" placeholder="Ex: Ali" className="w-full px-6 py-4 rounded-2xl bg-offwhite border-2 border-transparent focus:border-navy focus:bg-white focus:outline-none transition font-medium" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-navy/60 ml-1">Last Name</label>
                  <input type="text" name="lastName" placeholder="Ex: Ahmed" className="w-full px-6 py-4 rounded-2xl bg-offwhite border-2 border-transparent focus:border-navy focus:bg-white focus:outline-none transition font-medium" required />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-navy/60 ml-1">Email Address</label>
                  <input type="email" name="email" placeholder="example@email.com" className="w-full px-6 py-4 rounded-2xl bg-offwhite border-2 border-transparent focus:border-navy focus:bg-white focus:outline-none transition font-medium" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-navy/60 ml-1">Phone Number</label>
                  <input type="tel" name="phone" placeholder="+1..." className="w-full px-6 py-4 rounded-2xl bg-offwhite border-2 border-transparent focus:border-navy focus:bg-white focus:outline-none transition font-medium" required />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-navy/60 ml-1">Select Interested Course</label>
                <select name="course" className="w-full px-6 py-4 rounded-2xl bg-offwhite border-2 border-transparent focus:border-navy focus:bg-white focus:outline-none transition font-medium appearance-none" required>
                  <option value="">Choose a course</option>
                  {courses.map((c, i) => <option key={i} value={c.value}>{c.title}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-navy/60 ml-1">Your Message</label>
                <textarea name="message" placeholder="As-salaamu alaykum, I would like to..." rows="4" className="w-full px-6 py-4 rounded-2xl bg-offwhite border-2 border-transparent focus:border-navy focus:bg-white focus:outline-none transition font-medium resize-none"></textarea>
              </div>

              <button
                type="submit"
                disabled={formStatus.submitting}
                className="w-full bg-navy text-white py-5 rounded-2xl font-black text-xl shadow-2xl hover:bg-navy/90 hover:scale-[1.02] active:scale-[0.98] transition disabled:opacity-50 flex items-center justify-center gap-3"
              >
                {formStatus.submitting ? 'Sending...' : (
                  <>Send Message <ChevronRight className="w-6 h-6 text-gold" /></>
                )}
              </button>

              {formStatus.success && (
                <div className="p-4 bg-green-50 text-green-700 rounded-2xl text-center font-bold border border-green-200 animate-in slide-in-from-top-2">
                  JazakAllah Khayr! Your message has been sent successfully.
                </div>
              )}
              {formStatus.error && (
                <div className="p-4 bg-red-50 text-red-700 rounded-2xl text-center font-bold border border-red-200">
                  Oops! {formStatus.error}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const PrivacyPolicyPage = () => (
  <div className="min-h-screen bg-offwhite py-32 px-4">
    <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-navy/5">
      <h1 className="text-4xl font-black text-navy mb-2">Privacy Policy</h1>
      <p className="text-gold font-bold mb-8">Last Updated: February 2026</p>

      <div className="space-y-8 text-darkgray leading-relaxed">
        <section>
          <h2 className="text-2xl font-bold text-navy mb-4 border-b-2 border-gold/20 pb-2">1. Information We Collect</h2>
          <p>We collect only the information necessary to provide you with the best educational experience. This includes:</p>
          <ul className="list-disc ml-6 mt-3 space-y-2">
            <li>Parent/Guardian Name and contact details</li>
            <li>Student Name and Age (for age-appropriate teaching)</li>
            <li>Email Address and WhatsApp Number for class coordination</li>
            <li>Timezone information to ensure accurate scheduling</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4 border-b-2 border-gold/20 pb-2">2. Child Safety & Protection</h2>
          <p>As an academy catering to minors, safety is our top priority. We implement strict protocols:</p>
          <ul className="list-disc ml-6 mt-3 space-y-2">
            <li>All teachers undergo thorough background checks and training.</li>
            <li>We do not share student data with any third-party marketing agencies.</li>
            <li>We maintain a modest online environment consistent with Islamic values.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4 border-b-2 border-gold/20 pb-2">3. Class Recordings</h2>
          <p>Sessions may be recorded for quality control, teacher evaluation, and student safety. These recordings are:</p>
          <ul className="list-disc ml-6 mt-3 space-y-2">
            <li>Stored securely on encrypted servers.</li>
            <li>Accessed only by authorized management personnel.</li>
            <li>Never used for promotional purposes without written parental consent.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4 border-b-2 border-gold/20 pb-2">4. Data Security</h2>
          <p><strong>Payments:</strong> We use industry-standard encrypted processors (PayPal/Stripe). Your full credit card details are never stored on our servers.</p>
          <p className="mt-4"><strong>Cookies:</strong> We use minimal functional cookies to improve your user experience and remember your preferences.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4 border-b-2 border-gold/20 pb-2">5. Your Rights</h2>
          <p>You have the right to access, update, or request the deletion of your personal data. Contact us at <span className="text-navy font-bold">support@almaasonlinequranacademy.online</span> for any privacy-related requests.</p>
        </section>
      </div>
    </div>
  </div>
);

const TermsConditionsPage = () => (
  <div className="min-h-screen bg-offwhite py-32 px-4">
    <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-navy/5">
      <h1 className="text-4xl font-black text-navy mb-2">Terms & Conditions</h1>
      <p className="text-gold font-bold mb-8">Last Updated: February 2026</p>

      <div className="space-y-8 text-darkgray leading-relaxed">
        <section>
          <h2 className="text-2xl font-bold text-navy mb-4 border-b-2 border-gold/20 pb-2">1. Enrollment & Trial Period</h2>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>3 Free Demo Classes:</strong> Every new student is entitled to three trial sessions to evaluate our teaching.</li>
            <li><strong>Advance Payment:</strong> Following the trial, monthly fees must be paid in advance before the start of the billing cycle.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4 border-b-2 border-gold/20 pb-2">2. Attendance & Rescheduling</h2>
          <ul className="list-disc ml-6 space-y-3">
            <li><strong>6-Hour Notice:</strong> Students must provide at least 6 hours' notice for rescheduling. Failure to do so will result in the class being counted as conducted.</li>
            <li><strong>Teacher Absence:</strong> If a teacher is unavailable, a make-up class or substitute will be provided.</li>
            <li><strong>Punctuality:</strong> Teachers will wait for 10 minutes. If the student does not join, the session is forfeited.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4 border-b-2 border-gold/20 pb-2">3. Refund Policy</h2>
          <p>We offer a <strong>7-Day Money-Back Guarantee</strong>. If you are not satisfied with your experience during the first week of your paid subscription, we will issue a full refund, no questions asked.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy mb-4 border-b-2 border-gold/20 pb-2">4. Code of Conduct</h2>
          <ul className="list-disc ml-6 space-y-3">
            <li><strong>Professional Boundaries:</strong> Exchanging personal contact information (WhatsApp, personal email) between teachers and students is strictly prohibited.</li>
            <li><strong>Respect:</strong> Users must maintain a respectful environment. Any misconduct will result in immediate termination of services.</li>
          </ul>
        </section>
      </div>
    </div>
  </div>
);

const RegionalLandingPage = ({ selectedRegion, REGION_CONFIGS, pricingPlans: globalPricing, navigateTo, setShowPopup, FAQS, activeFaq, setActiveFaq, reviews, COURSES_DETAILED, exchangeRates }) => {
  const currentRegion = REGION_CONFIGS[selectedRegion] || REGION_CONFIGS['USA'];

  const tierRates = TIER_PRICES_GBP[1];
  const pricingPlans = [
    { id: "2-days", name: "2 Days/Week", price: getRegionalPrice(tierRates["2 Days/Week"], selectedRegion, exchangeRates, REGION_CONFIGS), tag: "Weekday Lite", features: ["2 classes/week", "30 min each", "One-on-One"] },
    { id: "3-days", name: "3 Days/Week", price: getRegionalPrice(tierRates["3 Days/Week"], selectedRegion, exchangeRates, REGION_CONFIGS), tag: "Weekday Standard", popular: true, features: ["3 classes/week", "30 min each", "Regular Feedback"] },
    { id: "4-days", name: "4 Days/Week", price: getRegionalPrice(tierRates["4 Days/Week"], selectedRegion, exchangeRates, REGION_CONFIGS), tag: "Weekday Intensive", features: ["4 classes/week", "30 min each", "Flexible Timing"] }
  ];

  const regionalSchema = {
    "@context": "https://schema.org",
    "@type": "EducationOrganization",
    "name": `Almaas Online Quran Academy - ${currentRegion.name}`,
    "url": `https://www.almaasonlinequranacademy.online/${currentRegion.slug}/`,
    "description": currentRegion.seoDesc,
    "address": {
      "@type": "PostalAddress",
      "addressCountry": currentRegion.name
    }
  };

  return (
    <div className="min-h-screen bg-offwhite">
      <Helmet>
        <title>{currentRegion.seoTitle || `Online Quran Classes in ${currentRegion.name} | Almaas Academy`}</title>
        <meta name="description" content={currentRegion.seoDesc || `Join Almaas Academy for online Quran classes in ${currentRegion.name}. Flexible timings and expert teachers.`} />
        <link rel="canonical" href={`https://www.almaasonlinequranacademy.online/${currentRegion.slug}/`} />

        {/* Advanced Hreflang Implementation */}
        <link rel="alternate" hreflang="en-gb" href="https://www.almaasonlinequranacademy.online/uk/" />
        <link rel="alternate" hreflang="en-us" href="https://www.almaasonlinequranacademy.online/usa/" />
        <link rel="alternate" hreflang="en-ae" href="https://www.almaasonlinequranacademy.online/uae/" />
        <link rel="alternate" hreflang="en-ca" href="https://www.almaasonlinequranacademy.online/quran-classes-canada" />
        <link rel="alternate" hreflang="en-au" href="https://www.almaasonlinequranacademy.online/quran-classes-australia" />
        <link rel="alternate" hreflang="x-default" href="https://www.almaasonlinequranacademy.online/" />

        <script type="application/ld+json">{JSON.stringify(regionalSchema)}</script>
      </Helmet>

      {/* Hero Section */}
      <div className="pt-32 pb-20 px-4 bg-navy text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="md:flex items-center gap-12">
            <div className="md:w-3/5">
              <div className="inline-block bg-gold text-navy px-4 py-1 rounded-full text-sm font-bold mb-6">Expert Quran Teachers available in {currentRegion.name}</div>
              <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
                {currentRegion.h1 || `Online Quran Classes in ${currentRegion.name}`}
              </h1>
              <p className="text-xl mb-8 opacity-80 leading-relaxed max-w-2xl">
                Classes are scheduled according to your local <strong>{currentRegion.timezones}</strong> time zone. One-on-one sessions with affordable pricing in {currentRegion.currency}.
              </p>
              <div className="flex flex-wrap gap-4 mb-10">
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/10"><Globe className="w-5 h-5 text-gold" /> <span>Local Time: {currentRegion.timezones}</span></div>
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/10"><CreditCard className="w-5 h-5 text-gold" /> <span>Payment via {currentRegion.paymentMethods}</span></div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={() => setShowPopup(true)} className="bg-gold text-navy px-8 py-4 rounded-xl font-black text-xl hover:scale-105 transition shadow-2xl">Start Your 3-Day Free Trial</button>
                <a href="https://wa.me/923350277160" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-green-600 text-white px-8 py-4 rounded-xl font-black text-xl hover:scale-105 transition shadow-2xl">
                  <MessageCircle className="w-6 h-6" /> WhatsApp Us
                </a>
              </div>
            </div>
            <div className="hidden md:block md:w-2/5 animate-floating">
              <img src="/images/online-quran-reading-course.webp" alt={`Student in ${currentRegion.name} taking online Quran class`} className="rounded-3xl shadow-2xl border-4 border-gold/20" />
            </div>
          </div>
        </div>
      </div>

      {/* Topic Cluster Resource Link */}
      <div className="bg-gold/10 py-6 border-y border-gold/20">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-4 text-center">
          <span className="text-navy font-bold flex items-center gap-2">
            <Newspaper className="w-5 h-5 text-gold" />
            New Learning Resource:
          </span>
          <p className="text-darkgray font-medium">
            Discover the eternal rewards: <button onClick={() => navigateTo('/blog/1')} className="text-navy font-black underline decoration-gold/50 hover:text-gold transition-all cursor-pointer">10 Benefits of Learning the Quran (According to Quran & Hadith)</button>
          </p>
        </div>
      </div>

      {/* Courses Sneak Peek */}
      <div className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-black text-navy mb-4">Popular Courses in {currentRegion.name}</h2>
              <p className="text-darkgray text-lg">From basic Qaida to advanced Tajweed and Hifz, we cover it all.</p>
            </div>
            <button onClick={() => navigateTo('/courses')} className="bg-navy/5 text-navy px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-navy hover:text-white transition">View All Courses <ChevronRight className="w-5 h-5" /></button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COURSES_DETAILED.slice(0, 4).map((course, idx) => (
              <div key={idx} className="bg-offwhite rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition group pointer-events-auto cursor-pointer" onClick={() => navigateTo(`/courses/${course.slug}`)}>
                <div className="h-48 overflow-hidden relative">
                  <img src={course.image} alt={course.altText} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                  <div className="absolute top-4 right-4 bg-gold text-navy text-[10px] font-bold px-2 py-1 rounded uppercase">{course.level}</div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-navy mb-2 group-hover:text-gold transition-colors">{course.title}</h3>
                  <div className="flex items-center gap-4 text-xs text-darkgray/70">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {course.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="py-24 px-4 bg-offwhite">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black text-navy mb-4">Affordable Pricing for {currentRegion.name}</h2>
            <p className="text-darkgray text-lg">Premium Quran education at competitive rates in {currentRegion.currency}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pricingPlans.slice(0, 3).map((plan, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-xl border border-navy/5 relative hover:border-gold transition flex flex-col h-full transform hover:-translate-y-2 duration-300">
                {plan.popular && <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-navy text-white px-4 py-1 rounded-full text-sm font-bold">Best Value</span>}
                <h3 className="text-xl font-black text-navy mb-4">{plan.name}</h3>
                <div className="text-4xl font-black text-navy mb-6">{plan.price}<span className="text-sm opacity-60">/mo</span></div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f, i) => <li key={i} className="flex items-center gap-2 text-darkgray text-sm"><CheckCircle className="w-4 h-4 text-gold" /> {f}</li>)}
                  <li className="flex items-center gap-2 text-darkgray text-sm font-bold"><Clock className="w-4 h-4 text-navy" /> {currentRegion.timezones} Adjusted</li>
                </ul>
                <button onClick={() => setShowPopup(true)} className="w-full py-4 rounded-xl font-black bg-navy text-white mt-auto hover:bg-gold hover:text-navy transition-colors">Start Free Trial in {currentRegion.name}</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trust & Credibility Section */}
      <TrustCredibilitySection selectedRegion={selectedRegion} REGION_CONFIGS={REGION_CONFIGS} />

      {/* Meet Our Team Section */}
      <MeetOurTeam />

      {/* Regional Social Proof */}
      <div className="py-24 px-4 bg-offwhite">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-black text-navy text-center mb-12">What Students in {currentRegion.name} Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {reviews.slice(0, 3).map((review, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-lg border border-navy/5">
                <div className="flex text-gold mb-4">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-darkgray italic mb-6 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-navy/5 rounded-full flex items-center justify-center font-bold text-navy">{review.name[0]}</div>
                  <div>
                    <div className="font-bold text-navy">{review.name}</div>
                    <div className="text-xs text-darkgray opacity-60">Verified Student • {currentRegion.name}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Regional FAQ */}
      <div className="py-24 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-black text-navy text-center mb-12">FAQs for Students in {currentRegion.name}</h2>
          <div className="space-y-4">
            {FAQS.slice(0, 6).map((faq, idx) => (
              <div key={idx} className="border-2 border-navy/5 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-navy/5 transition"
                >
                  <span className="font-bold text-navy pr-4">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-gold transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {activeFaq === idx && (
                  <div className="p-6 bg-navy/5 border-t-2 border-white text-darkgray leading-relaxed">
                    {faq.a.replace('available worldwide', `available in ${currentRegion.name}`).replace('local time zone', `${currentRegion.timezones} time zone`)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        {/* Conversational FAQ for Voice Search */}
        <div className="py-24 px-4 bg-offwhite">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-black text-navy mb-12 text-center underline decoration-gold/30">Common Questions from Parents & Students</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-navy/5">
                <h3 className="text-xl font-bold text-navy mb-4">What are the best online Quran classes for kids in the {currentRegion.name}?</h3>
                <p className="text-darkgray leading-relaxed text-sm">Almaas Academy offers the highest-rated Quran classes for children in the {currentRegion.name}, featuring interactive lessons, progress tracking, and specialized child-friendly teaching methods.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-navy/5">
                <h3 className="text-xl font-bold text-navy mb-4">How do I schedule Quran lessons around school hours in {currentRegion.timezones}?</h3>
                <p className="text-darkgray leading-relaxed text-sm">Our academy operates 24/7, allowing you to book classes precisely during the evening or weekends in the {currentRegion.timezones} time zone, ensuring zero conflict with school or work.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-navy/5">
                <h3 className="text-xl font-bold text-navy mb-4">Can adults start learning Quran from the basics in the {currentRegion.name}?</h3>
                <p className="text-darkgray leading-relaxed text-sm">Yes, we have specialized 'New Muslim' and beginner courses designed specifically for adults in the {currentRegion.name} who wish to start their journey from Noorani Qaida.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Sticky CTA */}
        <div className="lg:hidden fixed bottom-24 left-4 right-4 z-40">
          <button
            onClick={() => setShowPopup(true)}
            className="w-full bg-gold text-navy py-4 rounded-xl font-black text-lg shadow-2xl flex items-center justify-center gap-2 animate-bounce border-2 border-navy/10"
          >
            <Star className="w-5 h-5 fill-current" /> Start 3-Day Free Trial
          </button>
        </div>
      </div>
    </div>
  );
};

const RamadanPage = ({ navigateTo, setShowPopup }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date('March 18, 2026 00:00:00').getTime();
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;
      if (distance < 0) {
        clearInterval(timer);
        return;
      }
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-offwhite pt-24 pb-20 px-4">
      <Helmet>
        <title>Intensive Online Ramadan Quran Classes 2026 – Register Now</title>
        <meta name="description" content="Join our intensive online Ramadan Quran classes 2026. Special focus on Tajweed, Hifz, and spiritual growth. Online courses for kids and adults. 3-day free trial!" />
        <link rel="canonical" href="https://www.almaasonlinequranacademy.online/ramadan-quran-classes/" />
      </Helmet>

      <div className="max-w-4xl mx-auto text-center">
        <div className="bg-navy text-white rounded-3xl p-8 md:p-16 shadow-2xl relative overflow-hidden mb-12">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full -mr-32 -mt-32 blur-3xl opacity-50" />
          <h1 className="text-4xl md:text-6xl font-black mb-6">Ramadan Intensive Program 2026</h1>
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto italic font-medium">Capture the massive spike in search traffic during the Islamic holy months with our specialized intensive courses.</p>

          <div className="grid grid-cols-4 gap-2 md:gap-4 max-w-xl mx-auto mb-12">
            {Object.entries(timeLeft).map(([label, value]) => (
              <div key={label} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                <div className="text-2xl md:text-4xl font-black text-gold uppercase">{value}</div>
                <div className="text-[8px] md:text-xs font-bold uppercase tracking-widest text-white/60 mt-1">{label}</div>
              </div>
            ))}
          </div>

          <button onClick={() => setShowPopup(true)} className="bg-gold text-navy px-8 py-4 md:px-12 md:py-5 rounded-xl font-black text-xl md:text-2xl hover:scale-105 transition shadow-2xl flex items-center gap-3 mx-auto">
            Book Ramadan Free Trial
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8 text-left">
          <div className="bg-white p-8 rounded-2xl border border-navy/5 shadow-sm">
            <h3 className="text-2xl font-black text-navy mb-4">Intensive Ramadan Courses</h3>
            <p className="text-darkgray mb-6">Fast-track your Quran journey with daily sessions designed for spiritual growth during the holy month.</p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm font-medium"><CheckCircle className="w-5 h-5 text-gold flex-shrink-0" /> Daily Recitation Practice</li>
              <li className="flex items-center gap-3 text-sm font-medium"><CheckCircle className="w-5 h-5 text-gold flex-shrink-0" /> Focus on Taraweeh Surahs</li>
              <li className="flex items-center gap-3 text-sm font-medium"><CheckCircle className="w-5 h-5 text-gold flex-shrink-0" /> Deep Spiritual Reflection (Tafseer)</li>
            </ul>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-navy/5 shadow-sm">
            <h3 className="text-2xl font-black text-navy mb-4">Eid Quran Competitions</h3>
            <p className="text-darkgray mb-6">Showcase your progress and win prizes in our annual Quran competition held towards the end of Ramadan.</p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm font-medium"><CheckCircle className="w-5 h-5 text-gold flex-shrink-0" /> Categories for all age groups</li>
              <li className="flex items-center gap-3 text-sm font-medium"><CheckCircle className="w-5 h-5 text-gold flex-shrink-0" /> Certified judge evaluations</li>
              <li className="flex items-center gap-3 text-sm font-medium"><CheckCircle className="w-5 h-5 text-gold flex-shrink-0" /> Achievement Certificates</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const QuickChat = ({ navigateTo, setShowPopup, isOpen, onToggle }) => {
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: 'As-salaamu alaykum! Welcome to Almaas Academy. How can I assist you today?' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const quickActions = [
    { label: 'Book Free Demo', action: () => { setShowPopup(true); onToggle(); } },
    { label: 'View Courses', action: () => { navigateTo('/courses'); onToggle(); } },
    { label: 'Check Pricing', action: () => { navigateTo('/pricing'); onToggle(); } }
  ];

  const handleUserInput = (text) => {
    const input = text.toLowerCase().trim();
    if (!input) return;

    setMessages(prev => [...prev, { id: Date.now(), type: 'user', text }]);
    setIsTyping(true);

    setTimeout(() => {
      // Structure: Higher priority patterns first
      const knowledgeBase = [
        {
          category: 'greetings',
          patterns: ['hi', 'hello', 'salam', 'hey', 'asalamualaikum', 'assalam', 'aoa'],
          response: "Wa alaykum as-salaam! Welcome to Almaas Academy. I am your digital assistant. How can I help you today? You can ask about our courses, fees, demo classes, or schedules."
        },
        {
          category: 'demo',
          patterns: ['demo', 'trial', 'free', 'test', 'how to join', 'how to start', 'register', 'enroll'],
          response: "Starting is easy! We offer **3 Free Demo Classes** with no commitment. You can click the 'Book Free Demo' button at the top of the chat, fill out our contact form, or message us on WhatsApp to schedule your first session today."
        },
        {
          category: 'pricing',
          patterns: ['price', 'fee', 'charge', 'cost', 'pay', 'package', 'monthly', 'dollar'],
          response: "Our pricing is very affordable. Standard plans start from **$25/month** (2 days/week). We also have plans for 3 days ($35/mo) and 5 days ($50/mo). We offer special discounts for multiple family members! Would you like me to guide you to the Pricing page?"
        },
        {
          category: 'courses',
          patterns: ['course', 'subject', 'what you teach', 'curriculum', 'qaida', 'reading', 'translation', 'tafseer', 'hadith', 'grammar', 'arabic'],
          response: "We offer 12+ specialized courses: Noorani Qaida (Beginners), Quran Reading (Fluent), Hifz (Memorization), Tajweed, Quran Translation, Tafseer, Arabic Grammar, Hadith, and Essential Islamic Knowledge for kids and adults."
        },
        {
          category: 'gender',
          patterns: ['female', 'lady', 'woman', 'girl', 'sister', 'male', 'man', 'boy', 'shaikh', 'teacher gender'],
          response: "Yes! We have both highly qualified **Male and Female teachers**. Sisters can specifically request female teachers for their comfort, and we also provide female staff for children."
        },
        {
          category: 'timing',
          patterns: ['time', 'schedule', 'when', 'hour', 'duration', 'available', 'holiday', 'weekend'],
          response: "We are **available 24/7**! Since we have students and teachers globally, you can choose any time slot that suits your local timezone. Classes are typically 30 minutes long, but can be adjusted."
        },
        {
          category: 'hifz',
          patterns: ['hifz', 'memorize', 'hafiz', 'retention', 'memory'],
          response: "Our Hifz program is one of our most popular. We follow a proven 3-step method: Sabaq (New Lesson), Sabqi (Recent Revision), and Manzil (Old Revision) to ensure 100% retention. Our teachers track daily progress."
        },
        {
          category: 'tajweed',
          patterns: ['tajweed', 'tarteel', 'pronunciation', 'makhraj', 'rules'],
          response: "Perfecting recitation is our specialty. Our Tajweed course covers all rules (Idgham, Ikhfa, Qalqala, etc.) and focuses on the correct articulation (Makharij) of every Arabic letter."
        },
        {
          category: 'kids',
          patterns: ['kid', 'child', 'son', 'daughter', 'age', 'young', 'baby'],
          response: "We teach children as young as **4 years old**! Our teachers use interactive methods, games, and rewards to keep young hearts engaged and excited about learning the Quran."
        },
        {
          category: 'location',
          patterns: ['where', 'location', 'office', 'country', 'usa', 'uk', 'canada', 'australia', 'online'],
          response: "Almaas Academy is a **100% Online Academy**. We serve students across the USA, UK, Canada, Australia, and Europe. You can learn from the comfort and safety of your own home via Zoom or Skype."
        },
        {
          category: 'contact',
          patterns: ['contact', 'whatsapp', 'phone', 'call', 'number', 'email', 'talk to human', 'support'],
          response: "To speak with a human representative, you can call us at **+92 315 2267416** or message us on WhatsApp at **+92 335 0277160**. We are here to help you 24/7!"
        },
        {
          category: 'thank_you',
          patterns: ['thank', 'jazakallah', 'thanks', 'ok', 'good', 'nice', 'clear'],
          response: "You're very welcome! If you have any more questions, feel free to ask. May Allah bless your journey of learning the Quran."
        }
      ];

      // Smart matching algorithm
      let bestMatch = null;
      let highestScore = 0;

      for (const item of knowledgeBase) {
        let score = 0;
        for (const p of item.patterns) {
          if (input.includes(p)) {
            // Give higher score for longer pattern matches to avoid false positives
            score += p.length;
          }
        }
        if (score > highestScore) {
          highestScore = score;
          bestMatch = item.response;
        }
      }

      const finalResponse = bestMatch || "JazakAllah for your message! I'm still learning, but I can help you with Demo classes, Fees, Courses, or Teacher details. For anything specific, would you like to speak to our team on WhatsApp?";

      setMessages(prev => [...prev, { id: Date.now() + 1, type: 'bot', text: finalResponse }]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <div className="relative pointer-events-auto hidden md:block">
      {/* Chat Window */}
      <div className={`absolute bottom-full right-0 bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col transition-all duration-300 transform origin-bottom-right z-10 ${isOpen ? 'w-[85vw] sm:w-[320px] h-[60vh] sm:h-[380px] opacity-100 scale-100 mb-4' : 'w-0 h-0 opacity-0 scale-95 pointer-events-none'}`}>
        <div className="bg-navy p-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center"><Bot className="w-5 h-5 text-navy" /></div>
            <div>
              <p className="font-bold text-sm">Almaas Assistant</p>
              <div className="flex items-center gap-1.5"><span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span><span className="text-[10px] opacity-70">Online</span></div>
            </div>
          </div>
          <button onClick={onToggle}><X className="w-5 h-5" /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-offwhite/50">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.type === 'user' ? 'bg-gold text-navy font-medium rounded-tr-none' : 'bg-white text-darkgray shadow-sm rounded-tl-none'}`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && <div className="flex justify-start"><div className="bg-white p-3 rounded-2xl shadow-sm rounded-tl-none flex gap-1"><span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span><span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-150"></span><span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-300"></span></div></div>}
        </div>

        <div className="p-4 bg-white border-t border-navy/5 space-y-2">
          <div className="flex flex-wrap gap-2">
            {quickActions.map((btn, i) => (
              <button key={i} onClick={btn.action} className="text-[10px] bg-navy/5 hover:bg-gold hover:text-navy px-3 py-1.5 rounded-full transition-colors font-bold text-navy">{btn.label}</button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              onKeyPress={(e) => e.key === 'Enter' && e.target.value.trim() && (handleUserInput(e.target.value), e.target.value = '')}
              type="text"
              placeholder="Ask anything..."
              className="flex-1 bg-offwhite px-4 py-2 rounded-xl text-sm outline-none focus:ring-2 ring-gold/50"
            />
            <button className="bg-navy p-2 rounded-xl text-gold"><Send className="w-4 h-4" /></button>
          </div>
        </div>
      </div>

      {/* Floating Button */}
      <button
        onClick={onToggle}
        className="bg-navy text-gold p-4 sm:p-5 rounded-full shadow-2xl hover:scale-105 transition-transform border-2 border-gold/20 ring-4 ring-navy/10 relative group animate-floating"
        aria-label="Quick chat"
      >
        <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 animate-pulse" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-navy text-white px-3 py-1.5 rounded-lg text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Quick Chat</span>
      </button>
    </div>
  );
};

const FloatingContact = ({ isOpen, onToggle }) => {

  const contacts = [
    {
      icon: Phone,
      label: "Direct Call",
      href: "tel:+923152267416",
      color: "bg-blue-600"
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      href: "https://wa.me/923350277160",
      color: "bg-green-600"
    },
    {
      icon: Mail,
      label: "Email",
      href: "mailto:contact@almaasonlinequranacademy.online",
      color: "bg-red-600"
    }
  ];

  return (
    <div className="relative pointer-events-auto">
      <div
        className={`absolute right-full top-1/2 -translate-y-1/2 flex flex-row-reverse items-center gap-2 sm:gap-3 transition-all duration-300 transform origin-right z-10 ${isOpen ? 'opacity-100 translate-x-0 scale-100 mr-4' : 'w-0 opacity-0 translate-x-10 scale-90 pointer-events-none overflow-hidden'
          }`}
      >
        {contacts.map((contact, index) => (
          <a
            key={index}
            href={contact.href}
            target={contact.href.startsWith('http') ? "_blank" : undefined}
            rel={contact.href.startsWith('http') ? "noopener noreferrer" : undefined}
            className="flex flex-col items-center gap-2 group relative"
          >
            <div className={`${contact.color} text-white p-2.5 rounded-full shadow-xl hover:scale-110 transition-transform`}>
              <contact.icon className="w-5 h-5" />
            </div>
            <span className="absolute bottom-full mb-2 bg-white text-navy px-2 py-1 rounded shadow-lg text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity border border-navy/10 whitespace-nowrap pointer-events-none">
              {contact.label}
            </span>
          </a>
        ))}
      </div>
      <button
        onClick={onToggle}
        className="bg-gold text-navy p-4 sm:p-5 rounded-full shadow-2xl hover:scale-110 transition-transform border-2 border-navy/20 ring-4 ring-gold/10 group relative animate-floating-delayed"
        aria-label="Contact options"
      >
        {isOpen ? <X className="w-6 h-6 sm:w-7 sm:h-7" /> : (
          <div className="relative">
            <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-navy opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-navy"></span>
            </span>
          </div>
        )}
        {!isOpen && (
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-white text-navy px-3 py-1.5 rounded-lg shadow-lg text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity border border-navy/10 whitespace-nowrap pointer-events-none">Contact Us</span>
        )}
      </button>
    </div>
  );
};

const AlmaasQuranAcademy = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  const [counts, setCounts] = useState({ teachers: 15 });
  const [currentTagline, setCurrentTagline] = useState(0);
  const [selectedRegion, setSelectedRegion] = useState('USA'); // Default
  const [locationData, setLocationData] = useState(null);
  const [exchangeRates, setExchangeRates] = useState(null);
  const [formStatus, setFormStatus] = useState({ submitting: false, success: false, error: null });
  const [activeFloating, setActiveFloating] = useState(null); // 'chat' or 'contact'
  const [showFloating, setShowFloating] = useState(false);


  // Rotate taglines every 3.5 seconds
  useEffect(() => {
    const taglineInterval = setInterval(() => {
      setCurrentTagline((prev) => (prev + 1) % TAGLINES.length);
    }, 3500);
    return () => clearInterval(taglineInterval);
  }, []);


  const navigateTo = (path) => {
    if (path.startsWith('#')) {
      const element = document.getElementById(path.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/');
        // Wait for page to load then scroll
        setTimeout(() => {
          const el = document.getElementById(path.substring(1));
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      navigate(path);
      window.scrollTo(0, 0);
    }
    setMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      setShowFloating(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);

    // Dynamic Location and Currency Detection
    // Deferred via requestIdleCallback so it NEVER blocks initial paint
    const initDynamicPricing = async () => {
      try {
        // 1. Detect Location via IP (ipapi.co is free for 1k req/day)
        const ipRes = await fetch('https://ipapi.co/json/');
        const ipData = await ipRes.json();

        if (ipData && !ipData.error) {
          setLocationData(ipData);

          // Determine region based on country
          const country = ipData.country_name;

          if (country === 'United Kingdom') setSelectedRegion('UK');
          else if (country === 'Canada') setSelectedRegion('Canada');
          else if (country === 'Australia') setSelectedRegion('Australia');
          else if (ipData.continent_code === 'EU') setSelectedRegion('Europe');
          else setSelectedRegion('USA');

          // 2. Fetch Real-time Exchange Rates (exchangerate-api is free/no-key for v4)
          // We now use GBP as the base as per the new pricing tiers
          const rateRes = await fetch('https://api.exchangerate-api.com/v4/latest/GBP');
          const rateData = await rateRes.json();
          if (rateData && rateData.rates) {
            setExchangeRates(rateData.rates);
          }
        } else {
          throw new Error('IP detection failed');
        }
      } catch (err) {
        console.error('Dynamic pricing init failed, using fallbacks:', err);
        // Fallback: Timezone-based detection
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (tz.includes('London') || tz.includes('Europe/London')) setSelectedRegion('UK');
        else if (tz.includes('Dubai') || tz.includes('Riyadh') || tz.includes('Qatar') || tz.includes('Asia/Dubai')) setSelectedRegion('Europe'); // Middle East often grouped or uses USD/EUR pricing patterns
        else if (tz.includes('America/New_York') || tz.includes('America/Chicago') || tz.includes('America/Los_Angeles')) setSelectedRegion('USA');
        else if (tz.includes('America/Toronto') || tz.includes('America/Vancouver')) setSelectedRegion('Canada');
        else if (tz.includes('Australia')) setSelectedRegion('Australia');
        else if (tz.includes('Europe')) setSelectedRegion('Europe');
        else setSelectedRegion('USA');
      }
    };

    // Minimal delay — just enough to not block the first paint,
    // but fast enough that users see local currency almost immediately.
    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => initDynamicPricing(), { timeout: 300 });
    } else {
      // Fallback for Safari: very short delay
      setTimeout(initDynamicPricing, 300);
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // SEO & Meta Title Management
  useEffect(() => {
    let title = "Best Online Quran Academy in USA, UK & Canada | Almaas";
    let description = "Join Almaas Online Quran Academy for professional online Quran classes with Tajweed. Expert tutors for kids and adults in USA, UK, and Canada. Book a free trial!";

    const path = location.pathname;

    if (path === '/') {
      title = "Best Online Quran Academy in USA, UK & Canada | Almaas";
    } else if (path === '/courses') {
      title = "Our Quran Courses | Comprehensive Islamic Education Online";
      description = "Explore our range of online Quran and Islamic courses including Qaida, Hifz, Tajweed, and Arabic language for all ages.";
    } else if (path.startsWith('/courses/')) {
      const slug = path.split('/').pop();
      const course = COURSES_DETAILED.find(c => c.slug === slug);
      if (course) {
        if (course.title.includes('Tajweed')) {
          title = "Learn Tajweed Online | Master Quran Pronunciation with Experts";
        } else if (course.title.includes('Memorization') || course.title.includes('Hifz')) {
          title = "Online Quran Memorization (Hifz) Classes for Kids | Almaas";
        } else {
          title = `${course.title} | Online Class at Almaas Quran Academy`;
        }
        description = course.shortDesc;
      }
    } else if (path === '/pricing') {
      title = "Affordable Quran Class Pricing | Monthly Plans & Fees";
      description = "Check our flexible and affordable pricing plans for online Quran classes. Choose from 2 to 5 days a week schedules.";
    } else if (path === '/faq') {
      title = "Frequently Asked Questions | Almaas Online Quran Academy";
      description = "Find answers to common questions about our online Quran classes, teaching methods, and enrollment process.";
    } else if (path === '/blog' || path === '/blogs') {
      title = "Islamic Articles & Quran Learning Tips | Almaas Blogs";
      description = "Read our latest articles on Quran memorization, Tajweed tips, and the benefits of Islamic education.";
    } else if (path === '/reviews') {
      title = "Student Reviews & Testimonials | Almaas Academy Feedback";
      description = "Read what our students and parents say about their experience learning Quran online with Almaas Academy.";
    } else if (path === '/contact') {
      title = "Contact Us | Book Your Free Quran Trial Class";
      description = "Get in touch with us to start your Quran learning journey. Book 3 free trial classes today!";
    } else if (path.startsWith('/quran-classes-')) {
      title = `Online Quran Classes in ${selectedRegion} | Expert Teachers available in ${selectedRegion}`;
      description = `Join Almaas Academy for online Quran classes in ${selectedRegion}. One-on-one sessions, flexible timings for ${selectedRegion} time zones, and affordable pricing in local currency.`;
    }

    document.title = title;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    }
  }, [location, selectedRegion]);

  useEffect(() => {
    const targets = { teachers: 20 };
    const duration = 2000;
    const steps = 50;
    const interval = duration / steps;
    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      setCounts({ teachers: Math.floor(targets.teachers * progress) });
      if (currentStep >= steps) {
        setCounts(targets);
        clearInterval(timer);
      }
    }, interval);
    return () => clearInterval(timer);
  }, []);



  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ submitting: true, success: false, error: null });

    const currentForm = e.target;
    const formData = new FormData(currentForm);
    const data = Object.fromEntries(formData.entries());

    // FormSubmit Configuration
    data["_captcha"] = "false";
    data["_template"] = "table";
    data["_subject"] = "New Inquiry from Almaas Quran Academy";
    data["_honeypot"] = ""; // Anti-spam hidden field

    try {
      const response = await fetch("https://formsubmit.co/ajax/d8b53fee453ff25c680b3c26371f4346", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        setFormStatus({ submitting: false, success: true, error: null });
        setTimeout(() => {
          setFormStatus(prev => ({ ...prev, success: false }));
          setShowPopup(false);
        }, 5000);
        currentForm.reset();
      } else {
        const result = await response.json();
        setFormStatus({ submitting: false, success: false, error: result.message || 'Submission failed' });
      }
    } catch (error) {
      setFormStatus({ submitting: false, success: false, error: error.message });
    }
  };


  const [selectedPricingCourse, setSelectedPricingCourse] = useState('qaida');

  const getPrice = (gbpPrice) => {
    // If we have dynamic location data and exchange rates, use them!
    if (locationData && exchangeRates) {
      const specialSymbols = {
        'GBP': '£', 'USD': '$', 'CAD': 'C$', 'AUD': 'A$', 'EUR': '€', 'NZD': 'NZ$',
        'INR': '₹', 'BDT': '৳',
        'AED': 'Dhs ', 'SAR': 'SAR ', 'QAR': 'QAR ', 'KWD': 'KD ', 'OMR': 'OMR ', 'BHD': 'BD ',
        'MYR': 'RM ', 'IDR': 'Rp ',
      };

      // If detected currency is not in our list, default to USD
      const activeCurrency = specialSymbols[locationData.currency] ? locationData.currency : 'USD';
      const displaySymbol = specialSymbols[activeCurrency];
      const rate = exchangeRates[activeCurrency] || (activeCurrency === 'USD' ? 1.25 : 1);

      const convertedPrice = Math.round(gbpPrice * rate);
      return `${displaySymbol}${convertedPrice}`;
    }

    // Fallback to static selection logic
    return getRegionalPrice(gbpPrice, selectedRegion, exchangeRates, REGION_CONFIGS);
  };

  const currentTier = COURSE_TIER_MAPPING[selectedPricingCourse] || 1;
  const tierRates = TIER_PRICES_GBP[currentTier];

  const pricingPlans = [
    { id: "2-days", name: "2 Days/Week", price: getPrice(tierRates["2 Days/Week"]), tag: "Weekday Lite", features: ["2 classes/week", "30 min each", "One-on-One"] },
    { id: "3-days", name: "3 Days/Week", price: getPrice(tierRates["3 Days/Week"]), tag: "Weekday Standard", popular: true, features: ["3 classes/week", "30 min each", "Regular Feedback"] },
    { id: "4-days", name: "4 Days/Week", price: getPrice(tierRates["4 Days/Week"]), tag: "Weekday Intensive", features: ["4 classes/week", "30 min each", "Flexible Timing"] },
    { id: "5-days", name: "5 Days/Week", price: getPrice(tierRates["5 Days/Week"]), tag: "Weekday Full", features: ["5 classes/week", "30 min each", "Priority Support"] },
    { id: "weekend", name: "Weekend Special", price: getPrice(tierRates["Weekend Special"]), tag: "Sat & Sun Only", features: ["2 classes/week", "Extended sessions", "Perfect for kids"] }
  ];

  const initialReviews = [
    { id: 1, name: "Ahmed Khan", location: "UK", rating: 5, text: "Excellent teaching style for kids in London. My kids have learned Qaida very quickly here.", date: "Feb 5, 2026" },
    { id: 2, name: "Sara Malik", location: "USA", rating: 5, text: "The female teachers are very patient with my daughters here in Texas. Highly recommended.", date: "Feb 12, 2026" },
    { id: 3, name: "Dr Junaid", location: "UAE", rating: 5, text: "Very flexible timings that fit my busy Dubai hospital schedule. Perfect Quran academy.", date: "Feb 20, 2026" },
    { id: 4, name: "Fatima Zahra", location: "UK", rating: 5, text: "Found the best female Quran teacher in Manchester for my online classes. Excellent Tajweed.", date: "Feb 25, 2026" }
  ];

  const [reviews, setReviews] = useState(initialReviews);
  const [loadingReviews, setLoadingReviews] = useState(false);

  // Fetch reviews from Supabase on load
  useEffect(() => {
    const fetchReviews = async () => {
      if (!supabase) return;

      setLoadingReviews(true);
      try {
        const { data, error } = await supabase
          .from('reviews')
          .select('*')
          .order('id', { ascending: false });

        if (error) throw error;
        if (data && data.length > 0) {
          setReviews(data);
        }
      } catch (err) {
        console.error('Error fetching reviews:', err.message);
      } finally {
        setLoadingReviews(false);
      }
    };

    fetchReviews();
  }, []);

  const [newReview, setNewReview] = useState({ name: '', rating: 5, text: '' });
  const [reviewStatus, setReviewStatus] = useState({ submitting: false, success: false });

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewStatus({ submitting: true, success: false });

    const reviewToAdd = {
      name: newReview.name,
      rating: newReview.rating,
      text: newReview.text,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    try {
      if (supabase) {
        // Save to Database
        const { data, error } = await supabase
          .from('reviews')
          .insert([reviewToAdd])
          .select();

        if (error) throw error;

        // Add to local state
        if (data) {
          setReviews(prev => [data[0], ...prev]);
        }
      } else {
        // Fallback to local state + localStorage if no database configured
        const localReview = { ...reviewToAdd, id: Date.now() };
        setReviews(prev => {
          const updated = [localReview, ...prev];
          localStorage.setItem('almaas_reviews', JSON.stringify(updated));
          return updated;
        });
      }

      setNewReview({ name: '', rating: 5, text: '' });
      setReviewStatus({ submitting: false, success: true });
    } catch (err) {
      console.error('Error submitting review:', err.message);
      setReviewStatus({ submitting: false, success: false });
      alert("Failed to save review to database. Please check your Supabase setup.");
    }

    // Hide success message after 5 seconds
    setTimeout(() => setReviewStatus(prev => ({ ...prev, success: false })), 5000);
  };

  // RENDER MAIN LAYOUT
  return (
    <div className="min-h-screen bg-offwhite overflow-x-hidden">
      <Helmet>
        <meta name="robots" content="index, follow" />
        <meta property="og:site_name" content="Almaas Online Quran Academy" />
        <meta property="og:type" content="website" />
        <link rel="icon" href="/favicon.ico?v=2" type="image/x-icon" />
        <link rel="apple-touch-icon" href="/images/almaas-online-quran-academy-logo.webp?v=2" />

        {/* Global Hreflang Tags for SEO */}
        <link rel="alternate" hreflang="en-us" href="https://www.almaasonlinequranacademy.online/usa/" />
        <link rel="alternate" hreflang="en-gb" href="https://www.almaasonlinequranacademy.online/uk/" />
        <link rel="alternate" hreflang="en-ae" href="https://www.almaasonlinequranacademy.online/uae/" />
        <link rel="alternate" hreflang="en-ca" href="https://www.almaasonlinequranacademy.online/quran-classes-canada" />
        <link rel="alternate" hreflang="en-au" href="https://www.almaasonlinequranacademy.online/quran-classes-australia" />
        <link rel="alternate" hreflang="x-default" href="https://www.almaasonlinequranacademy.online/" />
      </Helmet>
      <Header scrolled={scrolled} menuOpen={menuOpen} setMenuOpen={setMenuOpen} navigateTo={navigateTo} setShowPopup={setShowPopup} />

      <main>
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-navy"></div></div>}>
          <Routes>
            <Route path="/" element={
              <HomePage
                TAGLINES={TAGLINES}
                currentTagline={currentTagline}
                counts={counts}
                COURSES_DETAILED={COURSES_DETAILED}
                navigateTo={navigateTo}
                setShowPopup={setShowPopup}
                pricingPlans={pricingPlans}
                FAQS={FAQS}
                BLOGS={BLOGS}
                reviews={reviews}
                activeFaq={activeFaq}
                setActiveFaq={setActiveFaq}
                handleReviewSubmit={handleReviewSubmit}
                newReview={newReview}
                setNewReview={setNewReview}
                reviewStatus={reviewStatus}
                handleSubmit={handleSubmit}
                formStatus={formStatus}
                COURSES={COURSES}
                selectedPricingCourse={selectedPricingCourse}
                setSelectedPricingCourse={setSelectedPricingCourse}
                selectedRegion={selectedRegion}
                REGION_CONFIGS={REGION_CONFIGS}
              />
            } />
            <Route path="/courses" element={<CoursesPage COURSES_DETAILED={COURSES_DETAILED} navigateTo={navigateTo} />} />
            <Route path="/courses/:slug" element={<CourseDetailPage COURSES_DETAILED={COURSES_DETAILED} navigateTo={navigateTo} setShowPopup={setShowPopup} />} />
            <Route path="/pricing" element={<PricingPage pricingPlans={pricingPlans} navigateTo={navigateTo} setShowPopup={setShowPopup} COURSES={COURSES} selectedPricingCourse={selectedPricingCourse} setSelectedPricingCourse={setSelectedPricingCourse} />} />
            <Route path="/faq" element={<FAQPage FAQS={[...FAQS, ...BLOGS.reduce((acc, blog) => acc.concat(blog.faqs || []), [])]} activeFaq={activeFaq} setActiveFaq={setActiveFaq} navigateTo={navigateTo} />} />
            <Route path="/blogs" element={<BlogPage BLOGS={BLOGS} navigateTo={navigateTo} />} />
            <Route path="/blog/:id" element={<BlogDetailPage BLOGS={BLOGS} navigateTo={navigateTo} setShowPopup={setShowPopup} />} />
            <Route path="/reviews" element={<ReviewsPage reviews={reviews} loadingReviews={loadingReviews} navigateTo={navigateTo} handleReviewSubmit={handleReviewSubmit} newReview={newReview} setNewReview={setNewReview} reviewStatus={reviewStatus} selectedRegion={selectedRegion} REGION_CONFIGS={REGION_CONFIGS} />} />
            <Route path="/contact" element={<ContactPage handleSubmit={handleSubmit} formStatus={formStatus} courses={COURSES} navigateTo={navigateTo} />} />
            <Route path="/ramadan-quran-classes" element={<RamadanPage navigateTo={navigateTo} setShowPopup={setShowPopup} />} />

            {/* Legacy Redirects for Regional Pages */}
            <Route path="/online-quran-classes-usa" element={<Navigate to="/usa/" replace />} />
            <Route path="/online-quran-classes-uk" element={<Navigate to="/uk/" replace />} />
            <Route path="/online-quran-classes-uae" element={<Navigate to="/uae/" replace />} />
            <Route path="/quran-classes-usa" element={<Navigate to="/usa/" replace />} />
            <Route path="/quran-classes-uk" element={<Navigate to="/uk/" replace />} />
            <Route path="/quran-classes-uae" element={<Navigate to="/uae/" replace />} />

            {/* Localized Landing Pages */}
            <Route path="/usa/" element={<RegionalLandingPage selectedRegion="USA" REGION_CONFIGS={REGION_CONFIGS} pricingPlans={pricingPlans} navigateTo={navigateTo} setShowPopup={setShowPopup} FAQS={FAQS} activeFaq={activeFaq} setActiveFaq={setActiveFaq} reviews={reviews} COURSES_DETAILED={COURSES_DETAILED} exchangeRates={exchangeRates} />} />
            <Route path="/uk/" element={<RegionalLandingPage selectedRegion="UK" REGION_CONFIGS={REGION_CONFIGS} pricingPlans={pricingPlans} navigateTo={navigateTo} setShowPopup={setShowPopup} FAQS={FAQS} activeFaq={activeFaq} setActiveFaq={setActiveFaq} reviews={reviews} COURSES_DETAILED={COURSES_DETAILED} exchangeRates={exchangeRates} />} />
            <Route path="/uae/" element={<RegionalLandingPage selectedRegion="UAE" REGION_CONFIGS={REGION_CONFIGS} pricingPlans={pricingPlans} navigateTo={navigateTo} setShowPopup={setShowPopup} FAQS={FAQS} activeFaq={activeFaq} setActiveFaq={setActiveFaq} reviews={reviews} COURSES_DETAILED={COURSES_DETAILED} exchangeRates={exchangeRates} />} />

            {/* Legacy/Other Regional Routes */}
            <Route path="/quran-classes-usa" element={<Navigate to="/online-quran-classes-usa" replace />} />
            <Route path="/quran-classes-uk" element={<Navigate to="/online-quran-classes-uk" replace />} />
            <Route path="/quran-classes-canada" element={<RegionalLandingPage selectedRegion="Canada" REGION_CONFIGS={REGION_CONFIGS} pricingPlans={pricingPlans} navigateTo={navigateTo} setShowPopup={setShowPopup} FAQS={FAQS} activeFaq={activeFaq} setActiveFaq={setActiveFaq} reviews={reviews} COURSES_DETAILED={COURSES_DETAILED} />} />
            <Route path="/quran-classes-australia" element={<RegionalLandingPage selectedRegion="Australia" REGION_CONFIGS={REGION_CONFIGS} pricingPlans={pricingPlans} navigateTo={navigateTo} setShowPopup={setShowPopup} FAQS={FAQS} activeFaq={activeFaq} setActiveFaq={setActiveFaq} reviews={reviews} COURSES_DETAILED={COURSES_DETAILED} />} />

            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsConditionsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>

      <Footer navigateTo={navigateTo} />
      <div className={`fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4 transition-all duration-500 transform ${showFloating ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
        <QuickChat
          navigateTo={navigateTo}
          setShowPopup={setShowPopup}
          isOpen={activeFloating === 'chat'}
          onToggle={() => setActiveFloating(activeFloating === 'chat' ? null : 'chat')}
        />
        <FloatingContact
          isOpen={activeFloating === 'contact'}
          onToggle={() => setActiveFloating(activeFloating === 'contact' ? null : 'contact')}
        />
      </div>
      <EnrollPopup showPopup={showPopup} setShowPopup={setShowPopup} handleSubmit={handleSubmit} formStatus={formStatus} COURSES={COURSES} />
    </div>
  );
};

export default AlmaasQuranAcademy;
