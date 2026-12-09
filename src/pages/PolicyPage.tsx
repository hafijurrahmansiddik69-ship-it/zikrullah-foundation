import React, { useEffect } from 'react';
import {
  ArrowLeft,
  Scale,
  ShieldCheck,
  RotateCcw,
  FileText,
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  HeartHandshake,
} from 'lucide-react';
import { FOUNDATION_INFO } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';

export type PolicyType = 'terms' | 'privacy' | 'refund';

interface PolicyPageProps {
  policyType: PolicyType;
  onBackToHome: () => void;
  onNavigateToPolicy: (policy: PolicyType) => void;
  onOpenContactModal?: () => void;
}

interface PolicySectionItem {
  numberBn: string;
  numberEn: string;
  titleBn: string;
  titleEn: string;
  paragraphsBn: string[];
  paragraphsEn: string[];
}

interface PolicyContentConfig {
  badgeBn: string;
  badgeEn: string;
  titleBn: string;
  titleEn: string;
  subtitleBn: string;
  subtitleEn: string;
  effectiveBn: string;
  effectiveEn: string;
  seoTitleBn: string;
  seoTitleEn: string;
  seoDescBn: string;
  seoDescEn: string;
  summaryNoteBn: string;
  summaryNoteEn: string;
  sections: PolicySectionItem[];
}

