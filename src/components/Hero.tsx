import React, { useState } from 'react';
import { 
  ArrowRight, 
  BookOpen, 
  Sparkles, 
  X, 
  ShieldCheck, 
  Heart,
  UserPlus,
  HandHeart,
  PhoneCall,
  Coins,
  User
} from 'lucide-react';
import { FOUNDATION_INFO } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';
import { EstablishmentContextModal } from './EstablishmentContextModal';
import { CARD_CONFIGS } from '../data/projectConfigs';
import { ScrollReveal, RevealDirection, RevealDelay } from './ScrollReveal';
import { ModalEngagementBlocks } from './ModalEngagementBlocks';

interface HeroProps {
  onOpenDonation?: (category?: string) => void;
  onNavigateToAbout?: () => void;
  onNavigateToFounder?: () => void;
  onOpenEstablishmentContext?: () => void;
  onOpenVolunteer?: () => void;
  onOpenNeedyInfo?: () => void;
  onOpenContactModal?: () => void;
}

const BANGLADESH_DIVISIONS = [
  { id: 'dhaka', nameBn: 'ঢাকা', nameEn: 'Dhaka', x: 330, y: 355 },
  { id: 'chattogram', nameBn: 'চট্টগ্রাম', nameEn: 'Chattogram', x: 445, y: 485 },
  { id: 'sylhet', nameBn: 'সিলেট', nameEn: 'Sylhet', x: 460, y: 215 },
  { id: 'rajshahi', nameBn: 'রাজশাহী', nameEn: 'Rajshahi', x: 185, y: 280 },
  { id: 'rangpur', nameBn: 'রংপুর', nameEn: 'Rangpur', x: 255, y: 135 },
  { id: 'khulna', nameBn: 'খুলনা', nameEn: 'Khulna', x: 225, y: 465 },
  { id: 'barishal', nameBn: 'বরিশাল', nameEn: 'Barishal', x: 315, y: 505 },
  { id: 'mymensingh', nameBn: 'ময়মনসিংহ', nameEn: 'Mymensingh', x: 345, y: 235 },
];

const BOGURA_HUB = { x: 270, y: 245, nameBn: 'বগুড়া', nameEn: 'Bogura' };

