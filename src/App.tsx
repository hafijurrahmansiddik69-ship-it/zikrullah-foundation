import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { OngoingActivitiesSection } from './components/OngoingActivitiesSection';
import { ThoughtsSection } from './components/ThoughtsSection';
import { Footer } from './components/Footer';
import { DonationModal } from './components/DonationModal';
import { VolunteerModal } from './components/VolunteerModal';
import { NeedyInfoModal } from './components/NeedyInfoModal';
import { DirectContactModal } from './components/DirectContactModal';
import { MediaGalleryModal } from './components/MediaGalleryModal';
import { InvitationPage } from './pages/InvitationPage';
import { EstablishmentContextModal } from './components/EstablishmentContextModal';
import { AboutPage } from './pages/AboutPage';
import { FounderProfilePage } from './pages/FounderProfilePage';
import { PolicyPage, PolicyType } from './pages/PolicyPage';
import { QuickEngagementBar } from './components/QuickEngagementBar';
import { Heart, Mic } from 'lucide-react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ImageLightboxProvider } from './context/ImageLightboxContext';

type PageRoute = 'home' | 'about' | 'founder' | 'invitation' | PolicyType;

function MainApp() {
  const { isEn } = useLanguage();
  const resolvePageFromLocation = (): PageRoute => {
    if (typeof window === 'undefined') return 'home';
    try {
      const hash = window.location.hash.toLowerCase();
      const searchParams = new URLSearchParams(window.location.search);
      const pageParam = (searchParams.get('page') || '').toLowerCase();
      const rawPath = window.location.pathname.toLowerCase();
      const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath;

      if (
        hash === '#invitation' ||
        hash === '#invitation-page' ||
        hash === '#/invitation'
      ) {
        return 'invitation';
      }
      if (hash === '#founder-profile') {
        return 'founder';
      }
      if (hash === '#about-page') {
        return 'about';
      }
      if (pageParam === 'invitation' || path === '/invitation' || path.endsWith('/invitation')) {
        return 'invitation';
      }
      if (
        pageParam === 'founder' ||
        pageParam === 'founder-profile' ||
        path === '/founder' ||
        path === '/founder-profile'
      ) {
        return 'founder';
      }
      if (
        pageParam === 'terms' ||
        path === '/terms' ||
        path.endsWith('/terms') ||
        hash === '#terms' ||
        hash === '#/terms'
      ) {
        return 'terms';
      }
      if (
        pageParam === 'privacy' ||
        path === '/privacy' ||
        path.endsWith('/privacy') ||
        hash === '#privacy' ||
        hash === '#/privacy'
      ) {
        return 'privacy';
      }
      if (
        pageParam === 'refund' ||
        path === '/refund' ||
        path.endsWith('/refund') ||
        hash === '#refund' ||
        hash === '#/refund'
      ) {
        return 'refund';
      }
      if (
        pageParam === 'about' ||
        pageParam === 'about-page' ||
        path === '/about' ||
        path === '/about-page'
      ) {
        return 'about';
      }
    } catch {
      // fallback to home
    }
    return 'home';
  };

  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    resolvePageFromLocation()
  );

  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [donationCategory, setDonationCategory] = useState<string>('general-sadaqah');
  const [donationAmount, setDonationAmount] = useState<number>(1000);

  const [isVolunteerOpen, setIsVolunteerOpen] = useState(false);
  const [isNeedyInfoOpen, setIsNeedyInfoOpen] = useState(false);
  const [isDirectContactOpen, setIsDirectContactOpen] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isContextModalOpen, setIsContextModalOpen] = useState(false);

  useEffect(() => {
    const handleRouteChange = () => {
      try {
        const nextPage = resolvePageFromLocation();
        setCurrentPage(nextPage);

        const hash = window.location.hash;
        if (
          nextPage === 'founder' ||
          nextPage === 'about' ||
          nextPage === 'invitation' ||
          nextPage === 'terms' ||
          nextPage === 'privacy' ||
          nextPage === 'refund'
        ) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (hash && hash !== '#' && hash !== '#home') {
          const cleanHash = hash.replace('#', '');
          setTimeout(() => {
            const el = document.getElementById(cleanHash);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 100);
        }
      } catch (err) {
        console.warn('Navigation route handler error:', err);
      }
    };

    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);

    // Check initial section anchor hash on home page load
    try {
      if (
        window.location.hash &&
        window.location.hash !== '#' &&
        window.location.hash !== '#about-page' &&
        window.location.hash !== '#founder-profile' &&
        window.location.hash !== '#invitation' &&
        window.location.hash !== '#invitation-page' &&
        window.location.hash !== '#terms' &&
        window.location.hash !== '#privacy' &&
        window.location.hash !== '#refund'
      ) {
        const cleanHash = window.location.hash.replace('#', '');
        setTimeout(() => {
          const el = document.getElementById(cleanHash);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 300);
      }
    } catch {
      // ignore
    }

    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  const updateUrlSafely = (targetUrl: string, fallbackHash: string) => {
    try {
      const currentFullUrl =
        window.location.pathname + window.location.search + window.location.hash;
      if (currentFullUrl !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }
    } catch {
      window.location.hash = fallbackHash;
    }
  };

  const navigateTo = (page: PageRoute, targetHash?: string) => {
    setCurrentPage(page);
    if (page === 'founder') {
      updateUrlSafely('/#founder-profile', 'founder-profile');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (page === 'about') {
      updateUrlSafely('/#about-page', 'about-page');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (page === 'invitation') {
      updateUrlSafely('/?page=invitation', 'invitation');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (page === 'terms') {
      updateUrlSafely('/terms', 'terms');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (page === 'privacy') {
      updateUrlSafely('/privacy', 'privacy');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (page === 'refund') {
      updateUrlSafely('/refund', 'refund');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      if (targetHash) {
        const cleanHash = targetHash.startsWith('#') ? targetHash : `#${targetHash}`;
        updateUrlSafely(`/${cleanHash}`, cleanHash.replace('#', ''));
        setTimeout(() => {
          const el = document.getElementById(cleanHash.replace('#', ''));
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      } else {
        updateUrlSafely('/', '');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handleOpenDonation = (category?: string, amount?: number) => {
    if (category) setDonationCategory(category);
    if (amount) setDonationAmount(amount);
    setIsDonationOpen(true);
  };

  return (
    <div className={`min-h-screen flex flex-col overflow-x-clip ${isEn ? 'font-sans' : 'font-sans-bn'} selection:bg-emerald-100 selection:text-emerald-900`}>
      
      {/* Top Header */}
      <Header
        currentPage={currentPage}
        onNavigateHome={(hash) => navigateTo('home', hash)}
        onNavigateToAbout={() => navigateTo('about')}
        onNavigateToFounder={() => navigateTo('founder')}
        onOpenDonation={() => handleOpenDonation()}
        onOpenVolunteer={() => setIsVolunteerOpen(true)}
        onOpenNeedyInfo={() => setIsNeedyInfoOpen(true)}
        onOpenContactModal={() => setIsDirectContactOpen(true)}
        onOpenGallery={() => setIsGalleryOpen(true)}
      />

      <main className="flex-1 overflow-x-clip">
        {currentPage === 'invitation' ? (
          <InvitationPage
            onBackToHome={() => navigateTo('home')}
            onNavigateToFounder={() => navigateTo('founder')}
          />
        ) : currentPage === 'founder' ? (
          <FounderProfilePage
            onBackToHome={() => navigateTo('home')}
            onOpenInvitationModal={() => navigateTo('invitation')}
            onNavigateToAbout={() => navigateTo('about')}
          />
        ) : currentPage === 'terms' || currentPage === 'privacy' || currentPage === 'refund' ? (
          <PolicyPage
            policyType={currentPage}
            onBackToHome={() => navigateTo('home')}
            onNavigateToPolicy={(policy) => navigateTo(policy)}
            onOpenContactModal={() => setIsDirectContactOpen(true)}
          />
        ) : currentPage === 'about' ? (
          <AboutPage
            onBackToHome={() => navigateTo('home')}
            onNavigateToFounder={() => navigateTo('founder')}
            onOpenVolunteer={() => setIsVolunteerOpen(true)}
            onOpenNeedyInfo={() => setIsNeedyInfoOpen(true)}
            onOpenContactModal={() => setIsDirectContactOpen(true)}
            onOpenDonation={(cat) => handleOpenDonation(cat)}
          />
        ) : (
          <>
            <Hero
              onNavigateToAbout={() => navigateTo('about')}
              onNavigateToFounder={() => navigateTo('founder')}
              onOpenEstablishmentContext={() => setIsContextModalOpen(true)}
              onOpenDonation={(cat) => handleOpenDonation(cat)}
              onOpenVolunteer={() => setIsVolunteerOpen(true)}
              onOpenNeedyInfo={() => setIsNeedyInfoOpen(true)}
              onOpenContactModal={() => setIsDirectContactOpen(true)}
            />

            <AboutSection
              onNavigateToAbout={() => navigateTo('about')}
              onNavigateToFounder={() => navigateTo('founder')}
              onOpenEstablishmentModal={() => setIsContextModalOpen(true)}
              onOpenDonation={() => handleOpenDonation('general-sadaqah')}
              onOpenVolunteer={() => setIsVolunteerOpen(true)}
              onOpenNeedyInfo={() => setIsNeedyInfoOpen(true)}
              onOpenContactModal={() => setIsDirectContactOpen(true)}
            />

            <ServicesSection
              onSelectServiceDonation={(title) => handleOpenDonation(title)}
              onOpenVolunteer={() => setIsVolunteerOpen(true)}
              onOpenNeedyInfo={() => setIsNeedyInfoOpen(true)}
              onOpenContactModal={() => setIsDirectContactOpen(true)}
            />

            {/* চলমান কার্যক্রমসমূহ (আস-সুন্নাহ ট্রাস্ট ডিজাইনের ৭টি প্রজেক্ট কার্ড) */}
            <OngoingActivitiesSection
              onOpenDonation={(cat, amt) => handleOpenDonation(cat, amt)}
              onOpenVolunteer={() => setIsVolunteerOpen(true)}
            />

            <ThoughtsSection
              onOpenDonation={() => handleOpenDonation()}
              onOpenVolunteer={() => setIsVolunteerOpen(true)}
            />

            {/* Bottom Home Pre-Footer Action Band: Easy Access to All 3 Popups */}
            <section className="pt-12 pb-20 sm:py-16 bg-[#f4f8f6] border-t border-emerald-100">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold border border-emerald-200 mb-3">
                  {isEn ? 'Get Involved With Us' : 'সহযোগিতা ও যোগাযোগ'}
                </span>
                <h2 className="font-serif-bn font-bold text-2xl sm:text-3xl text-slate-900 mb-2">
                  {isEn ? 'Connect, Volunteer or Share a Needy Case' : 'আমাদের সাথে যুক্ত হোন বা অসহায় মানুষের তথ্য দিন'}
                </h2>
                <p className="text-slate-600 text-xs sm:text-sm max-w-2xl mx-auto mb-6 font-solaiman">
                  {isEn
                    ? 'Your small step can bring hope to a family. Choose any option below to reach our team immediately.'
                    : 'আপনার একটি ছোট্ট উদ্যোগ একটি অসহায় পরিবারের মুখে হাসি ফোটাতে পারে। নিচের যেকোনো মাধ্যমে সরাসরি আমাদের সাথে যুক্ত হোন।'}
                </p>
                <QuickEngagementBar
                  onOpenVolunteer={() => setIsVolunteerOpen(true)}
                  onOpenNeedyInfo={() => setIsNeedyInfoOpen(true)}
                  onOpenContactModal={() => setIsDirectContactOpen(true)}
                />
              </div>
            </section>
          </>
        )}
      </main>

      {/* Institutional Footer */}
      <Footer
        onNavigateHome={(hash) => navigateTo('home', hash)}
        onNavigateToAbout={() => navigateTo('about')}
        onNavigateToFounder={() => navigateTo('founder')}
        onNavigateToPolicy={(policy) => navigateTo(policy)}
        onOpenDonation={() => handleOpenDonation()}
        onOpenVolunteer={() => setIsVolunteerOpen(true)}
        onOpenNeedyInfo={() => setIsNeedyInfoOpen(true)}
        onOpenContactModal={() => setIsDirectContactOpen(true)}
        onOpenGallery={() => setIsGalleryOpen(true)}
      />

      {/* Floating Quick Support / Founder Invitation Corner Trigger */}
      {currentPage !== 'invitation' && (
        <div className="floating-cta no-print fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30">
          {currentPage === 'founder' ? (
            <button
              type="button"
              onClick={() => navigateTo('invitation')}
              className="flex items-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full bg-gradient-to-r from-[#047857] via-[#059669] to-[#10b981] hover:brightness-110 active:scale-95 text-white font-bold text-xs sm:text-sm shadow-xl shadow-emerald-900/40 transition-all cursor-pointer border-2 border-white whitespace-nowrap"
              aria-label={isEn ? 'Apply for Invitation' : 'দাওয়াতের জন্য আবেদন'}
            >
              <Mic className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              <span>{isEn ? 'Apply for Invitation' : 'দাওয়াতের জন্য আবেদন'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleOpenDonation()}
              className="flex items-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full bg-[#087443] hover:bg-[#045332] active:scale-95 text-white font-bold text-xs sm:text-sm shadow-xl shadow-emerald-950/30 transition-all cursor-pointer border-2 border-white whitespace-nowrap"
              aria-label={isEn ? 'Join Khidmat' : 'খেদমতে শরীক হোন'}
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
              <span>{isEn ? 'Join Khidmat' : 'খেদমতে শরীক হোন'}</span>
            </button>
          )}
        </div>
      )}

      {/* Donation Flow Modal */}
      <DonationModal
        isOpen={isDonationOpen}
        onClose={() => setIsDonationOpen(false)}
        initialCategory={donationCategory}
        initialAmount={donationAmount}
        onNavigateToPolicy={(policy) => {
          setIsDonationOpen(false);
          navigateTo(policy);
        }}
      />

      {/* Volunteer Registration Modal */}
      <VolunteerModal
        isOpen={isVolunteerOpen}
        onClose={() => setIsVolunteerOpen(false)}
      />

      {/* Needy Info Submission Modal */}
      <NeedyInfoModal
        isOpen={isNeedyInfoOpen}
        onClose={() => setIsNeedyInfoOpen(false)}
      />

      {/* Direct Contact Modal */}
      <DirectContactModal
        isOpen={isDirectContactOpen}
        onClose={() => setIsDirectContactOpen(false)}
      />

      {/* Categorized Photo & Video Gallery Modal */}
      <MediaGalleryModal
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
      />

      {/* Establishment Context Popup Modal */}
      <EstablishmentContextModal
        isOpen={isContextModalOpen}
        onClose={() => setIsContextModalOpen(false)}
        onOpenDonation={() => {
          setIsContextModalOpen(false);
          handleOpenDonation('general-sadaqah');
        }}
      />

    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <ImageLightboxProvider>
        <MainApp />
      </ImageLightboxProvider>
    </LanguageProvider>
  );
}

export default App;