const POLICY_CONTENTS: Record<PolicyType, PolicyContentConfig> = {
  terms: {
    badgeBn: 'প্রাতিষ্ঠানিক বিধিমালা ও শর্তাবলি',
    badgeEn: 'Institutional Guidelines & Terms',
    titleBn: 'শর্তাবলি',
    titleEn: 'Terms & Conditions',
    subtitleBn:
      'জিকরুল্লাহ ফাউন্ডেশনের ওয়েবসাইট ব্যবহার, অনুদান প্রদান এবং মানবকল্যাণমূলক সেবাসমূহ গ্রহণের ক্ষেত্রে প্রযোজ্য স্বচ্ছ ও নীতিগত নির্দেশিকা।',
    subtitleEn:
      'Transparent and ethical guidelines governing the use of Zikrullah Foundation’s website, donations, and humanitarian services.',
    effectiveBn: 'কার্যকর ও হালনাগাদ: ডিসেম্বর ২০২৬',
    effectiveEn: 'Effective & Updated: December 2026',
    seoTitleBn: 'শর্তাবলি | জিকরুল্লাহ ফাউন্ডেশন (Zikrullah Foundation)',
    seoTitleEn: 'Terms & Conditions | Zikrullah Foundation',
    seoDescBn:
      'জিকরুল্লাহ ফাউন্ডেশনের প্রাতিষ্ঠানিক শর্তাবলি—অলাভজনক কার্যক্রম, হালাল ও স্বেচ্ছাসেবী অনুদান, তহবিল ব্যবস্থাপনা এবং ওয়েবসাইট ব্যবহারের বিধিমালা।',
    seoDescEn:
      'Institutional Terms & Conditions of Zikrullah Foundation covering non-profit mission, voluntary lawful donations, fund stewardship, and website usage.',
    summaryNoteBn:
      'জিকরুল্লাহ ফাউন্ডেশন একটি অরাজনৈতিক ও অলাভজনক সেবামূলক উদ্যোগ। প্রতিটি অনুদান ও তথ্য আমানতদারিতা এবং কুরআন-সুন্নাহর নৈতিক আদর্শের আলোকে পরিচালিত হয়।',
    summaryNoteEn:
      'Zikrullah Foundation is an apolitical, non-profit welfare initiative. Every contribution and record is stewarded with integrity in the light of the Qur’an and Sunnah.',
    sections: [
      {
        numberBn: '১',
        numberEn: '1',
        titleBn: 'প্রাতিষ্ঠানিক পরিচয় ও উদ্দেশ্য',
        titleEn: 'Institutional Identity & Purpose',
        paragraphsBn: [
          `জিকরুল্লাহ ফাউন্ডেশন কুরআন-সুন্নাহর আদর্শ ও মানবকল্যাণের চেতনায় পরিচালিত একটি সম্পূর্ণ অরাজনৈতিক, অলাভজনক এবং সমাজকল্যাণমূলক প্রতিষ্ঠান, যার প্রধান কার্যালয় ${FOUNDATION_INFO.address}-এ অবস্থিত।`,
          'এই ওয়েবসাইটের যাবতীয় তথ্য, কার্যক্রম ও অনলাইন ফর্ম কেবল দারিদ্র্য বিমোচন, শিক্ষা সহায়তা, স্বাস্থ্যসেবা, স্বাবলম্বীকরণ এবং দ্বীনি ও মানবিক সেবার সমন্বিত উদ্যোগ পরিচালনার উদ্দেশ্যে ব্যবহৃত হয়।',
        ],
        paragraphsEn: [
          `Zikrullah Foundation is an apolitical, non-profit social welfare organization guided by the Qur’an and Sunnah, headquartered at ${FOUNDATION_INFO.addressEn}.`,
          'All information, initiatives, and online forms on this website exist solely to advance poverty alleviation, educational support, healthcare, self-reliance, and humanitarian outreach.',
        ],
      },
      {
        numberBn: '২',
        numberEn: '2',
        titleBn: 'অনুদানের স্বেচ্ছাসেবী প্রকৃতি ও বৈধ উৎস',
        titleEn: 'Voluntary Nature & Lawful Sources of Donations',
        paragraphsBn: [
          'জিকরুল্লাহ ফাউন্ডেশনে প্রদত্ত সকল দান, সাদাকাহ, যাকাত ও হাদিয়া সম্পূর্ণরূপে দাতাগণের স্বেচ্ছাপ্রণোদিত ও স্বতঃস্ফূর্ত অবদান। কোনো ব্যক্তি বা প্রতিষ্ঠানের ওপর অনুদানের জন্য কোনো ধরনের চাপ বা বাধ্যবাধকতা আরোপ করা হয় না।',
          'আমরা আন্তরিকভাবে প্রত্যাশা করি এবং শর্ত রাখি যে, দাতাগণ কেবল নিজ নিজ বৈধ ও হালাল উপার্জন থেকেই মানবকল্যাণমূলক খাতে অনুদান প্রদান করবেন। অবৈধ, প্রশ্নবিদ্ধ বা আইনবিরোধী কোনো উৎস থেকে প্রাপ্ত অর্থ ফাউন্ডেশন গ্রহণ করতে বাধ্য নয়।',
        ],
        paragraphsEn: [
          'All donations, Sadaqah, Zakat, and contributions made to Zikrullah Foundation are entirely voluntary. No pressure or obligation is placed on any individual or organization.',
          'Donors are expected to contribute strictly from lawful and halal earnings. The Foundation reserves the right not to accept funds originating from unlawful or questionable sources.',
        ],
      },
      {
        numberBn: '৩',
        numberEn: '3',
        titleBn: 'তহবিল ব্যবস্থাপনা ও খাতভিত্তিক বণ্টন',
        titleEn: 'Fund Stewardship & Category Allocation',
        paragraphsBn: [
          'দাতাগণ ওয়েবসাইটের মাধ্যমে নির্দিষ্ট যে খাত (যেমন: খাদ্য সহায়তা, এতিম ও শিক্ষা, চিকিৎসা সেবা, স্বাবলম্বীকরণ, যাকাত বা সাধারণ সাদাকাহ) নির্বাচন করে অনুদান প্রদান করেন, ফাউন্ডেশন সেই নির্ধারিত খাতেই আমানতদারিতার সাথে অর্থ ব্যয় করার সর্বোচ্চ চেষ্টা করে।',
          'তবে আকস্মিক প্রাকৃতিক দুর্যোগ, জরুরি মানবিক সংকট কিংবা নির্দিষ্ট খাতের প্রয়োজন পূর্ণ হয়ে গেলে—ইসলামী শরীয়াহর বিধান ও দাতার মূল কল্যাণকামিতা অক্ষুণ্ণ রেখে অনুরূপ জনহিতকর ও উপযুক্ত মানবিক খাতে তহবিল সমন্বয়ের দায়িত্বশীল অধিকার ফাউন্ডেশন কর্তৃপক্ষ সংরক্ষণ করে।',
        ],
        paragraphsEn: [
          'Contributions designated for a specific fund (such as Food Relief, Education, Healthcare, Self-Reliance, Zakat, or General Sadaqah) are carefully allocated to that purpose with utmost trusteeship.',
          'However, in the event of urgent humanitarian emergencies or once a specific project target is fulfilled, the Foundation responsibly reserves the right to channel surplus funds toward comparable welfare needs in accordance with Islamic ethical principles.',
        ],
      },
      {
        numberBn: '৪',
        numberEn: '4',
        titleBn: 'সঠিক ও নির্ভুল তথ্য প্রদান',
        titleEn: 'Accuracy of Submitted Information',
        paragraphsBn: [
          'অনুদান নিশ্চিতকরণ ফর্ম, স্বেচ্ছাসেবক নিবন্ধন, অসহায় পরিবারের তথ্য প্রেরণ কিংবা বক্তা ও মাহফিলের দাওয়াত ফর্ম পূরণ করার সময় ব্যবহারকারীকে নিজের সঠিক নাম, সচল মোবাইল নম্বর, ঠিকানা ও প্রযোজ্য ক্ষেত্রে নির্ভুল লেনদেন নম্বর (Transaction ID) প্রদান করতে হবে।',
          'অসম্পূর্ণ, ভুল বা অসত্য তথ্যের কারণে রসিদ প্রেরণ, লেনদেন যাচাই বা প্রয়োজনীয় যোগাযোগে কোনো বিঘ্ন ঘটলে তার দায়ভার সংশ্লিষ্ট তথ্য প্রদানকারীর ওপর বর্তাবে।',
        ],
        paragraphsEn: [
          'When submitting donation confirmations, volunteer registrations, needy family referrals, or invitation requests, users must provide accurate names, active phone numbers, addresses, and valid Transaction IDs.',
          'Zikrullah Foundation cannot be held responsible for delays in verification, receipts, or communication caused by incomplete or inaccurate details.',
        ],
      },
      {
        numberBn: '৫',
        numberEn: '5',
        titleBn: 'ওয়েবসাইটের কনটেন্ট ও মেধাস্বত্ব',
        titleEn: 'Website Content & Intellectual Property',
        paragraphsBn: [
          'এই ওয়েবসাইটে প্রকাশিত জিকরুল্লাহ ফাউন্ডেশনের নাম, অফিশিয়াল লোগো, স্থিরচিত্র, ভিডিও, মাঠপর্যায়ের অভিজ্ঞতা ও লিখিত নিবন্ধসমূহ ফাউন্ডেশনের নিজস্ব মেধাসম্পদ।',
          'সেবামূলক ও ইতিবাচক প্রচারণার বাইরে ফাউন্ডেশনের লিখিত অনুমতি ছাড়া কোনো লেখা, ছবি বা পরিচয়চিহ্ন বাণিজ্যিক উদ্দেশ্যে, বিকৃত করে কিংবা বিভ্রান্তিকর প্রচারণায় ব্যবহার করা সম্পূর্ণ নিষিদ্ধ।',
        ],
        paragraphsEn: [
          'Zikrullah Foundation’s name, official emblem, photographs, videos, field reports, and published articles remain the intellectual property of the Foundation.',
          'Reproducing, altering, or using our name, logo, or media assets for commercial gain or misleading campaigns without prior written permission is strictly prohibited.',
        ],
      },
      {
        numberBn: '৬',
        numberEn: '6',
        titleBn: 'নীতিমালা পরিবর্তন ও পরিমার্জন',
        titleEn: 'Policy Updates & Amendments',
        paragraphsBn: [
          'কার্যক্রমের বিস্তৃতি, সেবার মানোন্নয়ন এবং প্রচলিত রাষ্ট্রীয় আইন ও প্রাতিষ্ঠানিক শৃঙ্খলার সাথে সামঞ্জস্য রাখতে জিকরুল্লাহ ফাউন্ডেশন প্রয়োজনবোধে এই শর্তাবলি পরিমার্জন বা হালনাগাদ করার অধিকার সংরক্ষণ করে।',
          'সংশোধিত শর্তাবলি এই পাতায় প্রকাশিত হওয়ার পর থেকেই কার্যকর বলে গণ্য হবে।',
        ],
        paragraphsEn: [
          'To reflect organizational growth, service improvements, and regulatory requirements, Zikrullah Foundation may update or revise these Terms & Conditions whenever necessary.',
          'Updated terms take effect immediately upon publication on this page.',
        ],
      },
    ],
  },
  privacy: {
    badgeBn: 'তথ্য সুরক্ষা ও গোপনীয়তা অঙ্গীকার',
    badgeEn: 'Data Stewardship & Privacy Commitment',
    titleBn: 'গোপনীয়তা নীতি',
    titleEn: 'Privacy Policy',
    subtitleBn:
      'দাতা, স্বেচ্ছাসেবক ও শুভাকাঙ্ক্ষীদের ব্যক্তিগত তথ্যের আমানত রক্ষা ও নিরাপদ ব্যবহারের প্রতি জিকরুল্লাহ ফাউন্ডেশনের সুস্পষ্ট অঙ্গীকার।',
    subtitleEn:
      'Our commitment to safeguarding the personal data and trust of donors, volunteers, and community supporters.',
    effectiveBn: 'কার্যকর ও হালনাগাদ: ডিসেম্বর ২০২৬',
    effectiveEn: 'Effective & Updated: December 2026',
    seoTitleBn: 'গোপনীয়তা নীতি | জিকরুল্লাহ ফাউন্ডেশন (Zikrullah Foundation)',
    seoTitleEn: 'Privacy Policy | Zikrullah Foundation',
    seoDescBn:
      'জিকরুল্লাহ ফাউন্ডেশনের গোপনীয়তা নীতি—ব্যক্তিগত তথ্য সংগ্রহ, নিরাপদ সংরক্ষণ, আর্থিক তথ্যের গোপনীয়তা এবং তথ্য সংশোধন সংক্রান্ত নির্দেশিকা।',
    seoDescEn:
      'Privacy Policy of Zikrullah Foundation explaining how donor and volunteer details are collected, protected, never sold, and kept strictly confidential.',
    summaryNoteBn:
      'আপনার ব্যক্তিগত তথ্য আমাদের কাছে একটি আমানত। আমরা কখনোই কোনো ব্যবহারকারীর পিন, ওটিপি বা কার্ডের গোপন তথ্য সংগ্রহ করি না এবং কোনো তৃতীয় পক্ষের কাছে তথ্য বিক্রয় বা হস্তান্তর করি না।',
    summaryNoteEn:
      'Your information is held in trust. We never request or store PINs, OTPs, or sensitive payment credentials, and we never sell or trade personal details to third parties.',
    sections: [
      {
        numberBn: '১',
        numberEn: '1',
        titleBn: 'আমরা কী ধরনের তথ্য সংগ্রহ করি',
        titleEn: 'Information We Collect',
        paragraphsBn: [
          'আমাদের ওয়েবসাইটের মাধ্যমে অনুদান ফরম পূরণ, স্বেচ্ছাসেবক হিসেবে নিবন্ধন, অসহায় মানুষের সহায়তা সংক্রান্ত তথ্য প্রেরণ, মাহফিলের দাওয়াত কিংবা সরাসরি যোগাযোগ করার সময় আমরা কেবল প্রয়োজনীয় প্রাথমিক তথ্য সংগ্রহ করি।',
          'এর মধ্যে আপনার নাম, মোবাইল নম্বর, ইমেইল ঠিকানা, বর্তমান/প্রোগ্রামের ঠিকানা এবং অনুদান প্রেরণের ক্ষেত্রে পেমেন্ট মাধ্যম, টাকার পরিমাণ ও Transaction ID অন্তর্ভুক্ত থাকতে পারে।',
        ],
        paragraphsEn: [
          'When you submit a donation confirmation, register as a volunteer, refer a family in need, request an invitation, or contact us, we collect only essential information needed to respond effectively.',
          'This may include your name, phone number, email address, location details, and—for donations—the payment channel, amount, and Transaction ID you provide.',
        ],
      },
      {
        numberBn: '২',
        numberEn: '2',
        titleBn: 'সংগৃহীত তথ্য ব্যবহারের ক্ষেত্র',
        titleEn: 'How We Use Your Information',
        paragraphsBn: [
          'আপনার প্রদত্ত তথ্য কেবল জিকরুল্লাহ ফাউন্ডেশনের সেবামূলক কার্যক্রম সুষ্ঠুভাবে পরিচালনার জন্য ব্যবহৃত হয়। বিশেষত—অনুদান যাচাই ও ডিজিটাল রসিদ প্রদান, অভ্যন্তরীণ স্বচ্ছ হিসাব সংরক্ষণ, প্রকল্পের অগ্রগতি বা কৃতজ্ঞতাবার্তা প্রেরণ এবং স্বেচ্ছাসেবক বা আবেদনকারীর সাথে যোগাযোগ রক্ষায় আমরা তথ্য ব্যবহার করি।',
          'অনাকাঙ্ক্ষিত বিজ্ঞাপন বা অপ্রাসঙ্গিক কোনো বার্তা পাঠানোর জন্য আপনার যোগাযোগের তথ্য কখনোই ব্যবহার করা হয় না।',
        ],
        paragraphsEn: [
          'Your details are used strictly to operate Zikrullah Foundation’s welfare activities—including verifying donations, issuing receipts, maintaining transparent financial records, sharing project updates, and coordinating with volunteers or organizers.',
          'We never use your contact details for unsolicited commercial advertising.',
        ],
      },
      {
        numberBn: '৩',
        numberEn: '3',
        titleBn: 'আর্থিক ও সংবেদনশীল তথ্যের নিরাপত্তা',
        titleEn: 'Security of Financial Credentials',
        paragraphsBn: [
          'দাতাগণের আর্থিক নিরাপত্তাকে আমরা সর্বোচ্চ গুরুত্ব দিই। এই ওয়েবসাইটের কোনো ফরমে আপনার বিকাশ, নগদ, রকেট বা ব্যাংক অ্যাকাউন্টের পিন (PIN), পাসওয়ার্ড, ওটিপি (OTP) কিংবা ব্যাংক কার্ডের গোপন নম্বর চাওয়া হয় না এবং আমাদের সার্ভারে এ ধরনের কোনো সংবেদনশীল তথ্য সংরক্ষণ করা হয় না।',
          'অনুদানের হিসাব মিলিয়ে দেখার জন্য কেবল আপনার স্বেচ্ছায় প্রদত্ত লেনদেন মাধ্যম ও Transaction ID সংরক্ষিত রাখা হয়।',
        ],
        paragraphsEn: [
          'Financial safety is paramount. Zikrullah Foundation never asks for—nor stores on its servers—your bKash, Nagad, Rocket, or bank PIN, password, OTP, or sensitive card numbers.',
          'Only the payment channel and Transaction ID you voluntarily submit for verification are retained.',
        ],
      },
      {
        numberBn: '৪',
        numberEn: '4',
        titleBn: 'তৃতীয় পক্ষের নিকট তথ্য হস্তান্তর না করা',
        titleEn: 'No Sale or Commercial Sharing of Data',
        paragraphsBn: [
          'জিকরুল্লাহ ফাউন্ডেশন ব্যবহারকারীদের ব্যক্তিগত তথ্যের গোপনীয়তা রক্ষায় অঙ্গীকারবদ্ধ। কোনো বাণিজ্যিক প্রতিষ্ঠান, বিপণন সংস্থা বা তৃতীয় পক্ষের নিকট আপনার নাম, ফোন নম্বর বা ইমেইল কখনোই বিক্রয়, ভাড়া বা বাণিজ্যিকভাবে হস্তান্তর করা হয় না।',
          'কেবল প্রযুক্তিগতভাবে ইমেইল বিজ্ঞপ্তি পৌঁছানো কিংবা প্রচলিত রাষ্ট্রীয় আইনের সুস্পষ্ট বাধ্যবাধকতা ছাড়া আপনার তথ্য অন্য কারও সাথে বিনিময় করা হয় না।',
        ],
        paragraphsEn: [
          'We treat your personal records as a strict trust. We never sell, rent, or trade your name, phone number, or email address to marketing agencies or third parties.',
          'Information is never shared externally except for essential technical notification delivery or when explicitly required by applicable law.',
        ],
      },
      {
        numberBn: '৫',
        numberEn: '5',
        titleBn: 'ভাষার পছন্দ ও ব্রাউজার সংরক্ষণ',
        titleEn: 'Language Preferences & Browser Storage',
        paragraphsBn: [
          'ওয়েবসাইটে আপনার নির্বাচিত ভাষা (বাংলা বা ইংরেজি) মনে রাখার জন্য ব্রাউজারের সাধারণ লোকাল স্টোরেজ ব্যবহার করা হয়, যাতে পরবর্তী ভিজিটে আপনার পছন্দের ভাষায় সাইটটি প্রদর্শিত হতে পারে। এতে ব্যক্তিগত কোনো গোপন তথ্য ট্র্যাক করা হয় না।',
        ],
        paragraphsEn: [
          'Basic browser storage may be used to remember your preferred display language (Bangla or English) across visits. No intrusive personal tracking is performed.',
        ],
      },
      {
        numberBn: '৬',
        numberEn: '6',
        titleBn: 'তথ্য সংশোধন বা মুছে ফেলার অনুরোধ',
        titleEn: 'Requests for Correction or Deletion',
        paragraphsBn: [
          `ফাউন্ডেশনের রেকর্ডে সংরক্ষিত আপনার কোনো ব্যক্তিগত তথ্য সংশোধন, হালনাগাদ অথবা মুছে ফেলতে চাইলে অনুগ্রহ করে আমাদের দাপ্তরিক ইমেইল (${FOUNDATION_INFO.email}) বা সরাসরি ফোন নম্বরে (${FOUNDATION_INFO.phone}) যোগাযোগ করুন। যথাযথ যাচাই শেষে দ্রুত পদক্ষেপ নেওয়া হবে।`,
        ],
        paragraphsEn: [
          `If you wish to review, correct, update, or request deletion of your personal information held by us, please email ${FOUNDATION_INFO.email} or call ${FOUNDATION_INFO.phone}. Upon verification, we will process your request promptly.`,
        ],
      },
    ],
  },
  refund: {
    badgeBn: 'স্বচ্ছতা ও অর্থ ফেরত সংক্রান্ত নীতিমালা',
    badgeEn: 'Transparency & Refund Guidelines',
    titleBn: 'অর্থ ফেরত নীতি',
    titleEn: 'Refund Policy',
    subtitleBn:
      'মানবকল্যাণে প্রদত্ত অনুদানের আমানত রক্ষা এবং অনিচ্ছাকৃত ভুল বা দ্বৈত লেনদেনের ক্ষেত্রে স্বচ্ছ ও ন্যায়সংগত সমাধান প্রক্রিয়া।',
    subtitleEn:
      'Clear and fair procedures governing humanitarian contributions and resolving unintended errors or duplicate transactions.',
    effectiveBn: 'কার্যকর ও হালনাগাদ: ডিসেম্বর ২০২৬',
    effectiveEn: 'Effective & Updated: December 2026',
    seoTitleBn: 'অর্থ ফেরত নীতি | জিকরুল্লাহ ফাউন্ডেশন (Zikrullah Foundation)',
    seoTitleEn: 'Refund Policy | Zikrullah Foundation',
    seoDescBn:
      'জিকরুল্লাহ ফাউন্ডেশনের অর্থ ফেরত নীতি—কল্যাণমূলক খাতে ব্যয়িত অনুদান এবং অনিচ্ছাকৃত দ্বৈত বা অতিরিক্ত লেনদেন ফেরতের নিয়মাবলি।',
    seoDescEn:
      'Refund Policy of Zikrullah Foundation covering non-refundable allocated charity and verified refund procedures for accidental duplicate or excess transactions.',
    summaryNoteBn:
      'কল্যাণমূলক প্রকল্পে ব্যয়িত অনুদান সাধারণত ফেরতযোগ্য নয়; তবে অনিচ্ছাকৃতভাবে একই অর্থ দুইবার পাঠানো হলে বা ভুলবশত অতিরিক্ত পরিমাণ প্রেরিত হলে যাচাই সাপেক্ষে অর্থ ফেরতের ব্যবস্থা রয়েছে।',
    summaryNoteEn:
      'Allocated humanitarian donations are generally non-refundable; however, unintended duplicate transfers or accidental excess amounts may be refunded following verification.',
    sections: [
      {
        numberBn: '১',
        numberEn: '1',
        titleBn: 'সাধারণ নীতি — জনকল্যাণমূলক কাজে ব্যয়িত অনুদান',
        titleEn: 'General Policy on Charitable Contributions',
        paragraphsBn: [
          'জিকরুল্লাহ ফাউন্ডেশনের বিভিন্ন মানবকল্যাণমূলক তহবিলে (যেমন: খাদ্য সহায়তা, এতিম ও শিক্ষা তহবিল, চিকিৎসা সহায়তা, যাকাত বা সাধারণ সাদাকাহ) প্রদত্ত অনুদান অত্যন্ত দ্রুততার সাথে অসহায় ও উপকারভোগী মানুষের কল্যাণে বরাদ্দ ও ব্যয় করা হয়।',
          'তাই স্বেচ্ছায় প্রদত্ত কোনো অনুদানের অর্থ একবার নির্ধারিত কল্যাণমূলক প্রকল্পে বরাদ্দ বা ব্যয় হয়ে গেলে তা সাধারণ অবস্থায় ফেরতযোগ্য (Non-refundable) বলে গণ্য হবে না।',
        ],
        paragraphsEn: [
          'Contributions received across Zikrullah Foundation’s welfare funds (including Food Relief, Education, Medical Aid, Zakat, and General Sadaqah) are promptly allocated and spent on verified humanitarian programs.',
          'Accordingly, once a voluntary donation has been allocated or disbursed for charitable purposes, it is generally non-refundable.',
        ],
      },
      {
        numberBn: '২',
        numberEn: '2',
        titleBn: 'ব্যতিক্রম — অনিচ্ছাকৃত ভুল লেনদেনের ক্ষেত্রে',
        titleEn: 'Exceptions for Unintended Payment Errors',
        paragraphsBn: [
          'স্বচ্ছতা ও নৈতিক দায়বদ্ধতার জায়গা থেকে নিচের সুনির্দিষ্ট দুটি ক্ষেত্রে অর্থ ফেরতের আবেদন আন্তরিকভাবে বিবেচনা করা হয়:',
          '(ক) নেটওয়ার্ক বা কারিগরি ত্রুটির কারণে একই অনুদান অনিচ্ছাকৃতভাবে দুইবার বা একাধিকবার প্রেরিত হলে (Duplicate Transaction); অথবা (খ) টাইপিং ভুলের কারণে কাঙ্ক্ষিত পরিমাণের চেয়ে অতিরিক্ত অর্থ ভুলবশত প্রেরিত হলে (যেমন: ৫০০ টাকার পরিবর্তে ৫,০০০ টাকা পাঠানো)।',
        ],
        paragraphsEn: [
          'In the spirit of fairness and transparency, refund requests are considered under two specific circumstances:',
          '(a) A technical or network issue caused the exact same donation to be sent twice or multiple times (Duplicate Transaction); or (b) an inadvertent typing error resulted in sending an unintended excess amount.',
        ],
      },
      {
        numberBn: '৩',
        numberEn: '3',
        titleBn: 'আবেদন করার সময়সীমা ও প্রয়োজনীয় প্রমাণক',
        titleEn: 'Submission Window & Required Proof',
        paragraphsBn: [
          `অনিচ্ছাকৃত ভুল বা দ্বৈত লেনদেনের ক্ষেত্রে অনুদান পাঠানোর তারিখ থেকে পরবর্তী ৭ (সাত) কার্যদিবসের মধ্যে আমাদের দাপ্তরিক ইমেইল (${FOUNDATION_INFO.email}) অথবা হেল্পলাইন নম্বরে (${FOUNDATION_INFO.phone}) যোগাযোগ করে লিখিতভাবে জানাতে হবে।`,
          'আবেদনের সাথে প্রেরকের নাম, যে নম্বর থেকে টাকা পাঠানো হয়েছে সেই নম্বর, পেমেন্ট মাধ্যম (বিকাশ/নগদ/রকেট/ব্যাংক), লেনদেনের তারিখ ও পরিমাণ, নির্ভুল Transaction ID এবং লেনদেনের স্ক্রিনশট/প্রমাণক সংযুক্ত করা আবশ্যক।',
        ],
        paragraphsEn: [
          `For duplicate or erroneous transfers, you must notify us within 7 (seven) working days of the transaction date via email (${FOUNDATION_INFO.email}) or phone (${FOUNDATION_INFO.phone}).`,
          'Your request must include the sender’s name, sender mobile/account number, payment method (bKash/Nagad/Rocket/Bank), transaction date and amount, exact Transaction ID, and a screenshot or payment receipt.',
        ],
      },
      {
        numberBn: '৪',
        numberEn: '4',
        titleBn: 'যাচাই প্রক্রিয়া ও রিফান্ড নিষ্পত্তির সময়কাল',
        titleEn: 'Verification & Refund Processing Timeline',
        paragraphsBn: [
          'আবেদন প্রাপ্তির পর ফাউন্ডেশনের অর্থ ও হিসাব বিভাগ সংশ্লিষ্ট পেমেন্ট স্টেটমেন্টের সাথে প্রদত্ত প্রমাণক মিলিয়ে দেখবে। যদি অর্থ ইতিমধ্যে উপকারভোগীর কল্যাণে ব্যয় না হয়ে থাকে এবং ভুল লেনদেনটি সন্দেহাতীতভাবে প্রমাণিত হয়, তবে আবেদন অনুমোদন করা হবে।',
          'অনুমোদিত রিফান্ডের অর্থ যাচাই সম্পন্ন হওয়ার পরবর্তী ৭ থেকে ১০ (সাত থেকে দশ) কার্যদিবসের মধ্যে যে মাধ্যম (বিকাশ/নগদ/রকেট/ব্যাংক) ব্যবহার করে টাকা পাঠানো হয়েছিল, সেই একই মাধ্যমে ফেরত প্রদান করা হবে। (মোবাইল ব্যাংকিং বা গেটওয়ে চার্জ প্রযোজ্য ক্ষেত্রে সমন্বয় হতে পারে।)',
        ],
        paragraphsEn: [
          'Upon receiving your request, our finance team will verify the submitted details against official transaction statements. Provided the amount has not already been disbursed to beneficiaries and the error is confirmed, the refund will be approved.',
          'Approved refunds are processed within 7 to 10 (seven to ten) working days after verification and returned via the original payment method (subject to any applicable third-party gateway or mobile-banking transfer fees).',
        ],
      },
      {
        numberBn: '৫',
        numberEn: '5',
        titleBn: 'যোগাযোগ ও সরাসরি সহায়তা',
        titleEn: 'Contact & Assistance',
        paragraphsBn: [
          `অর্থ ফেরত বা লেনদেন সংশোধন সংক্রান্ত যেকোনো সহায়তার জন্য অফিস চলাকালীন সময়ে (${FOUNDATION_INFO.officeHours}) সরাসরি ${FOUNDATION_INFO.phone} নম্বরে কল করুন অথবা ${FOUNDATION_INFO.email} ঠিকানায় বার্তা পাঠান।`,
        ],
        paragraphsEn: [
          `For any assistance regarding refunds or transaction corrections, please contact us during office hours (${FOUNDATION_INFO.officeHoursEn}) at ${FOUNDATION_INFO.phone} or email ${FOUNDATION_INFO.email}.`,
        ],
      },
    ],
  },
};

