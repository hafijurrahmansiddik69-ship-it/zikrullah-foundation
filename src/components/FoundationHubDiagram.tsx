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
 * Builds a compact, modern sculpted fan-petal path gathered tightly around
 * the central green circle with smooth outer corners and arched crown.
 */
const buildModernPetalPath = (
  cx: number,
  cy: number,
  centerAngleDeg: number,
  halfAngleDeg: number,
  rInner: number,
  rOuter: number,
  outerCornerRadius = 26
): string => {
  const aStart = centerAngleDeg - halfAngleDeg;
  const aEnd = centerAngleDeg + halfAngleDeg;

  const pInL = polarPoint(cx, cy, rInner, aStart);
  const pOutL = polarPoint(cx, cy, rOuter, aStart);
  const pOutR = polarPoint(cx, cy, rOuter, aEnd);
  const pInR = polarPoint(cx, cy, rInner, aEnd);

  const rMidFlank = rInner + (rOuter - rInner) * 0.56;
  const ctrlL = polarPoint(cx, cy, rMidFlank, aStart - 0.55);
  const ctrlR = polarPoint(cx, cy, rMidFlank, aEnd + 0.55);

  const pOutMid = polarPoint(cx, cy, rOuter + 10, centerAngleDeg);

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
 * Builds the 6-point chamfered solid-colored throat bridge connecting each petal base
 * seamlessly into the central green ring.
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

  // Refined proportions: more compact central circle + gathered petals with generous white reading zone
  const cx = 400;
  const cy = 318;
  const rCircleOuter = 118;
  const rCircleMidWhite = 109;
  const rCircleInnerRing = 105;
  const rCircleInnerFace = 100;

  const rPetalInner = 112;
  const rBridgeShoulder = 142;
  const rBridgeCap = 154;
  const rPetalOuter = 308;
  const halfAngleDeg = 16.4;

  const petals: PetalSpec[] = [
    {
      id: 'context',
      angleDeg: 162,
      // মানবিক সহায়তা বক্সের উজ্জ্বল নীল কালার (#2563eb)
      color: '#2563EB',
      textColor: '#1D4ED8',
      linesBn: ['প্রতিষ্ঠার', 'প্রেক্ষাপট'],
      linesEn: ['Establishment', 'Context'],
      ariaBn: 'প্রতিষ্ঠার প্রেক্ষাপট',
      ariaEn: 'Establishment Context',
      onClick: onOpenEstablishmentContext,
    },
    {
      id: 'about',
      angleDeg: 198,
      // পানি ও বৃক্ষের মতো উজ্জ্বল টকটকে সবুজ (#10b981 / #00c96d)
      color: '#0EC774',
      textColor: '#047857',
      linesBn: ['আমাদের', 'পরিচিতি'],
      linesEn: ['About Us'],
      ariaBn: 'আমাদের পরিচিতি',
      ariaEn: 'About Us',
      onClick: onNavigateToAbout,
    },
    {
      id: 'volunteer',
      angleDeg: 234,
      color: '#6D28D9',
      textColor: '#5B21B6',
      linesBn: ['স্বেচ্ছাসেবক', 'হোন'],
      linesEn: ['Be a', 'Volunteer'],
      ariaBn: 'স্বেচ্ছাসেবক হোন',
      ariaEn: 'Be a Volunteer',
      onClick: onOpenVolunteer,
    },
    {
      id: 'needy',
      angleDeg: 270,
      color: '#D81B7D',
      textColor: '#B51467',
      linesBn: ['অসহায় মানুষের', 'ঠিকানা দিন'],
      linesEn: ['Share Needy', 'Info'],
      ariaBn: 'অসহায় মানুষের ঠিকানা দিন',
      ariaEn: 'Share Needy Info',
      onClick: onOpenNeedyInfo,
    },
    {
      id: 'mission',
      angleDeg: 306,
      // আরও টকটকা উজ্জ্বল কমলা
      color: '#FF5A00',
      textColor: '#D94800',
      linesBn: ['লক্ষ্য ও', 'উদ্দেশ্য'],
      linesEn: ['Mission &', 'Vision'],
      ariaBn: 'লক্ষ্য ও উদ্দেশ্য',
      ariaEn: 'Mission & Vision',
      onClick: () => onScrollToSection('services'),
    },
    {
      id: 'ongoing',
      angleDeg: 342,
      // স্বাস্থ্যসেবা কার্ডের গোল্ডেন কালার (#f59e0b)
      color: '#F59E0B',
      textColor: '#B45309',
      linesBn: ['চলমান', 'কার্যক্রম'],
      linesEn: ['Ongoing', 'Activities'],
      ariaBn: 'চলমান কার্যক্রম',
      ariaEn: 'Ongoing Activities',
      onClick: () => onScrollToSection('ongoing-activities'),
    },
    {
      id: 'thoughts',
      angleDeg: 378,
      // শিক্ষা সহায়তা কার্ডের মতো গভীর নেভি ব্লু (#1e3a8a)
      color: '#1E3A8A',
      textColor: '#0F2D73',
      linesBn: ['ভাবনা ও', 'কর্মকথা'],
      linesEn: ['Thoughts &', 'Notes'],
      ariaBn: 'ভাবনা ও কর্মকথা',
      ariaEn: 'Thoughts & Notes',
      onClick: () => onScrollToSection('thoughts'),
    },
  ];

  // 7 slim horizontal colored dashes inside the central circle
  const dashWidth = 18;
  const dashHeight = 4.4;
  const dashGap = 4.5;
  const totalDashesWidth = petals.length * dashWidth + (petals.length - 1) * dashGap;
  const dashesStartX = cx - totalDashesWidth / 2;
  const dashesY = cy + 43;

  const handleKeyDown = (e: React.KeyboardEvent, callback: () => void) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      callback();
    }
  };

  return (
    <div className="w-full max-w-[275px] sm:max-w-[440px] md:max-w-[480px] lg:max-w-[515px] mx-auto mb-2 sm:mb-4 px-0.5 sm:px-2">
      {/* Directly Floating SVG over the Dark Emerald Hero Background */}
      <svg
        viewBox="76 -12 648 514"
        className="w-full h-auto block select-none overflow-visible drop-shadow-[0_10px_24px_rgba(0,0,0,0.48)]"
        role="img"
        aria-label={
          isEn
            ? 'Zikrullah Foundation Interactive Navigation Diagram'
            : 'জিকরুল্লাহ ফাউন্ডেশন ইন্টারেক্টিভ পরিচিতি ডায়াগ্রাম'
        }
      >
        <defs>
          <filter id="hubCircleFloatingShadow" x="-22%" y="-22%" width="144%" height="144%">
            <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#021f14" floodOpacity="0.45" />
          </filter>
          <filter id="petalFloatingHoverShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#ffffff" floodOpacity="0.28" />
          </filter>
        </defs>

        {/* LAYER 1: 7 Clickable White-Interior Petals blooming sequentially clockwise from 'প্রতিষ্ঠার প্রেক্ষাপট' */}
        {petals.map((petal, petalIndex) => {
          const isHovered = hoveredId === petal.id;
          const petalEnterDelay = `${(1.48 + petalIndex * 0.14).toFixed(2)}s`;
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

          const trackOffsets = [-6.5, 0, 6.5];
          const labelCenter = polarPoint(cx, cy, 248, petal.angleDeg);
          const lines = isEn ? petal.linesEn : petal.linesBn;
          const fontSize =
            !isEn && petal.id === 'needy'
              ? 17.6
              : isEn
              ? 18.2
              : 20.4;
          const lineHeight = 24;
          const firstLineY = labelCenter.y - ((lines.length - 1) * lineHeight) / 2;

          return (
            <g
              key={petal.id}
              className="hub-petal-enter"
              style={{
                animationDelay: petalEnterDelay,
                transformOrigin: `${cx}px ${cy}px`,
              }}
            >
              <g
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

                {/* Smooth Moving White Dashes (- - -) traveling from Petal Base toward the Center Ring */}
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
                        strokeWidth={offsetDeg === 0 ? 2.2 : 1.6}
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

                {/* Subtle Animated White Dash Accent (- - -) along the Petal Rim */}
                <path
                  d={petalPath}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth={isHovered ? 2.1 : 1.6}
                  strokeLinecap="round"
                  strokeDasharray="6 14"
                  strokeOpacity={isHovered ? 0.9 : 0.48}
                  className="animate-petal-dash-border pointer-events-none"
                />

                {/* Larger, Sharp Horizontal Bengali/English Label inside Pure White Interior */}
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
            </g>
          );
        })}

        {/* LAYER 2 (TOP): Central Green Circle blooming smoothly from small to full size first */}
        <g
          className="hub-center-enter"
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        >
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
              strokeWidth="1.4"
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
              y={cy - 34}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#06231a"
              fontSize={isEn ? 18.5 : 20.5}
              fontWeight="800"
              className={isEn ? 'font-sans' : 'font-serif-bn'}
            >
              <tspan x={cx} dy="0">
                {isEn ? 'Founder &' : 'প্রতিষ্ঠাতা ও'}
              </tspan>
              <tspan x={cx} dy={isEn ? 22 : 24}>
                {isEn ? 'Chairman' : 'চেয়ারম্যান'}
              </tspan>
              <tspan x={cx} dy={isEn ? 22 : 24}>
                {isEn ? 'Profile →' : 'পরিচিতি →'}
              </tspan>
            </text>

            {/* 7 Slim Horizontal Colored Dashes Underneath Title synced with each petal arrival */}
            <g aria-hidden="true">
              {petals.map((petal, idx) => {
                const x = dashesStartX + idx * (dashWidth + dashGap);
                const isMatchingHovered = hoveredId === petal.id;
                const dashDelay = `${(1.52 + idx * 0.14).toFixed(2)}s`;
                return (
                  <rect
                    key={`dash-${petal.id}`}
                    x={x}
                    y={isMatchingHovered ? dashesY - 1.5 : dashesY}
                    width={dashWidth}
                    height={isMatchingHovered ? dashHeight + 2.5 : dashHeight}
                    rx={2.5}
                    fill={petal.color}
                    className="hub-dash-enter transition-all duration-200"
                    style={{
                      animationDelay: dashDelay,
                      transformOrigin: `${x + dashWidth / 2}px ${dashesY + dashHeight / 2}px`,
                    }}
                  />
                );
              })}
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
};
