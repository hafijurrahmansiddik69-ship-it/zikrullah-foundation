import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ClipboardList,
  Info,
  AlertTriangle,
  Send,
  CheckCircle2,
  Copy,
  Check,
  Mail,
  AlertCircle,
  Tag,
  User,
  UserCheck,
  Phone,
  Briefcase,
  CalendarDays,
  Calendar,
  CalendarCheck2,
  MapPin,
  Globe,
  Compass,
  Navigation,
  Home,
  Link2,
  Layers,
  Landmark,
  Users,
  PhoneCall,
  UserPlus,
  Clock,
  Car,
  ShieldCheck,
  FileText,
  FileCheck2,
  Hash,
  History,
  BookOpen,
  Flag,
  Edit3,
  Gift,
  HeartHandshake,
  Banknote,
  Wallet,
  Award,
  Printer,
  LocateFixed,
  ClipboardPaste,
  ExternalLink,
  X,
  Share2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { adminDataService } from '../services/adminDataService';
import { BANGLADESH_LOCATIONS } from '../data/bangladeshLocations';
import {
  RECIPIENT_EMAIL,
  buildInvitationSummaryRows,
  getDynamicInvitationHeaderTitle,
  sendFounderInvitationEmail,
  triggerSmartEmailOpen,
} from '../services/emailService';

interface InvitationPageProps {
  onBackToHome: () => void;
  onNavigateToFounder: () => void;
}

interface FormState {
  invitationType: string;
  speakerRole: string;
  organizerName: string;
  phone: string;
  email: string;
  organizerRole: string;
  startDate: string;
  endDate: string;
  specificDate: string;
  division: string;
  district: string;
  upazila: string;
  detailedAddress: string;
  googleMapLink: string;
  // Section 5: আয়োজনের বিবরণ
  institutionName: string;
  chiefOrganizerName: string;
  chiefOrganizerPhone: string;
  majlisEdition: string;
  lastMajlisDate: string;
  lectureTimingFormat: string;
  otherSpeakers: string;
  previousYearSpeakers: string;
  discussionTopic: string;
  expectedAudience: string;
  transportManagement: string;
  securityManagement: string;
  // Section 6: প্রশাসন ও ভলান্টিয়ার
  adminPermission: string;
  sufficientVolunteers: string;
  volunteerCount: string;
  // Section 7: দলীয় ও সামাজিক প্রেক্ষাপট
  religiousGroupInvolvement: string;
  audienceBackground: string;
  otherBackground: string;
  politicalGuestPresent: string;
  politicalGuestDetails: string;
  // Section 8: হাদিয়া ও সম্মাননা সংক্রান্ত
  hadiyaProvided: string;
  hadiyaAmount: string;
  hadiyaType: string;
  crestProvided: string;
  crestDetails: string;
  // Section 9: শর্তাবলি
  agreedToTerms: boolean;
}

const INITIAL_FORM: FormState = {
  invitationType: '',
  speakerRole: '',
  organizerName: '',
  phone: '',
  email: '',
  organizerRole: '',
  startDate: '',
  endDate: '',
  specificDate: '',
  division: 'রাজশাহী বিভাগ',
  district: 'বগুড়া',
  upazila: '',
  detailedAddress: '',
  googleMapLink: '',
  institutionName: '',
  chiefOrganizerName: '',
  chiefOrganizerPhone: '',
  majlisEdition: '',
  lastMajlisDate: '',
  lectureTimingFormat: '',
  otherSpeakers: '',
  previousYearSpeakers: '',
  discussionTopic: '',
  expectedAudience: '',
  transportManagement: '',
  securityManagement: '',
  adminPermission: '',
  sufficientVolunteers: '',
  volunteerCount: '',
  religiousGroupInvolvement: '',
  audienceBackground: '',
  otherBackground: '',
  politicalGuestPresent: '',
  politicalGuestDetails: '',
  hadiyaProvided: '',
  hadiyaAmount: '',
  hadiyaType: '',
  crestProvided: '',
  crestDetails: '',
  agreedToTerms: false,
};

const CHAIRMAN_PORTRAIT =
  'https://res.cloudinary.com/dlklqihg6/image/upload/v1795547568/ipvnrmiwbzwq5oktrwi7.jpg';

interface FloatingHeartConfig {
  id: number;
  left: string;
  size: number;
  color: string;
  delay: string;
  duration: string;
  swayX: string;
  rot: string;
}

// Red, Blue, and Green hearts rising smoothly from bottom to top across mobile & desktop
const INVITATION_FLOATING_HEARTS: FloatingHeartConfig[] = [
  { id: 1, left: '4%', size: 22, color: '#ef4444', delay: '0s', duration: '3.4s', swayX: '16px', rot: '12deg' },
  { id: 2, left: '10%', size: 19, color: '#2563eb', delay: '0.18s', duration: '3.7s', swayX: '-14px', rot: '-10deg' },
  { id: 3, left: '17%', size: 25, color: '#10b981', delay: '0.06s', duration: '3.3s', swayX: '18px', rot: '14deg' },
  { id: 4, left: '24%', size: 20, color: '#ff2d55', delay: '0.42s', duration: '3.8s', swayX: '-16px', rot: '-12deg' },
  { id: 5, left: '31%', size: 24, color: '#3b82f6', delay: '0.14s', duration: '3.5s', swayX: '14px', rot: '10deg' },
  { id: 6, left: '38%', size: 21, color: '#22c55e', delay: '0.55s', duration: '3.4s', swayX: '-16px', rot: '-14deg' },
  { id: 7, left: '45%', size: 26, color: '#ef4444', delay: '0.04s', duration: '3.7s', swayX: '20px', rot: '12deg' },
  { id: 8, left: '52%', size: 19, color: '#0ea5e9', delay: '0.32s', duration: '3.3s', swayX: '-18px', rot: '-10deg' },
  { id: 9, left: '59%', size: 24, color: '#10b981', delay: '0.2s', duration: '3.6s', swayX: '16px', rot: '14deg' },
  { id: 10, left: '66%', size: 21, color: '#ff2d55', delay: '0.48s', duration: '3.5s', swayX: '-18px', rot: '-12deg' },
  { id: 11, left: '73%', size: 25, color: '#2563eb', delay: '0.12s', duration: '3.4s', swayX: '15px', rot: '11deg' },
  { id: 12, left: '80%', size: 20, color: '#22c55e', delay: '0.38s', duration: '3.8s', swayX: '-16px', rot: '-12deg' },
  { id: 13, left: '87%', size: 24, color: '#ef4444', delay: '0.24s', duration: '3.6s', swayX: '18px', rot: '13deg' },
  { id: 14, left: '93%', size: 19, color: '#3b82f6', delay: '0.08s', duration: '3.7s', swayX: '-14px', rot: '-11deg' },
  { id: 15, left: '7%', size: 20, color: '#10b981', delay: '1.05s', duration: '4.0s', swayX: '18px', rot: '12deg' },
  { id: 16, left: '19%', size: 23, color: '#ef4444', delay: '1.35s', duration: '3.8s', swayX: '-15px', rot: '-12deg' },
  { id: 17, left: '33%', size: 18, color: '#0ea5e9', delay: '1.65s', duration: '3.9s', swayX: '18px', rot: '10deg' },
  { id: 18, left: '47%', size: 23, color: '#22c55e', delay: '1.2s', duration: '3.8s', swayX: '-18px', rot: '-14deg' },
  { id: 19, left: '61%', size: 20, color: '#ff2d55', delay: '1.5s', duration: '4.1s', swayX: '16px', rot: '12deg' },
  { id: 20, left: '75%', size: 22, color: '#2563eb', delay: '1.15s', duration: '3.7s', swayX: '-18px', rot: '-13deg' },
  { id: 21, left: '89%', size: 21, color: '#10b981', delay: '1.6s', duration: '3.9s', swayX: '15px', rot: '11deg' },
  { id: 22, left: '14%', size: 18, color: '#3b82f6', delay: '2.05s', duration: '4.2s', swayX: '14px', rot: '10deg' },
  { id: 23, left: '40%', size: 22, color: '#ef4444', delay: '2.3s', duration: '3.8s', swayX: '-16px', rot: '-12deg' },
  { id: 24, left: '55%', size: 19, color: '#22c55e', delay: '2.0s', duration: '4.0s', swayX: '18px', rot: '13deg' },
  { id: 25, left: '69%', size: 23, color: '#0ea5e9', delay: '2.4s', duration: '3.8s', swayX: '-15px', rot: '-10deg' },
  { id: 26, left: '83%', size: 20, color: '#ff2d55', delay: '2.15s', duration: '4.1s', swayX: '16px', rot: '12deg' },
  { id: 27, left: '27%', size: 21, color: '#10b981', delay: '2.65s', duration: '3.9s', swayX: '-16px', rot: '-11deg' },
  { id: 28, left: '91%', size: 22, color: '#2563eb', delay: '2.5s', duration: '4.0s', swayX: '-14px', rot: '-12deg' },
];

const isoToDmy = (iso: string): string => {
  const match = iso.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return '';
  return `${match[3]}-${match[2]}-${match[1]}`;
};

const dmyToIso = (dmy: string): string => {
  const match = dmy.trim().match(/^(\d{2})-(\d{2})-(\d{4})$/);
  if (!match) return '';
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31 || year < 1900 || year > 2100) {
    return '';
  }
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() !== month - 1 ||
    dt.getUTCDate() !== day
  ) {
    return '';
  }
  return `${match[3]}-${match[2]}-${match[1]}`;
};

