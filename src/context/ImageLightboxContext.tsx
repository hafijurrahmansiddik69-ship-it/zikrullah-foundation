import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from 'react';
import {
  X,
  Download,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Check,
  Loader2,
} from 'lucide-react';
import { useLanguage } from './LanguageContext';

export interface LightboxImageItem {
  src: string;
  alt?: string;
  title?: string;
  caption?: string;
  filename?: string;
}

interface ImageLightboxContextType {
  openImage: (item: LightboxImageItem) => void;
  openGallery: (items: LightboxImageItem[], initialIndex?: number) => void;
  closeLightbox: () => void;
}

const ImageLightboxContext = createContext<ImageLightboxContextType | undefined>(undefined);

function buildSafeFilename(src: string, hint?: string): string {
  let ext = 'jpg';
  try {
    const urlObj = new URL(src, window.location.origin);
    const extMatch = urlObj.pathname.match(/\.(jpe?g|png|webp|gif|avif|svg)$/i);
    if (extMatch) {
      ext = extMatch[1].toLowerCase() === 'jpeg' ? 'jpg' : extMatch[1].toLowerCase();
    }
  } catch {
    // default to jpg
  }

  const rawHint = (hint || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);

  if (rawHint) {
    return `zikrullah-${rawHint}.${ext}`;
  }

  try {
    const urlObj = new URL(src, window.location.origin);
    const segment = urlObj.pathname.split('/').filter(Boolean).pop() || '';
    const base = segment
      .replace(/\.[^.]+$/, '')
      .replace(/[^a-zA-Z0-9_-]+/g, '')
      .slice(0, 32);
    if (base) {
      return `zikrullah-foundation-${base}.${ext}`;
    }
  } catch {
    // ignore
  }

  return `zikrullah-foundation-photo.${ext}`;
}

function getCloudinaryAttachmentUrl(src: string): string | null {
  try {
    const urlObj = new URL(src);
    if (
      urlObj.hostname.includes('res.cloudinary.com') &&
      urlObj.pathname.includes('/image/upload/') &&
      !urlObj.pathname.includes('/fl_attachment')
    ) {
      urlObj.pathname = urlObj.pathname.replace(
        '/image/upload/',
        '/image/upload/fl_attachment/'
      );
      return urlObj.toString();
    }
  } catch {
    // ignore
  }
  return null;
}

function triggerAnchorDownload(href: string, filename: string, openInNewTab = false): void {
  const link = document.createElement('a');
  link.href = href;
  link.download = filename;
  if (openInNewTab) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function downloadImageFile(src: string, hint?: string): Promise<boolean> {
  if (!src || typeof document === 'undefined') return false;
  const filename = buildSafeFilename(src, hint);

  try {
    const response = await fetch(src, { mode: 'cors', credentials: 'omit' });
    if (response.ok) {
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      triggerAnchorDownload(blobUrl, filename);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 3000);
      return true;
    }
  } catch {
    // Fall through to Cloudinary attachment / direct anchor fallback
  }

  const cloudinaryUrl = getCloudinaryAttachmentUrl(src);
  if (cloudinaryUrl) {
    triggerAnchorDownload(cloudinaryUrl, filename);
    return true;
  }

  triggerAnchorDownload(src, filename, true);
  return true;
}

