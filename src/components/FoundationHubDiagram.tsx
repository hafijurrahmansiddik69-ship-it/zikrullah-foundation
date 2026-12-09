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
 * Builds a sleek, modern sculpted fan-petal path with smooth outer corners,
 * gently bowed radial flanks, and a graceful arched crown.
 */
const buildModernPetalPath = (
  cx: number,
  cy: number,
  centerAngleDeg: number,
  halfAngleDeg: number,
  rInner: number,
  rOuter: number,
  outerCornerRadius = 28
): string => {
  const aStart = centerAngleDeg - halfAngleDeg;
  const aEnd = centerAngleDeg + halfAngleDeg;

  const pInL = polarPoint(cx, cy, rInner, aStart);
  const pOutL = polarPoint(cx, cy, rOuter, aStart);
  const pOutR = polarPoint(cx, cy, rOuter, aEnd);
  const pInR = polarPoint(cx, cy, rInner, aEnd);

  // Subtle sculpted outward flare on the outer half of each flank
  const rMidFlank = rInner + (rOuter - rInner) * 0.58;
  const ctrlL = polarPoint(cx, cy, rMidFlank, aStart - 0.65);
  const ctrlR = polarPoint(cx, cy, rMidFlank, aEnd + 0.65);

  // Gracefully arched petal crown
  const pOutMid = polarPoint(cx, cy, rOuter + 11, centerAngleDeg);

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
    `Q ${ctrlL.x.toFixed(2)} ${ctrlL.y.toFixed(2)} ${pOutL_from_InL.x.toFixed(2)} ${pOutL_from_InL.y.toFixed(2)}`,
    `Q ${pOutL.x.toFixed(2)} ${pOutL.y.toFixed(2)} ${pOutL_to_Mid.x.toFixed(2)} ${pOutL_to_Mid.y.toFixed(2)}`,
    `Q ${pOutMid.x.toFixed(2)} ${pOutMid.y.toFixed(2)} ${pOutR_from_Mid.x.toFixed(2)} ${pOutR_from_Mid.y.toFixed(2)}`,
    `Q ${pOutR.x.toFixed(2)} ${pOutR.y.toFixed(2)} ${pOutR_to_InR.x.toFixed(2)} ${pOutR_to_InR.y.toFixed(2)}`,
    `Q ${ctrlR.x.toFixed(2)} ${ctrlR.y.toFixed(2)} ${pInR.x.toFixed(2)} ${pInR.y.toFixed(2)}`,
    'Z',
  ].join(' ');
};

