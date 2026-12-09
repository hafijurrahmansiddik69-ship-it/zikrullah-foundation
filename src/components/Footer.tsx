import React from 'react';
import { Heart, MapPin, Mail, Phone, Users, HandHeart, PhoneCall } from 'lucide-react';
import { FOUNDATION_INFO, heroImg } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';
import { ScrollReveal } from './ScrollReveal';

interface FooterProps {
  onOpenDonation: () => void;
  onOpenZakat?: () => void;
  onOpenVolunteer: () => void;
  onOpenNeedyInfo?: () => void;
  onOpenContactModal?: () => void;
  onOpenGallery?: () => void;
  onNavigateToAbout?: () => void;
  onNavigateToFounder?: () => void;
  onNavigateToPolicy?: (policy: 'terms' | 'privacy' | 'refund') => void;
  onNavigateHome?: (hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenDonation,
  onOpenVolunteer,
  onOpenNeedyInfo,
  onOpenContactModal,
  onOpenGallery,
  onNavigateToAbout,
  onNavigateToFounder,
  onNavigateToPolicy,
  onNavigateHome
}) => {
  const { t, isEn } = useLanguage();

  return (
    <footer
      id="footer"
      className="relative overflow-hidden text-emerald-100/90 pt-12 sm:pt-16 pb-20 sm:pb-10 border-t border-emerald-950 bg-gradient-to-br from-[#022a1d] via-[#043927] to-[#012217]"
    >
      {/* Background Artwork: Full Uncropped Image Anchored Bottom-Right + 90% Page-Matched Emerald Frosted Blur */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-end justify-end overflow-hidden">
        <img
          src="https://res.cloudinary.com/dlklqihg6/image/upload/v1795071755/vl2d3bdnntcrzykzz27z.png"
          alt={isEn ? 'Zikrullah Foundation Background' : 'জিকরুল্লাহ ফাউন্ডেশন ব্যাকগ্রাউন্ড'}
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FOUNDATION_INFO.homeBackgroundUrl || heroImg;
          }}
          className="block max-w-full max-h-full w-auto h-auto object-contain object-right-bottom select-none blur-[2px]"
          style={{
            WebkitMaskImage:
              'radial-gradient(135% 135% at 100% 100%, #000 72%, rgba(0, 0, 0, 0.5) 88%, transparent 100%)',
            maskImage:
              'radial-gradient(135% 135% at 100% 100%, #000 72%, rgba(0, 0, 0, 0.5) 88%, transparent 100%)',
          }}
        />
        {/* 90% Deep Page-Matched Emerald Blur Veil so the underlying artwork shows softly & seamlessly */}
        <div className="absolute inset-0 backdrop-blur-[4px] bg-gradient-to-br from-[#022a1d]/92 via-[#043927]/88 to-[#012418]/91" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)]">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-emerald-400/25">
          
          {/* Brand Col (5 cols): 1. বাম থেকে */}
          <ScrollReveal direction="left" className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-emerald-500/30 p-1 flex items-center justify-center shadow-inner overflow-hidden">
                <img
                  src={FOUNDATION_INFO.logoUrl}
                  alt={isEn ? FOUNDATION_INFO.englishName : FOUNDATION_INFO.name}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/logo.jpg';
                  }}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-serif-bn font-bold text-2xl text-white tracking-tight leading-tight">
                  {isEn ? FOUNDATION_INFO.englishName : FOUNDATION_INFO.name}
                </h3>
                <span className="font-armwrestler text-base sm:text-lg font-bold text-emerald-300 uppercase tracking-wider block mt-1.5">
                  {FOUNDATION_INFO.englishName}
                </span>
              </div>
            </div>

            <p className="text-sm text-emerald-200/80 leading-relaxed max-w-sm">
              {t.footer.desc}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                onClick={onOpenDonation}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#087443] hover:bg-[#045332] text-white text-xs font-bold shadow-md transition-colors cursor-pointer"
              >
                <Heart className="w-3.5 h-3.5 fill-white" />
                <span>{t.common.donateNow}</span>
              </button>

              <div className="flex items-center gap-2">
                <a
                  href="https://www.facebook.com/share/1A41uDodnE/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/85 text-white hover:bg-white hover:text-[#043927] active:scale-95 transition-all"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                    aria-hidden="true"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>

                <a
                  href="https://youtube.com/@zikrullahfoundation?si=nr4wlsRQLGqhFlad"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/85 text-white hover:bg-white hover:text-[#043927] active:scale-95 transition-all"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                    aria-hidden="true"
                  >
                    <rect x="2" y="5" width="20" height="14" rx="4" />
                    <polygon points="10 9 15 12 10 15 10 9" />
                  </svg>
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Quick Links (2 cols): 2. ডান দিক থেকে */}
          <ScrollReveal direction="right" delay={80} className="lg:col-span-2 space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase font-sans mb-3 border-b border-emerald-400/25 pb-2">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button
                  onClick={() => {
                    if (onNavigateHome) onNavigateHome();
                  }}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    if (onNavigateToAbout) onNavigateToAbout();
                  }}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t.nav.about}
                </button>
              </li>
              {onNavigateToFounder && (
                <li>
                  <button
                    onClick={onNavigateToFounder}
                    className="hover:text-amber-300 text-amber-200/90 transition-colors cursor-pointer text-left font-medium"
                  >
                    {t.nav.founder}
                  </button>
                </li>
              )}
              <li>
                <a
                  href="#projects"
                  onClick={() => {
                    if (onNavigateHome) onNavigateHome('#projects');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {t.nav.projects}
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={() => {
                    if (onNavigateHome) onNavigateHome('#services');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {t.nav.services}
                </a>
              </li>
            </ul>
          </ScrollReveal>

          {/* Special Programs (2 cols): 3. zoom */}
          <ScrollReveal direction="zoom" delay={150} className="lg:col-span-2 space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase font-sans mb-3 border-b border-emerald-400/25 pb-2">
              {t.services.badge}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button
                  onClick={onOpenVolunteer}
                  className="hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer text-left"
                >
                  <Users className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{isEn ? 'Join as Volunteer' : 'স্বেচ্ছাসেবক হিসেবে যোগ দিন'}</span>
                </button>
              </li>
              {onOpenNeedyInfo && (
                <li>
                  <button
                    type="button"
                    onClick={onOpenNeedyInfo}
                    className="hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer text-left"
                  >
                    <HandHeart className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{isEn ? 'Share Needy Info' : 'আপনার গ্রামের অসহায় মানুষের তথ্য দিন'}</span>
                  </button>
                </li>
              )}
              {onOpenContactModal && (
                <li>
                  <button
                    type="button"
                    onClick={onOpenContactModal}
                    className="hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer text-left"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                    <span>{isEn ? 'Direct Contact' : 'সরাসরি যোগাযোগ করুন'}</span>
                  </button>
                </li>
              )}
              <li>
                <a
                  href="#ongoing-activities"
                  onClick={() => {
                    if (onNavigateHome) onNavigateHome('#ongoing-activities');
                  }}
                  className="hover:text-white transition-colors block"
                >
                  {isEn ? 'Ongoing Activities' : 'চলমান কার্যক্রম'}
                </a>
              </li>
              <li>
                <a
                  href="#thoughts"
                  onClick={() => {
                    if (onNavigateHome) onNavigateHome('#thoughts');
                  }}
                  className="hover:text-white transition-colors block"
                >
                  {isEn ? 'Thoughts & Notes' : 'ভাবনা ও কর্মকথা'}
                </a>
              </li>
              {onOpenGallery && (
                <li>
                  <button
                    type="button"
                    onClick={onOpenGallery}
                    className="hover:text-white transition-colors cursor-pointer text-left block"
                  >
                    {isEn ? 'Photos & Videos' : 'ছবি ও ভিডিও দেখুন'}
                  </button>
                </li>
              )}
              <li>
                <button
                  type="button"
                  onClick={onOpenDonation}
                  className="hover:text-white transition-colors cursor-pointer text-left block"
                >
                  {t.common.donateNow}
                </button>
              </li>
            </ul>
          </ScrollReveal>

          {/* Contact & Banking (3 cols): 4. উপর থেকে */}
          <ScrollReveal direction="down" delay={250} className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase font-sans mb-3 border-b border-emerald-400/25 pb-2">
              {t.footer.contactInfo}
            </h4>
            
            <div className="space-y-3 text-xs sm:text-[13px]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span 
                  className="font-semibold text-white leading-relaxed tracking-wide drop-shadow-sm"
                  style={{ color: '#FFFFFF' }}
                >
                  {t.common.address}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a 
                  href={`mailto:${FOUNDATION_INFO.email}`} 
                  className="font-sans font-semibold text-white hover:text-emerald-300 transition-colors tracking-wide drop-shadow-sm"
                  style={{ color: '#FFFFFF' }}
                >
                  {FOUNDATION_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a 
                  href={`tel:${FOUNDATION_INFO.phone.replace(/\s+/g, '')}`} 
                  className="font-sans font-bold text-white hover:text-emerald-300 transition-colors tracking-wide drop-shadow-sm"
                  style={{ color: '#FFFFFF' }}
                >
                  {FOUNDATION_INFO.phone}
                </a>
              </div>

              <div className="pt-2 text-xs bg-[#013219]/55 backdrop-blur-[2px] p-3.5 rounded-xl border border-emerald-400/25 space-y-1.5 shadow-inner">
                <strong 
                  className="block font-serif-bn font-bold text-white text-[13px]"
                  style={{ color: '#FFFFFF' }}
                >
                  {isEn ? 'Donation Account:' : 'ব্যাংক একাউন্ট (অনুদান):'}
                </strong>
                <span 
                  className="block font-mono font-semibold text-white text-xs tracking-wider"
                  style={{ color: '#FFFFFF' }}
                >
                  Coming soon ...
                </span>
                <span 
                  className="block font-bold text-white text-xs tracking-wide"
                  style={{ color: '#FFFFFF' }}
                >
                  {isEn ? 'bKash / Nagad: 016 20 500 920' : 'বিকাশ / নগদ: 016 20 500 920'}
                </span>
              </div>
            </div>
          </ScrollReveal>

        </div>

        {/* Institutional Policy Links Row (Footer-only, Balanced for Mobile & Desktop) */}
        <div className="py-4 border-b border-emerald-400/20 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs">
          <span className="text-emerald-300/80 font-medium">
            {isEn ? 'Legal & Institutional Policies' : 'প্রাতিষ্ঠানিক নীতিমালা ও নির্দেশিকা'}
          </span>
          <nav
            aria-label={isEn ? 'Policy Links' : 'নীতিমালা লিংক'}
            className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 gap-y-1.5 text-emerald-100/90"
          >
            <a
              href="/terms"
              onClick={(e) => {
                if (onNavigateToPolicy) {
                  e.preventDefault();
                  onNavigateToPolicy('terms');
                }
              }}
              className="hover:text-amber-300 underline-offset-4 hover:underline transition-colors"
            >
              {isEn ? 'Terms & Conditions' : 'শর্তাবলি'}
            </a>
            <span className="text-emerald-500/60" aria-hidden="true">·</span>
            <a
              href="/privacy"
              onClick={(e) => {
                if (onNavigateToPolicy) {
                  e.preventDefault();
                  onNavigateToPolicy('privacy');
                }
              }}
              className="hover:text-amber-300 underline-offset-4 hover:underline transition-colors"
            >
              {isEn ? 'Privacy Policy' : 'গোপনীয়তা নীতি'}
            </a>
            <span className="text-emerald-500/60" aria-hidden="true">·</span>
            <a
              href="/refund"
              onClick={(e) => {
                if (onNavigateToPolicy) {
                  e.preventDefault();
                  onNavigateToPolicy('refund');
                }
              }}
              className="hover:text-amber-300 underline-offset-4 hover:underline transition-colors"
            >
              {isEn ? 'Refund Policy' : 'অর্থ ফেরত নীতি'}
            </a>
          </nav>
        </div>

        {/* Bottom Copyright: 5. নিচ দিক থেকে */}
        <ScrollReveal direction="up" delay={100} className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs text-emerald-400/80">
          <div>
            © {new Date().getFullYear()} {isEn ? FOUNDATION_INFO.englishName : FOUNDATION_INFO.name}. {t.footer.copyright}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-emerald-300">
            <span className="font-solaiman tracking-wide">{t.common.slogan}</span>
            <span className="hidden sm:inline">·</span>
            <span>{isEn ? 'Bogura, Bangladesh' : 'বগুড়া, বাংলাদেশ'}</span>
          </div>
        </ScrollReveal>

      </div>
    </footer>
  );
};