export const PolicyPage: React.FC<PolicyPageProps> = ({
  policyType,
  onBackToHome,
  onNavigateToPolicy,
  onOpenContactModal,
}) => {
  const { isEn } = useLanguage();
  const config = POLICY_CONTENTS[policyType];

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const prevTitle = document.title;
    const targetTitle = isEn ? config.seoTitleEn : config.seoTitleBn;
    const targetDesc = isEn ? config.seoDescEn : config.seoDescBn;
    document.title = targetTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute('content', targetDesc);
    }

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) {
        metaDesc.setAttribute('content', prevDesc);
      }
    };
  }, [policyType, isEn, config]);

  const HeaderIcon =
    policyType === 'terms'
      ? Scale
      : policyType === 'privacy'
      ? ShieldCheck
      : RotateCcw;

  const tabs: { id: PolicyType; labelBn: string; labelEn: string; href: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'terms', labelBn: 'শর্তাবলি', labelEn: 'Terms & Conditions', href: '/terms', icon: Scale },
    { id: 'privacy', labelBn: 'গোপনীয়তা নীতি', labelEn: 'Privacy Policy', href: '/privacy', icon: ShieldCheck },
    { id: 'refund', labelBn: 'অর্থ ফেরত নীতি', labelEn: 'Refund Policy', href: '/refund', icon: RotateCcw },
  ];

  return (
    <div className="min-h-screen bg-[#fcfdfa] text-slate-800 pb-16">
      {/* Emerald & Gold Institutional Header Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#022a1d] via-[#045332] to-[#064e3b] text-white border-b-4 border-[#d97706]">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 25%, #d97706 0%, transparent 45%), radial-gradient(circle at 85% 75%, #10b981 0%, transparent 45%)',
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <button
            type="button"
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-emerald-100 hover:text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isEn ? 'Back to Home' : 'মূল পাতায় ফিরে যান'}</span>
          </button>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-amber-400/25 to-emerald-500/25 border border-amber-300/45 flex items-center justify-center shrink-0 shadow-lg">
              <HeaderIcon className="w-7 h-7 sm:w-8 sm:h-8 text-amber-300" />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/40 text-amber-200 text-xs font-bold mb-2.5">
                <FileText className="w-3.5 h-3.5" />
                <span>{isEn ? config.badgeEn : config.badgeBn}</span>
              </span>
              <h1 className="font-serif-bn font-bold text-2xl sm:text-4xl text-white tracking-tight leading-snug">
                {isEn ? config.titleEn : config.titleBn}
              </h1>
              <p className="font-solaiman text-emerald-100/90 text-sm sm:text-base mt-2 max-w-3xl leading-relaxed">
                {isEn ? config.subtitleEn : config.subtitleBn}
              </p>
              <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-emerald-200/85 font-medium">
                <Clock className="w-3.5 h-3.5 text-amber-300" />
                <span>{isEn ? config.effectiveEn : config.effectiveBn}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 -mt-5 relative z-20">
        {/* Quick Policy Switcher Strip */}
        <div className="bg-white rounded-2xl border border-emerald-200/90 shadow-md p-2 flex flex-wrap gap-2 mb-7">
          {tabs.map((tab) => {
            const TabIcon = tab.icon;
            const isActive = tab.id === policyType;
            return (
              <a
                key={tab.id}
                href={tab.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateToPolicy(tab.id);
                }}
                className={`flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-[#045332] text-white shadow-sm border border-[#d97706]/40'
                    : 'bg-[#fafcf9] text-slate-700 hover:bg-emerald-50 hover:text-[#045332] border border-transparent'
                }`}
              >
                <TabIcon className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-emerald-700'}`} />
                <span>{isEn ? tab.labelEn : tab.labelBn}</span>
              </a>
            );
          })}
        </div>

        {/* Highlight Summary Callout */}
        <div className="bg-gradient-to-r from-emerald-50/90 via-[#fafcf9] to-amber-50/70 border border-emerald-200/90 rounded-2xl p-5 sm:p-6 mb-8 shadow-xs flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[#087443]/10 border border-[#087443]/25 flex items-center justify-center shrink-0 mt-0.5">
            <HeartHandshake className="w-5 h-5 text-[#087443]" />
          </div>
          <div>
            <h2 className="font-serif-bn font-bold text-base sm:text-lg text-[#045332] mb-1">
              {isEn ? 'Core Commitment' : 'মূল অঙ্গীকার'}
            </h2>
            <p className="font-solaiman text-slate-700 text-sm sm:text-[15.5px] leading-relaxed">
              {isEn ? config.summaryNoteEn : config.summaryNoteBn}
            </p>
          </div>
        </div>

        {/* Numbered Policy Sections */}
        <div className="space-y-5">
          {config.sections.map((section) => (
            <article
              key={section.numberEn}
              className="bg-white rounded-2xl border border-emerald-100 shadow-xs hover:shadow-md transition-shadow p-5 sm:p-7"
            >
              <div className="flex items-start gap-3.5 sm:gap-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#045332] to-[#087443] text-white font-serif-bn font-bold text-base sm:text-lg flex items-center justify-center shrink-0 border border-[#d97706]/40 shadow-xs">
                  {isEn ? section.numberEn : section.numberBn}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-serif-bn font-bold text-lg sm:text-xl text-[#045332] mb-2.5 leading-snug">
                    {isEn ? section.titleEn : section.titleBn}
                  </h3>
                  <div className="space-y-2.5 font-solaiman text-slate-700 text-[15px] sm:text-base leading-[1.78]">
                    {(isEn ? section.paragraphsEn : section.paragraphsBn).map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Institutional Contact & Help Card */}
        <div className="mt-8 bg-white rounded-2xl border-2 border-emerald-200/80 shadow-sm p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#087443] uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4 text-[#d97706]" />
                <span>{isEn ? 'Official Foundation Desk' : 'ফাউন্ডেশনের দাপ্তরিক যোগাযোগ'}</span>
              </div>
              <h3 className="font-serif-bn font-bold text-xl sm:text-2xl text-[#045332]">
                {isEn ? FOUNDATION_INFO.englishName : FOUNDATION_INFO.name}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700 pt-1">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#087443] shrink-0 mt-0.5" />
                  <span>{isEn ? FOUNDATION_INFO.addressEn : FOUNDATION_INFO.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#087443] shrink-0" />
                  <a
                    href={`tel:${FOUNDATION_INFO.phone}`}
                    className="font-sans font-semibold text-slate-800 hover:text-[#087443] transition-colors"
                  >
                    {FOUNDATION_INFO.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2 sm:col-span-2">
                  <Mail className="w-4 h-4 text-[#087443] shrink-0" />
                  <a
                    href={`mailto:${FOUNDATION_INFO.email}`}
                    className="font-sans font-semibold text-slate-800 hover:text-[#087443] transition-colors"
                  >
                    {FOUNDATION_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
              {onOpenContactModal && (
                <button
                  type="button"
                  onClick={onOpenContactModal}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#087443] hover:bg-[#045332] text-white text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>{isEn ? 'Contact Directly' : 'সরাসরি যোগাযোগ করুন'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={onBackToHome}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-emerald-300 bg-[#fafcf9] hover:bg-emerald-50 text-[#045332] text-xs sm:text-sm font-bold transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{isEn ? 'Return to Homepage' : 'হোম পেজে ফিরে যান'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
