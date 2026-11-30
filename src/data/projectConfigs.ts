import React from 'react';
import { 
  HeartPulse, 
  Heart, 
  GraduationCap, 
  Briefcase, 
  Sprout, 
  Coins 
} from 'lucide-react';

// Food & Clothing Icon: Clean line-art SVG provided by user
export const FoodClothingIcon: React.FC<{ className?: string }> = ({ className }) => {
  return React.createElement(
    'svg',
    {
      xmlns: 'http://www.w3.org/2000/svg',
      width: '28',
      height: '28',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: '1.8',
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      className: className || 'w-5 h-5 sm:w-6 sm:h-6'
    },
    React.createElement('path', { d: 'M7 3h10l2.5 3.5-2.5 1.5V12H7V8L4.5 6.5 7 3z' }),
    React.createElement('path', { d: 'M4 15.5h16' }),
    React.createElement('path', { d: 'M5.5 15.5a6.5 6.5 0 0 0 13 0' }),
    React.createElement('path', { d: 'M9.5 21h5' })
  );
};

export interface CardConfig {
  id: string;
  targetCategoryId: string;
  icon: React.ElementType;
  gradientClass: string;
  cardBorderClass: string;
  cardHoverShadow: string;
  accentText: string;
  bannerImage: string;
}

export const CARD_CONFIGS: CardConfig[] = [
  // 1. Food Relief, Winter Clothes & Shelter (Humanitarian Aid — Vivid Blue)
  {
    id: 'food',
    targetCategoryId: 'food-relief',
    icon: FoodClothingIcon,
    gradientClass: 'from-[#3b82f6] via-[#2563eb] to-[#1d4ed8]',
    cardBorderClass: 'border-blue-400/80 hover:border-blue-300',
    cardHoverShadow: 'hover:shadow-[0_12px_28px_rgba(37,99,235,0.38)]',
    accentText: 'text-blue-400',
    bannerImage: 'https://res.cloudinary.com/dlklqihg6/image/upload/v1792763626/ylatsvcdpurnpitu1hnt.jpg'
  },
  // 2. Free Healthcare & Medical Aid (Golden Yellow matching Zakat Fund)
  {
    id: 'medical',
    targetCategoryId: 'healthcare-medical-camp',
    icon: HeartPulse,
    gradientClass: 'from-[#fbbf24] via-[#f59e0b] to-[#b45309]',
    cardBorderClass: 'border-amber-400/80 hover:border-amber-300',
    cardHoverShadow: 'hover:shadow-[0_12px_28px_rgba(245,158,11,0.34)]',
    accentText: 'text-amber-400',
    bannerImage: 'https://res.cloudinary.com/dlklqihg6/image/upload/v1795427347/pgxdhulptqjdlab3oxlm.jpg'
  },
  // 3. Blood Donation
  {
    id: 'blood',
    targetCategoryId: 'healthcare-medical-camp',
    icon: Heart,
    gradientClass: 'from-[#ff416c] to-[#ff4b2b]',
    cardBorderClass: 'border-rose-400/75 hover:border-rose-300',
    cardHoverShadow: 'hover:shadow-[0_12px_28px_rgba(255,65,108,0.34)]',
    accentText: 'text-rose-400',
    bannerImage: 'https://res.cloudinary.com/dlklqihg6/image/upload/v1795525277/owgbychmvbskzhvigort.jpg'
  },
  // 4. Education Aid (Rich Deep Navy Blue)
  {
    id: 'education',
    targetCategoryId: 'education-support',
    icon: GraduationCap,
    gradientClass: 'from-[#0a1e4d] via-[#0f2d73] to-[#1e3a8a]',
    cardBorderClass: 'border-blue-400/80 hover:border-blue-300',
    cardHoverShadow: 'hover:shadow-[0_12px_28px_rgba(30,58,138,0.48)]',
    accentText: 'text-blue-400',
    bannerImage: 'https://res.cloudinary.com/dlklqihg6/image/upload/v1792763851/uhoy2dhdewkxkbqpf6hs.jpg'
  },
  // 5. Self-Reliance & Youth Employment (Glossy Radiant Purple)
  {
    id: 'self-reliance',
    targetCategoryId: 'youth-training',
    icon: Briefcase,
    gradientClass: 'from-[#d946ef] via-[#a855f7] to-[#7c3aed]',
    cardBorderClass: 'border-fuchsia-400/85 hover:border-fuchsia-300',
    cardHoverShadow: 'hover:shadow-[0_12px_32px_rgba(217,70,239,0.5)]',
    accentText: 'text-fuchsia-400',
    bannerImage: 'https://res.cloudinary.com/dlklqihg6/image/upload/v1792763774/zwnrunrscvxecmhnm1zk.jpg'
  },
  // 6. Tube-wells & Tree Plantation (Vibrant Eye-Catching Emerald Green)
  {
    id: 'water-trees',
    targetCategoryId: 'tubewell-tree-plantation',
    icon: Sprout,
    gradientClass: 'from-[#059669] via-[#10b981] to-[#38ef7d]',
    cardBorderClass: 'border-emerald-400/85 hover:border-emerald-300',
    cardHoverShadow: 'hover:shadow-[0_12px_30px_rgba(56,239,125,0.44)]',
    accentText: 'text-emerald-400',
    bannerImage: 'https://res.cloudinary.com/dlklqihg6/image/upload/v1792764025/zlscwxoft986d0ud4wi7.jpg'
  },
  // 7. Zakat Fund
  {
    id: 'zakat',
    targetCategoryId: 'zakat-fund',
    icon: Coins,
    gradientClass: 'from-[#fbbf24] via-[#f59e0b] to-[#b45309]',
    cardBorderClass: 'border-amber-400/80 hover:border-amber-300',
    cardHoverShadow: 'hover:shadow-[0_12px_28px_rgba(245,158,11,0.34)]',
    accentText: 'text-amber-400',
    bannerImage: 'https://res.cloudinary.com/dlklqihg6/image/upload/v1795524168/kv3u8czrksvfos92nnwo.jpg'
  }
];
