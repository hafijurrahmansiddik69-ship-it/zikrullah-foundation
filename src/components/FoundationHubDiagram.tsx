import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface FoundationHubDiagramProps {
  onOpenEstablishmentContext: () => void;
  onNavigateToAbout: () => void;
  onOpenVolunteer: () => void;
  onOpenNeedyInfo: () => void;
  onNavigateToFounder: () => void;
  onScrollToSection: (sectionId: string) => void;
}

interface PetalSpec {
  id: string;
  angleDeg: number;
  color: string;
  textColor: string;
  linesBn: string[];
  linesEn: string[];
  ariaBn: string;
  ariaEn: string;
  onClick: () => void;
}

const degToRad = (deg: number) => (deg * Math.PI) / 180;

const polarPoint = (cx: number, cy: number, r: number, angleDeg: number) => {
  const rad = degToRad(angleDeg);
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
};

/**
 * Builds the exact straight-sided radial fan petal with crisp rounded outer corners
 * and gently arched outer edge matching the reference diagram (36° angular spacing).
 */
const buildReferencePetalPath = (
  cx: number,
  cy: number,
  centerAngleDeg: number,
  halfAngleDeg: number,
  rInner: number,
  rOuter: number,
  outerCornerRadius = 22
): string => {
  const aStart = centerAngleDeg - halfAngleDeg;
  const aEnd = centerAngleDeg + halfAngleDeg;

  const pInL = polarPoint(cx, cy, rInner, aStart);
  const pOutL = polarPoint(cx, cy, rOuter, aStart);
  const pOutR = polarPoint(cx, cy, rOuter, aEnd);
  const pInR = polarPoint(cx, cy, rInner, aEnd);

  // Subtle outward crown matching the slight convex top edge in reference image
  const pOutMid = polarPoint(cx, cy, rOuter + 7, centerAngleDeg);

  const stepToward = (a: { x: number; y: number }, b: { x: number; y: number }, d: number) => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    return {
      x: a.x + (dx / len) * d,
      y: a.y + (dy / len) * d,
    };
  };

  const pOutL_from_InL = stepToward(pOutL, pInL, outerCornerRadius);
  const pOutL_to_Mid = stepToward(pOutL, pOutMid, outerCornerRadius);
  const pOutR_from_Mid = stepToward(pOutR, pOutMid, outerCornerRadius);
  const pOutR_to_InR = stepToward(pOutR, pInR, outerCornerRadius);

  return [
    `M ${pInL.x.toFixed(2)} ${pInL.y.toFixed(2)}`,
    `L ${pOutL_from_InL.x.toFixed(2)} ${pOutL_from_InL.y.toFixed(2)}`,
    `Q ${pOutL.x.toFixed(2)} ${pOutL.y.toFixed(2)} ${pOutL_to_Mid.x.toFixed(2)} ${pOutL_to_Mid.y.toFixed(2)}`,
    `Q ${pOutMid.x.toFixed(2)} ${pOutMid.y.toFixed(2)} ${pOutR_from_Mid.x.toFixed(2)} ${pOutR_from_Mid.y.toFixed(2)}`,
    `Q ${pOutR.x.toFixed(2)} ${pOutR.y.toFixed(2)} ${pOutR_to_InR.x.toFixed(2)} ${pOutR_to_InR.y.toFixed(2)}`,
    `L ${pInR.x.toFixed(2)} ${pInR.y.toFixed(2)}`,
    'Z',
  ].join(' ');
};

/**
 * Builds the exact 6-point chamfered solid-colored throat bridge inside each petal's base
 * connecting seamlessly into the central green ring.
 */