export const Hero: React.FC<HeroProps> = ({ 
  onOpenDonation, 
  onNavigateToAbout,
  onNavigateToFounder,
  onOpenEstablishmentContext,
  onOpenVolunteer,
  onOpenNeedyInfo,
  onOpenContactModal
}) => {
  const { t, isEn } = useLanguage();
  const [isContextModalOpen, setIsContextModalOpen] = useState(false);
  const [selectedCardIndex, setSelectedCardIndex] = useState<number | null>(null);

  // First 6 core welfare activity cards in 10 Minute School 2x3 grid (3 cards per line)
  const sixCoreCards = t.projects.cards.slice(0, 6);
  const zakatCard = t.projects.cards[6];

  const selectedCard = selectedCardIndex !== null ? t.projects.cards[selectedCardIndex] : null;
  const activeConfig = selectedCardIndex !== null ? CARD_CONFIGS[selectedCardIndex] : null;

  const handleDonateFromModal = () => {
    if (!activeConfig) return;
    const targetCategory = activeConfig.targetCategoryId;
    setSelectedCardIndex(null);
    if (onOpenDonation) {
      onOpenDonation(targetCategory);
    }
  };

  return (
    <section 
      id="home" 
      className="relative flex flex-col items-center justify-start overflow-hidden bg-[#030805] text-white pt-3 sm:pt-4 pb-8 sm:pb-12"
    >
      {/* 1. Background Layer: User's Cloudinary Image + Bangladesh Map & Bogura Light Rays Animation */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        {/* Background Image */}
        <img
          src="https://res.cloudinary.com/dlklqihg6/image/upload/v1795184184/em2z9e9nrdtppmjm5wvm.png"
          alt="Zikrullah Foundation Background"
          className="w-full h-full object-cover object-center filter brightness-[0.7] contrast-[1.06]"
        />
        
        {/* Bangladesh Map & Bogura Light Rays Overlay (Identical centered responsive framing on mobile, laptop & desktop) */}
        <div className="absolute inset-0 flex items-center justify-center py-3 sm:py-4 px-3 pointer-events-none select-none opacity-85 animate-map-opening">
          <svg
            viewBox="15 20 570 635"
            className="w-[92%] max-w-[540px] h-[92%] mx-auto select-none pointer-events-none drop-shadow-[0_0_35px_rgba(16,185,129,0.35)]"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="bdMapFill" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#064e3b" stopOpacity="0.25" />
                <stop offset="50%" stopColor="#047857" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#022c22" stopOpacity="0.3" />
              </linearGradient>
              <linearGradient id="bdMapBorder" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#10b981" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#059669" stopOpacity="0.75" />
              </linearGradient>
              <linearGradient id="rayGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.95" />
                <stop offset="35%" stopColor="#34d399" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.3" />
              </linearGradient>
              <filter id="mapGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Stylized Bangladesh Map Silhouette */}
            <path
              d="M 260 55 
                 C 275 65 295 90 300 115 
                 C 310 140 345 150 365 140 
                 C 395 130 425 145 460 170 
                 C 495 190 525 210 535 245 
                 C 525 275 490 290 470 325 
                 C 460 355 485 390 495 440 
                 C 515 510 520 590 510 650 
                 C 490 630 475 570 445 530 
                 C 420 500 390 515 370 540 
                 C 350 570 320 610 280 610 
                 C 240 610 220 570 200 510 
                 C 180 460 170 410 180 360 
                 C 170 315 150 275 160 235 
                 C 170 195 200 155 220 120 
                 C 235 90 250 65 260 55 Z"
              fill="url(#bdMapFill)"
              stroke="url(#bdMapBorder)"
              strokeWidth="1.8"
              filter="url(#mapGlow)"
            />

            {/* Radiant Light Rays Streaming from Bogura to all 8 Directions */}
            {BANGLADESH_DIVISIONS.map((div) => (
              <g key={div.id}>
                <line
                  x1={BOGURA_HUB.x}
                  y1={BOGURA_HUB.y}
                  x2={div.x}
                  y2={div.y}
                  stroke="url(#rayGrad)"
                  strokeWidth="1.8"
                  strokeDasharray="6 4"
                  className="animate-ray-stream"
                />
              </g>
            ))}

            {/* Bogura Epicenter / Focal Beacon */}
            <g>
              <circle
                cx={BOGURA_HUB.x}
                cy={BOGURA_HUB.y}
                r="20"
                fill="rgba(245, 158, 11, 0.22)"
                className="animate-ping"
              />
              <circle
                cx={BOGURA_HUB.x}
                cy={BOGURA_HUB.y}
                r="32"
                fill="none"
                stroke="rgba(52, 211, 153, 0.4)"
                strokeWidth="1.2"
                className="animate-pulse"
              />
              <circle
                cx={BOGURA_HUB.x}
                cy={BOGURA_HUB.y}
                r="6.5"
                fill="#f59e0b"
                filter="url(#mapGlow)"
              />
              <circle
                cx={BOGURA_HUB.x}
                cy={BOGURA_HUB.y}
                r="3"
                fill="#ffffff"
              />
              {/* Bogura HQ Tag */}
              <rect
                x={BOGURA_HUB.x - 48}
                y={BOGURA_HUB.y - 28}
                width="96"
                height="17"
                rx="8.5"
                fill="rgba(6, 78, 59, 0.9)"
                stroke="#34d399"
                strokeWidth="1"
              />
              <text
                x={BOGURA_HUB.x}
                y={BOGURA_HUB.y - 16}
                textAnchor="middle"
                fill="#fde047"
                fontSize="10"
                fontWeight="bold"
                className="font-solaiman select-none"
              >
                {isEn ? 'Bogura (HQ)' : 'বগুড়া (হেডকোয়ার্টার)'}
              </text>
            </g>
          </svg>
        </div>

        {/* Soft Dark Vignette to keep foreground text razor sharp */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#020704]/80 via-black/55 to-[#010503]/92 pointer-events-none" />
      </div>

      {/* Main Foreground Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-3 sm:px-6 flex flex-col items-center text-center">

        {/* Transparent Top Action Strip Directly Over Map Background (No background color, no × icon) */}
        <div className="w-full flex items-center justify-between gap-2 sm:gap-4 mb-5 sm:mb-7">
          {/* Left Side: Label + Official Colorful Facebook & YouTube Logos */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <span className="text-[11px] sm:text-xs font-bold text-white tracking-wide whitespace-nowrap truncate drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
              {isEn ? 'Official Socials:' : 'অফিশিয়াল পেজ ও চ্যানেল:'}
            </span>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href="https://www.facebook.com/share/1A41uDodnE/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full hover:scale-110 active:scale-95 transition-transform shadow-sm"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-7 h-7 sm:w-8 sm:h-8"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="12" fill="#1877F2" />
                  <path
                    d="M15.12 13.38l.53-3.45h-3.31V7.69c0-.94.46-1.86 1.94-1.86h1.5V2.89s-1.36-.23-2.66-.23c-2.72 0-4.49 1.65-4.49 4.63v2.64H5.6v3.45h3.03v8.34a12.1 12.1 0 0 0 3.71 0v-8.34h2.78z"
                    fill="#FFFFFF"
                  />
                </svg>
              </a>

              <a
                href="https://youtube.com/@zikrullahfoundation?si=nr4wlsRQLGqhFlad"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="inline-flex items-center justify-center w-8 h-6 sm:w-9 sm:h-7 hover:scale-110 active:scale-95 transition-transform"
              >
                <svg
                  viewBox="0 0 28 20"
                  className="w-8 h-6 sm:w-9 sm:h-7 drop-shadow-sm"
                  aria-hidden="true"
                >
                  <rect x="0" y="0" width="28" height="20" rx="5" fill="#FF0000" />
                  <polygon points="11,5.5 11,14.5 19,10" fill="#FFFFFF" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Side: Red Call Button with Line Break & Spaced Number */}
          <div className="flex items-center justify-end shrink-0">
            <a
              href="tel:01620500920"
              className="inline-flex flex-col items-center justify-center px-3 sm:px-4 py-1 sm:py-1.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white shadow-md border border-red-400/50 transition-colors text-center leading-tight whitespace-nowrap"
            >
              <span className="inline-flex items-center gap-1 text-[10.5px] sm:text-xs font-bold text-white">
                <PhoneCall className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white shrink-0" aria-hidden="true" />
                <span className={isEn ? 'font-bold' : 'font-solaiman font-bold'}>
                  {isEn ? 'Call Us' : 'কল করুন'}
                </span>
              </span>
              <span className="font-sans font-extrabold text-[11px] sm:text-xs tracking-wide text-white mt-0.5">
                016 20 500 920
              </span>
            </a>
          </div>
        </div>
        
        {/* Top Header: Foundation Name & Slogan (Reveals smoothly right after Bogura map & light rays) */}
        <div className="max-w-3xl mx-auto mb-3 sm:mb-4">
          <div className="hero-reveal-fade hero-delay-900 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 text-xs sm:text-sm font-semibold mb-2 shadow-[0_0_15px_rgba(16,185,129,0.2)] backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <span>{isEn ? 'Humanity • Da\'wah • Education' : 'মানবসেবা • দাওয়াহ • শিক্ষা'}</span>
          </div>

          <h1 className="font-serif-bn font-extrabold text-3xl sm:text-5xl md:text-6xl text-white tracking-tight leading-[1.2] drop-shadow-md">
            <span className="hero-reveal-left hero-delay-1050 block">
              {isEn ? FOUNDATION_INFO.englishName : FOUNDATION_INFO.name}
            </span>
            {/* Slogan font size made slightly smaller as requested */}
            <span className="hero-reveal-up hero-delay-1200 block text-amber-300 font-solaiman text-xs sm:text-base md:text-xl font-medium tracking-wide drop-shadow-sm mt-1.5 sm:mt-2 opacity-95">
              {t.common.slogan}
            </span>
          </h1>
        </div>

        {/* 2. Exact Section Sequence Buttons: "প্রতিষ্ঠার প্রেক্ষাপট" -> "আমাদের সম্পর্কে জানুন" -> "চেয়ারম্যান পরিচিতি" */}
        <div className="hero-reveal-zoom hero-delay-1350 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 mb-8 sm:mb-11 px-1 sm:px-2 font-bornomala w-full max-w-full">
          
          {/* Button 1: "প্রতিষ্ঠার প্রেক্ষাপট" */}
          <button
            type="button"
            onClick={() => {
              if (onOpenEstablishmentContext) {
                onOpenEstablishmentContext();
              } else {
                setIsContextModalOpen(true);
              }
            }}
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#2563eb] via-[#1d4ed8] to-[#0284c7] hover:brightness-110 active:scale-95 text-white font-bold text-[11px] sm:text-sm shadow-[0_0_18px_rgba(37,99,235,0.45)] border border-blue-300/40 transition-all cursor-pointer whitespace-nowrap group shrink-0"
          >
            <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white group-hover:rotate-6 transition-transform shrink-0" />
            <span className="tracking-wide">
              {isEn ? 'Background of Establishment' : 'প্রতিষ্ঠার প্রেক্ষাপট'}
            </span>
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-100 shrink-0" />
          </button>

          {/* Button 2: "আমাদের সম্পর্কে জানুন" */}
          <button
            type="button"
            onClick={onNavigateToAbout}
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#10b981] via-[#059669] to-[#047857] hover:brightness-110 active:scale-95 text-white font-bold text-[11px] sm:text-sm shadow-[0_0_18px_rgba(16,185,129,0.45)] border border-emerald-300/50 transition-all cursor-pointer whitespace-nowrap group shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-100 group-hover:scale-110 transition-transform shrink-0" />
            <span className="tracking-wide">
              {isEn ? 'Learn About Us' : 'আমাদের সম্পর্কে জানুন'}
            </span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-100 group-hover:translate-x-1 transition-transform shrink-0" />
          </button>

          {/* Button 3: "প্রতিষ্ঠাতা ও চেয়ারম্যান" Full Page */}
          {onNavigateToFounder && (
            <button
              type="button"
              onClick={onNavigateToFounder}
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white hover:bg-emerald-50 active:scale-95 text-slate-900 font-bold text-[11px] sm:text-sm shadow-[0_0_18px_rgba(255,255,255,0.3)] border border-emerald-200 transition-all cursor-pointer whitespace-nowrap group shrink-0"
            >
              <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-700 group-hover:scale-110 transition-transform shrink-0" />
              <span className="tracking-wide">
                {isEn ? 'Founder & Chairman' : 'প্রতিষ্ঠাতা ও চেয়ারম্যান'}
              </span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-700 group-hover:translate-x-1 transition-transform shrink-0" />
            </button>
          )}

        </div>

        {/* 3. আমাদের সেবামূলক কার্যক্রম — ১০ মিনিট স্কুলের হুবহু আদলে মসৃণ গোল আকৃতির ২ লাইনে ৬টি কার্ড */}
        <div id="projects" className="w-full pt-1">
          {/* Section Sub-heading */}
          <div className="hero-reveal-down hero-delay-1500 text-center mb-5 sm:mb-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>{t.projects.badge}</span>
            </div>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-bold font-serif-bn text-white tracking-tight">
              {t.projects.title}
            </h2>
            <p className="text-slate-300 font-solaiman text-[11px] sm:text-sm mt-1 max-w-xl mx-auto">
              {t.projects.subtitle}
            </p>
          </div>

          {/* 10 Minute School Inspired Dark Sleek Card Grid: 2 Rows x 3 Cards per Row */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-5 md:gap-6 justify-items-center max-w-4xl mx-auto w-full">
            {sixCoreCards.map((card, idx) => {
              const config = CARD_CONFIGS[idx] || CARD_CONFIGS[0];
              const Icon = config.icon;
              const patterns: RevealDirection[] = ['left', 'right', 'zoom', 'down', 'up'];
              const delays: RevealDelay[] = [0, 80, 150];
              const direction: RevealDirection = patterns[idx % patterns.length];
              const delay: RevealDelay = delays[idx % delays.length];

              return (
                <ScrollReveal
                  key={idx}
                  direction={direction}
                  delay={delay}
                  className="w-full flex justify-center"
                >
                  <div
                    onClick={() => setSelectedCardIndex(idx)}
                    className={`w-full max-w-[230px] bg-[#0f131d]/95 backdrop-blur-md border-2 ${config.cardBorderClass} rounded-[20px] sm:rounded-[26px] p-1.5 sm:p-2.5 shadow-lg transition-all duration-300 cursor-pointer flex flex-col items-center hover:-translate-y-2 ${config.cardHoverShadow} active:scale-95 group`}
                  >
                    {/* Inner Colorful Rounded Squircle Box */}
                    <div className={`w-full rounded-xl sm:rounded-[18px] py-2.5 sm:py-4 px-1.5 sm:px-2 min-h-[68px] sm:min-h-[100px] flex flex-col justify-center items-center bg-gradient-to-br ${config.gradientClass} shadow-inner group-hover:scale-[1.02] transition-transform`}>
                      <span className="text-white font-extrabold text-[10px] sm:text-xs mb-0.5 text-center drop-shadow-md leading-tight px-0.5 font-serif-bn line-clamp-1">
                        {card.badge}
                      </span>
                      <Icon className="w-5 h-5 sm:w-7 sm:h-7 text-white drop-shadow-md mt-0.5" />
                    </div>

                    {/* Card Title Underneath */}
                    <div className="py-1.5 sm:py-2.5 px-0.5 w-full flex flex-col items-center justify-center text-center">
                      <h3 className="font-bold text-[11px] sm:text-[15px] text-white leading-tight font-serif-bn">
                        {card.title}
                      </h3>
                      {'subtitle' in card && card.subtitle && (
                        <span className="hidden sm:block text-[11px] sm:text-xs text-amber-300/90 font-medium tracking-tight mt-1 leading-snug line-clamp-2 font-solaiman">
                          {card.subtitle}
                        </span>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* 7th Project: শরী‘আহ ভিত্তিক যাকাত তহবিল */}
          {zakatCard && (
            <div className="mt-5 sm:mt-7 flex justify-center">
              <button
                type="button"
                onClick={() => setSelectedCardIndex(6)}
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-[#fbbf24] via-[#f59e0b] to-[#b45309] hover:brightness-110 text-white font-bold text-xs sm:text-sm shadow-[0_8px_24px_rgba(245,158,11,0.35)] border border-amber-300/50 active:scale-95 transition-all cursor-pointer font-serif-bn whitespace-nowrap group"
              >
                <Coins className="w-4 h-4 text-amber-100 shrink-0 group-hover:rotate-12 transition-transform" />
                <span>{isEn ? 'Shariah Compliant Zakat Fund' : 'শরী‘আহ ভিত্তিক যাকাত তহবিল'}</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-100 shrink-0 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}

          {/* 4. Directly Underneath the 7 Activity Cards: Glowing Action Buttons */}
          <div className="w-full max-w-4xl mx-auto mt-6 sm:mt-8 pb-2 flex flex-wrap items-center justify-center gap-2 sm:gap-3.5 font-solaiman">
            
            {/* 1. "স্বেচ্ছাসেবক হিসেবে যোগ দিন" (Deep Emerald Green) */}
            <button
              type="button"
              onClick={onOpenVolunteer}
              className="inline-flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-[#087443] to-[#045332] hover:brightness-110 text-white rounded-full px-3.5 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-sm font-semibold shadow-[0_0_16px_rgba(8,116,67,0.4)] border border-emerald-400/40 active:scale-95 transition-all cursor-pointer whitespace-nowrap shrink-0 group"
            >
              <UserPlus className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-emerald-200 group-hover:scale-110 transition-transform" />
              <span>{isEn ? 'Join as Volunteer' : 'স্বেচ্ছাসেবক হিসেবে যোগ দিন'}</span>
            </button>

            {/* 2. "আপনার গ্রামের অসহায় মানুষের তথ্য দিন" (Royal Navy Blue) */}
            <button
              type="button"
              onClick={onOpenNeedyInfo}
              className="inline-flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-[#1e3a8a] to-[#1d4ed8] hover:brightness-110 text-white rounded-full px-3.5 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-sm font-semibold shadow-[0_0_16px_rgba(37,99,235,0.4)] border border-blue-300/40 active:scale-95 transition-all cursor-pointer whitespace-nowrap shrink-0 group"
            >
              <span className="relative inline-flex items-center justify-center w-5 h-5 shrink-0" aria-hidden="true">
                <span className="absolute inset-0 rounded-full bg-amber-300/40 animate-ping" />
                <span className="absolute -inset-0.5 rounded-full bg-amber-400/25 blur-xs animate-pulse" />
                <HandHeart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300 animate-icon-twinkle relative z-10" />
              </span>
              <span>{isEn ? 'Share Needy Info' : 'আপনার গ্রামের অসহায় মানুষের তথ্য দিন'}</span>
            </button>

            {/* 3. "সরাসরি যোগাযোগ করুন" (Clean White Background) */}
            <button
              type="button"
              onClick={onOpenContactModal}
              className="inline-flex items-center gap-1.5 sm:gap-2 bg-white hover:bg-emerald-50 text-slate-900 rounded-full px-3.5 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-sm font-semibold shadow-[0_0_16px_rgba(255,255,255,0.28)] border border-emerald-200 active:scale-95 transition-all cursor-pointer whitespace-nowrap shrink-0 group"
            >
              <PhoneCall className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-emerald-700 group-hover:rotate-12 transition-transform" />
              <span>{isEn ? 'Direct Contact' : 'সরাসরি যোগাযোগ করুন'}</span>
            </button>

          </div>

        </div>

      </div>

      {/* "প্রতিষ্ঠার প্রেক্ষাপট" Popup Modal */}
      <EstablishmentContextModal
        isOpen={isContextModalOpen}
        onClose={() => setIsContextModalOpen(false)}
        onOpenDonation={() => {
          setIsContextModalOpen(false);
          if (onOpenDonation) onOpenDonation('general-sadaqah');
        }}
      />

      {/* 4. ১০ মিনিট স্কুল স্টাইল ইন্টারেক্টিভ পপআপ (নামের দিকে ২ লাইন + ডানপাশে ৩ লাইন) */}
      {selectedCard && activeConfig && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200" 
          onClick={() => setSelectedCardIndex(null)}
          role="dialog"
          aria-modal="true"
        >
          <div 
            className="bg-[#0f1422] rounded-3xl max-w-2xl w-full relative border border-slate-700/80 shadow-[0_20px_60px_rgba(0,0,0,0.6)] overflow-hidden my-auto text-slate-100 animate-in zoom-in-95 duration-200 max-h-[92vh] flex flex-col" 
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Banner with Image (full uncropped view for all core service activities) */}
            {activeConfig.bannerImage ? (
              <div className="relative w-full bg-[#090d16] overflow-hidden shrink-0 flex items-center justify-center border-b border-slate-800/80">
                <img 
                  src={activeConfig.bannerImage} 
                  alt={selectedCard.title} 
                  className="w-full h-auto max-h-[48vh] sm:max-h-[58vh] object-contain mx-auto block"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = 'https://res.cloudinary.com/dlklqihg6/image/upload/v1792153191/wi0sp7ihynsemd1lmooq.jpg';
                  }}
                />
                <button 
                  onClick={() => setSelectedCardIndex(null)} 
                  className="absolute top-3 right-3 text-slate-200 hover:text-white cursor-pointer z-20 p-2 rounded-full bg-black/65 hover:bg-black/90 backdrop-blur-md border border-white/25 transition-all active:scale-95 shadow-md"
                  aria-label={t.projects.modalClose}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="p-4 sm:p-5 flex items-center justify-between border-b border-slate-800 shrink-0">
                <span className="px-3 py-1 rounded-full text-xs font-bold text-white bg-emerald-950/80 border border-emerald-500/30">
                  {selectedCard.badge}
                </span>
                <button 
                  onClick={() => setSelectedCardIndex(null)} 
                  className="text-slate-400 hover:text-white cursor-pointer p-1.5 rounded-full bg-slate-800/80 hover:bg-slate-700 transition-colors"
                  aria-label={t.projects.modalClose}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Modal Body: 10 Minute School Split (নামের দিকে ২ লাইন + ডানপাশে ৩ লাইন) */}
            <div className="p-5 sm:p-7 flex-1 overflow-y-auto space-y-6">
              
              <div className="space-y-3 text-left">
                {/* Line 1: Badge / Category */}
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-white/10 text-cyan-300 border border-white/10 font-solaiman uppercase tracking-wider">
                  {selectedCard.badge}
                </span>

                {/* Line 2: Prominent Project Title */}
                <h3 className={`text-2xl sm:text-3xl font-bold font-serif-bn leading-tight ${activeConfig.accentText}`}>
                  {selectedCard.title}
                </h3>

                {'subtitle' in selectedCard && selectedCard.subtitle && (
                  <p className="text-xs sm:text-sm text-amber-300/90 font-medium font-solaiman">
                    {selectedCard.subtitle}
                  </p>
                )}

                {/* Summary Description */}
                <p className="text-slate-200 text-sm sm:text-[15px] leading-relaxed font-solaiman pt-1">
                  {selectedCard.description}
                </p>

                {/* Trust Badge */}
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/25 text-emerald-300 text-xs font-solaiman pt-2.5">
                  <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-400" />
                  <span>{t.projects.modalTrustBadge}</span>
                </div>
              </div>

              {/* Bottom Matching Action & Update Blocks Across All 7 Activity Popups */}
              <ModalEngagementBlocks
                sourceLabel={`কার্যক্রম: ${selectedCard.title}`}
                onDonate={handleDonateFromModal}
                onVolunteer={() => {
                  setSelectedCardIndex(null);
                  if (onOpenVolunteer) {
                    setTimeout(() => onOpenVolunteer(), 60);
                  }
                }}
              />

            </div>

            {/* Modal Footer with Actions */}
            <div className="p-4 sm:p-6 bg-[#0a0d17] border-t border-slate-800 flex items-center gap-3 shrink-0">
              <button 
                type="button"
                onClick={() => setSelectedCardIndex(null)} 
                className="py-2.5 sm:py-3 px-4 sm:px-6 rounded-full border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white font-medium transition-colors cursor-pointer text-xs sm:text-sm font-solaiman"
              >
                {t.projects.modalClose}
              </button>

              <button 
                type="button"
                onClick={handleDonateFromModal}
                className="flex-1 py-2.5 sm:py-3 px-4 sm:px-6 rounded-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 hover:from-emerald-500 hover:to-teal-400 active:scale-98 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-950/50 transition-all cursor-pointer flex items-center justify-center gap-2 font-solaiman"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>{t.projects.modalDonate}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