const formatDmyInput = (raw: string): string => {
  const isoMatch = raw.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoMatch) {
    return `${isoMatch[3]}-${isoMatch[2]}-${isoMatch[1]}`;
  }
  const digits = raw.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}-${digits.slice(2)}`;
  return `${digits.slice(0, 2)}-${digits.slice(2, 4)}-${digits.slice(4)}`;
};

interface DateInputDMYProps {
  value: string;
  onChange: (nextVal: string) => void;
  className: string;
  placeholder: string;
  minIso?: string;
  pickerTitle: string;
}

const DateInputDMY: React.FC<DateInputDMYProps> = ({
  value,
  onChange,
  className,
  placeholder,
  minIso,
  pickerTitle,
}) => {
  const pickerRef = useRef<HTMLInputElement | null>(null);
  const isoValue = dmyToIso(value);

  return (
    <div className="relative flex items-center">
      <input
        type="text"
        inputMode="numeric"
        maxLength={10}
        value={value}
        onChange={(e) => onChange(formatDmyInput(e.target.value))}
        placeholder={placeholder}
        className={`${className} pr-10`}
      />
      <div
        title={pickerTitle}
        className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-md flex items-center justify-center text-[#dc2626] hover:bg-red-50 transition-colors cursor-pointer"
      >
        <Calendar className="w-4 h-4 pointer-events-none" aria-hidden="true" />
        <input
          ref={pickerRef}
          type="date"
          aria-label={pickerTitle}
          value={isoValue}
          min={minIso}
          onClick={(e) => {
            try {
              (e.currentTarget as HTMLInputElement & { showPicker?: () => void }).showPicker?.();
            } catch {
              // Browser falls back to default input[type="date"] click behavior
            }
          }}
          onChange={(e) => {
            const dmy = isoToDmy(e.target.value);
            if (dmy) onChange(dmy);
          }}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>
    </div>
  );
};

const FloatingHearts: React.FC = () => (
  <div
    className="no-print fixed inset-0 pointer-events-none overflow-hidden z-[60]"
    aria-hidden="true"
  >
    {INVITATION_FLOATING_HEARTS.map((heart) => (
      <div
        key={heart.id}
        className="absolute bottom-[-36px] animate-float-heart opacity-0"
        style={
          {
            left: heart.left,
            '--delay': heart.delay,
            '--dur': heart.duration,
            '--sway-x': heart.swayX,
            '--rot': heart.rot,
          } as React.CSSProperties
        }
      >
        <svg
          width={heart.size}
          height={heart.size}
          viewBox="0 0 24 24"
          fill={heart.color}
          className="drop-shadow-[0_4px_10px_rgba(0,0,0,0.22)]"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </div>
    ))}
  </div>
);

function getNextInvitationSerial(invitationType: string): string {
  const storageKey = 'zkf_invitation_serial_5001';
  let nextSerial = 5001;
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      const parsed = parseInt(stored, 10);
      if (!isNaN(parsed) && parsed >= 5001) {
        nextSerial = parsed;
      }
    }
  } catch (e) {}

  let typeCode = 'WAZ';
  if (invitationType.includes('খুতবা')) typeCode = 'KTB';
  else if (invitationType.includes('তাফসির')) typeCode = 'TAF';
  else if (invitationType.includes('সেমিনার')) typeCode = 'SEM';
  else if (invitationType.includes('ওয়াজ') || invitationType.includes('ওয়াজ')) typeCode = 'WAZ';

  const refCode = `INV-${typeCode}-${nextSerial}`;

  try {
    localStorage.setItem(storageKey, String(nextSerial + 1));
  } catch (e) {}

  return refCode;
}

export const InvitationPage: React.FC<InvitationPageProps> = ({
  onBackToHome,
  onNavigateToFounder,
}) => {
  const { isEn } = useLanguage();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [showThankYouModal, setShowThankYouModal] = useState(false);
  const [emailUrls, setEmailUrls] = useState<{ gmailUrl: string; mailtoUrl: string } | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);
  const [locatingMap, setLocatingMap] = useState(false);
  const [mapHelperMsg, setMapHelperMsg] = useState<string | null>(null);
  const [shareCopied, setShareCopied] = useState(false);
  const [showShareFallback, setShowShareFallback] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const mapInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!showThankYouModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowThankYouModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [showThankYouModal]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const pageTitle =
      'দাওয়াতের জন্য আবেদন ফরম | হাফিজুর রহমান সিদ্দিক (বগুড়া) - জিকরুল্লাহ ফাউন্ডেশন';
    const pageDesc =
      "জিকরুল্লাহ ফাউন্ডেশনের প্রতিষ্ঠাতা ও চেয়ারম্যান হাফিজুর রহমান সিদ্দিক (বগুড়া)-কে ওয়াজ মাহফিল, তাফসীর মাহফিল, ইসলাহী বয়ান ও জুমু'আর খুতবার দাওয়াত দেওয়ার সরাসরি আবেদন ফরম।";
    const pageUrl = 'https://www.zikrullahfoundation.com/invitation';
    const pageImage = CHAIRMAN_PORTRAIT;

    const prevTitle = document.title;
    const descEl = document.querySelector('meta[name="description"]');
    const ogTitleEl = document.querySelector('meta[property="og:title"]');
    const ogDescEl = document.querySelector('meta[property="og:description"]');
    const ogUrlEl = document.querySelector('meta[property="og:url"]');
    const ogImgEl = document.querySelector('meta[property="og:image"]');
    const ogImgSecEl = document.querySelector('meta[property="og:image:secure_url"]');
    const twTitleEl = document.querySelector('meta[name="twitter:title"]');
    const twDescEl = document.querySelector('meta[name="twitter:description"]');
    const twImgEl = document.querySelector('meta[name="twitter:image"]');
    const canonicalEl = document.querySelector('link[rel="canonical"]');

    const prevDesc = descEl?.getAttribute('content') || '';
    const prevOgTitle = ogTitleEl?.getAttribute('content') || '';
    const prevOgDesc = ogDescEl?.getAttribute('content') || '';
    const prevOgUrl = ogUrlEl?.getAttribute('content') || '';
    const prevOgImg = ogImgEl?.getAttribute('content') || '';
    const prevOgImgSec = ogImgSecEl?.getAttribute('content') || '';
    const prevTwTitle = twTitleEl?.getAttribute('content') || '';
    const prevTwDesc = twDescEl?.getAttribute('content') || '';
    const prevTwImg = twImgEl?.getAttribute('content') || '';
    const prevCanonical = canonicalEl?.getAttribute('href') || '';

    document.title = pageTitle;
    if (descEl) descEl.setAttribute('content', pageDesc);
    if (ogTitleEl) ogTitleEl.setAttribute('content', pageTitle);
    if (ogDescEl) ogDescEl.setAttribute('content', pageDesc);
    if (ogUrlEl) ogUrlEl.setAttribute('content', pageUrl);
    if (ogImgEl) ogImgEl.setAttribute('content', pageImage);
    if (ogImgSecEl) ogImgSecEl.setAttribute('content', pageImage);
    if (twTitleEl) twTitleEl.setAttribute('content', pageTitle);
    if (twDescEl) twDescEl.setAttribute('content', pageDesc);
    if (twImgEl) twImgEl.setAttribute('content', pageImage);
    if (canonicalEl) canonicalEl.setAttribute('href', pageUrl);

    const invitationSchema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': pageUrl,
          url: pageUrl,
          name: pageTitle,
          description: pageDesc,
          inLanguage: 'bn',
          isPartOf: {
            '@type': 'WebSite',
            name: 'Zikrullah Foundation',
            url: 'https://zikrullahfoundation.com/',
          },
          about: {
            '@id': `${pageUrl}#person`,
          },
          potentialAction: {
            '@type': 'ContactAction',
            name: 'দাওয়াতের জন্য আবেদন',
            target: pageUrl,
          },
        },
        {
          '@type': 'Person',
          '@id': `${pageUrl}#person`,
          name: 'হাফিজুর রহমান সিদ্দিক',
          alternateName: [
            'হাফিজুর রহমান সিদ্দিক (বগুড়া)',
            'Hafizur Rahman Siddik (Bogura)',
          ],
          jobTitle: 'প্রতিষ্ঠাতা ও চেয়ারম্যান, জিকরুল্লাহ ফাউন্ডেশন',
          affiliation: {
            '@type': 'Organization',
            name: 'জিকরুল্লাহ ফাউন্ডেশন',
          },
          homeLocation: {
            '@type': 'Place',
            name: 'বগুড়া',
          },
          image: CHAIRMAN_PORTRAIT,
          url: pageUrl,
          potentialAction: {
            '@type': 'ContactAction',
            name: 'দাওয়াতের জন্য আবেদন ফরম',
            target: pageUrl,
          },
        },
      ],
    };

    const existingJsonLd = document.getElementById('invitation-page-jsonld');
    if (existingJsonLd) existingJsonLd.remove();

    const scriptEl = document.createElement('script');
    scriptEl.id = 'invitation-page-jsonld';
    scriptEl.type = 'application/ld+json';
    scriptEl.text = JSON.stringify(invitationSchema);
    document.head.appendChild(scriptEl);

    return () => {
      document.title = prevTitle;
      if (descEl) descEl.setAttribute('content', prevDesc);
      if (ogTitleEl) ogTitleEl.setAttribute('content', prevOgTitle);
      if (ogDescEl) ogDescEl.setAttribute('content', prevOgDesc);
      if (ogUrlEl) ogUrlEl.setAttribute('content', prevOgUrl);
      if (ogImgEl) ogImgEl.setAttribute('content', prevOgImg);
      if (ogImgSecEl) ogImgSecEl.setAttribute('content', prevOgImgSec);
      if (twTitleEl) twTitleEl.setAttribute('content', prevTwTitle);
      if (twDescEl) twDescEl.setAttribute('content', prevTwDesc);
      if (twImgEl) twImgEl.setAttribute('content', prevTwImg);
      if (canonicalEl) canonicalEl.setAttribute('href', prevCanonical);
      document.getElementById('invitation-page-jsonld')?.remove();
    };
  }, [isEn]);

  const invitationOptions = [
    { value: "জুমু'আর খুতবা", labelBn: "জুমু'আর খুতবা", labelEn: "Jumu'ah Khutbah" },
    { value: 'ওয়াজ মাহফিল', labelBn: 'ওয়াজ মাহফিল', labelEn: 'Waz Mahfil' },
    { value: 'তাফসির মাহফিল', labelBn: 'তাফসির মাহফিল', labelEn: 'Tafsir Mahfil' },
    { value: 'ইসলাহী বয়ান', labelBn: 'ইসলাহী বয়ান', labelEn: 'Islahi Bayan' },
    { value: 'সেমিনার আলোচনা', labelBn: 'সেমিনার আলোচনা', labelEn: 'Seminar Discussion' },
  ];

  const getSpeakerRoleOptions = (invType: string) => {
    switch (invType) {
      case 'ওয়াজ মাহফিল':
        return [
          { value: 'প্রধান বক্তা', labelBn: 'প্রধান বক্তা', labelEn: 'Chief Speaker' },
          { value: 'দ্বিতীয় বক্তা', labelBn: 'দ্বিতীয় বক্তা', labelEn: 'Second Speaker' },
        ];
      case 'তাফসির মাহফিল':
      case 'তাফসীর মাহফিল':
        return [
          { value: 'প্রধান মুফাসসির', labelBn: 'প্রধান মুফাসসির', labelEn: 'Chief Mufassir' },
          { value: 'দ্বিতীয় মুফাসসির', labelBn: 'দ্বিতীয় মুফাসসির', labelEn: 'Second Mufassir' },
        ];
      case 'ইসলাহী বয়ান':
        return [
          { value: 'প্রধান আলোচক', labelBn: 'প্রধান আলোচক', labelEn: 'Chief Discussant' },
          { value: 'দ্বিতীয় আলোচক', labelBn: 'দ্বিতীয় আলোচক', labelEn: 'Second Discussant' },
        ];
      case "জুমু'আর খুতবা":
        return [
          { value: "জুমু'আর খতিব", labelBn: "জুমু'আর খতিব", labelEn: "Jumu'ah Khatib" },
        ];
      case 'সেমিনার আলোচনা':
        return [
          { value: 'প্রধান আলোচক', labelBn: 'প্রধান আলোচক', labelEn: 'Chief Discussant' },
          { value: 'দ্বিতীয় আলোচক', labelBn: 'দ্বিতীয় আলোচক', labelEn: 'Second Discussant' },
        ];
      default:
        return [];
    }
  };

  const getDefaultTimingForInvitation = (invType: string): string => {
    if (invType === 'ওয়াজ মাহফিল' || invType === 'তাফসির মাহফিল' || invType === 'তাফসীর মাহফিল') {
      return '৯টা থেকে ১০ টা পর্যন্ত';
    }
    if (invType === "জুমু'আর খুতবা") {
      return '১২:৩০ থেকে ১:২০ মিনিট পর্যন্ত';
    }
    return '';
  };

  const speakerRoleOptions = getSpeakerRoleOptions(form.invitationType);

  const divisionOptions = BANGLADESH_LOCATIONS.map((d) => d.name);
  const selectedDivisionObj =
    BANGLADESH_LOCATIONS.find((d) => d.name === form.division) || BANGLADESH_LOCATIONS[0];
  const districtOptions = selectedDivisionObj.districts.map((dist) => dist.name);
  const selectedDistrictObj =
    selectedDivisionObj.districts.find((dist) => dist.name === form.district) ||
    selectedDivisionObj.districts[0];
  const upazilaOptions = selectedDistrictObj ? selectedDistrictObj.upazilas : [];

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setMapHelperMsg(
        isEn
          ? 'Geolocation is not supported by your browser.'
          : 'আপনার ব্রাউজারে অটো লোকেশন সাপোর্ট করে না; গুগল ম্যাপ থেকে লিংক কপি করে পেস্ট করুন।'
      );
      return;
    }
    setLocatingMap(true);
    setMapHelperMsg(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
        setForm((prev) => ({ ...prev, googleMapLink: mapsUrl }));
        setLocatingMap(false);
        setMapHelperMsg(
          isEn
            ? 'Current location link added!'
            : 'আপনার বর্তমান লোকেশন লিংক যুক্ত হয়েছে!'
        );
      },
      () => {
        setLocatingMap(false);
        setMapHelperMsg(
          isEn
            ? 'Location permission denied. Please open Google Maps, copy the link, and paste it here.'
            : 'লোকেশন পারমিশন পাওয়া যায়নি। গুগল ম্যাপ খুলে লোকেশন কপি করে এখানে পেস্ট করুন।'
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handlePasteMapLink = async () => {
    setMapHelperMsg(null);
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const text = (await navigator.clipboard.readText()).trim();
        if (text) {
          setForm((prev) => ({ ...prev, googleMapLink: text }));
          setMapHelperMsg(isEn ? 'Link pasted!' : 'লিংক পেস্ট হয়েছে!');
          return;
        }
      }
    } catch {
      // Fallback to focusing the input
    }
    mapInputRef.current?.focus();
    setMapHelperMsg(
      isEn
        ? 'Tap and hold inside the box above to paste your copied link.'
        : 'ওপরের বক্সে চেপে ধরে কপি করা লোকেশন লিংকটি পেস্ট (Paste) করুন।'
    );
  };

  const backgroundOptions = [
    { value: 'কওমি মাদ্রাসা', labelBn: 'কওমি মাদ্রাসা', labelEn: 'Qawmi Madrasah' },
    { value: 'আলিয়া মাদ্রাসা', labelBn: 'আলিয়া মাদ্রাসা', labelEn: 'Alia Madrasah' },
    { value: 'তাবলীগ ও দাওয়াতি', labelBn: 'তাবলীগ ও দাওয়াতি', labelEn: 'Tabligh & Dawah' },
    { value: 'যুব ও শিক্ষার্থী সমাজ', labelBn: 'যুব ও শিক্ষার্থী সমাজ', labelEn: 'Youth & Students' },
    { value: 'সর্বস্তরের সাধারণ মুসল্লি', labelBn: 'সর্বস্তরের সাধারণ মুসল্লি', labelEn: 'General Public & Muslims' },
    { value: 'অন্যান্য', labelBn: 'অন্যান্য', labelEn: 'Other' },
  ];

  const validate = () => {
    const errors: Partial<Record<keyof FormState, string>> = {};
    const reqText = isEn ? 'Please fill in this required field.' : 'অনুগ্রহ করে এটি পূরণ করুন।';

    const invalidDateText = isEn
      ? 'Enter a valid date (DD-MM-YYYY).'
      : 'সঠিক তারিখ লিখুন (দিন-মাস-সাল)।';

    if (!form.invitationType) errors.invitationType = reqText;
    if (!form.speakerRole) errors.speakerRole = reqText;
    if (!form.organizerName.trim()) errors.organizerName = reqText;
    if (!form.phone.trim()) errors.phone = reqText;

    if (form.startDate.trim() && !dmyToIso(form.startDate)) {
      errors.startDate = invalidDateText;
    }
    if (form.endDate.trim() && !dmyToIso(form.endDate)) {
      errors.endDate = invalidDateText;
    }
    if (form.specificDate.trim() && !dmyToIso(form.specificDate)) {
      errors.specificDate = invalidDateText;
    }

    if (!form.specificDate.trim()) {
      if (!form.startDate.trim()) errors.startDate = reqText;
      if (!form.endDate.trim()) errors.endDate = reqText;
    }

    if (!form.division) errors.division = reqText;
    if (!form.district) errors.district = reqText;
    if (!form.upazila) errors.upazila = reqText;
    if (!form.detailedAddress.trim()) errors.detailedAddress = reqText;
    if (!form.institutionName.trim()) errors.institutionName = reqText;
    if (!form.chiefOrganizerName.trim()) errors.chiefOrganizerName = reqText;
    if (!form.chiefOrganizerPhone.trim()) errors.chiefOrganizerPhone = reqText;
    if (!form.expectedAudience.trim()) errors.expectedAudience = reqText;
    if (!form.agreedToTerms) errors.agreedToTerms = isEn ? 'You must agree to the terms.' : 'শর্তাবলিতে সম্মতি প্রদান বাধ্যতামূলক।';

    const orderedFields: (keyof FormState)[] = [
      'invitationType',
      'speakerRole',
      'organizerName',
      'phone',
      'startDate',
      'endDate',
      'specificDate',
      'division',
      'district',
      'upazila',
      'detailedAddress',
      'institutionName',
      'chiefOrganizerName',
      'chiefOrganizerPhone',
      'expectedAudience',
      'agreedToTerms',
    ];
    const firstErrorField = orderedFields.find((f) => Boolean(errors[f])) || null;

    setFieldErrors(errors);
    if (firstErrorField) {
      setErrorMsg(
        isEn
          ? 'Please fill in all required fields marked in red.'
          : 'লাল চিহ্নিত প্রয়োজনীয় অংশগুলো পূরণ করুন।'
      );
      return { isValid: false, firstErrorField };
    }

    setErrorMsg(null);
    return { isValid: true, firstErrorField: null };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { isValid, firstErrorField } = validate();
    if (!isValid) {
      if (firstErrorField && scrollRef.current) {
        const container = scrollRef.current.querySelector(
          `[data-field-name="${firstErrorField}"]`
        ) as HTMLElement | null;
        if (container) {
          container.scrollIntoView({ behavior: 'smooth', block: 'center' });
          const focusable = container.querySelector('input, select, textarea') as HTMLElement | null;
          if (focusable) {
            setTimeout(() => focusable.focus({ preventScroll: true }), 260);
          }
        } else {
          scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
      return;
    }
    if (isSubmitting) return;

    setIsSubmitting(true);
    const refCode = getNextInvitationSerial(form.invitationType);

    const scheduleRange = [
      form.startDate.trim() && form.endDate.trim()
        ? `${form.startDate.trim()} থেকে ${form.endDate.trim()}`
        : form.startDate.trim() || form.endDate.trim(),
      form.specificDate.trim() ? `নির্দিষ্ট: ${form.specificDate.trim()}` : '',
      form.lectureTimingFormat.trim(),
    ]
      .filter(Boolean)
      .join(' | ');

    const cleanVenueSummary = [
      form.detailedAddress.trim(),
      form.upazila.trim(),
      form.district.trim(),
      form.division.trim(),
    ]
      .filter(Boolean)
      .join(', ');

    const adminHadiyaSummary =
      form.hadiyaProvided === 'না'
        ? 'না'
        : form.hadiyaProvided === 'হ্যাঁ'
        ? form.hadiyaAmount.trim()
          ? `হ্যাঁ (${form.hadiyaAmount.trim()})`
          : 'হ্যাঁ'
        : 'উল্লেখ নেই';

    try {
      adminDataService.addInvitation({
        referenceCode: refCode,
        organizerNameAndRole: `${form.organizerName.trim()}${form.organizerRole.trim() ? ` (${form.organizerRole.trim()})` : ''}`,
        institutionName: form.institutionName.trim(),
        phone: form.phone.trim(),
        invitationType: `${form.invitationType}${form.speakerRole ? ` (${form.speakerRole})` : ''}`,
        proposedDateTime: scheduleRange,
        venueAddressAndDistance: cleanVenueSummary,
        expectedAudienceAndProtocol: form.expectedAudience.trim(),
        travelHospitalityAssurance: [form.transportManagement.trim(), form.securityManagement.trim()]
          .filter(Boolean)
          .join(' | '),
        hadiyaConfirmation: adminHadiyaSummary,
      });

      const cleanApplicantAddress = [
        form.detailedAddress.trim(),
        form.upazila.trim(),
        form.district.trim(),
      ]
        .filter(Boolean)
        .join(', ');

      const emailResult = await sendFounderInvitationEmail({
        referenceCode: refCode,
        organizerNameAndRole: form.organizerName.trim(),
        institutionName: form.institutionName.trim(),
        phone: form.phone.trim(),
        invitationType: form.invitationType,
        speakerRole: form.speakerRole,
        proposedDateTime: scheduleRange,
        venueAddressAndDistance: cleanVenueSummary,
        expectedAudienceAndProtocol: form.expectedAudience.trim(),
        travelHospitalityAssurance: [form.transportManagement.trim(), form.securityManagement.trim()]
          .filter(Boolean)
          .join(' | '),
        hadiyaConfirmation: adminHadiyaSummary,
        agreedToTerms: form.agreedToTerms,
        applicantName: form.organizerName.trim(),
        applicantPhone: form.phone.trim(),
        applicantEmail: form.email.trim(),
        organizerRole: form.organizerRole.trim(),
        applicantAddress: cleanApplicantAddress,
        startDate: form.startDate.trim(),
        endDate: form.endDate.trim(),
        specificDate: form.specificDate.trim(),
        lectureTimingFormat: form.lectureTimingFormat.trim(),
        division: form.division.trim(),
        district: form.district.trim(),
        upazila: form.upazila.trim(),
        detailedAddress: form.detailedAddress.trim(),
        googleMapLink: form.googleMapLink.trim(),
        expectedAudience: form.expectedAudience.trim(),
        chiefOrganizerName: form.chiefOrganizerName.trim(),
        chiefOrganizerPhone: form.chiefOrganizerPhone.trim(),
        majlisEdition: form.majlisEdition.trim(),
        lastMajlisDate: form.lastMajlisDate.trim(),
        discussionTopic: form.discussionTopic.trim(),
        otherSpeakers: form.otherSpeakers.trim(),
        adminPermission: form.adminPermission.trim(),
        sufficientVolunteers: form.sufficientVolunteers.trim(),
        volunteerCount: form.volunteerCount.trim(),
        religiousGroupInvolvement: form.religiousGroupInvolvement.trim(),
        otherBackground: form.otherBackground.trim(),
        hadiyaProvided: form.hadiyaProvided.trim(),
        hadiyaAmount: form.hadiyaAmount.trim(),
        crestProvided: form.crestProvided.trim(),
        transportManagement: form.transportManagement.trim(),
        securityManagement: form.securityManagement.trim(),
      });

      setEmailUrls({ gmailUrl: emailResult.gmailUrl, mailtoUrl: emailResult.mailtoUrl });
      setSubmittedData({ ...form });
      setSubmittedRef(refCode);
      setShowThankYouModal(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const shareOrigin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://www.zikrullahfoundation.com';
  const INVITATION_SHARE_URL = `${shareOrigin}/?page=invitation`;
  const INVITATION_SHARE_TITLE =
    'দাওয়াতের জন্য আবেদন ফরম | হাফিজুর রহমান সিদ্দিক (বগুড়া) - জিকরুল্লাহ ফাউন্ডেশন';
  const INVITATION_SHARE_TEXT =
    'হাফিজুর রহমান সিদ্দিক (বগুড়া) — জিকরুল্লাহ ফাউন্ডেশনের প্রতিষ্ঠাতা ও চেয়ারম্যানকে দাওয়াতের জন্য আবেদন ফর্ম।';
  const INVITATION_SHARE_COPY_TEXT = `${INVITATION_SHARE_TEXT}\n${INVITATION_SHARE_URL}`;

  const copyShareUrlToClipboard = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(INVITATION_SHARE_COPY_TEXT);
      } else {
        const ta = document.createElement('textarea');
        ta.value = INVITATION_SHARE_COPY_TEXT;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
    } catch {
      // ignore copy restrictions
    }
    setShareCopied(true);
    setShowShareFallback(true);
    setTimeout(() => setShareCopied(false), 3000);
  };

  const handleShareApplicationForm = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: INVITATION_SHARE_TITLE,
          text: INVITATION_SHARE_TEXT,
          url: INVITATION_SHARE_URL,
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
      }
    }
    await copyShareUrlToClipboard();
  };

  const handleCopyRef = () => {
    if (!submittedRef) return;
    navigator.clipboard?.writeText(submittedRef).catch(() => {});
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  const getFieldClass = (baseCls: string, field: keyof FormState) =>
    fieldErrors[field]
      ? `${baseCls} !border-[#dc2626] !bg-[#fef2f2] !ring-2 !ring-[#dc2626]/25`
      : baseCls;

  const renderFieldError = (field: keyof FormState) => {
    const msg = fieldErrors[field];
    if (!msg) return null;
    return (
      <div
        role="alert"
        className="mt-1.5 inline-flex items-center gap-1.5 rounded-[6px] bg-[#dc2626] border border-white/70 text-white px-2.5 py-1 text-[11.5px] font-semibold shadow-[0_3px_10px_rgba(0,0,0,0.28)] animate-in fade-in slide-in-from-top-1 duration-150 relative"
      >
        <span className="absolute -top-1 left-3 w-2 h-2 bg-[#dc2626] rotate-45" aria-hidden="true" />
        <AlertCircle className="w-3.5 h-3.5 shrink-0 text-white relative z-10" aria-hidden="true" />
        <span className="relative z-10">{msg}</span>
      </div>
    );
  };

  const baseInputClass =
    'w-full px-2.5 py-2 text-[13px] text-[#1f2937] bg-white border border-[#cbd5e1] rounded-[6px] outline-none transition-all shadow-[0_1px_2px_rgba(0,0,0,0.03)] placeholder:text-slate-400';
  const labelClass = 'flex items-center gap-1.5 text-[12.5px] font-semibold text-[#1f2937] mb-1.5';
  const optionalSpanClass = 'text-[#4b5563] font-normal text-[11.5px]';
  const requiredStar = <span className="text-[#dc2626] font-bold">*</span>;

  const cardClass =
    'bg-[#ecfdf5] border border-[#6ee7b7] border-t-[4px] border-t-[#064E3B] rounded-[10px] p-3.5 sm:p-4 shadow-[0_2px_8px_rgba(6,78,59,0.08)] text-[#1f2937]';
  const sectionHeaderClass =
    'flex items-center gap-2 text-[15px] font-bold text-[#064E3B] pb-2 mb-2.5 border-b border-[#a7f3d0]';

  const sec = {
    1: {
      card: 'bg-[#dcfce7] border border-[#4ade80] border-t-[4px] border-t-[#15803d] rounded-[10px] p-3.5 sm:p-4 shadow-[0_2px_8px_rgba(21,128,61,0.1)]',
      header: 'flex items-center gap-2 text-[15px] font-bold text-[#14532d] pb-2 mb-2.5 border-b border-[#bbf7d0]',
      badge: 'w-[22px] h-[22px] rounded-full bg-gradient-to-br from-[#15803d] to-[#16a34a] text-white text-[12px] font-bold inline-flex items-center justify-center shrink-0 shadow-xs',
      titleIcon: 'w-4 h-4 shrink-0 text-[#15803d]',
      fieldIcon: 'w-3.5 h-3.5 shrink-0 text-[#15803d]',
      info: 'bg-white/85 border border-[#4ade80] text-[#166534] text-[12px] px-2.5 py-2 rounded-[6px] mb-3 flex items-start gap-2',
      infoIcon: 'w-4 h-4 shrink-0 mt-0.5 text-[#16a34a]',
      input: `${baseInputClass} focus:border-[#15803d] focus:ring-3 focus:ring-[#15803d]/15`,
    },
    2: {
      card: 'bg-[#dbeafe] border border-[#60a5fa] border-t-[4px] border-t-[#1d4ed8] rounded-[10px] p-3.5 sm:p-4 shadow-[0_2px_8px_rgba(29,78,216,0.1)]',
      header: 'flex items-center gap-2 text-[15px] font-bold text-[#1e3a8a] pb-2 mb-2.5 border-b border-[#bfdbfe]',
      badge: 'w-[22px] h-[22px] rounded-full bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] text-white text-[12px] font-bold inline-flex items-center justify-center shrink-0 shadow-xs',
      titleIcon: 'w-4 h-4 shrink-0 text-[#1d4ed8]',
      fieldIcon: 'w-3.5 h-3.5 shrink-0 text-[#1d4ed8]',
      info: 'bg-white/85 border border-[#60a5fa] text-[#1e40af] text-[12px] px-2.5 py-2 rounded-[6px] mb-3 flex items-start gap-2',
      infoIcon: 'w-4 h-4 shrink-0 mt-0.5 text-[#2563eb]',
      input: `${baseInputClass} focus:border-[#1d4ed8] focus:ring-3 focus:ring-[#1d4ed8]/15`,
    },
    3: {
      card: 'bg-[#fee2e2] border border-[#f87171] border-t-[4px] border-t-[#dc2626] rounded-[10px] p-3.5 sm:p-4 shadow-[0_2px_8px_rgba(220,38,38,0.11)]',
      header: 'flex items-center gap-2 text-[15px] font-bold text-[#7f1d1d] pb-2 mb-2.5 border-b border-[#fecaca]',
      badge: 'w-[22px] h-[22px] rounded-full bg-gradient-to-br from-[#dc2626] to-[#b91c1c] text-white text-[12px] font-bold inline-flex items-center justify-center shrink-0 shadow-xs',
      titleIcon: 'w-4 h-4 shrink-0 text-[#dc2626]',
      fieldIcon: 'w-3.5 h-3.5 shrink-0 text-[#dc2626]',
      info: 'bg-white/85 border border-[#f87171] text-[#991b1b] text-[12px] px-2.5 py-2 rounded-[6px] mb-3 flex items-start gap-2',
      infoIcon: 'w-4 h-4 shrink-0 mt-0.5 text-[#dc2626]',
      input: `${baseInputClass} focus:border-[#dc2626] focus:ring-3 focus:ring-[#dc2626]/15`,
    },
    4: {
      card: 'bg-[#ccfbf1] border border-[#2dd4bf] border-t-[4px] border-t-[#0f766e] rounded-[10px] p-3.5 sm:p-4 shadow-[0_2px_8px_rgba(15,118,110,0.1)]',
      header: 'flex items-center gap-2 text-[15px] font-bold text-[#134e4a] pb-2 mb-2.5 border-b border-[#99f6e4]',
      badge: 'w-[22px] h-[22px] rounded-full bg-gradient-to-br from-[#0d9488] to-[#0f766e] text-white text-[12px] font-bold inline-flex items-center justify-center shrink-0 shadow-xs',
      titleIcon: 'w-4 h-4 shrink-0 text-[#0f766e]',
      fieldIcon: 'w-3.5 h-3.5 shrink-0 text-[#0f766e]',
      info: 'bg-white/85 border border-[#2dd4bf] text-[#115e59] text-[12px] px-2.5 py-2 rounded-[6px] mb-3 flex items-start gap-2',
      infoIcon: 'w-4 h-4 shrink-0 mt-0.5 text-[#0d9488]',
      input: `${baseInputClass} focus:border-[#0f766e] focus:ring-3 focus:ring-[#0f766e]/15`,
    },
    5: {
      card: 'bg-[#ede9fe] border border-[#a78bfa] border-t-[4px] border-t-[#6d28d9] rounded-[10px] p-3.5 sm:p-4 shadow-[0_2px_8px_rgba(109,40,217,0.1)]',
      header: 'flex items-center gap-2 text-[15px] font-bold text-[#4c1d95] pb-2 mb-2.5 border-b border-[#ddd6fe]',
      badge: 'w-[22px] h-[22px] rounded-full bg-gradient-to-br from-[#7c3aed] to-[#5b21b6] text-white text-[12px] font-bold inline-flex items-center justify-center shrink-0 shadow-xs',
      titleIcon: 'w-4 h-4 shrink-0 text-[#6d28d9]',
      fieldIcon: 'w-3.5 h-3.5 shrink-0 text-[#6d28d9]',
      info: 'bg-white/85 border border-[#a78bfa] text-[#5b21b6] text-[12px] px-2.5 py-2 rounded-[6px] mb-3 flex items-start gap-2',
      infoIcon: 'w-4 h-4 shrink-0 mt-0.5 text-[#7c3aed]',
      input: `${baseInputClass} focus:border-[#6d28d9] focus:ring-3 focus:ring-[#6d28d9]/15`,
    },
    6: {
      card: 'bg-[#fee2e2] border border-[#f87171] border-t-[4px] border-t-[#dc2626] rounded-[10px] p-3.5 sm:p-4 shadow-[0_2px_8px_rgba(220,38,38,0.11)]',
      header: 'flex items-center gap-2 text-[15px] font-bold text-[#7f1d1d] pb-2 mb-2.5 border-b border-[#fecaca]',
      badge: 'w-[22px] h-[22px] rounded-full bg-gradient-to-br from-[#dc2626] to-[#b91c1c] text-white text-[12px] font-bold inline-flex items-center justify-center shrink-0 shadow-xs',
      titleIcon: 'w-4 h-4 shrink-0 text-[#dc2626]',
      fieldIcon: 'w-3.5 h-3.5 shrink-0 text-[#dc2626]',
      info: 'bg-white/85 border border-[#f87171] text-[#991b1b] text-[12px] px-2.5 py-2 rounded-[6px] mb-3 flex items-start gap-2',
      infoIcon: 'w-4 h-4 shrink-0 mt-0.5 text-[#dc2626]',
      input: `${baseInputClass} focus:border-[#dc2626] focus:ring-3 focus:ring-[#dc2626]/15`,
    },
    7: {
      card: 'bg-[#fef08a] border border-[#ca8a04] border-t-[4px] border-t-[#a16207] rounded-[10px] p-3.5 sm:p-4 shadow-[0_2px_8px_rgba(161,98,7,0.14)]',
      header: 'flex items-center gap-2 text-[15px] font-bold text-[#713f12] pb-2 mb-2.5 border-b border-[#fde047]',
      badge: 'w-[22px] h-[22px] rounded-full bg-gradient-to-br from-[#ca8a04] to-[#854d0e] text-white text-[12px] font-bold inline-flex items-center justify-center shrink-0 shadow-xs',
      titleIcon: 'w-4 h-4 shrink-0 text-[#854d0e]',
      fieldIcon: 'w-3.5 h-3.5 shrink-0 text-[#854d0e]',
      info: 'bg-white/85 border border-[#eab308] text-[#713f12] text-[12px] px-2.5 py-2 rounded-[6px] mb-3 flex items-start gap-2',
      infoIcon: 'w-4 h-4 shrink-0 mt-0.5 text-[#a16207]',
      input: `${baseInputClass} focus:border-[#a16207] focus:ring-3 focus:ring-[#a16207]/20`,
    },
    8: {
      card: 'bg-[#d1fae5] border border-[#34d399] border-t-[4px] border-t-[#047857] rounded-[10px] p-3.5 sm:p-4 shadow-[0_2px_8px_rgba(4,120,87,0.11)]',
      header: 'flex items-center gap-2 text-[15px] font-bold text-[#064e3b] pb-2 mb-2.5 border-b border-[#a7f3d0]',
      badge: 'w-[22px] h-[22px] rounded-full bg-gradient-to-br from-[#059669] to-[#047857] text-white text-[12px] font-bold inline-flex items-center justify-center shrink-0 shadow-xs',
      titleIcon: 'w-4 h-4 shrink-0 text-[#047857]',
      fieldIcon: 'w-3.5 h-3.5 shrink-0 text-[#047857]',
      info: 'bg-white/85 border border-[#34d399] text-[#065f46] text-[12px] px-2.5 py-2 rounded-[6px] mb-3 flex items-start gap-2',
      infoIcon: 'w-4 h-4 shrink-0 mt-0.5 text-[#059669]',
      input: `${baseInputClass} focus:border-[#047857] focus:ring-3 focus:ring-[#047857]/15`,
    },
    9: {
      card: 'bg-[#F3E8FF] border border-[#6B21A8] border-t-[4px] border-t-[#6B21A8] rounded-[10px] p-3.5 sm:p-4 shadow-[0_2px_10px_rgba(107,33,168,0.12)] text-[#1f2937]',
      header: 'flex items-center gap-2 text-[15.5px] sm:text-[16.5px] font-bold text-[#6B21A8] pb-2 mb-3 border-b border-[#D8B4FE]',
      badge: 'w-[22px] h-[22px] rounded-full bg-gradient-to-br from-[#7e22ce] to-[#6B21A8] text-white text-[12px] font-bold inline-flex items-center justify-center shrink-0 shadow-xs',
      titleIcon: 'w-4 h-4 shrink-0 text-[#6B21A8]',
      fieldIcon: 'w-3.5 h-3.5 shrink-0 text-[#6B21A8]',
      info: 'bg-white/85 border border-[#6B21A8]/30 text-[#6B21A8] text-[12px] px-2.5 py-2 rounded-[6px] mb-3 flex items-start gap-2',
      infoIcon: 'w-4 h-4 shrink-0 mt-0.5 text-[#7e22ce]',
      input: `${baseInputClass} focus:border-[#6B21A8] focus:ring-3 focus:ring-[#6B21A8]/15`,
    },
  };

  const printableRows: Array<[string, string]> =
    submittedRef && submittedData
      ? buildInvitationSummaryRows({
          referenceCode: submittedRef,
          organizerNameAndRole: submittedData.organizerName.trim(),
          institutionName: submittedData.institutionName.trim(),
          phone: submittedData.phone.trim(),
          invitationType: submittedData.invitationType,
          speakerRole: submittedData.speakerRole,
          proposedDateTime: '',
          venueAddressAndDistance: '',
          expectedAudienceAndProtocol: submittedData.expectedAudience.trim(),
          travelHospitalityAssurance: '',
          hadiyaConfirmation: '',
          agreedToTerms: submittedData.agreedToTerms,
          applicantName: submittedData.organizerName.trim(),
          applicantPhone: submittedData.phone.trim(),
          applicantEmail: submittedData.email.trim(),
          organizerRole: submittedData.organizerRole.trim(),
          startDate: submittedData.startDate.trim(),
          endDate: submittedData.endDate.trim(),
          specificDate: submittedData.specificDate.trim(),
          lectureTimingFormat: submittedData.lectureTimingFormat.trim(),
          division: submittedData.division.trim(),
          district: submittedData.district.trim(),
          upazila: submittedData.upazila.trim(),
          detailedAddress: submittedData.detailedAddress.trim(),
          googleMapLink: submittedData.googleMapLink.trim(),
          expectedAudience: submittedData.expectedAudience.trim(),
          chiefOrganizerName: submittedData.chiefOrganizerName.trim(),
          chiefOrganizerPhone: submittedData.chiefOrganizerPhone.trim(),
          majlisEdition: submittedData.majlisEdition.trim(),
          lastMajlisDate: submittedData.lastMajlisDate.trim(),
          discussionTopic: submittedData.discussionTopic.trim(),
          otherSpeakers: submittedData.otherSpeakers.trim(),
          adminPermission: submittedData.adminPermission.trim(),
          sufficientVolunteers: submittedData.sufficientVolunteers.trim(),
          volunteerCount: submittedData.volunteerCount.trim(),
          religiousGroupInvolvement: submittedData.religiousGroupInvolvement.trim(),
          otherBackground: submittedData.otherBackground.trim(),
          hadiyaProvided: submittedData.hadiyaProvided.trim(),
          hadiyaAmount: submittedData.hadiyaAmount.trim(),
          crestProvided: submittedData.crestProvided.trim(),
          transportManagement: submittedData.transportManagement.trim(),
          securityManagement: submittedData.securityManagement.trim(),
        })
      : [];

  return (
    <>
    <div className="min-h-screen bg-[#f2f5f3] py-8 sm:py-12 px-3 sm:px-6 print:hidden">
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Single Clean Link/Button to Founder & Chairman Profile */}
        <div>
          <button
            type="button"
            onClick={onNavigateToFounder}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-emerald-200 text-[#064E3B] hover:bg-emerald-50 font-semibold text-xs sm:text-sm shadow-xs transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isEn ? 'Founder & Chairman Profile' : 'প্রতিষ্ঠাতা ও চেয়ারম্যান পরিচিতি'}</span>
          </button>
        </div>

        {/* Full Page Container Card */}
        <div className="bg-[#f2f5f3] rounded-2xl shadow-xl overflow-hidden border border-[#15803d]/25">
          
          {/* Top Green Banner with Chairman Photo and Stacked Header (Loved by User) */}
          <div className="bg-gradient-to-br from-[#064E3B] via-[#146c2f] to-[#1b8a3e] text-white px-4 py-6 sm:px-8 sm:py-8 shadow-[0_4px_14px_rgba(20,108,47,0.35)] border-b-2 border-[#6ee7b7]/60 relative text-center flex flex-col items-center">
            
            <div className="flex items-center justify-center gap-2 text-[20px] sm:text-[24px] font-bold mb-2 text-white">
              <ClipboardList className="w-6 h-6 shrink-0 text-white" aria-hidden="true" />
              <h1 className="text-white font-bornomala">
                {isEn ? 'Invitation Application Form' : 'দাওয়াতের জন্য আবেদন ফর্ম'}
              </h1>
            </div>

            <p className="text-[13px] sm:text-sm text-white/95 max-w-xl mx-auto leading-relaxed">
              {isEn
                ? 'Please complete the form below accurately for Mahfil, Jumu’ah Khutbah, and special lecture invitations.'
                : "অনুগ্রহ করে মাহফিল, জুমু'আর খুতবা ও বিশেষ আলোচনার দাওয়াতের জন্য নিচের ফর্মটি নির্ভুলভাবে পূরণ করুন।"}
            </p>

            {/* Founder Badge with Exact Image & Stacked Two-Line Text Block */}
            <div className="mt-5 flex flex-col items-center justify-center gap-2 text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-white shadow-[0_4px_16px_rgba(0,0,0,0.2)] bg-white shrink-0">
                <img
                  src={CHAIRMAN_PORTRAIT}
                  alt={isEn ? 'Hafizur Rahman Siddik' : 'হাফিজুর রহমান সিদ্দিক'}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="flex flex-col items-center">
                <h2 className="font-bornomala font-bold text-base sm:text-lg text-white">
                  {isEn ? 'Hafizur Rahman Siddik' : 'হাফিজুর রহমান সিদ্দিক'}
                </h2>
                <p className="font-bornomala text-xs sm:text-sm text-white/90 font-medium">
                  {isEn ? 'Founder & Chairman, Zikrullah Foundation' : 'প্রতিষ্ঠাতা ও চেয়ারম্যান, জিকরুল্লাহ ফাউন্ডেশন'}
                </p>
              </div>
            </div>
          </div>

          {/* Form Container */}
          <div ref={scrollRef} className="p-4 sm:p-8 space-y-4 bg-[#f2f5f3] text-[#1f2937]">
            {submittedRef && submittedData && !showThankYouModal && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#064E3B] shadow-xs">
                <div className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[#15803d] shrink-0" />
                  <span>
                    {isEn ? `Application submitted (${submittedRef})` : `আপনার আবেদন গৃহীত হয়েছে (${submittedRef})`}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowThankYouModal(true)}
                  className="px-3.5 py-1.5 rounded-lg bg-[#064E3B] hover:bg-[#047857] text-white font-bold text-xs transition-colors cursor-pointer"
                >
                  {isEn ? 'View Thank You Card' : 'ধন্যবাদ কার্ড দেখুন'}
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {errorMsg && (
                  <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 flex items-start gap-2.5 text-red-700 text-xs sm:text-sm font-semibold shadow-xs">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* 1. Invitation Type */}
                <div className={sec[1].card}>
                  <div className={sec[1].header}>
                    <span className={sec[1].badge}>{isEn ? '1' : '১'}</span>
                    <Tag className={sec[1].titleIcon} aria-hidden="true" />
                    <span>{isEn ? 'Select Invitation Type' : 'দাওয়াতের ধরন নির্বাচন করুন'}</span>
                  </div>
                  <div className={sec[1].info}>
                    <Info className={sec[1].infoIcon} aria-hidden="true" />
                    <span>
                      {isEn
                        ? 'What kind of program would you like to organize?'
                        : 'আপনি কোন ধরনের আয়োজন করতে চান?'}
                    </span>
                  </div>
                  <div className="space-y-3">
                    <div data-field-name="invitationType">
                      <label className={labelClass}>
                        <CalendarCheck2 className={sec[1].fieldIcon} aria-hidden="true" />
                        <span>
                          {isEn ? 'Invitation Type' : 'দাওয়াতের ধরন'} {requiredStar}
                        </span>
                      </label>
                      <select
                        value={form.invitationType}
                        onChange={(e) => {
                          const nextType = e.target.value;
                          setForm({
                            ...form,
                            invitationType: nextType,
                            speakerRole: '',
                            lectureTimingFormat: getDefaultTimingForInvitation(nextType),
                          });
                        }}
                        className={getFieldClass(sec[1].input, 'invitationType')}
                      >
                        <option value="">{isEn ? '-- Select Invitation Type --' : '-- দাওয়াতের ধরন নির্বাচন করুন --'}</option>
                        {invitationOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {isEn ? opt.labelEn : opt.labelBn}
                          </option>
                        ))}
                      </select>
                      {renderFieldError('invitationType')}
                    </div>
                    <div data-field-name="speakerRole">
                      <label className={labelClass}>
                        <UserCheck className={sec[1].fieldIcon} aria-hidden="true" />
                        <span>
                          {isEn
                            ? 'Which speaker role would you like to invite as?'
                            : 'আপনি কোন বক্তা বা আলোচক হিসেবে দাওয়াত দিতে চান?'}{' '}
                          {requiredStar}
                        </span>
                      </label>
                      <select
                        value={form.speakerRole}
                        onChange={(e) => setForm({ ...form, speakerRole: e.target.value })}
                        className={getFieldClass(sec[1].input, 'speakerRole')}
                      >
                        <option value="">{isEn ? '-- Select --' : '-- নির্বাচন করুন --'}</option>
                        {speakerRoleOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {isEn ? opt.labelEn : opt.labelBn}
                          </option>
                        ))}
                      </select>
                      {renderFieldError('speakerRole')}
                    </div>
                  </div>
                </div>

                {/* 2. Applicant Info */}
                <div className={sec[2].card}>
                  <div className={sec[2].header}>
                    <span className={sec[2].badge}>{isEn ? '2' : '২'}</span>
                    <User className={sec[2].titleIcon} aria-hidden="true" />
                    <span>{isEn ? 'Applicant Information' : 'আবেদনকারীর তথ্য'}</span>
                  </div>
                  <div className={sec[2].info}>
                    <Info className={sec[2].infoIcon} aria-hidden="true" />
                    <span>
                      {isEn
                        ? 'Provide the contact details of the primary applicant or committee coordinator.'
                        : 'যিনি বা যে কমিটি আবেদন করছেন, তার/তাদের তথ্য দিন।'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div data-field-name="organizerName">
                      <label className={labelClass}>
                        <User className={sec[2].fieldIcon} aria-hidden="true" />
                        <span>
                          {isEn ? 'Full Name' : 'আবেদনকারীর পূর্ণ নাম'} {requiredStar}
                        </span>
                      </label>
                      <input
                        type="text"
                        value={form.organizerName}
                        onChange={(e) => setForm({ ...form, organizerName: e.target.value })}
                        placeholder={isEn ? 'e.g. Md. Abdullah' : 'যেমন: মাওলানা / মোহাম্মদ আবদুল্লাহ'}
                        className={getFieldClass(sec[2].input, 'organizerName')}
                      />
                      {renderFieldError('organizerName')}
                    </div>
                    <div data-field-name="phone">
                      <label className={labelClass}>
                        <Phone className={sec[2].fieldIcon} aria-hidden="true" />
                        <span>
                          {isEn ? 'Mobile Phone' : 'মোবাইল নম্বর'} {requiredStar}
                        </span>
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="01XXXXXXXXX"
                        className={getFieldClass(sec[2].input, 'phone')}
                      />
                      {renderFieldError('phone')}
                    </div>
                    <div data-field-name="email">
                      <label className={labelClass}>
                        <Mail className={sec[2].fieldIcon} aria-hidden="true" />
                        <span>
                          {isEn ? 'Email Address' : 'ইমেইল ঠিকানা'} <span className={optionalSpanClass}>({isEn ? 'Optional' : 'ঐচ্ছিক'})</span>
                        </span>
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="example@gmail.com"
                        className={sec[2].input}
                      />
                    </div>
                    <div data-field-name="organizerRole">
                      <label className={labelClass}>
                        <Briefcase className={sec[2].fieldIcon} aria-hidden="true" />
                        <span>
                          {isEn ? 'Role / Committee Designation' : 'কমিটিতে আপনার পদবি'} <span className={optionalSpanClass}>({isEn ? 'Optional' : 'ঐচ্ছিক'})</span>
                        </span>
                      </label>
                      <input
                        type="text"
                        value={form.organizerRole}
                        onChange={(e) => setForm({ ...form, organizerRole: e.target.value })}
                        placeholder={isEn ? 'e.g. General Secretary' : 'যেমন: সাধারণ সম্পাদক / সভাপতি'}
                        className={sec[2].input}
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Date & Time */}
                <div className={sec[3].card}>
                  <div className={sec[3].header}>
                    <span className={sec[3].badge}>{isEn ? '3' : '৩'}</span>
                    <CalendarDays className={sec[3].titleIcon} aria-hidden="true" />
                    <span>{isEn ? 'Program Date & Time' : 'প্রোগ্রামের তারিখ ও সময়'}</span>
                  </div>
                  <div className={sec[3].info}>
                    <Info className={sec[3].infoIcon} aria-hidden="true" />
                    <span>
                      {isEn
                        ? 'Specify the start/end dates or specific date and time for the program.'
                        : 'প্রোগ্রামের শুরুর ও শেষ তারিখ অথবা নির্দিষ্ট তারিখ এবং সময় এখানে লিখুন।'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mb-3">
                    <div data-field-name="startDate">
                      <label className={labelClass}>
                        <Calendar className={sec[3].fieldIcon} aria-hidden="true" />
                        <span>
                          {isEn ? 'Start Date' : 'শুরুর তারিখ'} {!form.specificDate.trim() && requiredStar}
                        </span>
                      </label>
                      <DateInputDMY
                        value={form.startDate}
                        onChange={(nextVal) => setForm({ ...form, startDate: nextVal })}
                        placeholder={isEn ? 'DD-MM-YYYY' : 'দিন-মাস-সাল'}
                        pickerTitle={isEn ? 'Choose date from calendar' : 'ক্যালেন্ডার থেকে তারিখ নির্বাচন করুন'}
                        className={getFieldClass(sec[3].input, 'startDate')}
                      />
                      {renderFieldError('startDate')}
                    </div>
                    <div data-field-name="endDate">
                      <label className={labelClass}>
                        <Calendar className={sec[3].fieldIcon} aria-hidden="true" />
                        <span>
                          {isEn ? 'End Date' : 'শেষ তারিখ'} {!form.specificDate.trim() && requiredStar}
                        </span>
                      </label>
                      <DateInputDMY
                        value={form.endDate}
                        onChange={(nextVal) => setForm({ ...form, endDate: nextVal })}
                        placeholder={isEn ? 'DD-MM-YYYY' : 'দিন-মাস-সাল'}
                        minIso={dmyToIso(form.startDate) || undefined}
                        pickerTitle={isEn ? 'Choose date from calendar' : 'ক্যালেন্ডার থেকে তারিখ নির্বাচন করুন'}
                        className={getFieldClass(sec[3].input, 'endDate')}
                      />
                      {renderFieldError('endDate')}
                    </div>
                  </div>
                  <div data-field-name="specificDate" className="mb-3">
                    <label className={labelClass}>
                      <CalendarCheck2 className={sec[3].fieldIcon} aria-hidden="true" />
                      <span>
                        {isEn ? 'Specific Date' : 'নির্দিষ্ট তারিখ'}
                      </span>
                    </label>
                    <DateInputDMY
                      value={form.specificDate}
                      onChange={(nextVal) => setForm({ ...form, specificDate: nextVal })}
                      placeholder={isEn ? 'DD-MM-YYYY' : 'দিন-মাস-সাল'}
                      pickerTitle={isEn ? 'Choose specific date from calendar' : 'ক্যালেন্ডার থেকে নির্দিষ্ট তারিখ নির্বাচন করুন'}
                      className={getFieldClass(sec[3].input, 'specificDate')}
                    />
                    {renderFieldError('specificDate')}
                  </div>
                  <div data-field-name="lectureTimingFormat">
                    <label className={labelClass}>
                      <Clock className={sec[3].fieldIcon} aria-hidden="true" />
                      <span>
                        {isEn ? 'Time ?' : 'সময় ?'}
                      </span>
                    </label>
                    <input
                      type="text"
                      value={form.lectureTimingFormat}
                      onChange={(e) => setForm({ ...form, lectureTimingFormat: e.target.value })}
                      placeholder={isEn ? 'e.g. After Maghrib to 10:00 PM' : 'যেমন: বাদ মাগরিব থেকে রাত ১০:০০ টা পর্যন্ত'}
                      className={sec[3].input}
                    />
                  </div>
                </div>

                {/* 4. Location & Venue */}
                <div className={sec[4].card}>
                  <div className={sec[4].header}>
                    <span className={sec[4].badge}>{isEn ? '4' : '৪'}</span>
                    <MapPin className={sec[4].titleIcon} aria-hidden="true" />
                    <span>{isEn ? 'Venue & Address' : 'ভেন্যু ও ঠিকানা'}</span>
                  </div>
                  <div className={sec[4].info}>
                    <Info className={sec[4].infoIcon} aria-hidden="true" />
                    <span>
                      {isEn
                        ? 'Provide the exact geographical location of the venue.'
                        : 'অনুষ্ঠানের স্থান ও বিস্তারিত ঠিকানা দিন।'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
                    <div data-field-name="division">
                      <label className={labelClass}>
                        <Globe className={sec[4].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'Division' : 'বিভাগ'} {requiredStar}</span>
                      </label>
                      <select
                        value={form.division}
                        onChange={(e) => {
                          const nextDivName = e.target.value;
                          const divObj = BANGLADESH_LOCATIONS.find((d) => d.name === nextDivName);
                          const firstDist = divObj?.districts[0]?.name || '';
                          setForm({
                            ...form,
                            division: nextDivName,
                            district: firstDist,
                            upazila: '',
                          });
                        }}
                        className={getFieldClass(sec[4].input, 'division')}
                      >
                        {divisionOptions.map((div) => (
                          <option key={div} value={div}>{div}</option>
                        ))}
                      </select>
                      {renderFieldError('division')}
                    </div>
                    <div data-field-name="district">
                      <label className={labelClass}>
                        <Compass className={sec[4].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'District' : 'জেলা'} {requiredStar}</span>
                      </label>
                      <select
                        value={form.district}
                        onChange={(e) =>
                          setForm({ ...form, district: e.target.value, upazila: '' })
                        }
                        className={getFieldClass(sec[4].input, 'district')}
                      >
                        {districtOptions.map((dis) => (
                          <option key={dis} value={dis}>{dis}</option>
                        ))}
                      </select>
                      {renderFieldError('district')}
                    </div>
                    <div data-field-name="upazila">
                      <label className={labelClass}>
                        <Navigation className={sec[4].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'Upazila / Thana' : 'উপজেলা / থানা'} {requiredStar}</span>
                      </label>
                      <select
                        value={form.upazila}
                        onChange={(e) => setForm({ ...form, upazila: e.target.value })}
                        className={getFieldClass(sec[4].input, 'upazila')}
                      >
                        <option value="">{isEn ? '-- Select Upazila --' : '-- উপজেলা নির্বাচন করুন --'}</option>
                        {upazilaOptions.map((upa) => (
                          <option key={upa} value={upa}>{upa}</option>
                        ))}
                      </select>
                      {renderFieldError('upazila')}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div data-field-name="detailedAddress">
                      <label className={labelClass}>
                        <Home className={sec[4].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'Detailed Address / Venue' : 'বিস্তারিত ঠিকানা (গ্রাম, রোড, প্যান্ডেল/মসজিদ)'} {requiredStar}</span>
                      </label>
                      <input
                        type="text"
                        value={form.detailedAddress}
                        onChange={(e) => setForm({ ...form, detailedAddress: e.target.value })}
                        placeholder={isEn ? 'e.g. Mahasthan Central Jame Mosque' : 'যেমন: মহাস্থান কেন্দ্রীয় জামে মসজিদ'}
                        className={getFieldClass(sec[4].input, 'detailedAddress')}
                      />
                      {renderFieldError('detailedAddress')}
                    </div>
                    <div data-field-name="googleMapLink">
                      <label className={labelClass}>
                        <Link2 className={sec[4].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'Google Maps & Location Link' : 'গুগল ম্যাপ ও লোকেশন লিংক'} <span className={optionalSpanClass}>({isEn ? 'Optional' : 'ঐচ্ছিক'})</span></span>
                      </label>
                      <input
                        ref={mapInputRef}
                        type="text"
                        value={form.googleMapLink}
                        onChange={(e) => setForm({ ...form, googleMapLink: e.target.value })}
                        placeholder={
                          isEn
                            ? 'Paste Google Maps link or tap Use Current Location below'
                            : 'গুগল ম্যাপ থেকে কপি করা লিংক এখানে পেস্ট করুন অথবা নিচের বাটনে চাপুন'
                        }
                        className={sec[4].input}
                      />
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleUseCurrentLocation}
                          disabled={locatingMap}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#0f766e] hover:bg-[#115e59] text-white text-[11.5px] font-semibold transition-colors cursor-pointer shadow-2xs disabled:opacity-60"
                        >
                          <LocateFixed className="w-3.5 h-3.5 shrink-0" />
                          <span>
                            {locatingMap
                              ? isEn
                                ? 'Getting Location...'
                                : 'লোকেশন নেওয়া হচ্ছে...'
                              : isEn
                              ? 'Use My Current Location'
                              : 'বর্তমান লোকেশন যুক্ত করুন'}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={handlePasteMapLink}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white hover:bg-teal-50 text-[#0f766e] border border-[#2dd4bf] text-[11.5px] font-semibold transition-colors cursor-pointer shadow-2xs"
                        >
                          <ClipboardPaste className="w-3.5 h-3.5 shrink-0" />
                          <span>{isEn ? 'Paste Link' : 'ক্লিপবোর্ড থেকে পেস্ট'}</span>
                        </button>
                        <a
                          href="https://maps.google.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white hover:bg-teal-50 text-slate-700 border border-slate-300 text-[11.5px] font-semibold transition-colors shadow-2xs"
                        >
                          <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[#0f766e]" />
                          <span>{isEn ? 'Open Google Maps' : 'গুগল ম্যাপ খুলুন'}</span>
                        </a>
                      </div>
                      {mapHelperMsg && (
                        <p className="mt-1.5 text-[11.5px] font-medium text-[#0f766e]">
                          {mapHelperMsg}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* 5. Program & Institution Details */}
                <div className={sec[5].card}>
                  <div className={sec[5].header}>
                    <span className={sec[5].badge}>{isEn ? '5' : '৫'}</span>
                    <Landmark className={sec[5].titleIcon} aria-hidden="true" />
                    <span>{isEn ? 'Institution & Program Details' : 'প্রতিষ্ঠান ও আয়োজনের বিবরণ'}</span>
                  </div>
                  <div className={sec[5].info}>
                    <Info className={sec[5].infoIcon} aria-hidden="true" />
                    <span>
                      {isEn
                        ? 'Provide details about the organizing committee and expected audience.'
                        : 'আয়োজক প্রতিষ্ঠান ও মাহফিলের প্রাসঙ্গিক বিবরণ দিন।'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                    <div data-field-name="institutionName">
                      <label className={labelClass}>
                        <Landmark className={sec[5].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'Mosque / Madrasah / Institution Name' : 'মসজিদ / মাদ্রাসা / প্রতিষ্ঠানের নাম'} {requiredStar}</span>
                      </label>
                      <input
                        type="text"
                        value={form.institutionName}
                        onChange={(e) => setForm({ ...form, institutionName: e.target.value })}
                        placeholder={isEn ? 'e.g. Bogura Central Jame Mosque' : 'যেমন: বগুড়া কেন্দ্রীয় জামে মসজিদ'}
                        className={getFieldClass(sec[5].input, 'institutionName')}
                      />
                      {renderFieldError('institutionName')}
                    </div>
                    <div data-field-name="expectedAudience">
                      <label className={labelClass}>
                        <Users className={sec[5].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'Expected Audience' : 'প্রত্যাশিত জনসমাগম'} {requiredStar}</span>
                      </label>
                      <input
                        type="text"
                        value={form.expectedAudience}
                        onChange={(e) => setForm({ ...form, expectedAudience: e.target.value })}
                        placeholder={isEn ? 'e.g. Approx. 2000-3000 attendees' : 'যেমন: আনুমানিক ২,০০০ - ৩,০০০ মুসল্লি'}
                        className={getFieldClass(sec[5].input, 'expectedAudience')}
                      />
                      {renderFieldError('expectedAudience')}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                    <div data-field-name="chiefOrganizerName">
                      <label className={labelClass}>
                        <UserCheck className={sec[5].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'Chief Organizer Name' : 'প্রধান আয়োজক / সভাপতি'} {requiredStar}</span>
                      </label>
                      <input
                        type="text"
                        value={form.chiefOrganizerName}
                        onChange={(e) => setForm({ ...form, chiefOrganizerName: e.target.value })}
                        placeholder={isEn ? 'e.g. Alhaj Md. Nurul Islam' : 'যেমন: আলহাজ মো. নুরুল ইসলাম'}
                        className={getFieldClass(sec[5].input, 'chiefOrganizerName')}
                      />
                      {renderFieldError('chiefOrganizerName')}
                    </div>
                    <div data-field-name="chiefOrganizerPhone">
                      <label className={labelClass}>
                        <PhoneCall className={sec[5].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'Chief Organizer Phone' : 'প্রধান আয়োজকের মোবাইল নম্বর'} {requiredStar}</span>
                      </label>
                      <input
                        type="tel"
                        value={form.chiefOrganizerPhone}
                        onChange={(e) => setForm({ ...form, chiefOrganizerPhone: e.target.value })}
                        placeholder="01XXXXXXXXX"
                        className={getFieldClass(sec[5].input, 'chiefOrganizerPhone')}
                      />
                      {renderFieldError('chiefOrganizerPhone')}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                    <div>
                      <label className={labelClass}>
                        <Hash className={sec[5].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'Mahfil Edition / Serial' : 'কততম বার্ষিক মাহফিল'} <span className={optionalSpanClass}>(ঐচ্ছিক)</span></span>
                      </label>
                      <input
                        type="text"
                        value={form.majlisEdition}
                        onChange={(e) => setForm({ ...form, majlisEdition: e.target.value })}
                        placeholder={isEn ? 'e.g. 15th Annual Mahfil' : 'যেমন: ১৫তম বার্ষিক সীরাতুন্নবী মাহফিল'}
                        className={sec[5].input}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>
                        <History className={sec[5].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'Last Mahfil Date' : 'পূর্ববর্তী মাহফিলের তারিখ'} <span className={optionalSpanClass}>(ঐচ্ছিক)</span></span>
                      </label>
                      <input
                        type="text"
                        value={form.lastMajlisDate}
                        onChange={(e) => setForm({ ...form, lastMajlisDate: e.target.value })}
                        placeholder={isEn ? 'e.g. Last year in January' : 'যেমন: গত বছর জানুয়ারি মাসে'}
                        className={sec[5].input}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className={labelClass}>
                        <BookOpen className={sec[5].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'Discussion Topic' : 'নির্দিষ্ট কোনো বিষয় বা টপিক থাকলে'} <span className={optionalSpanClass}>(ঐচ্ছিক)</span></span>
                      </label>
                      <input
                        type="text"
                        value={form.discussionTopic}
                        onChange={(e) => setForm({ ...form, discussionTopic: e.target.value })}
                        placeholder={isEn ? 'e.g. Seerat-un-Nabi & Youth Guidance' : 'যেমন: সীরাতুন্নবী ও যুবসমাজ'}
                        className={sec[5].input}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>
                        <Users className={sec[5].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'Other Speakers' : 'অন্যান্য বক্তা কারা থাকবেন'} <span className={optionalSpanClass}>(ঐচ্ছিক)</span></span>
                      </label>
                      <input
                        type="text"
                        value={form.otherSpeakers}
                        onChange={(e) => setForm({ ...form, otherSpeakers: e.target.value })}
                        placeholder={isEn ? 'e.g. Local Ulema' : 'যেমন: স্থানীয় ও আমন্ত্রিত উলামায়ে কেরাম'}
                        className={sec[5].input}
                      />
                    </div>
                  </div>
                </div>

                {/* 6. Admin & Volunteers */}
                <div className={sec[6].card}>
                  <div className={sec[6].header}>
                    <span className={sec[6].badge}>{isEn ? '6' : '৬'}</span>
                    <ShieldCheck className={sec[6].titleIcon} aria-hidden="true" />
                    <span>{isEn ? 'Administration & Volunteers' : 'প্রশাসন ও ভলান্টিয়ার ব্যবস্থাপনা'}</span>
                  </div>
                  <div className={sec[6].info}>
                    <Info className={sec[6].infoIcon} aria-hidden="true" />
                    <span>
                      {isEn
                        ? 'Administrative permissions and local security/volunteer readiness.'
                        : 'প্রশাসনিক অনুমতি এবং শৃঙ্খলা রক্ষার জন্য ভলান্টিয়ার টিম সম্পর্কে জানান।'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className={labelClass}>
                        <Flag className={sec[6].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'Admin Permission' : 'প্রশাসনিক অনুমতি'}</span>
                      </label>
                      <select
                        value={form.adminPermission}
                        onChange={(e) => setForm({ ...form, adminPermission: e.target.value })}
                        className={sec[6].input}
                      >
                        <option value="">{isEn ? '-- Select --' : '-- নির্বাচন করুন --'}</option>
                        <option value="নিরাপত্তা নিশ্চিত করা হয়েছে">{isEn ? 'Secured / Obtained' : 'অনুমতি নেওয়া হয়েছে / নিশ্চিত'}</option>
                        <option value="প্রক্রিয়াধীন">{isEn ? 'In Progress' : 'প্রক্রিয়াধীন'}</option>
                        <option value="প্রয়োজন নেই">{isEn ? 'Not Required' : 'প্রয়োজন নেই (মসজিদের অভ্যন্তরে)'}</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>
                        <UserPlus className={sec[6].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'Volunteer Team' : 'ভলান্টিয়ার টিম আছে কি'}</span>
                      </label>
                      <select
                        value={form.sufficientVolunteers}
                        onChange={(e) => setForm({ ...form, sufficientVolunteers: e.target.value })}
                        className={sec[6].input}
                      >
                        <option value="">{isEn ? '-- Select --' : '-- নির্বাচন করুন --'}</option>
                        <option value="হ্যাঁ, প্রস্তুত রয়েছে">{isEn ? 'Yes, Ready' : 'হ্যাঁ, প্রস্তুত রয়েছে'}</option>
                        <option value="আংশিক">{isEn ? 'Partial' : 'আংশিক'}</option>
                        <option value="না">{isEn ? 'No' : 'না'}</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>
                        <Users className={sec[6].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'Volunteer Count' : 'ভলান্টিয়ার সংখ্যা'} <span className={optionalSpanClass}>(ঐচ্ছিক)</span></span>
                      </label>
                      <input
                        type="text"
                        value={form.volunteerCount}
                        onChange={(e) => setForm({ ...form, volunteerCount: e.target.value })}
                        placeholder={isEn ? 'e.g. 30 volunteers' : 'যেমন: ৩০ জন'}
                        className={sec[6].input}
                      />
                    </div>
                  </div>
                </div>

                {/* 7. Religious & Social Context (Exact Original: কোন ঘরানার আয়োজন) */}
                <div className={sec[7].card}>
                  <div className={sec[7].header}>
                    <span className={sec[7].badge}>{isEn ? '7' : '৭'}</span>
                    <Layers className={sec[7].titleIcon} aria-hidden="true" />
                    <span>{isEn ? 'Context & Audience Background' : 'দলীয় ও সামাজিক প্রেক্ষাপট'}</span>
                  </div>
                  <div className={sec[7].info}>
                    <Info className={sec[7].infoIcon} aria-hidden="true" />
                    <span>
                      {isEn ? 'Select background' : 'নির্বাচন করুন - কওমি মাদ্রাসা, আলিয়া মাদ্রাসা, তাবলীগ ও দাওয়াতি, যুব ও শিক্ষার্থী সমাজ, সর্বস্তরের সাধারণ মুসল্লি, অন্যান্য।'}
                    </span>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <label className={labelClass}>
                        <Layers className={sec[7].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'Program Affiliation / Background' : 'কোন ঘরানার আয়োজন'}</span>
                      </label>
                      <select
                        value={form.religiousGroupInvolvement}
                        onChange={(e) => setForm({ ...form, religiousGroupInvolvement: e.target.value })}
                        className={sec[7].input}
                      >
                        <option value="">{isEn ? '-- Select Background --' : '-- ঘরানা নির্বাচন করুন --'}</option>
                        {backgroundOptions.map((bg) => (
                          <option key={bg.value} value={bg.value}>
                            {isEn ? bg.labelEn : bg.labelBn}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>
                        <Edit3 className={sec[7].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'Special Notes / Details' : 'বিশেষ নোট বা প্রেক্ষাপট বিবরণ'} <span className={optionalSpanClass}>(ঐচ্ছিক)</span></span>
                      </label>
                      <textarea
                        rows={2}
                        value={form.otherBackground}
                        onChange={(e) => setForm({ ...form, otherBackground: e.target.value })}
                        placeholder={isEn ? 'Any specific details about the local community...' : 'এলাকার সাধারণ পরিবেশ বা বিশেষ কোনো তথ্য থাকলে লিখুন...'}
                        className={sec[7].input}
                      />
                    </div>
                  </div>
                </div>

                {/* 8. Hadiya & Protocol (Exact Original: হাদিয়া দেওয়া হবে কি? হা/না/আলোচনা সাপেক্ষে, স্মারক/ক্রেস্ট প্রদান করা হবে কি? হা/না) */}
                <div className={sec[8].card}>
                  <div className={sec[8].header}>
                    <span className={sec[8].badge}>{isEn ? '8' : '৮'}</span>
                    <Gift className={sec[8].titleIcon} aria-hidden="true" />
                    <span>{isEn ? 'Hadiya & Protocol' : 'হাদিয়া ও সম্মাননা সংক্রান্ত'}</span>
                  </div>
                  <div className={sec[8].info}>
                    <Info className={sec[8].infoIcon} aria-hidden="true" />
                    <span>
                      {isEn
                        ? 'Transport, hospitality, and honorarium arrangements.'
                        : 'যাতায়াত, প্রোটোকল ও হাদিয়া সংক্রান্ত তথ্য দিন।'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                    <div>
                      <label className={labelClass}>
                        <Banknote className={sec[8].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'Will Hadiya be provided?' : 'হাদিয়া দেওয়া হবে কি?'}</span>
                      </label>
                      <select
                        value={form.hadiyaProvided}
                        onChange={(e) => {
                          const nextVal = e.target.value;
                          setForm({
                            ...form,
                            hadiyaProvided: nextVal,
                            hadiyaAmount: nextVal === 'না' ? '' : nextVal === 'হ্যাঁ' ? form.hadiyaAmount : '',
                          });
                        }}
                        className={sec[8].input}
                      >
                        <option value="">{isEn ? '-- Select --' : '-- নির্বাচন করুন --'}</option>
                        <option value="হ্যাঁ">{isEn ? 'Yes' : 'হ্যাঁ'}</option>
                        <option value="না">{isEn ? 'No' : 'না'}</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>
                        <Wallet className={sec[8].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'Estimated Amount (BDT)' : 'পরিমাণ বা বিবরণ'} <span className={optionalSpanClass}>({isEn ? 'Optional' : 'ঐচ্ছিক'})</span></span>
                      </label>
                      {form.hadiyaProvided === 'না' ? (
                        <textarea
                          readOnly
                          rows={2}
                          value={
                            isEn
                              ? "No problem at all, Insha'Allah I will come to your program at my own expense."
                              : 'কোনো সমস্যা নেই, নিজ খরচেই আপনার প্রোগ্রামে আসবো ইনশাআল্লাহ।'
                          }
                          className={`${sec[8].input} resize-none font-medium text-[#065f46] bg-emerald-50/70`}
                        />
                      ) : (
                        <input
                          type="text"
                          value={form.hadiyaAmount}
                          onChange={(e) => setForm({ ...form, hadiyaAmount: e.target.value })}
                          placeholder={
                            form.hadiyaProvided === 'হ্যাঁ'
                              ? isEn
                                ? '( e.g. 30-50 thousand )'
                                : '( যেমন : ৩০-৫০ হাজার )'
                              : ''
                          }
                          className={sec[8].input}
                        />
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className={labelClass}>
                        <Award className={sec[8].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'Will a Crest / Memento be provided?' : 'স্মারক / ক্রেস্ট প্রদান করা হবে কি?'}</span>
                      </label>
                      <select
                        value={form.crestProvided}
                        onChange={(e) => setForm({ ...form, crestProvided: e.target.value })}
                        className={sec[8].input}
                      >
                        <option value="">{isEn ? '-- Select --' : '-- নির্বাচন করুন --'}</option>
                        <option value="হ্যাঁ">{isEn ? 'Yes' : 'হ্যাঁ'}</option>
                        <option value="না">{isEn ? 'No' : 'না'}</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>
                        <Car className={sec[8].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'Transport Management' : 'যাতায়াত প্রোটোকল'}</span>
                      </label>
                      <select
                        value={form.transportManagement}
                        onChange={(e) => setForm({ ...form, transportManagement: e.target.value })}
                        className={sec[8].input}
                      >
                        <option value="">{isEn ? '-- Select --' : '-- নির্বাচন করুন --'}</option>
                        <option value="আয়োজক কমিটি যাতায়াত ব্যবস্থা করবে">{isEn ? 'Committee will arrange transport' : 'আয়োজক কমিটি যাতায়াত ব্যবস্থা করবে'}</option>
                        <option value="নিজ ব্যবস্থাপনায় যাতায়াত">{isEn ? 'Self Transport' : 'নিজ ব্যবস্থাপনায় যাতায়াত'}</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>
                        <ShieldCheck className={sec[8].fieldIcon} aria-hidden="true" />
                        <span>{isEn ? 'Security & Accommodation' : 'নিরাপত্তা ব্যবস্থা'}</span>
                      </label>
                      <select
                        value={form.securityManagement}
                        onChange={(e) => setForm({ ...form, securityManagement: e.target.value })}
                        className={sec[8].input}
                      >
                        <option value="">{isEn ? '-- Select --' : '-- নির্বাচন করুন --'}</option>
                        <option value="সম্পূর্ণ নিরাপদ ও সুব্যবস্থা রয়েছে">{isEn ? 'Full security & arrangement' : 'সম্পূর্ণ নিরাপদ ও সুব্যবস্থা রয়েছে'}</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* 9. Special Request */}
                <div className={sec[9].card}>
                  <div className={sec[9].header}>
                    <span className={sec[9].badge}>{isEn ? '9' : '৯'}</span>
                    <Info className={sec[9].titleIcon} aria-hidden="true" />
                    <span>{isEn ? 'Special Request!' : 'বিশেষ অনুরোধ!'}</span>
                  </div>

                  <ol className="list-none space-y-2 pl-0 mb-3.5 text-xs sm:text-[13.5px] text-[#1f2937] leading-relaxed">
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-[#6B21A8] shrink-0">{isEn ? '1.' : '১.'}</span>
                      <span>
                        {isEn
                          ? 'Please provide accurate information and please avoid any publicity before final confirmation!'
                          : 'অনুগ্রহ করে সঠিক তথ্য দিন এবং চূড়ান্ত সম্মতির আগে কোনো প্রচারণা না করার অনুরোধ রইল!'}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-[#6B21A8] shrink-0">{isEn ? '2.' : '২.'}</span>
                      <span>
                        {isEn
                          ? 'Date, time, travel, security, and overall event arrangements will be finalized through mutual discussion and coordinated warmly if needed, InshaAllah.'
                          : 'তারিখ, সময়, যাতায়াত, নিরাপত্তা ও আয়োজনের সামগ্রিক বিষয় পারস্পরিক আলোচনায় চূড়ান্ত হবে এবং প্রয়োজনে আন্তরিকতার সাথে সমন্বয় করা হবে, ইনশাআল্লাহ।'}
                      </span>
                    </li>
                  </ol>

                  <div data-field-name="agreedToTerms" className="pt-2.5 border-t border-[#D8B4FE]">
                    <label className="flex items-start gap-2.5 cursor-pointer text-xs sm:text-sm font-semibold text-[#6B21A8]">
                      <input
                        type="checkbox"
                        checked={form.agreedToTerms}
                        onChange={(e) => setForm({ ...form, agreedToTerms: e.target.checked })}
                        className="mt-0.5 w-4 h-4 rounded accent-[#6B21A8] text-[#6B21A8] focus:ring-[#6B21A8] cursor-pointer"
                      />
                      <span>
                        {isEn
                          ? 'I have read the points above and agree.'
                          : 'আমি উপরের বিষয়গুলো পড়েছি এবং একমত আছি।'}{' '}
                        {requiredStar}
                      </span>
                    </label>
                    {renderFieldError('agreedToTerms')}
                  </div>
                </div>

                {/* Submit Action Button */}
                <div className="pt-2 flex justify-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#047857] via-[#059669] to-[#10b981] hover:brightness-110 active:scale-98 text-white font-bold text-sm sm:text-base border border-white/40 shadow-lg shadow-emerald-900/30 transition-all cursor-pointer whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {isSubmitting
                        ? isEn
                          ? 'Submitting Request...'
                          : 'আবেদন জমা হচ্ছে...'
                        : isEn
                        ? 'Submit Invitation Application'
                        : 'দাওয়াতের আবেদন জমা দিন'}
                    </span>
                  </button>
                </div>

                {/* Small Right-Aligned Share Application Form Button Below Submit */}
                <div className="mt-3 flex flex-col items-end gap-2">
                  <button
                    type="button"
                    onClick={handleShareApplicationForm}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white hover:bg-emerald-50 text-[#047857] border border-emerald-200/90 text-xs font-semibold shadow-2xs transition-all cursor-pointer active:scale-95"
                  >
                    <Share2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{isEn ? 'Share Application Form' : 'আবেদন ফর্ম শেয়ার করুন'}</span>
                  </button>

                  {(shareCopied || showShareFallback) && (
                    <div
                      aria-live="polite"
                      className="flex flex-wrap items-center justify-end gap-2 bg-white border border-emerald-200 rounded-xl px-3 py-2 shadow-sm text-[11.5px]"
                    >
                      {shareCopied && (
                        <span className="inline-flex items-center gap-1 text-[#047857] font-bold">
                          <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{isEn ? 'Link copied' : 'লিংক কপি হয়েছে'}</span>
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={copyShareUrlToClipboard}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-50 hover:bg-emerald-100 text-[#064E3B] border border-emerald-200 font-semibold transition-colors cursor-pointer"
                      >
                        <Copy className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{isEn ? 'Copy Link' : 'লিংক কপি'}</span>
                      </button>
                      <a
                        href={`https://wa.me/?text=${encodeURIComponent(`${INVITATION_SHARE_TEXT}\n${INVITATION_SHARE_URL}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#16a34a] hover:bg-[#15803d] text-white font-semibold transition-colors"
                      >
                        <span>WhatsApp</span>
                        <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                      </a>
                      <a
                        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(INVITATION_SHARE_URL)}&quote=${encodeURIComponent(INVITATION_SHARE_TEXT)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#1877f2] hover:bg-[#166fe5] text-white font-semibold transition-colors"
                      >
                        <span>Facebook</span>
                        <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setShowShareFallback(false);
                          setShareCopied(false);
                        }}
                        aria-label={isEn ? 'Close' : 'বন্ধ করুন'}
                        className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </form>
          </div>
        </div>
      </div>
    </div>

    {submittedRef && submittedData && showThankYouModal && (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/65 backdrop-blur-xs overflow-y-auto print:hidden animate-in fade-in duration-200"
        role="dialog"
        aria-modal="true"
        onClick={() => setShowThankYouModal(false)}
      >
        <FloatingHearts />

        <div
          className="relative z-[61] my-auto w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border-2 border-[#10b981] ring-4 ring-[#34d399]/40 p-6 sm:p-10 text-center space-y-6 shadow-[0_0_26px_rgba(16,185,129,0.78),0_0_56px_rgba(52,211,153,0.48),0_22px_50px_-12px_rgba(6,78,59,0.5)] animate-celebration-pop"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => setShowThankYouModal(false)}
            className="absolute top-3.5 right-3.5 p-2 rounded-full text-slate-500 hover:text-[#064E3B] hover:bg-emerald-50 transition-colors cursor-pointer z-30"
            aria-label={isEn ? 'Close' : 'বন্ধ করুন'}
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative z-20 space-y-4">
            <div className="w-16 h-16 bg-[#dcfce7] text-[#15803d] rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#064E3B] font-bornomala">
                ধন্যবাদ : {submittedData.organizerName}
              </h2>
              <p className="font-arabic text-2xl sm:text-3xl text-[#047857] mt-2 font-bold" dir="rtl">
                جزاك الله خيرا
              </p>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 max-w-md mx-auto leading-relaxed">
              {isEn
                ? 'Your invitation request has been received. Our team will contact you soon per schedule, InshaAllah.'
                : 'আপনার দাওয়াতের আবেদনটি গৃহীত হয়েছে। সময়সূচি অনুযায়ী টিম শীঘ্রই যোগাযোগ করবে ইনশাআল্লাহ।'}
            </p>

            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 font-mono text-sm sm:text-base font-bold shadow-xs">
              <Hash className="w-4 h-4 text-emerald-700" />
              <span>{submittedRef}</span>
              <button
                type="button"
                onClick={handleCopyRef}
                className="p-1 rounded bg-emerald-200/60 hover:bg-emerald-200 text-emerald-900 transition-colors cursor-pointer"
                title={isEn ? 'Copy reference code' : 'কপি করুন'}
              >
                {copiedRef ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <div className={cardClass}>
              <div className={sectionHeaderClass}>
                <FileText className="w-4 h-4 text-[#064E3B] shrink-0" aria-hidden="true" />
                <span>{isEn ? 'Application Summary' : 'জমাকৃত আবেদনের সারসংক্ষেপ'}</span>
              </div>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-[13px] text-left">
                {printableRows.map(([label, value]) => (
                  <div key={label} className="bg-white/75 rounded-lg px-3 py-2 border border-emerald-200/80">
                    <dt className="text-[#064E3B]/80 font-medium text-[11px]">{label}</dt>
                    <dd className="font-semibold text-slate-900 mt-0.5 break-words">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#047857] bg-[#ecfdf5] hover:bg-[#d1fae5] text-[#064E3B] text-xs sm:text-sm font-bold cursor-pointer shadow-xs transition-colors"
              >
                <Printer className="w-4 h-4" />
                <span>{isEn ? 'Print / Save PDF' : 'প্রিন্ট / PDF সংরক্ষণ'}</span>
              </button>
              {emailUrls && (
                <button
                  type="button"
                  onClick={() => triggerSmartEmailOpen(emailUrls.mailtoUrl, emailUrls.gmailUrl)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#6ee7b7] bg-white hover:bg-[#ecfdf5] text-[#064E3B] text-xs sm:text-sm font-semibold cursor-pointer shadow-xs"
                >
                  <Mail className="w-4 h-4" />
                  <span>{isEn ? 'Send Extra Copy via Gmail' : 'অতিরিক্ত কপি জিমেইলে দেখুন'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={onBackToHome}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-[#064E3B] to-[#042F2E] hover:from-[#042F2E] hover:to-[#064E3B] text-white text-xs sm:text-sm font-bold cursor-pointer shadow-md"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isEn ? 'Done / Return to Home' : 'সম্পন্ন ও মূল পাতায় ফিরুন'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    )}

    {submittedRef && submittedData && (
      <div className="hidden print:block bg-white text-slate-900 font-bornomala w-full">
        <div className="w-full border border-slate-300 rounded-lg overflow-hidden break-inside-avoid">
          <div className="bg-[#064E3B] text-white px-3.5 py-1.5 border-b-[2.5px] border-[#D4AF37] text-center">
            <h1 className="text-[16px] font-bold leading-snug text-white">
              {getDynamicInvitationHeaderTitle(submittedData.invitationType)}
            </h1>
            <p className="text-[10.5px] text-slate-200 mt-0.5">
              জিকরুল্লাহ ফাউন্ডেশন • কোড:{' '}
              <strong className="text-[#fde68a] font-bold">{submittedRef}</strong>
            </p>
          </div>

          <div className="p-2 space-y-1.5 bg-white">
            <p className="px-2.5 py-1.5 bg-slate-50 border-l-4 border-[#064E3B] rounded text-[11px] leading-snug text-slate-800">
              আমি <strong>{submittedData.organizerName.trim()}</strong> ({submittedData.phone.trim()}),{' '}
              {[
                submittedData.detailedAddress.trim(),
                submittedData.upazila.trim(),
                submittedData.district.trim(),
              ]
                .filter(Boolean)
                .join(', ')}{' '}
              থেকে নিবেদন করছি। <strong>{submittedData.invitationType}</strong>
              {submittedData.speakerRole?.trim() ? ` (${submittedData.speakerRole.trim()})` : ''} হিসেবে আপনার
              উপস্থিতি আন্তরিকভাবে প্রত্যাশা করি; অনুগ্রহ করে দাওয়াত গ্রহণ করার জন্য বিনীত অনুরোধ করছি।
            </p>

            <div>
              <div className="text-[11px] font-bold text-[#064E3B] border-l-4 border-[#064E3B] pl-2 mb-1">
                আবেদনের সারসংক্ষেপ
              </div>
              <table className="w-full border-collapse border border-slate-300 text-[10px] leading-tight">
                <tbody>
                  {printableRows.map(([label, value], idx) => (
                    <tr
                      key={label}
                      className={`break-inside-avoid ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}`}
                    >
                      <td className="px-2 py-0.5 border border-slate-300 bg-slate-100 text-slate-700 font-semibold w-[34%] align-top">
                        {label}
                      </td>
                      <td className="px-2 py-0.5 border border-slate-300 text-slate-900 align-top">
                        {value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pt-0.5 px-2.5 py-1 bg-slate-50 border border-slate-300 rounded text-[10px] text-slate-700 text-center break-inside-avoid">
              ইমেইল: <strong>{RECIPIENT_EMAIL}</strong> &nbsp;|&nbsp; ওয়েবসাইট:{' '}
              <strong>www.zikrullahfoundation.com</strong>
            </div>
          </div>
        </div>
      </div>
    )}
    </>
  );
};