const buildChamferedBasePath = (
  cx: number,
  cy: number,
  centerAngleDeg: number,
  halfAngleDeg: number,
  rInner: number,
  rShoulder: number,
  rCap: number
): string => {
  const b1 = polarPoint(cx, cy, rInner, centerAngleDeg - halfAngleDeg);
  const b2 = polarPoint(cx, cy, rShoulder, centerAngleDeg - halfAngleDeg);
  const b3 = polarPoint(cx, cy, rCap, centerAngleDeg - halfAngleDeg * 0.48);
  const b4 = polarPoint(cx, cy, rCap, centerAngleDeg + halfAngleDeg * 0.48);
  const b5 = polarPoint(cx, cy, rShoulder, centerAngleDeg + halfAngleDeg);
  const b6 = polarPoint(cx, cy, rInner, centerAngleDeg + halfAngleDeg);

  return [
    `M ${b1.x.toFixed(2)} ${b1.y.toFixed(2)}`,
    `L ${b2.x.toFixed(2)} ${b2.y.toFixed(2)}`,
    `L ${b3.x.toFixed(2)} ${b3.y.toFixed(2)}`,
    `L ${b4.x.toFixed(2)} ${b4.y.toFixed(2)}`,
    `L ${b5.x.toFixed(2)} ${b5.y.toFixed(2)}`,
    `L ${b6.x.toFixed(2)} ${b6.y.toFixed(2)}`,
    'Z',
  ].join(' ');
};