export const ImageLightboxProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isEn } = useLanguage();
  const [items, setItems] = useState<LightboxImageItem[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [downloadState, setDownloadState] = useState<'idle' | 'loading' | 'done'>('idle');
  const touchStartXRef = useRef<number | null>(null);
  const downloadTimerRef = useRef<number | null>(null);
  const lastExplicitOpenAtRef = useRef<number>(0);

  const isOpen = activeIndex !== null && items.length > 0 && Boolean(items[activeIndex]);
  const isOpenRef = useRef(isOpen);
  isOpenRef.current = isOpen;
  const currentItem = isOpen && activeIndex !== null ? items[activeIndex] : null;

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    setItems([]);
    setIsZoomed(false);
    setDownloadState('idle');
  }, []);

  const openImage = useCallback((item: LightboxImageItem) => {
    if (!item.src) return;
    lastExplicitOpenAtRef.current = performance.now();
    setItems([item]);
    setActiveIndex(0);
    setIsZoomed(false);
    setDownloadState('idle');
  }, []);

  const openGallery = useCallback((galleryItems: LightboxImageItem[], initialIndex = 0) => {
    const valid = galleryItems.filter((it) => Boolean(it && it.src));
    if (valid.length === 0) return;
    lastExplicitOpenAtRef.current = performance.now();
    const safeIdx = Math.max(0, Math.min(initialIndex, valid.length - 1));
    setItems(valid);
    setActiveIndex(safeIdx);
    setIsZoomed(false);
    setDownloadState('idle');
  }, []);

  const goPrev = useCallback(() => {
    if (items.length <= 1) return;
    setActiveIndex((prev) => (prev !== null ? (prev - 1 + items.length) % items.length : 0));
    setIsZoomed(false);
    setDownloadState('idle');
  }, [items.length]);

  const goNext = useCallback(() => {
    if (items.length <= 1) return;
    setActiveIndex((prev) => (prev !== null ? (prev + 1) % items.length : 0));
    setIsZoomed(false);
    setDownloadState('idle');
  }, [items.length]);

  const handleDownload = useCallback(async () => {
    if (!currentItem || downloadState === 'loading') return;
    setDownloadState('loading');
    await downloadImageFile(
      currentItem.src,
      currentItem.filename || currentItem.title || currentItem.alt
    );
    setDownloadState('done');
    if (downloadTimerRef.current) {
      window.clearTimeout(downloadTimerRef.current);
    }
    downloadTimerRef.current = window.setTimeout(() => {
      setDownloadState('idle');
    }, 2400);
  }, [currentItem, downloadState]);

  useEffect(() => {
    return () => {
      if (downloadTimerRef.current) {
        window.clearTimeout(downloadTimerRef.current);
      }
    };
  }, []);

  // Lock body scroll safely while lightbox is open and capture Escape/Arrow keys before underlying modals
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeLightbox();
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        e.preventDefault();
        e.stopImmediatePropagation();
        goPrev();
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        e.preventDefault();
        e.stopImmediatePropagation();
        goNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [isOpen, items.length, closeLightbox, goPrev, goNext]);

  // Global fallback so any standalone content photo across the site opens cleanly on click
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (isOpenRef.current || performance.now() - lastExplicitOpenAtRef.current < 150) return;
      const target = e.target;
      if (!(target instanceof HTMLImageElement)) return;
      if (target.closest('[data-no-lightbox="true"], .zf-lightbox-root, header, footer, button, a')) {
        return;
      }
      const src = target.currentSrc || target.getAttribute('src') || '';
      if (!src || src.includes('i.ytimg.com') || src.endsWith('/logo.jpg') || src.endsWith('/logo.svg')) {
        return;
      }
      const rect = target.getBoundingClientRect();
      if (rect.width < 52 || rect.height < 52) return;
      if (target.complete && target.naturalWidth === 0) return;

      e.stopPropagation();
      const alt = (target.getAttribute('alt') || '').trim();
      openImage({
        src,
        alt,
        caption: alt || undefined,
      });
    };

    document.addEventListener('click', handleGlobalClick);
    return () => {
      document.removeEventListener('click', handleGlobalClick);
    };
  }, [openImage]);

  return (
    <ImageLightboxContext.Provider value={{ openImage, openGallery, closeLightbox }}>
      {children}

      {isOpen && currentItem && activeIndex !== null && (
        <div
          className="zf-lightbox-root fixed inset-0 z-[120] bg-black/92 backdrop-blur-sm flex flex-col justify-between p-3 sm:p-5 animate-in fade-in duration-150 select-none print:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={isEn ? 'Full image preview' : 'সম্পূর্ণ ছবির প্রিভিউ'}
          onClick={closeLightbox}
          onTouchStart={(e) => {
            if (e.touches.length === 1 && !isZoomed) {
              touchStartXRef.current = e.touches[0].clientX;
            }
          }}
          onTouchEnd={(e) => {
            if (touchStartXRef.current === null || isZoomed || items.length <= 1) {
              touchStartXRef.current = null;
              return;
            }
            const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
            touchStartXRef.current = null;
            if (deltaX > 55) goPrev();
            else if (deltaX < -55) goNext();
          }}
        >
          {/* Top Action Bar */}
          <div
            className="w-full max-w-6xl mx-auto flex items-center justify-between gap-2 z-20 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-[60px] flex items-center">
              {items.length > 1 && (
                <span className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 text-white/90 text-xs font-mono font-semibold">
                  {activeIndex + 1} / {items.length}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownload}
                disabled={downloadState === 'loading'}
                className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl bg-[#064E3B] hover:bg-[#047857] active:scale-95 text-white text-xs sm:text-sm font-bold border border-emerald-400/40 shadow-lg transition-all cursor-pointer whitespace-nowrap disabled:opacity-75"
                aria-label={isEn ? 'Download photo' : 'ছবি ডাউনলোড করুন'}
              >
                {downloadState === 'loading' ? (
                  <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                ) : downloadState === 'done' ? (
                  <Check className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
                ) : (
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {downloadState === 'loading'
                    ? isEn
                      ? 'Downloading...'
                      : 'ডাউনলোড হচ্ছে...'
                    : downloadState === 'done'
                      ? isEn
                        ? 'Downloaded'
                        : 'ডাউনলোড হয়েছে'
                      : isEn
                        ? 'Download'
                        : 'ডাউনলোড করুন'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setIsZoomed((z) => !z)}
                className="p-2 rounded-xl bg-white/12 hover:bg-white/22 text-white border border-white/15 transition-colors cursor-pointer"
                aria-label={
                  isZoomed
                    ? isEn
                      ? 'Zoom out'
                      : 'ছোট করুন'
                    : isEn
                      ? 'Zoom in'
                      : 'বড় করে দেখুন'
                }
                title={
                  isZoomed
                    ? isEn
                      ? 'Zoom out'
                      : 'ছোট করুন'
                    : isEn
                      ? 'Zoom in'
                      : 'বড় করে দেখুন'
                }
              >
                {isZoomed ? (
                  <ZoomOut className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                ) : (
                  <ZoomIn className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={closeLightbox}
                className="p-2 rounded-xl bg-white/12 hover:bg-white/25 text-white border border-white/15 transition-colors cursor-pointer"
                aria-label={isEn ? 'Close preview' : 'বন্ধ করুন'}
                title={isEn ? 'Close' : 'বন্ধ করুন'}
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Center Image Area */}
          <div className="relative flex-1 min-h-0 w-full flex items-center justify-center my-2 sm:my-3">
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  className="absolute left-0 sm:left-3 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-black/55 hover:bg-black/80 border border-white/20 text-white cursor-pointer z-20 transition-colors"
                  aria-label={isEn ? 'Previous photo' : 'আগের ছবি'}
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  className="absolute right-0 sm:right-3 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-black/55 hover:bg-black/80 border border-white/20 text-white cursor-pointer z-20 transition-colors"
                  aria-label={isEn ? 'Next photo' : 'পরের ছবি'}
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                </button>
              </>
            )}

            <div
              className={`max-h-full max-w-full flex items-center justify-center ${
                isZoomed ? 'overflow-auto w-full h-full' : ''
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={currentItem.src}
                alt={currentItem.alt || currentItem.title || 'Photo preview'}
                referrerPolicy="no-referrer"
                onClick={() => setIsZoomed((z) => !z)}
                className={
                  isZoomed
                    ? 'max-w-none w-auto max-h-[140vh] sm:max-h-[160vh] object-contain rounded-xl shadow-2xl border border-white/15 cursor-zoom-out transition-transform duration-200 m-auto'
                    : 'max-h-[76vh] sm:max-h-[80vh] max-w-[92vw] w-auto object-contain rounded-xl shadow-2xl border border-white/15 cursor-zoom-in transition-transform duration-200 bg-black/30'
                }
              />
            </div>
          </div>

          {/* Bottom Caption Bar */}
          <div
            className="w-full max-w-3xl mx-auto text-center px-2 min-h-[24px] z-20 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            {currentItem.title && (
              <h4 className="font-serif-bn font-bold text-sm sm:text-base text-amber-300 leading-snug">
                {currentItem.title}
              </h4>
            )}
            {currentItem.caption && currentItem.caption !== currentItem.title && (
              <p className="text-xs sm:text-sm text-white/90 mt-0.5 leading-relaxed line-clamp-2">
                {currentItem.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </ImageLightboxContext.Provider>
  );
};

export const useImageLightbox = (): ImageLightboxContextType => {
  const ctx = useContext(ImageLightboxContext);
  if (!ctx) {
    throw new Error('useImageLightbox must be used within an ImageLightboxProvider');
  }
  return ctx;
};