/**
 * Builds the 6-point chamfered solid-colored throat bridge inside each petal's base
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
  const b3 = polarPoint(cx, cy, rCap, centerAngleDeg - halfAngleDeg * 0.46);
  const b4 = polarPoint(cx, cy, rCap, centerAngleDeg + halfAngleDeg * 0.46);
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

  // Balanced radial geometry directly floating over dark Hero background
  const cx = 400;
  const cy = 330;
  const rCircleOuter = 144;
  const rCircleMidWhite = 133;
  const rCircleInnerRing = 129;
  const rCircleInnerFace = 123.5;

  const rPetalInner = 138;
  const rBridgeShoulder = 172;
  const rBridgeCap = 186;
  const rPetalOuter = 322;
  const halfAngleDeg = 16.2;

  const petals: PetalSpec[] = [
    {
      id: 'context',
      angleDeg: 162,
      color: '#59b2c1',
      textColor: '#2d7f90',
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
      textColor: '#1a4282',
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
      textColor: '#452470',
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
      textColor: '#a81267',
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
      textColor: '#cf610c',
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
      textColor: '#b58805',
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
      textColor: '#5f8b14',
      linesBn: ['ভাবনা ও', 'কর্মকথা'],
      linesEn: ['Thoughts &', 'Notes'],
      ariaBn: 'ভাবনা ও কর্মকথা',
      ariaEn: 'Thoughts & Notes',
      onClick: () => onScrollToSection('thoughts'),
    },
  ];

  // Seven short colored horizontal dashes under the central label
  const dashWidth = 21;
  const dashHeight = 4.8;
  const dashGap = 5.5;
  const totalDashesWidth = petals.length * dashWidth + (petals.length - 1) * dashGap;
  const dashesStartX = cx - totalDashesWidth / 2;
  const dashesY = cy + 52;

  const handleKeyDown = (e: React.KeyboardEvent, callback: () => void) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      callback();
    }
  };

  return (
    <div className="w-full max-w-[295px] sm:max-w-[650px] lg:max-w-[780px] mx-auto mb-2.5 sm:mb-7 px-0.5 sm:px-2">
      {/* Directly Floating SVG over the Dark Emerald Hero Background (No outer card/white box) */}
      <svg
        viewBox="60 -16 680 538"
        className="w-full h-auto block select-none overflow-visible drop-shadow-[0_12px_28px_rgba(0,0,0,0.5)]"
        role="img"
        aria-label={
          isEn
            ? 'Zikrullah Foundation Interactive Navigation Diagram'
            : 'জিকরুল্লাহ ফাউন্ডেশন ইন্টারেক্টিভ পরিচিতি ডায়াগ্রাম'
        }
      >
        <defs>
          <filter id="hubCircleFloatingShadow" x="-22%" y="-22%" width="144%" height="144%">
            <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#021f14" floodOpacity="0.45" />
          </filter>
          <filter id="petalFloatingHoverShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#ffffff" floodOpacity="0.28" />
          </filter>
        </defs>

        {/* LAYER 1: 7 Clickable Modern White-Filled Petals with Colored Borders, Chamfered Throat & Moving White Dash Flow */}
        {petals.map((petal) => {
          const isHovered = hoveredId === petal.id;
          const petalPath = buildModernPetalPath(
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

          // 3 smooth converging tracks inside each solid colored throat bridge for "- - -" dash travel
          const trackOffsets = [-6.5, 0, 6.5];
          const labelCenter = polarPoint(cx, cy, 261, petal.angleDeg);
          const lines = isEn ? petal.linesEn : petal.linesBn;
          const fontSize =
            !isEn && petal.id === 'needy'
              ? 18.6
              : isEn
              ? 18.8
              : 21.2;
          const lineHeight = 24.5;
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
                transform: isHovered ? 'scale(1.028)' : 'scale(1)',
                transformOrigin: `${cx}px ${cy}px`,
                transition: 'transform 190ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              filter={isHovered ? 'url(#petalFloatingHoverShadow)' : undefined}
            >
              {/* Pure White Petal Interior */}
              <path d={petalPath} fill="#ffffff" />

              {/* Solid Colored Chamfered Connector Throat */}
              <path d={bridgePath} fill={petal.color} />

              {/* Smooth Moving White Dashes (- - -) gliding from Petal Throat toward the Center Ring */}
              <g className="pointer-events-none">
                {trackOffsets.map((offsetDeg, idx) => {
                  const trackAngle = petal.angleDeg + offsetDeg;
                  const pStart = polarPoint(
                    cx,
                    cy,
                    offsetDeg === 0 ? rBridgeCap - 3 : rBridgeShoulder - 2,
                    trackAngle
                  );
                  const pEnd = polarPoint(cx, cy, rCircleOuter - 2, trackAngle);
                  return (
                    <line
                      key={idx}
                      x1={pStart.x}
                      y1={pStart.y}
                      x2={pEnd.x}
                      y2={pEnd.y}
                      stroke="#ffffff"
                      strokeWidth={offsetDeg === 0 ? 2.3 : 1.7}
                      strokeLinecap="round"
                      strokeDasharray="5 7"
                      strokeOpacity={isHovered ? 0.96 : 0.72}
                      className="animate-petal-dash-flow"
                    />
                  );
                })}
              </g>

              {/* Colored Outer Petal Border */}
              <path
                d={petalPath}
                fill="none"
                stroke={petal.color}
                strokeWidth={isHovered ? 6 : 5.4}
                strokeLinejoin="round"
              />

              {/* Subtle Animated White Dash Accent (- - -) traveling smoothly along the Petal Rim */}
              <path
                d={petalPath}
                fill="none"
                stroke="#ffffff"
                strokeWidth={isHovered ? 2.1 : 1.6}
                strokeLinecap="round"
                strokeDasharray="6 14"
                strokeOpacity={isHovered ? 0.88 : 0.44}
                className="animate-petal-dash-border pointer-events-none"
              />

              {/* Larger, High-Contrast Horizontal Bengali/English Label */}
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
          aria-label={isEn ? 'Founder & Chairman Profile' : 'প্রতিষ্ঠাতা ও চেয়ারম্যান পরিচিতি'}
          onClick={onNavigateToFounder}
          onKeyDown={(e) => handleKeyDown(e, onNavigateToFounder)}
          onMouseEnter={() => setHoveredId('center')}
          onMouseLeave={() => setHoveredId(null)}
          className="cursor-pointer focus:outline-none"
          style={{
            transform: hoveredId === 'center' ? 'scale(1.028)' : 'scale(1)',
            transformOrigin: `${cx}px ${cy}px`,
            transition: 'transform 190ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          filter="url(#hubCircleFloatingShadow)"
        >
          {/* Outer Dark Forest Green Ring */}
          <circle cx={cx} cy={cy} r={rCircleOuter} fill="#0e7039" />
          {/* Crisp White Spacer Ring */}
          <circle cx={cx} cy={cy} r={rCircleMidWhite} fill="#ffffff" />
          {/* Subtle Traveling White Dash Highlight on Spacer Ring */}
          <circle
            cx={cx}
            cy={cy}
            r={(rCircleOuter + rCircleMidWhite) / 2}
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="6 14"
            strokeOpacity={hoveredId === 'center' ? 0.78 : 0.38}
            className="animate-petal-dash-border pointer-events-none"
          />
          {/* Inner Dark Forest Green Ring */}
          <circle cx={cx} cy={cy} r={rCircleInnerRing} fill="#0e7039" />
          {/* Pure Crisp White Center Face */}
          <circle
            cx={cx}
            cy={cy}
            r={rCircleInnerFace}
            fill={hoveredId === 'center' ? '#f8fcf9' : '#ffffff'}
          />

          {/* Bold Dark Forest Green (#06231a) Centered Title */}
          <text
            x={cx}
            y={cy - 42}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#06231a"
            fontSize={isEn ? 21.5 : 23.5}
            fontWeight="800"
            className={isEn ? 'font-sans' : 'font-serif-bn'}
          >
            <tspan x={cx} dy="0">
              {isEn ? 'Founder &' : 'প্রতিষ্ঠাতা ও'}
            </tspan>
            <tspan x={cx} dy={isEn ? 26 : 29}>
              {isEn ? 'Chairman' : 'চেয়ারম্যান'}
            </tspan>
            <tspan x={cx} dy={isEn ? 26 : 29}>
              {isEn ? 'Profile →' : 'পরিচিতি →'}
            </tspan>
          </text>

          {/* 7 Slim Horizontal Colored Dashes Underneath Title */}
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

      {/* Clean Minimal Prompt Right Underneath ("বিস্তারিত জানতে ক্লিক করুন") */}
      <p className="text-center text-[11px] sm:text-xs font-medium text-emerald-200/95 tracking-wide mt-1 sm:mt-2 font-solaiman drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
        {isEn ? 'Click any section to view details' : 'বিস্তারিত জানতে ক্লিক করুন'}
      </p>
    </div>
  );
};