export const FoundationHubDiagram: React.FC<FoundationHubDiagramProps> = ({
  onOpenEstablishmentContext,
  onNavigateToAbout,
  onOpenVolunteer,
  onOpenNeedyInfo,
  onNavigateToFounder,
  onScrollToSection,
}) => {
  const { isEn } = useLanguage();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Exact proportions matching the reference diagram (36° intervals centered around 270° top)
  const cx = 400;
  const cy = 328;
  const rCircleOuter = 142;
  const rCircleMidWhite = 131;
  const rCircleInnerRing = 127;
  const rCircleInnerFace = 122;

  const rPetalInner = 136;
  const rBridgeShoulder = 171;
  const rBridgeCap = 186;
  const rPetalOuter = 316;
  const halfAngleDeg = 16.0;

  const petals: PetalSpec[] = [
    {
      id: 'context',
      angleDeg: 162,
      color: '#59b2c1',
      textColor: '#4597a6',
      linesBn: ['প্রতিষ্ঠার', 'প্রেক্ষাপট'],
      linesEn: ['Establishment', 'Context'],
      ariaBn: 'প্রতিষ্ঠার প্রেক্ষাপট',
      ariaEn: 'Establishment Context',
      onClick: onOpenEstablishmentContext,
    },
    {
      id: 'about',
      angleDeg: 198,
      color: '#24539c',
      textColor: '#1e4687',
      linesBn: ['আমাদের', 'পরিচিতি'],
      linesEn: ['About Us'],
      ariaBn: 'আমাদের পরিচিতি',
      ariaEn: 'About Us',
      onClick: onNavigateToAbout,
    },
    {
      id: 'volunteer',
      angleDeg: 234,
      color: '#532f82',
      textColor: '#492875',
      linesBn: ['স্বেচ্ছাসেবক', 'হোন'],
      linesEn: ['Be a', 'Volunteer'],
      ariaBn: 'স্বেচ্ছাসেবক হোন',
      ariaEn: 'Be a Volunteer',
      onClick: onOpenVolunteer,
    },
    {
      id: 'needy',
      angleDeg: 270,
      color: '#c6187b',
      textColor: '#b51470',
      linesBn: ['অসহায় মানুষের', 'ঠিকানা দিন'],
      linesEn: ['Share Needy', 'Info'],
      ariaBn: 'অসহায় মানুষের ঠিকানা দিন',
      ariaEn: 'Share Needy Info',
      onClick: onOpenNeedyInfo,
    },
    {
      id: 'mission',
      angleDeg: 306,
      color: '#f48221',
      textColor: '#de6f14',
      linesBn: ['লক্ষ্য ও', 'উদ্দেশ্য'],
      linesEn: ['Mission &', 'Vision'],
      ariaBn: 'লক্ষ্য ও উদ্দেশ্য',
      ariaEn: 'Mission & Vision',
      onClick: () => onScrollToSection('services'),
    },
    {
      id: 'ongoing',
      angleDeg: 342,
      color: '#f5c324',
      textColor: '#cca008',
      linesBn: ['চলমান', 'কার্যক্রম'],
      linesEn: ['Ongoing', 'Activities'],
      ariaBn: 'চলমান কার্যক্রম',
      ariaEn: 'Ongoing Activities',
      onClick: () => onScrollToSection('ongoing-activities'),
    },
    {
      id: 'thoughts',
      angleDeg: 378,
      color: '#98c93c',
      textColor: '#75a31e',
      linesBn: ['ভাবনা ও', 'কর্মকথা'],
      linesEn: ['Thoughts &', 'Notes'],
      ariaBn: 'ভাবনা ও কর্মকথা',
      ariaEn: 'Thoughts & Notes',
      onClick: () => onScrollToSection('thoughts'),
    },
  ];

  // Seven slim horizontal colored dashes under the central text matching left-to-right petals
  const dashWidth = 20;
  const dashHeight = 4.5;
  const dashGap = 5.5;
  const totalDashesWidth = petals.length * dashWidth + (petals.length - 1) * dashGap;
  const dashesStartX = cx - totalDashesWidth / 2;
  const dashesY = cy + 44;

  const handleKeyDown = (e: React.KeyboardEvent, callback: () => void) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      callback();
    }
  };

  return (
    <div className="w-full max-w-[356px] sm:max-w-[660px] lg:max-w-[780px] mx-auto mb-4 sm:mb-9 px-0.5 sm:px-2">
      {/* Crisp Mint-Framed White Card matching Reference Presentation */}
      <div className="relative rounded-2xl sm:rounded-[28px] bg-gradient-to-br from-[#e2f3ec] via-[#eef7f3] to-[#d9efe6] p-1 sm:p-2.5 shadow-[0_18px_45px_rgba(0,0,0,0.42)] border border-emerald-200/80">
        <div className="relative rounded-xl sm:rounded-[22px] bg-white border border-emerald-100/90 px-1.5 pt-1.5 pb-1.5 sm:px-5 sm:pt-4 sm:pb-3 shadow-inner overflow-hidden">
          <svg
            viewBox="68 -8 664 526"
            className="w-full h-auto block select-none overflow-visible"
            role="img"
            aria-label={
              isEn
                ? 'Zikrullah Foundation Interactive Navigation Diagram'
                : 'জিকরুল্লাহ ফাউন্ডেশন ইন্টারেক্টিভ পরিচিতি ডায়াগ্রাম'
            }
          >
            <defs>
              <filter id="hubCircleShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#043927" floodOpacity="0.22" />
              </filter>
              <filter id="petalHoverShadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0f172a" floodOpacity="0.14" />
              </filter>
            </defs>

            {/* LAYER 1: 7 Clickable Petals (White body + Solid Colored Chamfered Throat + Colored Outline + Label) */}
            {petals.map((petal) => {
              const isHovered = hoveredId === petal.id;
              const petalPath = buildReferencePetalPath(
                cx,
                cy,
                petal.angleDeg,
                halfAngleDeg,
                rPetalInner,
                rPetalOuter
              );
              const bridgePath = buildChamferedBasePath(
                cx,
                cy,
                petal.angleDeg,
                halfAngleDeg,
                rPetalInner,
                rBridgeShoulder,
                rBridgeCap
              );

              const labelCenter = polarPoint(cx, cy, 256, petal.angleDeg);
              const lines = isEn ? petal.linesEn : petal.linesBn;
              const fontSize =
                !isEn && petal.id === 'needy'
                  ? 16.8
                  : isEn
                  ? 16.8
                  : 18.4;
              const lineHeight = 22;
              const firstLineY = labelCenter.y - ((lines.length - 1) * lineHeight) / 2;

              return (
                <g
                  key={petal.id}
                  role="button"
                  tabIndex={0}
                  aria-label={isEn ? petal.ariaEn : petal.ariaBn}
                  onClick={petal.onClick}
                  onKeyDown={(e) => handleKeyDown(e, petal.onClick)}
                  onMouseEnter={() => setHoveredId(petal.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="cursor-pointer focus:outline-none"
                  style={{
                    transform: isHovered ? 'scale(1.02)' : 'scale(1)',
                    transformOrigin: `${cx}px ${cy}px`,
                    transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  filter={isHovered ? 'url(#petalHoverShadow)' : undefined}
                >
                  {/* Crisp White Petal Body */}
                  <path d={petalPath} fill={isHovered ? '#fafefc' : '#ffffff'} />

                  {/* Solid Colored Chamfered Connector Bridge sitting flush at the petal throat */}
                  <path d={bridgePath} fill={petal.color} />

                  {/* Colored Outer Border */}
                  <path
                    d={petalPath}
                    fill="none"
                    stroke={petal.color}
                    strokeWidth={isHovered ? 5.6 : 4.8}
                    strokeLinejoin="round"
                  />

                  {/* Crisp Upright Horizontal Label */}
                  <text
                    x={labelCenter.x}
                    y={firstLineY}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={petal.textColor}
                    fontSize={fontSize}
                    fontWeight="700"
                    className={isEn ? 'font-sans' : 'font-serif-bn'}
                  >
                    {lines.map((line, idx) => (
                      <tspan
                        key={idx}
                        x={labelCenter.x}
                        dy={idx === 0 ? 0 : lineHeight}
                      >
                        {line}
                      </tspan>
                    ))}
                  </text>
                </g>
              );
            })}

            {/* LAYER 2 (TOP): Central Double-Ringed Forest Green Circle */}
            <g
              role="button"
              tabIndex={0}
              aria-label={isEn ? 'Chairman Profile' : 'চেয়ারম্যান পরিচিতি'}
              onClick={onNavigateToFounder}
              onKeyDown={(e) => handleKeyDown(e, onNavigateToFounder)}
              onMouseEnter={() => setHoveredId('center')}
              onMouseLeave={() => setHoveredId(null)}
              className="cursor-pointer focus:outline-none"
              style={{
                transform: hoveredId === 'center' ? 'scale(1.025)' : 'scale(1)',
                transformOrigin: `${cx}px ${cy}px`,
                transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              filter="url(#hubCircleShadow)"
            >
              {/* Outer Forest Green Ring */}
              <circle cx={cx} cy={cy} r={rCircleOuter} fill="#0e7039" />
              {/* Crisp Thin White Ring */}
              <circle cx={cx} cy={cy} r={rCircleMidWhite} fill="#ffffff" />
              {/* Inner Forest Green Ring */}
              <circle cx={cx} cy={cy} r={rCircleInnerRing} fill="#0e7039" />
              {/* Clean Pure White Face */}
              <circle
                cx={cx}
                cy={cy}
                r={rCircleInnerFace}
                fill={hoveredId === 'center' ? '#fdfcf7' : '#ffffff'}
              />

              {/* Centered Bold Orange Text matching reference */}
              <text
                x={cx}
                y={cy - 20}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#e27d24"
                fontSize={isEn ? 25 : 28}
                fontWeight="800"
                className={isEn ? 'font-sans' : 'font-serif-bn'}
              >
                <tspan x={cx} dy="0">
                  {isEn ? 'Chairman' : 'চেয়ারম্যান'}
                </tspan>
                <tspan x={cx} dy="34">
                  {isEn ? 'Profile →' : 'পরিচিতি →'}
                </tspan>
              </text>

              {/* 7 Slim Horizontal Colored Dashes Underneath Text */}
              <g aria-hidden="true">
                {petals.map((petal, idx) => {
                  const x = dashesStartX + idx * (dashWidth + dashGap);
                  const isMatchingHovered = hoveredId === petal.id;
                  return (
                    <rect
                      key={`dash-${petal.id}`}
                      x={x}
                      y={isMatchingHovered ? dashesY - 1.5 : dashesY}
                      width={dashWidth}
                      height={isMatchingHovered ? dashHeight + 2.5 : dashHeight}
                      rx={2.5}
                      fill={petal.color}
                      className="transition-all duration-200"
                    />
                  );
                })}
              </g>
            </g>
          </svg>

          {/* Subtle Bottom Prompt ("বিস্তারিত জানতে ক্লিক করুন") */}
          <p className="text-center text-[11px] sm:text-xs font-semibold text-emerald-800/80 tracking-wide mt-0.5 sm:mt-1 font-solaiman">
            {isEn ? 'Click any section to view details' : 'বিস্তারিত জানতে ক্লিক করুন'}
          </p>
        </div>
      </div>
    </div>
  );
};
