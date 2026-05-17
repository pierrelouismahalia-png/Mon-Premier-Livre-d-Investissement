import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────────────────────────
   FUTURE WEALTH KIDS  ·  MDPL Publishing
   Premium Fintech-Education Workbook
   Design: Luxury Editorial × Modern Fintech × Masterclass
───────────────────────────────────────────────────────────── */

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap');
`;

/* ── Design tokens ─────────────────────────────────────────── */
const T = {
  navy:    "#0A1628",
  navy2:   "#122040",
  navy3:   "#1A3060",
  gold:    "#C4963A",
  goldL:   "#D4AA58",
  goldP:   "#F2E4C0",
  goldPP:  "#FBF5E6",
  cream:   "#F8F4EC",
  sage:    "#6B8F71",
  sageL:   "#E8F0E9",
  sageLL:  "#F2F7F2",
  slate:   "#4A5568",
  mist:    "#8896AB",
  cloud:   "#EEF2F7",
  white:   "#FFFFFF",
  green:   "#2D6A4F",
  greenL:  "#D8EDDF",
  red:     "#9B2335",
  redL:    "#F7E8EA",
  charcoal:"#1A202C",
};

const shadow = {
  sm:  "0 1px 4px rgba(10,22,40,0.06)",
  md:  "0 4px 16px rgba(10,22,40,0.10)",
  lg:  "0 8px 32px rgba(10,22,40,0.14)",
  xl:  "0 16px 48px rgba(10,22,40,0.18)",
  gold:"0 4px 24px rgba(196,150,58,0.25)",
};

/* ── SVG Illustration library ─────────────────────────────── */

const IlluGrowth = ({ w = 280, h = 180 }) => (
  <svg width={w} height={h} viewBox="0 0 280 180" fill="none">
    <rect width="280" height="180" rx="16" fill={T.sageLL}/>
    {/* Grid lines */}
    {[30,60,90,120].map(y => (
      <line key={y} x1="40" y1={y} x2="260" y2={y} stroke={T.cloud} strokeWidth="1"/>
    ))}
    {/* Area fill */}
    <path d="M40 140 L80 120 L120 100 L160 70 L200 45 L240 25 L260 20 L260 150 L40 150Z"
      fill={`${T.sage}20`}/>
    {/* Line */}
    <path d="M40 140 L80 120 L120 100 L160 70 L200 45 L240 25 L260 20"
      stroke={T.sage} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Dots */}
    {[[40,140],[80,120],[120,100],[160,70],[200,45],[240,25],[260,20]].map(([x,y],i) => (
      <g key={i}>
        <circle cx={x} cy={y} r="5" fill={T.white} stroke={T.sage} strokeWidth="2"/>
        {i === 6 && <circle cx={x} cy={y} r="8" fill={`${T.sage}30`}/>}
      </g>
    ))}
    {/* Labels */}
    {["Yr1","Yr5","Yr10","Yr20","Yr30","Yr40"].map((l,i) => (
      <text key={l} x={40+i*44} y="168" fill={T.mist} fontSize="10" textAnchor="middle"
        fontFamily="DM Sans" fontWeight="500">{l}</text>
    ))}
    {/* Y labels */}
    {[["$100",140],["$673",70],["$4.5K",20]].map(([l,y]) => (
      <text key={l} x="36" y={y+4} fill={T.mist} fontSize="9" textAnchor="end"
        fontFamily="DM Mono" fontWeight="400">{l}</text>
    ))}
    {/* Tag */}
    <rect x="210" y="12" width="62" height="22" rx="11" fill={T.sage}/>
    <text x="241" y="27" fill={T.white} fontSize="10" textAnchor="middle"
      fontFamily="DM Sans" fontWeight="600">+4,426%</text>
  </svg>
);

const IlluPortfolio = ({ w = 200, h = 200 }) => (
  <svg width={w} height={h} viewBox="0 0 200 200" fill="none">
    {/* Donut chart */}
    <circle cx="100" cy="100" r="70" fill="none" stroke={T.cloud} strokeWidth="24"/>
    <circle cx="100" cy="100" r="70" fill="none" stroke={T.navy} strokeWidth="24"
      strokeDasharray="220 220" strokeDashoffset="55" strokeLinecap="round"
      transform="rotate(-90 100 100)"/>
    <circle cx="100" cy="100" r="70" fill="none" stroke={T.gold} strokeWidth="24"
      strokeDasharray="88 352" strokeDashoffset="-165" strokeLinecap="round"
      transform="rotate(-90 100 100)"/>
    <circle cx="100" cy="100" r="70" fill="none" stroke={T.sage} strokeWidth="24"
      strokeDasharray="55 385" strokeDashoffset="-253" strokeLinecap="round"
      transform="rotate(-90 100 100)"/>
    {/* Center */}
    <circle cx="100" cy="100" r="46" fill={T.white}/>
    <text x="100" y="94" fill={T.navy} fontSize="22" textAnchor="middle"
      fontFamily="Cormorant Garamond" fontWeight="700">$1,240</text>
    <text x="100" y="112" fill={T.mist} fontSize="10" textAnchor="middle"
      fontFamily="DM Sans" fontWeight="500">Portefeuille</text>
    {/* Legend */}
    {[[T.navy,"Actions","50%"],[T.gold,"Fonds","40%"],[T.sage,"Oblig.","10%"]].map(([col,lab,pct],i) => (
      <g key={lab} transform={`translate(0,${158+i*14})`}>
        <rect x="20" y="-8" width="8" height="8" rx="2" fill={col}/>
        <text x="32" y="0" fill={T.slate} fontSize="10" fontFamily="DM Sans" fontWeight="500">{lab}</text>
        <text x="180" y="0" fill={T.navy} fontSize="10" textAnchor="end" fontFamily="DM Mono">{pct}</text>
      </g>
    ))}
  </svg>
);

const IlluCharacter = ({ pose = "study", w = 120, h = 140 }) => {
  // Stylized editorial character illustration
  if (pose === "study") return (
    <svg width={w} height={h} viewBox="0 0 120 140" fill="none">
      {/* Desk */}
      <rect x="10" y="110" width="100" height="6" rx="3" fill={T.goldP}/>
      <rect x="20" y="116" width="8" height="20" rx="2" fill={T.goldP}/>
      <rect x="92" y="116" width="8" height="20" rx="2" fill={T.goldP}/>
      {/* Book on desk */}
      <rect x="35" y="98" width="50" height="14" rx="3" fill={T.navy}/>
      <rect x="37" y="100" width="46" height="10" rx="2" fill={T.navy2}/>
      <line x1="60" y1="100" x2="60" y2="110" stroke={T.gold} strokeWidth="1"/>
      {[0,1,2,3].map(i => <line key={i} x1="40" y1={103+i*2} x2="58" y2={103+i*2} stroke={`${T.white}40`} strokeWidth="0.8"/>)}
      {/* Body */}
      <rect x="40" y="72" width="40" height="30" rx="8" fill={T.navy2}/>
      {/* Collar */}
      <path d="M55 72 L60 80 L65 72" stroke={T.white} strokeWidth="1.5" fill="none"/>
      {/* Arms */}
      <path d="M40 80 Q28 85 30 98" stroke={T.navy2} strokeWidth="10" strokeLinecap="round" fill="none"/>
      <path d="M80 80 Q92 85 90 98" stroke={T.navy2} strokeWidth="10" strokeLinecap="round" fill="none"/>
      {/* Hands */}
      <circle cx="30" cy="99" r="6" fill="#D4A574"/>
      <circle cx="90" cy="99" r="6" fill="#D4A574"/>
      {/* Neck */}
      <rect x="55" y="60" width="10" height="14" rx="5" fill="#D4A574"/>
      {/* Head */}
      <ellipse cx="60" cy="48" rx="20" ry="22" fill="#D4A574"/>
      {/* Hair */}
      <path d="M40 44 Q42 26 60 26 Q78 26 80 44 Q75 35 60 33 Q45 35 40 44Z" fill={T.charcoal}/>
      {/* Eyes */}
      <ellipse cx="53" cy="46" rx="3" ry="3.5" fill={T.charcoal}/>
      <ellipse cx="67" cy="46" rx="3" ry="3.5" fill={T.charcoal}/>
      <circle cx="54" cy="45" r="1" fill={T.white}/>
      <circle cx="68" cy="45" r="1" fill={T.white}/>
      {/* Smile */}
      <path d="M54 54 Q60 58 66 54" stroke={T.charcoal} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      {/* Glasses */}
      <rect x="49" y="43" width="10" height="7" rx="3" stroke={T.navy} strokeWidth="1.2" fill="none"/>
      <rect x="61" y="43" width="10" height="7" rx="3" stroke={T.navy} strokeWidth="1.2" fill="none"/>
      <line x1="59" y1="46" x2="61" y2="46" stroke={T.navy} strokeWidth="1.2"/>
    </svg>
  );
  if (pose === "celebrate") return (
    <svg width={w} height={h} viewBox="0 0 120 140" fill="none">
      {/* Body */}
      <rect x="38" y="72" width="44" height="32" rx="10" fill={T.sage}/>
      {/* Arms up */}
      <path d="M38 80 Q22 65 26 50" stroke={T.sage} strokeWidth="11" strokeLinecap="round" fill="none"/>
      <path d="M82 80 Q98 65 94 50" stroke={T.sage} strokeWidth="11" strokeLinecap="round" fill="none"/>
      {/* Hands */}
      <circle cx="26" cy="49" r="7" fill="#C68642"/>
      <circle cx="94" cy="49" r="7" fill="#C68642"/>
      {/* Trophy in right hand */}
      <rect x="90" y="38" width="12" height="9" rx="2" fill={T.gold}/>
      <rect x="94" y="47" width="4" height="5" rx="1" fill={T.goldP}/>
      <rect x="91" y="52" width="10" height="3" rx="1" fill={T.gold}/>
      {/* Legs */}
      <rect x="48" y="102" width="10" height="28" rx="5" fill={T.navy2}/>
      <rect x="62" y="102" width="10" height="28" rx="5" fill={T.navy2}/>
      {/* Shoes */}
      <ellipse cx="53" cy="132" rx="9" ry="5" fill={T.charcoal}/>
      <ellipse cx="67" cy="132" rx="9" ry="5" fill={T.charcoal}/>
      {/* Neck */}
      <rect x="55" y="60" width="10" height="14" rx="5" fill="#C68642"/>
      {/* Head */}
      <ellipse cx="60" cy="46" rx="22" ry="22" fill="#C68642"/>
      {/* Hair afro */}
      <ellipse cx="60" cy="35" rx="20" ry="16" fill={T.charcoal}/>
      <ellipse cx="45" cy="42" rx="10" ry="12" fill={T.charcoal}/>
      <ellipse cx="75" cy="42" rx="10" ry="12" fill={T.charcoal}/>
      {/* Face */}
      <ellipse cx="52" cy="46" rx="3" ry="3.5" fill={T.charcoal}/>
      <ellipse cx="68" cy="46" rx="3" ry="3.5" fill={T.charcoal}/>
      <circle cx="53" cy="45" r="1" fill={T.white}/>
      <circle cx="69" cy="45" r="1" fill={T.white}/>
      <path d="M52 54 Q60 60 68 54" stroke={T.charcoal} strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      {/* Confetti */}
      {[[20,30,T.gold],[100,25,T.sage],[15,60,T.navy],[105,55,T.goldL],[30,15,T.sage]].map(([x,y,c],i) => (
        <rect key={i} x={x} y={y} width="5" height="5" rx="1" fill={c}
          transform={`rotate(${i*30} ${x+2.5} ${y+2.5})`}/>
      ))}
    </svg>
  );
  return null;
};

const IlluBank = ({ w = 100, h = 80 }) => (
  <svg width={w} height={h} viewBox="0 0 100 80" fill="none">
    <rect x="5" y="68" width="90" height="8" rx="4" fill={T.navy2}/>
    <rect x="10" y="62" width="80" height="8" rx="3" fill={T.navy}/>
    {/* Columns */}
    {[18,34,50,66,82].map(x => (
      <rect key={x} x={x} y="30" width="8" height="34" rx="2" fill={T.navy}/>
    ))}
    {/* Pediment */}
    <path d="M5 32 L50 10 L95 32Z" fill={T.navy2}/>
    <path d="M10 30 L50 14 L90 30Z" fill={T.navy}/>
    {/* Star in pediment */}
    <polygon points="50,18 52,23 57,23 53,26 55,31 50,28 45,31 47,26 43,23 48,23"
      fill={T.gold}/>
  </svg>
);

const IlluCoin3D = ({ w = 80, h = 80 }) => (
  <svg width={w} height={h} viewBox="0 0 80 80" fill="none">
    <defs>
      <radialGradient id="coinGrad" cx="35%" cy="35%">
        <stop offset="0%" stopColor="#F0D080"/>
        <stop offset="60%" stopColor="#C4963A"/>
        <stop offset="100%" stopColor="#8B6520"/>
      </radialGradient>
      <radialGradient id="coinFace" cx="40%" cy="40%">
        <stop offset="0%" stopColor="#F5D875"/>
        <stop offset="100%" stopColor="#C4963A"/>
      </radialGradient>
    </defs>
    {/* Shadow */}
    <ellipse cx="40" cy="72" rx="22" ry="5" fill="rgba(10,22,40,0.12)"/>
    {/* Coin edge */}
    <ellipse cx="40" cy="42" rx="30" ry="10" fill="#8B6520"/>
    <rect x="10" y="32" width="60" height="10" fill="#A07828"/>
    {/* Coin face */}
    <ellipse cx="40" cy="32" rx="30" ry="30" fill="url(#coinGrad)"/>
    <ellipse cx="40" cy="32" rx="26" ry="26" fill="url(#coinFace)"/>
    {/* $ symbol */}
    <text x="40" y="40" textAnchor="middle" fill="#7A5010" fontSize="24"
      fontFamily="Cormorant Garamond" fontWeight="700">$</text>
    {/* Shine */}
    <ellipse cx="32" cy="22" rx="8" ry="5" fill="rgba(255,255,255,0.35)"
      transform="rotate(-30 32 22)"/>
  </svg>
);

const IlluTarget = ({ w = 80, h = 80 }) => (
  <svg width={w} height={h} viewBox="0 0 80 80" fill="none">
    <circle cx="40" cy="40" r="36" fill={T.redL}/>
    <circle cx="40" cy="40" r="26" fill={`${T.red}15`}/>
    <circle cx="40" cy="40" r="16" fill={`${T.red}25`}/>
    <circle cx="40" cy="40" r="7" fill={T.red}/>
    {/* Arrow */}
    <line x1="65" y1="15" x2="44" y2="36" stroke={T.navy} strokeWidth="2.5" strokeLinecap="round"/>
    <polygon points="44,30 44,42 54,36" fill={T.navy}/>
    <line x1="65" y1="15" x2="70" y2="8" stroke={T.navy} strokeWidth="2" strokeLinecap="round"/>
    <line x1="65" y1="15" x2="72" y2="18" stroke={T.navy} strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const IlluRocket3D = ({ w = 90, h = 110 }) => (
  <svg width={w} height={h} viewBox="0 0 90 110" fill="none">
    <defs>
      <linearGradient id="rocketBody" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={T.navy3}/>
        <stop offset="100%" stopColor={T.navy}/>
      </linearGradient>
      <linearGradient id="flame" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#F59E0B"/>
        <stop offset="100%" stopColor="#EF4444" stopOpacity="0"/>
      </linearGradient>
    </defs>
    {/* Flame */}
    <ellipse cx="45" cy="96" rx="12" ry="18" fill="url(#flame)"/>
    <ellipse cx="45" cy="92" rx="7" ry="10" fill="#FCD34D" opacity="0.8"/>
    {/* Body */}
    <path d="M45 10 C45 10 68 36 68 62 L45 76 L22 62 C22 36 45 10 45 10Z"
      fill="url(#rocketBody)"/>
    {/* Window */}
    <circle cx="45" cy="44" r="10" fill={T.navy3}/>
    <circle cx="45" cy="44" r="8" fill={`${T.gold}30`}/>
    <circle cx="45" cy="44" r="5" fill={T.gold} opacity="0.6"/>
    <circle cx="43" cy="42" r="2" fill="rgba(255,255,255,0.5)"/>
    {/* Wings */}
    <path d="M22 62 L8 80 L22 72Z" fill={T.navy2}/>
    <path d="M68 62 L82 80 L68 72Z" fill={T.navy2}/>
    {/* Wing detail */}
    <path d="M22 65 L12 76" stroke={T.gold} strokeWidth="1" opacity="0.5"/>
    <path d="M68 65 L78 76" stroke={T.gold} strokeWidth="1" opacity="0.5"/>
    {/* Stripe */}
    <rect x="36" y="58" width="18" height="5" rx="2" fill={T.gold} opacity="0.8"/>
    {/* Stars around */}
    {[[15,20],[75,30],[10,55],[82,50]].map(([x,y],i) => (
      <circle key={i} cx={x} cy={y} r={i%2===0?2:1.5} fill={T.goldL} opacity="0.6"/>
    ))}
  </svg>
);

const IlluCompound = ({ w = 260, h = 140 }) => (
  <svg width={w} height={h} viewBox="0 0 260 140" fill="none">
    <rect width="260" height="140" rx="12" fill={T.navy}/>
    {/* Grid */}
    {[30,60,90,120].map(y => (
      <line key={y} x1="50" y1={y} x2="245" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
    ))}
    {/* Exponential curve fill */}
    <path d="M50 120 Q90 118 120 110 Q160 95 190 70 Q220 42 245 15 L245 130 L50 130Z"
      fill={`${T.gold}18`}/>
    {/* Curve */}
    <path d="M50 120 Q90 118 120 110 Q160 95 190 70 Q220 42 245 15"
      stroke={T.gold} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    {/* Key points */}
    {[[50,120,"Auj."],[120,110,"Yr 5"],[190,70,"Yr 20"],[245,15,"Yr 40"]].map(([x,y,l],i) => (
      <g key={i}>
        <circle cx={x} cy={y} r={i===3?6:4} fill={T.gold}/>
        {i===3 && <circle cx={x} cy={y} r="10" fill={`${T.gold}30`}/>}
        <text x={x} y={y-10} fill={T.goldL} fontSize="9" textAnchor="middle"
          fontFamily="DM Sans" fontWeight="600">{l}</text>
      </g>
    ))}
    {/* Labels */}
    <text x="245" y="30" fill={T.gold} fontSize="13" textAnchor="end"
      fontFamily="DM Mono" fontWeight="500">$4,526</text>
    <text x="50" y="135" fill={T.mist} fontSize="10" textAnchor="middle"
      fontFamily="DM Sans">$100</text>
    {/* Badge */}
    <rect x="8" y="8" width="42" height="20" rx="10" fill={T.gold}/>
    <text x="29" y="22" fill={T.navy} fontSize="9" textAnchor="middle"
      fontFamily="DM Sans" fontWeight="700">10%/an</text>
  </svg>
);

const IlluShield = ({ w = 70, h = 80 }) => (
  <svg width={w} height={h} viewBox="0 0 70 80" fill="none">
    <defs>
      <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={T.navy2}/>
        <stop offset="100%" stopColor={T.navy}/>
      </linearGradient>
    </defs>
    <path d="M35 4 L62 16 L62 42 Q62 62 35 76 Q8 62 8 42 L8 16 Z" fill="url(#shieldGrad)"/>
    <path d="M35 12 L55 22 L55 42 Q55 56 35 67 Q15 56 15 42 L15 22 Z"
      fill="none" stroke={T.gold} strokeWidth="1.5" opacity="0.5"/>
    {/* Checkmark */}
    <path d="M22 40 L31 50 L48 30" stroke={T.gold} strokeWidth="3"
      strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>
);

/* ── Premium Icon components (SVG, no emoji) ─────────────── */
const Icon = {
  Chart: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect x="1" y="11" width="4" height="8" rx="1" fill="currentColor" opacity="0.5"/>
      <rect x="7" y="7" width="4" height="12" rx="1" fill="currentColor" opacity="0.7"/>
      <rect x="13" y="3" width="4" height="16" rx="1" fill="currentColor"/>
      <path d="M2 9 L8 5 L14 7" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    </svg>
  ),
  Target: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="10" cy="10" r="6" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
      <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" opacity="0.4"/>
      <circle cx="10" cy="10" r="1.5" fill="currentColor"/>
    </svg>
  ),
  Star: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <polygon points="10,2 12.5,7.5 18,8 14,12 15.5,18 10,15 4.5,18 6,12 2,8 7.5,7.5" fill="currentColor"/>
    </svg>
  ),
  Rocket: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 2 C10 2 15 7 15 13 L10 16 L5 13 C5 7 10 2 10 2Z" fill="currentColor" opacity="0.8"/>
      <circle cx="10" cy="9" r="2.5" fill="currentColor" opacity="0.4"/>
      <circle cx="10" cy="9" r="1.5" fill="currentColor"/>
      <path d="M5 13 L2 17 L6 15Z" fill="currentColor" opacity="0.6"/>
      <path d="M15 13 L18 17 L14 15Z" fill="currentColor" opacity="0.6"/>
    </svg>
  ),
  Book: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect x="3" y="2" width="7" height="16" rx="1" fill="currentColor" opacity="0.5"/>
      <rect x="10" y="2" width="7" height="16" rx="1" fill="currentColor" opacity="0.8"/>
      <line x1="10" y1="2" x2="10" y2="18" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  ),
  Trophy: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M6 3 L14 3 L14 11 Q14 16 10 17 Q6 16 6 11 Z" fill="currentColor" opacity="0.8"/>
      <path d="M6 6 Q2 6 2 10 Q2 13 6 13" stroke="currentColor" strokeWidth="1.5" fill="none"/>
      <path d="M14 6 Q18 6 18 10 Q18 13 14 13" stroke="currentColor" strokeWidth="1.5" fill="none"/>
      <rect x="9" y="17" width="2" height="3" fill="currentColor" opacity="0.6"/>
      <rect x="6" y="19" width="8" height="1.5" rx="0.75" fill="currentColor"/>
    </svg>
  ),
  Lock: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect x="4" y="9" width="12" height="9" rx="2" fill="currentColor" opacity="0.8"/>
      <path d="M7 9 L7 7 Q7 3 10 3 Q13 3 13 7 L13 9" stroke="currentColor" strokeWidth="1.8" fill="none"/>
      <circle cx="10" cy="14" r="1.5" fill="currentColor" opacity="0.4"/>
    </svg>
  ),
  Check: () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8 L6.5 11.5 L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Arrow: ({ dir = "right" }) => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
      style={{ transform: dir === "left" ? "rotate(180deg)" : "none" }}>
      <path d="M3 8 L13 8 M9 4 L13 8 L9 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
};

/* ── Shared UI components ─────────────────────────────────── */
const Badge = ({ label, variant = "gold", small = false }) => {
  const variants = {
    gold:  { bg: T.goldPP, color: T.gold,  border: T.goldP },
    navy:  { bg: T.cloud,  color: T.navy,  border: T.cloud },
    sage:  { bg: T.sageLL, color: T.sage,  border: T.sageL },
    green: { bg: T.greenL, color: T.green, border: T.greenL },
  };
  const v = variants[variant] || variants.gold;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      background: v.bg, color: v.color, border: `1px solid ${v.border}`,
      borderRadius: 30, padding: small ? "3px 10px" : "5px 14px",
      fontFamily: "'DM Sans',sans-serif", fontWeight: 600,
      fontSize: small ? 10 : 11, letterSpacing: "0.4px", textTransform: "uppercase",
    }}>{label}</span>
  );
};

const ProgressRing = ({ pct, size = 56, color = T.gold, bg = T.cloud, label }) => {
  const r = (size - 8) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={bg} strokeWidth="5"/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="5"
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
          transform={`rotate(-90 ${size/2} ${size/2})`}
          style={{ transition: "stroke-dasharray 0.6s ease" }}/>
      </svg>
      {label && (
        <div style={{
          position: "absolute", inset: 0, display: "flex", alignItems: "center",
          justifyContent: "center", fontFamily: "'DM Mono',monospace",
          fontSize: 11, fontWeight: 500, color: T.navy,
        }}>{label}</div>
      )}
    </div>
  );
};

const Card = ({ children, style: s = {}, hover = true }) => {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => hover && setHov(true)}
      onMouseLeave={() => hover && setHov(false)}
      style={{
        background: T.white, borderRadius: 20,
        border: `1px solid ${hov ? T.goldP : "rgba(10,22,40,0.06)"}`,
        boxShadow: hov ? shadow.lg : shadow.sm,
        transition: "all 0.25s cubic-bezier(0.4,0,0.2,1)",
        transform: hov ? "translateY(-2px)" : "none",
        ...s,
      }}
    >{children}</div>
  );
};

const GlassCard = ({ children, style: s = {} }) => (
  <div style={{
    background: "rgba(255,255,255,0.12)", backdropFilter: "blur(16px)",
    border: "1px solid rgba(255,255,255,0.2)", borderRadius: 20, ...s,
  }}>{children}</div>
);

const WLine = ({ label, lines = 1, hint }) => (
  <div style={{ marginBottom: 18 }}>
    {label && (
      <div style={{
        fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 11,
        color: T.mist, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.6px",
      }}>{label}</div>
    )}
    {hint && (
      <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: T.mist, marginBottom: 8, fontStyle: "italic" }}>{hint}</div>
    )}
    {Array.from({ length: lines }).map((_, i) => (
      <div key={i} style={{
        height: 40, borderBottom: `1.5px solid ${T.cloud}`,
        marginBottom: 6, background: T.cream, borderRadius: "6px 6px 0 0",
        transition: "border-color 0.2s",
      }}/>
    ))}
  </div>
);

const CheckBox = ({ text, checked = false }) => {
  const [c, setC] = useState(checked);
  return (
    <div onClick={() => setC(!c)} style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 12, cursor: "pointer" }}>
      <div style={{
        width: 22, height: 22, borderRadius: 6, flexShrink: 0, marginTop: 1,
        background: c ? T.navy : T.white,
        border: `2px solid ${c ? T.navy : T.cloud}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all 0.2s", color: T.white,
      }}>
        {c && <Icon.Check/>}
      </div>
      <span style={{
        fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: c ? T.mist : T.charcoal,
        lineHeight: 1.5, textDecoration: c ? "line-through" : "none", transition: "all 0.2s",
      }}>{text}</span>
    </div>
  );
};

const Stat = ({ label, value, sub, color }) => (
  <div style={{ textAlign: "center" }}>
    <div style={{
      fontFamily: "'Cormorant Garamond',serif", fontWeight: 700,
      fontSize: 28, color: color || T.navy, lineHeight: 1,
    }}>{value}</div>
    <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 11, color: T.mist, marginTop: 4, textTransform: "uppercase", letterSpacing: "0.5px" }}>{label}</div>
    {sub && <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, color: color || T.green, marginTop: 2 }}>{sub}</div>}
  </div>
);

const SectionTitle = ({ children, sub }) => (
  <div style={{ marginBottom: 24 }}>
    <h2 style={{
      fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 28,
      color: T.navy, margin: 0, lineHeight: 1.2,
    }}>{children}</h2>
    {sub && <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: T.mist, margin: "8px 0 0", lineHeight: 1.6 }}>{sub}</p>}
  </div>
);

const QuoteBlock = ({ quote, author }) => (
  <div style={{
    background: T.navy, borderRadius: 20, padding: "28px 32px", marginBottom: 20,
    position: "relative", overflow: "hidden",
  }}>
    <div style={{
      position: "absolute", top: -16, left: 16,
      fontFamily: "'Cormorant Garamond',serif", fontSize: 80,
      color: T.gold, opacity: 0.15, lineHeight: 1, userSelect: "none",
    }}>"</div>
    <p style={{
      fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic",
      fontSize: 20, color: T.white, lineHeight: 1.7, margin: "0 0 16px",
    }}>{quote}</p>
    <div style={{
      fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 12,
      color: T.gold, letterSpacing: "0.5px",
    }}>— {author}</div>
  </div>
);

const NavBar = ({ current, total, label, onPrev, onNext, onMenu }) => (
  <div style={{
    position: "sticky", top: 0, zIndex: 100,
    background: `${T.white}F0`, backdropFilter: "blur(20px)",
    borderBottom: `1px solid ${T.cloud}`,
    padding: "14px 20px", display: "flex", alignItems: "center",
    justifyContent: "space-between",
  }}>
    <button onClick={onPrev} disabled={current === 0} style={{
      width: 40, height: 40, borderRadius: 12, border: `1px solid ${T.cloud}`,
      background: current === 0 ? T.cream : T.navy, color: current === 0 ? T.mist : T.white,
      cursor: current === 0 ? "default" : "pointer", display: "flex", alignItems: "center",
      justifyContent: "center", transition: "all 0.2s",
    }}><Icon.Arrow dir="left"/></button>

    <button onClick={onMenu} style={{
      display: "flex", alignItems: "center", gap: 8,
      background: T.cream, border: `1px solid ${T.cloud}`,
      borderRadius: 20, padding: "8px 16px", cursor: "pointer",
    }}>
      <div style={{
        fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 12, color: T.navy,
        maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
      }}>{label}</div>
      <div style={{
        fontFamily: "'DM Mono',monospace", fontSize: 10, color: T.mist,
        background: T.cloud, borderRadius: 8, padding: "2px 6px",
      }}>{current + 1}/{total}</div>
    </button>

    <button onClick={onNext} disabled={current === total - 1} style={{
      width: 40, height: 40, borderRadius: 12, border: `1px solid ${T.cloud}`,
      background: current === total - 1 ? T.cream : T.navy,
      color: current === total - 1 ? T.mist : T.white,
      cursor: current === total - 1 ? "default" : "pointer", display: "flex",
      alignItems: "center", justifyContent: "center", transition: "all 0.2s",
    }}><Icon.Arrow/></button>
  </div>
);

const ProgressStrip = ({ pct }) => (
  <div style={{ height: 2, background: T.cloud }}>
    <div style={{ height: "100%", width: `${pct}%`, background: `linear-gradient(90deg, ${T.navy}, ${T.gold})`, transition: "width 0.5s ease" }}/>
  </div>
);

/* ── Menu overlay ─────────────────────────────────────────── */
const MenuOverlay = ({ open, onClose, pages, current, onNav }) => {
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 300, display: "flex" }} onClick={onClose}>
      <div style={{ flex: 1, background: "rgba(10,22,40,0.5)" }}/>
      <div style={{
        width: "82%", maxWidth: 340, background: T.white, overflowY: "auto",
        boxShadow: shadow.xl, padding: "24px 0",
      }} onClick={e => e.stopPropagation()}>
        <div style={{ padding: "0 24px 20px", borderBottom: `1px solid ${T.cloud}` }}>
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 22, color: T.navy }}>
            Future Wealth Kids
          </div>
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: T.mist, marginTop: 2 }}>
            MDPL Publishing
          </div>
        </div>
        <div style={{ padding: "16px 16px 0" }}>
          {pages.map((pg, i) => (
            <div key={i} onClick={() => { onNav(i); onClose(); }} style={{
              padding: "11px 14px", borderRadius: 12, marginBottom: 4,
              background: i === current ? T.navy : "transparent",
              cursor: "pointer", display: "flex", alignItems: "center", gap: 12,
              transition: "background 0.15s",
            }}
            onMouseEnter={e => i !== current && (e.currentTarget.style.background = T.cream)}
            onMouseLeave={e => i !== current && (e.currentTarget.style.background = "transparent")}
            >
              <div style={{
                width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                background: i === current ? T.gold : T.cloud,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "'DM Mono',monospace", fontWeight: 600, fontSize: 11,
                color: i === current ? T.navy : T.mist,
              }}>{i + 1}</div>
              <span style={{
                fontFamily: "'DM Sans',sans-serif", fontWeight: i === current ? 600 : 400,
                fontSize: 13, color: i === current ? T.white : T.charcoal,
              }}>{pg.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ════════════════════════════════════════════════════════════
   PAGE COMPONENTS
═══════════════════════════════════════════════════════════ */

/* ── Cover ───────────────────────────────────────────────── */
function Cover() {
  return (
    <div style={{ minHeight: "100vh", background: T.navy, position: "relative", overflow: "hidden" }}>
      {/* Background texture — geometric grid */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.04 }}>
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)"/>
      </svg>

      {/* Gold accent circle */}
      <div style={{
        position: "absolute", top: -200, right: -200,
        width: 500, height: 500, borderRadius: "50%",
        background: `radial-gradient(circle, ${T.gold}20, transparent 70%)`,
      }}/>
      <div style={{
        position: "absolute", bottom: -100, left: -150,
        width: 400, height: 400, borderRadius: "50%",
        background: `radial-gradient(circle, ${T.sage}15, transparent 70%)`,
      }}/>

      {/* Top bar */}
      <div style={{ padding: "20px 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 13, color: T.gold, letterSpacing: "2px" }}>FUTURE WEALTH</div>
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: "1px" }}>KIDS  ·  MDPL PUBLISHING</div>
        </div>
        <Badge label="Édition Premium" variant="gold" small/>
      </div>

      {/* Hero */}
      <div style={{ padding: "20px 28px 40px" }}>
        {/* Illustration group */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 8, marginBottom: 28 }}>
          <div style={{ opacity: 0.85 }}><IlluCharacter pose="study" w={110} h={130}/></div>
          <div style={{ marginBottom: 20 }}><IlluRocket3D w={80} h={100}/></div>
          <div style={{ opacity: 0.85 }}><IlluCharacter pose="celebrate" w={100} h={130}/></div>
        </div>

        {/* Title */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: T.goldL, letterSpacing: "3px", marginBottom: 10, textTransform: "uppercase" }}>Mon Premier</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 52, color: T.white, margin: 0, lineHeight: 1, letterSpacing: "-1px" }}>
            Livre<br/>
            <span style={{ color: T.gold }}>d'Investis&shy;sement</span>
          </h1>
          <div style={{ width: 48, height: 2, background: T.gold, margin: "20px auto", borderRadius: 2 }}/>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.55)", margin: 0, letterSpacing: "0.5px" }}>
            Apprendre · Investir · Grandir
          </p>
        </div>

        {/* Stats row */}
        <GlassCard style={{ padding: "20px 24px", marginBottom: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-around" }}>
            {[["20","Chapitres"],["50+","Activités"],["8–14","Ans"]].map(([v,l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 26, color: T.white }}>{v}</div>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: "rgba(255,255,255,0.45)", textTransform: "uppercase", letterSpacing: "0.8px", marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Name card */}
        <GlassCard style={{ padding: "24px", marginBottom: 20 }}>
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: "2px", marginBottom: 12, textTransform: "uppercase" }}>Ce livre appartient à</div>
          <div style={{ borderBottom: "1px solid rgba(255,255,255,0.2)", height: 36, marginBottom: 16 }}/>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {["Date de naissance","Âge"].map(l => (
              <div key={l}>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: "rgba(255,255,255,0.3)", marginBottom: 6, letterSpacing: "0.5px" }}>{l}</div>
                <div style={{ borderBottom: "1px solid rgba(255,255,255,0.15)", height: 28 }}/>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Promise */}
        <GlassCard style={{ padding: "20px 24px" }}>
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 10, color: T.gold, letterSpacing: "2px", marginBottom: 10, textTransform: "uppercase" }}>Ma Promesse d'Investisseur(e)</div>
          <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic", fontSize: 16, color: "rgba(255,255,255,0.75)", margin: "0 0 14px", lineHeight: 1.7 }}>
            « Je m'engage à apprendre, à être patient(e), à rêver grand et à construire mon avenir financier pas à pas. »
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {["Signature","Date"].map(l => (
              <div key={l}>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: "rgba(255,255,255,0.3)", marginBottom: 6 }}>{l}</div>
                <div style={{ borderBottom: "1px solid rgba(255,255,255,0.15)", height: 28 }}/>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Bottom */}
      <div style={{ padding: "16px 28px", borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between" }}>
        <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: "rgba(255,255,255,0.3)" }}>© MDPL Publishing</div>
        <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, color: T.gold }}>futurewealth.ca</div>
      </div>
    </div>
  );
}

/* ── TOC ─────────────────────────────────────────────────── */
function TOC({ onNav }) {
  const chapters = [
    { icon: Icon.Book, label: "Bienvenue dans ton aventure" },
    { icon: Icon.Target, label: "Qu'est-ce qu'un rêve ?" },
    { icon: Icon.Rocket, label: "Ton futur idéal" },
    { icon: Icon.Chart, label: "Qu'est-ce que l'argent ?" },
    { icon: Icon.Chart, label: "Qu'est-ce qu'investir ?" },
    { icon: Icon.Book, label: "Qu'est-ce qu'une entreprise ?" },
    { icon: Icon.Star, label: "Les entreprises que tu connais" },
    { icon: Icon.Chart, label: "Comment l'argent grandit" },
    { icon: Icon.Chart, label: "Les actions et la Bourse" },
    { icon: Icon.Trophy, label: "Mon certificat d'investisseur" },
    { icon: Icon.Target, label: "Mon suivi d'investissements" },
    { icon: Icon.Star, label: "Mes entreprises préférées" },
    { icon: Icon.Rocket, label: "Si je créais une entreprise…" },
    { icon: Icon.Target, label: "Mes objectifs à 18 ans" },
    { icon: Icon.Book, label: "Ce que j'ai appris" },
    { icon: Icon.Book, label: "Lettre à mon futur moi" },
    { icon: Icon.Chart, label: "Pages d'investissement annuel" },
    { icon: Icon.Chart, label: "Les intérêts composés" },
    { icon: Icon.Target, label: "Dépenser ou investir ?" },
    { icon: Icon.Trophy, label: "Rêve grand — Bilan final" },
  ];
  return (
    <div style={{ background: T.cream, minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ background: T.navy, padding: "40px 24px 32px" }}>
        <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: T.gold, letterSpacing: "3px", marginBottom: 8, textTransform: "uppercase" }}>Future Wealth Kids</div>
        <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 36, color: T.white, margin: 0 }}>Table des Matières</h1>
        <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.45)", margin: "8px 0 0" }}>20 chapitres · Ton voyage complet</p>
      </div>

      <div style={{ padding: "24px 20px" }}>
        {chapters.map((ch, i) => {
          const Ic = ch.icon;
          return (
            <div key={i} onClick={() => onNav(i + 2)}
              style={{
                display: "flex", alignItems: "center", gap: 14, padding: "14px 16px",
                background: T.white, borderRadius: 14, marginBottom: 6, cursor: "pointer",
                border: "1px solid transparent", transition: "all 0.2s",
                boxShadow: shadow.sm,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.border = `1px solid ${T.goldP}`;
                e.currentTarget.style.transform = "translateX(4px)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.border = "1px solid transparent";
                e.currentTarget.style.transform = "none";
              }}
            >
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: i < 5 ? T.navy : i < 10 ? T.goldPP : i < 15 ? T.sageLL : T.greenL,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: i < 5 ? T.white : i < 10 ? T.gold : i < 15 ? T.sage : T.green,
                flexShrink: 0,
              }}><Ic/></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 13, color: T.charcoal }}>{ch.label}</div>
              </div>
              <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: T.mist }}>{(i*2+3).toString().padStart(2,"0")}</div>
              <div style={{ color: T.mist }}><Icon.Arrow/></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Chapter 1 — Bienvenue ─────────────────────────────── */
function Ch1() {
  return (
    <div style={{ background: T.cream, minHeight: "100vh" }}>
      {/* Chapter hero */}
      <div style={{ background: T.navy, padding: "36px 24px 32px", position: "relative", overflow: "hidden" }}>
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.04 }}>
          <defs><pattern id="g2" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0L0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/></pattern></defs>
          <rect width="100%" height="100%" fill="url(#g2)"/>
        </svg>
        <div style={{ position: "absolute", right: 16, bottom: 0 }}>
          <IlluCharacter pose="study" w={100} h={120}/>
        </div>
        <Badge label="Chapitre 01" variant="gold" small/>
        <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 34, color: T.white, margin: "12px 0 8px", lineHeight: 1.2 }}>
          Bienvenue dans<br/>ton aventure !
        </h1>
        <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)", margin: 0 }}>La première étape d'un long voyage</p>
      </div>

      <div style={{ padding: "24px 20px", display: "flex", flexDirection: "column", gap: 16 }}>
        <QuoteBlock
          quote="Warren Buffett a acheté sa première action à 11 ans avec 114 $. Il est devenu l'un des hommes les plus riches du monde grâce à la patience et à l'investissement."
          author="Warren Buffett — Investisseur légendaire"
        />

        <Card style={{ padding: "22px 22px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
            <div style={{ color: T.navy }}><Icon.Target/></div>
            <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 20, color: T.navy, margin: 0 }}>Dans ce livre, tu vas :</h3>
          </div>
          {["Découvrir comment fonctionne l'argent","Apprendre ce qu'est une action boursière","Connaître des entreprises mondiales célèbres","Fixer tes objectifs financiers personnels","Écrire ta lettre à ton futur toi","Suivre tes premiers investissements réels"].map((t, i) => (
            <CheckBox key={i} text={t}/>
          ))}
        </Card>

        <Card style={{ padding: "22px" }}>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 20, color: T.navy, margin: "0 0 16px" }}>Activité — Qui es-tu ?</h3>
          <WLine label="Mon prénom"/>
          <WLine label="Mon âge"/>
          <WLine label="Ce qui me rend unique"/>
          <WLine label="Pourquoi j'apprends l'investissement" lines={2}/>
        </Card>

        {/* Inspirations */}
        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 18, color: T.navy, margin: "4px 0 12px" }}>Ils ont commencé jeunes eux aussi</div>
        {[
          ["Warren Buffett","Investisseur","Première action à 11 ans"],
          ["Steve Jobs","Apple","Fondé à 21 ans dans un garage"],
          ["Malala Yousafzai","Activiste","Prix Nobel à 17 ans"],
        ].map(([name, role, fact]) => (
          <Card key={name} style={{ padding: "16px 18px", display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: T.navy, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: T.gold }}>
              <Icon.Star/>
            </div>
            <div>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 14, color: T.navy }}>{name}</div>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: T.mist, textTransform: "uppercase", letterSpacing: "0.5px" }}>{role}</div>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: T.slate, marginTop: 2 }}>{fact}</div>
            </div>
          </Card>
        ))}

        <Card style={{ padding: "22px", background: T.goldPP, border: `1px solid ${T.goldP}` }} hover={false}>
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 11, color: T.gold, letterSpacing: "1px", textTransform: "uppercase", marginBottom: 10 }}>Mes 3 mots pour mon futur</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
            {["Mot 1","Mot 2","Mot 3"].map(m => (
              <div key={m} style={{ background: T.white, borderRadius: 12, padding: "14px 10px", border: `1px solid ${T.goldP}` }}>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: T.mist, marginBottom: 10, letterSpacing: "0.5px" }}>{m}</div>
                <div style={{ borderBottom: `1.5px solid ${T.goldP}`, height: 28 }}/>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ── Chapter 4 — L'Argent ────────────────────────────────── */
function Ch4() {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ["Historique","Usage","Budget"];
  return (
    <div style={{ background: T.cream, minHeight: "100vh" }}>
      <div style={{ background: T.navy, padding: "36px 24px 32px", position: "relative", overflow: "hidden" }}>
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.04 }}>
          <defs><pattern id="g3" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0L0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/></pattern></defs>
          <rect width="100%" height="100%" fill="url(#g3)"/>
        </svg>
        <div style={{ position: "absolute", right: 20, bottom: 10 }}><IlluCoin3D w={80} h={80}/></div>
        <Badge label="Chapitre 04" variant="gold" small/>
        <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 34, color: T.white, margin: "12px 0 8px", lineHeight: 1.2 }}>Qu'est-ce que<br/>l'argent ?</h1>
        <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)", margin: 0 }}>L'histoire de l'argent en 60 secondes</p>
      </div>

      <div style={{ padding: "20px" }}>
        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, background: T.white, borderRadius: 14, padding: 4, marginBottom: 20, boxShadow: shadow.sm }}>
          {tabs.map((t, i) => (
            <button key={t} onClick={() => setActiveTab(i)} style={{
              flex: 1, padding: "9px 4px", border: "none", cursor: "pointer",
              borderRadius: 10, fontFamily: "'DM Sans',sans-serif", fontWeight: 600,
              fontSize: 12, transition: "all 0.2s",
              background: activeTab === i ? T.navy : "transparent",
              color: activeTab === i ? T.white : T.mist,
            }}>{t}</button>
          ))}
        </div>

        {activeTab === 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              ["Le Troc","Antiquité","Échange de biens : vaches, blé, poissons — impossible à transporter !","#F5E4C0"],
              ["Les Pièces","–600 av. J.-C.","Premières monnaies en métal. Lydiens et Grecs les adoptent.","#E8F0E9"],
              ["Les Billets","XVII siècle","Un papier garantissant de l'or en banque. Révolution !","#EEF2F7"],
              ["Numérique","Aujourd'hui","Cartes, virements, cryptomonnaies — l'argent invisible.",T.cloud],
            ].map(([title, era, desc, bg]) => (
              <Card key={title} style={{ padding: "18px 20px", display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: bg, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <IlluBank w={28} h={22}/>
                </div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <span style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 14, color: T.navy }}>{title}</span>
                    <Badge label={era} variant="navy" small/>
                  </div>
                  <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: T.slate, margin: 0, lineHeight: 1.5 }}>{desc}</p>
                </div>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              {[
                ["Dépenser","Acheter maintenant",T.redL,T.red],
                ["Épargner","Garder pour plus tard",T.sageLL,T.sage],
                ["Investir","Faire grandir",T.goldPP,T.gold],
              ].map(([title, sub, bg, color]) => (
                <Card key={title} style={{ padding: "18px 12px", textAlign: "center", background: bg }} hover={false}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 18, color, marginBottom: 4 }}>{title}</div>
                  <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: T.slate }}>{sub}</div>
                </Card>
              ))}
            </div>
            <QuoteBlock quote="Les personnes riches ne deviennent pas riches en gagnant plus. Elles le deviennent en investissant leur argent pour qu'il travaille pour elles." author="Principe fondamental de la richesse"/>
            <WLine label="Ce que l'argent représente pour moi" lines={2}/>
            <WLine label="Ce que je ferais avec 1 000 $ maintenant" lines={2}/>
          </div>
        )}

        {activeTab === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Card style={{ padding: "22px" }} hover={false}>
              <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 20, color: T.navy, margin: "0 0 16px" }}>La Règle 50 / 30 / 20</h3>
              {[["50%","Dépenses","Ce dont tu as besoin",T.red],["30%","Épargne","Pour tes projets futurs",T.navy],["20%","Investissement","Pour faire grandir ton argent",T.sage]].map(([pct, label, sub, color]) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderBottom: `1px solid ${T.cloud}` }}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 24, color, width: 52, flexShrink: 0 }}>{pct}</div>
                  <div>
                    <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 14, color: T.navy }}>{label}</div>
                    <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: T.mist }}>{sub}</div>
                  </div>
                </div>
              ))}
            </Card>
            <WLine label="Je reçois ($) par mois"/>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              <WLine label="Dépenses (50%)"/>
              <WLine label="Épargne (30%)"/>
              <WLine label="Investir (20%)"/>
            </div>
            <WLine label="Mon engagement ce mois-ci" lines={2}/>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Chapter 8 — Croissance ──────────────────────────────── */
function Ch8() {
  const [slider, setSlider] = useState(10);
  const data = [1,5,10,20,30,40];
  const vals = data.map(y => Math.round(100 * Math.pow(1 + slider/100, y)));

  return (
    <div style={{ background: T.cream, minHeight: "100vh" }}>
      <div style={{ background: T.navy, padding: "36px 24px 32px" }}>
        <Badge label="Chapitre 08" variant="gold" small/>
        <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 34, color: T.white, margin: "12px 0 8px", lineHeight: 1.2 }}>Comment<br/>l'argent grandit</h1>
        <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)", margin: "0 0 20px" }}>La magie des intérêts composés</p>
        <div style={{ display: "flex", justifyContent: "space-around" }}>
          {[["$100","Mise initiale"],["×"+ Math.round(vals[5]/100),"Multiplicateur"],["$"+vals[5].toLocaleString(),"Après 40 ans"]].map(([v,l]) => (
            <Stat key={l} value={v} label={l} color={T.gold}/>
          ))}
        </div>
      </div>

      <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: 16 }}>
        {/* Interactive calculator */}
        <Card style={{ padding: "22px" }}>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 20, color: T.navy, margin: "0 0 16px" }}>Simulateur de croissance</h3>
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: T.mist }}>Taux annuel</span>
              <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 14, color: T.navy, fontWeight: 500 }}>{slider}%</span>
            </div>
            <input type="range" min={2} max={20} value={slider} onChange={e => setSlider(+e.target.value)}
              style={{ width: "100%", accentColor: T.navy, height: 4 }}/>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, color: T.mist }}>2%</span>
              <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, color: T.mist }}>20%</span>
            </div>
          </div>
          {/* Mini bars */}
          {data.map((yr, i) => (
            <div key={yr} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <div style={{ width: 40, fontFamily: "'DM Mono',monospace", fontSize: 11, color: T.mist, flexShrink: 0 }}>{yr} ans</div>
              <div style={{ flex: 1, height: 12, background: T.cloud, borderRadius: 6, overflow: "hidden" }}>
                <div style={{
                  height: "100%", borderRadius: 6,
                  background: `linear-gradient(90deg, ${T.sage}, ${T.navy})`,
                  width: `${Math.min((vals[i]/vals[5])*100, 100)}%`,
                  transition: "width 0.3s ease",
                }}/>
              </div>
              <div style={{ width: 70, fontFamily: "'DM Mono',monospace", fontSize: 11, color: T.navy, textAlign: "right", fontWeight: 500 }}>
                ${vals[i].toLocaleString()}
              </div>
            </div>
          ))}
        </Card>

        {/* Growth chart */}
        <Card style={{ padding: "20px" }}>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 18, color: T.navy, margin: "0 0 14px" }}>La courbe de l'investisseur</h3>
          <IlluGrowth w="100%" h={160}/>
        </Card>

        {/* Rule of 72 */}
        <div style={{ background: T.navy, borderRadius: 20, padding: "24px", boxShadow: shadow.gold }}>
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: T.gold, letterSpacing: "2px", textTransform: "uppercase", marginBottom: 10 }}>Règle secrète</div>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 24, color: T.white, margin: "0 0 12px" }}>La Règle des 72</h3>
          <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 14, padding: "16px", textAlign: "center", marginBottom: 14 }}>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 28, color: T.gold, fontWeight: 700 }}>72 ÷ taux % = années</div>
            <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 4 }}>pour doubler ton argent</div>
          </div>
          {[[10,"7.2 ans"],[7,"10.3 ans"],[6,"12 ans"]].map(([r,t]) => (
            <div key={r} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.6)" }}>À {r}% par an</span>
              <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 13, color: T.goldL }}>{t}</span>
            </div>
          ))}
        </div>

        <Card style={{ padding: "22px" }}>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 20, color: T.navy, margin: "0 0 16px" }}>Calcule ton futur</h3>
          <WLine label="Je veux investir ($)"/>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <WLine label="Taux annuel (%)"/>
            <WLine label="Nombre d'années"/>
          </div>
          <WLine label="J'aurai environ ($)"/>
        </Card>
      </div>
    </div>
  );
}

/* ── Chapter 9 — Actions & Quiz ─────────────────────────── */
function Ch9() {
  const [quiz, setQuiz] = useState({ q: 0, score: 0, answered: false, sel: null, done: false });
  const questions = [
    { q: "Qu'est-ce qu'une action ?", opts: ["Une monnaie","Une part d'une entreprise","Un type de prêt","Une carte de crédit"], ans: 1 },
    { q: "Où achète-t-on des actions ?", opts: ["À la banque","Au supermarché","À la Bourse","À la poste"], ans: 2 },
    { q: "Que signifie 'AAPL' ?", opts: ["Un fruit","Amazon","Apple Inc.","Une banque"], ans: 2 },
    { q: "Qu'est-ce qu'un dividende ?", opts: ["Une dette","Une part des profits versée","Un impôt","Un prêt"], ans: 1 },
  ];
  const cur = questions[quiz.q];

  const answer = (i) => {
    if (quiz.answered) return;
    const correct = i === cur.ans;
    setQuiz(q => ({ ...q, answered: true, sel: i, score: correct ? q.score + 1 : q.score }));
  };
  const next = () => {
    if (quiz.q >= questions.length - 1) setQuiz(q => ({ ...q, done: true }));
    else setQuiz(q => ({ ...q, q: q.q + 1, answered: false, sel: null }));
  };

  return (
    <div style={{ background: T.cream, minHeight: "100vh" }}>
      <div style={{ background: T.navy, padding: "36px 24px 32px" }}>
        <Badge label="Chapitre 09" variant="gold" small/>
        <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 34, color: T.white, margin: "12px 0 8px", lineHeight: 1.2 }}>Les Actions<br/>et la Bourse</h1>
        <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)", margin: 0 }}>Deviens actionnaire d'une entreprise</p>
      </div>

      <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: 16 }}>
        {/* Pizza analogy */}
        <Card style={{ padding: "22px" }}>
          <Badge label="Analogie" variant="navy" small/>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 22, color: T.navy, margin: "12px 0 10px" }}>La pizza et les parts</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 14 }}>
            {[["L'entreprise","La pizza entière",T.navy],["Une action","Une part de pizza",T.gold],["Actionnaire","Le propriétaire d'une part",T.sage]].map(([t,s,c]) => (
              <div key={t} style={{ background: T.cream, borderRadius: 12, padding: "14px 10px", textAlign: "center" }}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 14, color: c, marginBottom: 4 }}>{t}</div>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: T.mist }}>{s}</div>
              </div>
            ))}
          </div>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: T.slate, margin: 0, lineHeight: 1.6 }}>
            Plus tu possèdes de parts, plus tu es propriétaire de l'entreprise. Si l'entreprise grandit, tes parts valent plus.
          </p>
        </Card>

        {/* How market works */}
        <Card style={{ padding: "22px" }}>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 20, color: T.navy, margin: "0 0 16px" }}>Comment ça fonctionne</h3>
          {[
            ["L'entreprise a besoin d'argent","Elle vend des parts au public"],
            ["Tu achètes des parts","Tu deviens actionnaire"],
            ["L'entreprise grandit","Tes parts valent plus"],
            ["Tu vends tes parts","Tu réalises ton profit"],
          ].map(([t,s],i) => (
            <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: 14 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: T.navy, display: "flex", alignItems: "center", justifyContent: "center", color: T.gold, fontFamily: "'DM Mono',monospace", fontWeight: 700, fontSize: 12, flexShrink: 0 }}>{i+1}</div>
              <div>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 14, color: T.navy }}>{t}</div>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: T.mist, marginTop: 2 }}>{s}</div>
              </div>
            </div>
          ))}
        </Card>

        {/* Portfolio chart */}
        <Card style={{ padding: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 20, color: T.navy, margin: 0 }}>Exemple de portefeuille</h3>
            <Badge label="Simulation" variant="sage" small/>
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}><IlluPortfolio w={200} h={200}/></div>
        </Card>

        {/* Quiz */}
        <div style={{ background: T.navy, borderRadius: 20, padding: "24px", boxShadow: shadow.gold }}>
          {quiz.done ? (
            <div style={{ textAlign: "center" }}>
              <IlluCharacter pose="celebrate" w={100} h={120}/>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 28, color: T.white, fontWeight: 700, margin: "12px 0 6px" }}>
                {quiz.score}/{questions.length} correct !
              </div>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.6)", marginBottom: 16 }}>
                {quiz.score === questions.length ? "Parfait ! Tu maîtrises les bases." : "Continue d'apprendre !"}
              </div>
              <button onClick={() => setQuiz({ q:0, score:0, answered:false, sel:null, done:false })} style={{
                background: T.gold, color: T.navy, border: "none", borderRadius: 12,
                padding: "12px 28px", fontFamily: "'DM Sans',sans-serif", fontWeight: 700,
                fontSize: 14, cursor: "pointer",
              }}>Recommencer</button>
            </div>
          ) : (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: T.gold, letterSpacing: "2px", textTransform: "uppercase" }}>Quiz · Question {quiz.q+1}/{questions.length}</div>
                <div style={{ display: "flex", gap: 4 }}>
                  {questions.map((_,i) => (
                    <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: i <= quiz.q ? T.gold : "rgba(255,255,255,0.2)" }}/>
                  ))}
                </div>
              </div>
              <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, color: T.white, fontWeight: 600, margin: "0 0 20px", lineHeight: 1.4 }}>{cur.q}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {cur.opts.map((opt, i) => {
                  let bg = "rgba(255,255,255,0.08)", border = "rgba(255,255,255,0.15)", color = T.white;
                  if (quiz.answered) {
                    if (i === cur.ans) { bg = `${T.sage}40`; border = T.sage; color = "#90EE90"; }
                    else if (i === quiz.sel && i !== cur.ans) { bg = "rgba(155,35,53,0.3)"; border = T.red; color = "#FF9090"; }
                  }
                  return (
                    <button key={i} onClick={() => answer(i)} style={{
                      background: bg, border: `1px solid ${border}`, borderRadius: 12,
                      padding: "13px 16px", textAlign: "left", cursor: quiz.answered ? "default" : "pointer",
                      fontFamily: "'DM Sans',sans-serif", fontSize: 14, color, transition: "all 0.2s",
                    }}>
                      <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, marginRight: 10, opacity: 0.6 }}>{String.fromCharCode(65+i)}</span>
                      {opt}
                    </button>
                  );
                })}
              </div>
              {quiz.answered && (
                <button onClick={next} style={{
                  width: "100%", marginTop: 14, background: T.gold, color: T.navy,
                  border: "none", borderRadius: 12, padding: "13px", fontFamily: "'DM Sans',sans-serif",
                  fontWeight: 700, fontSize: 14, cursor: "pointer",
                }}>
                  {quiz.q >= questions.length - 1 ? "Voir les résultats" : "Question suivante"}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Certificate ─────────────────────────────────────────── */
function Certificate() {
  return (
    <div style={{ background: T.cream, minHeight: "100vh", padding: "24px 20px" }}>
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <Badge label="Chapitre 10" variant="navy" small/>
        <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 30, color: T.navy, margin: "12px 0 0" }}>Mon Certificat</h1>
      </div>

      {/* Certificate */}
      <div style={{
        background: T.white, borderRadius: 24,
        border: `1px solid ${T.goldP}`,
        boxShadow: `0 0 0 4px ${T.goldPP}, ${shadow.xl}`,
        padding: "40px 28px", textAlign: "center", marginBottom: 24, position: "relative",
      }}>
        {/* Corner ornaments */}
        {[[0,0],[0,100],[100,0],[100,100]].map(([x,y],i) => (
          <div key={i} style={{
            position: "absolute",
            top: i < 2 ? 12 : "auto", bottom: i >= 2 ? 12 : "auto",
            left: x === 0 ? 12 : "auto", right: x === 100 ? 12 : "auto",
            width: 32, height: 32,
            borderTop: i < 2 ? `2px solid ${T.goldP}` : "none",
            borderBottom: i >= 2 ? `2px solid ${T.goldP}` : "none",
            borderLeft: x === 0 ? `2px solid ${T.goldP}` : "none",
            borderRight: x === 100 ? `2px solid ${T.goldP}` : "none",
            borderRadius: i === 0 ? "8px 0 0 0" : i === 1 ? "0 0 0 8px" : i === 2 ? "0 8px 0 0" : "0 0 8px 0",
          }}/>
        ))}

        <div style={{ marginBottom: 20 }}>
          <IlluShield w={60} h={70}/>
        </div>

        <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 10, color: T.mist, letterSpacing: "3px", marginBottom: 8, textTransform: "uppercase" }}>Certificat Officiel d'Investissement</div>
        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 32, color: T.navy, marginBottom: 6 }}>Félicitations</div>

        <div style={{ width: 40, height: 1, background: T.goldP, margin: "0 auto 16px" }}/>

        <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: T.mist, margin: "0 0 16px" }}>Ce certificat est décerné à</p>

        <div style={{ borderBottom: `1.5px solid ${T.goldP}`, width: "75%", margin: "0 auto 8px", height: 40, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, color: T.mist, fontStyle: "italic" }}>Ton prénom ici</span>
        </div>

        <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: T.mist, margin: "12px 0 16px", lineHeight: 1.6 }}>
          pour avoir complété le programme<br/>
          <strong style={{ color: T.navy, fontFamily: "'Cormorant Garamond',serif", fontSize: 16 }}>Future Wealth Kids</strong><br/>
          et être officiellement un(e)
        </p>

        <div style={{
          display: "inline-block", background: T.navy, color: T.gold,
          borderRadius: 30, padding: "12px 28px",
          fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 14,
          border: `1px solid ${T.goldP}`, marginBottom: 24,
        }}>
          Jeune Investisseur(e)
        </div>

        {/* Stars */}
        <div style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 24 }}>
          {[...Array(5)].map((_,i) => (
            <div key={i} style={{ color: T.gold, opacity: i === 2 ? 1 : 0.5 }}><Icon.Star/></div>
          ))}
        </div>

        {/* Sig lines */}
        <div style={{ display: "flex", justifyContent: "space-around" }}>
          {["Date","Signature"].map(l => (
            <div key={l} style={{ textAlign: "center", width: 120 }}>
              <div style={{ borderTop: `1px solid ${T.goldP}`, marginBottom: 6 }}/>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: T.mist, letterSpacing: "0.5px" }}>{l}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 16, fontFamily: "'DM Sans',sans-serif", fontSize: 9, color: T.mist }}>
          MDPL Publishing · Future Wealth Kids · Collection Future Wealth
        </div>
      </div>

      <Card style={{ padding: "22px" }}>
        <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 20, color: T.navy, margin: "0 0 16px" }}>Mon premier investissement officiel</h3>
        <WLine label="Action / Fonds acheté"/>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <WLine label="Symbole (ticker)"/>
          <WLine label="Prix ($)"/>
          <WLine label="Date d'achat"/>
          <WLine label="Objectif ($)"/>
        </div>
        <WLine label="Pourquoi j'ai choisi cette entreprise" lines={2}/>
      </Card>
    </div>
  );
}

/* ── Chapter 14 — Objectifs 18 ans ──────────────────────── */
function Ch14() {
  const [goals, setGoals] = useState({
    invest: "",
    education: "",
    city: "",
    dream: "",
  });
  const progress = Object.values(goals).filter(v => v.length > 0).length;

  return (
    <div style={{ background: T.cream, minHeight: "100vh" }}>
      <div style={{ background: T.navy, padding: "36px 24px 32px" }}>
        <Badge label="Chapitre 14" variant="gold" small/>
        <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 34, color: T.white, margin: "12px 0 8px", lineHeight: 1.2 }}>Mes Objectifs<br/>à 18 ans</h1>
        <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)", margin: "0 0 20px" }}>Ta feuille de route vers l'indépendance financière</p>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <ProgressRing pct={(progress/4)*100} size={56} color={T.gold} label={`${progress}/4`}/>
          <div>
            <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 13, color: T.white }}>Objectifs définis</div>
            <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "rgba(255,255,255,0.45)" }}>{4-progress} restant{4-progress!==1?"s":""}</div>
          </div>
        </div>
      </div>

      <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: 16 }}>
        {/* Timeline */}
        <Card style={{ padding: "22px" }}>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 20, color: T.navy, margin: "0 0 20px" }}>Ma route vers 18 ans</h3>
          {[
            { age: "Maintenant", label: "Apprendre & Comprendre", done: true },
            { age: "13–14 ans", label: "Épargner mes premiers 500 $", done: false },
            { age: "15–16 ans", label: "Faire mes premières recherches", done: false },
            { age: "17 ans", label: "Préparer ma stratégie", done: false },
            { age: "18 ans", label: "Ouvrir mon compte & Investir !", done: false, highlight: true },
          ].map((s, i, arr) => (
            <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start", position: "relative" }}>
              {i < arr.length - 1 && (
                <div style={{ position: "absolute", left: 13, top: 28, width: 1, height: 40, background: s.done ? T.navy : T.cloud }}/>
              )}
              <div style={{
                width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                background: s.highlight ? T.gold : s.done ? T.navy : T.cloud,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: s.highlight ? T.navy : s.done ? T.white : T.mist,
              }}>
                {s.done ? <Icon.Check/> : <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, fontWeight: 700 }}>{i+1}</span>}
              </div>
              <div style={{ paddingBottom: 20 }}>
                <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, color: T.mist, marginBottom: 2 }}>{s.age}</div>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: s.highlight ? 700 : 600, fontSize: 14, color: s.highlight ? T.gold : T.navy }}>{s.label}</div>
              </div>
            </div>
          ))}
        </Card>

        {/* Power of starting early */}
        <div style={{ background: T.navy, borderRadius: 20, padding: "24px" }}>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 22, color: T.white, margin: "0 0 16px" }}>Le pouvoir de commencer tôt</h3>
          {[
            ["Emma","10 ans","226 000 $",true],
            ["Lucas","30 ans","19 000 $",false],
          ].map(([name, start, result, highlight]) => (
            <div key={name} style={{
              background: highlight ? `${T.gold}18` : "rgba(255,255,255,0.05)",
              border: `1px solid ${highlight ? T.gold+"44" : "rgba(255,255,255,0.1)"}`,
              borderRadius: 14, padding: "16px", marginBottom: 10,
              display: "flex", justifyContent: "space-between", alignItems: "center",
            }}>
              <div>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 14, color: highlight ? T.gold : T.white }}>{name}</div>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "rgba(255,255,255,0.45)" }}>Commence à {start} · 100$/mois · 10%</div>
              </div>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 22, color: highlight ? T.gold : T.mist }}>{result}</div>
            </div>
          ))}
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: T.gold, textAlign: "center", marginTop: 10 }}>
            Commencer tôt = 12× plus d'argent à 40 ans
          </div>
        </div>

        {/* Goal setting */}
        <Card style={{ padding: "22px" }}>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 20, color: T.navy, margin: "0 0 16px" }}>Mes objectifs personnels</h3>
          {[
            { key: "invest", label: "Montant investi à 18 ans ($)", hint: "Ex: 1 000 $, 5 000 $..." },
            { key: "education", label: "Mes études ou formation", hint: "Université, technique, entrepreneuriat..." },
            { key: "city", label: "Où je veux vivre", hint: "Ville, pays..." },
            { key: "dream", label: "Mon accomplissement dont je serai fier(e)", hint: "Ce qui me rend unique..." },
          ].map(f => (
            <div key={f.key} style={{ marginBottom: 18 }}>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 11, color: T.mist, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.6px" }}>{f.label}</div>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: T.mist, marginBottom: 8, fontStyle: "italic" }}>{f.hint}</div>
              <div style={{ height: 40, borderBottom: `1.5px solid ${goals[f.key] ? T.navy : T.cloud}`, borderRadius: "6px 6px 0 0", background: goals[f.key] ? `${T.navy}06` : T.cream, transition: "all 0.2s" }}/>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

/* ── Letter page ─────────────────────────────────────────── */
function LetterPage() {
  return (
    <div style={{ background: T.cream, minHeight: "100vh" }}>
      <div style={{ background: T.navy, padding: "36px 24px 32px" }}>
        <Badge label="Chapitre 16" variant="gold" small/>
        <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 34, color: T.white, margin: "12px 0 8px", lineHeight: 1.2 }}>Lettre à<br/>mon futur moi</h1>
        <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)", margin: 0 }}>Un cadeau que tu t'offres pour le futur</p>
      </div>
      <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: 16 }}>
        <QuoteBlock quote="La lettre que tu écris aujourd'hui sera le cadeau le plus précieux que tu t'offriras dans le futur. Tes rêves, mis en mots, deviennent réels." author="Future Wealth Kids"/>

        {/* Letter paper */}
        <div style={{
          background: T.white, borderRadius: 20, padding: "32px 28px",
          boxShadow: shadow.lg, border: `1px solid ${T.goldP}`,
          position: "relative",
        }}>
          <div style={{
            position: "absolute", top: 20, right: 24,
            fontFamily: "'DM Mono',monospace", fontSize: 10, color: T.mist,
          }}>À ouvrir en ____</div>

          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 18, color: T.mist, fontStyle: "italic", marginBottom: 20 }}>Ma lettre à mon futur moi…</div>

          <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: T.navy, marginBottom: 20 }}>Cher(e) moi du futur,</div>

          {[...Array(10)].map((_,i) => (
            <div key={i} style={{ height: 38, borderBottom: `1px solid ${T.cloud}`, marginBottom: 2, background: i%2===0 ? `${T.cream}80` : "transparent" }}/>
          ))}

          <div style={{ marginTop: 24, fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: T.navy }}>
            Avec amour et fierté,
          </div>
          <div style={{ borderBottom: `1px solid ${T.goldP}`, width: "50%", marginTop: 12 }}/>
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: T.mist, marginTop: 4 }}>(Ton prénom & date d'aujourd'hui)</div>
        </div>

        <Card style={{ padding: "22px", background: T.navy }} hover={false}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <div style={{ color: T.gold }}><Icon.Lock/></div>
            <div>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 14, color: T.white }}>Scelle cette lettre</div>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "rgba(255,255,255,0.5)" }}>Écris « À ouvrir en ____ » et garde-la précieusement</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ── Final / Bilan ──────────────────────────────────────── */
function FinalPage() {
  const [claimed, setClaimed] = useState(false);
  return (
    <div style={{ background: T.cream, minHeight: "100vh" }}>
      <div style={{ background: T.navy, padding: "36px 24px 32px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.04 }}>
          <defs><pattern id="g4" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0L0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/></pattern></defs>
          <rect width="100%" height="100%" fill="url(#g4)"/>
        </svg>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
          <IlluCharacter pose="celebrate" w={110} h={130}/>
        </div>
        <Badge label="Chapitre 20 — Final" variant="gold" small/>
        <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 36, color: T.white, margin: "12px 0 8px" }}>Félicitations !</h1>
        <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)", margin: 0 }}>Tu es officiellement un(e) investisseur(e)</p>
      </div>

      <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: 16 }}>
        {/* Achievement unlock */}
        <div style={{
          background: `linear-gradient(135deg, ${T.gold}, ${T.goldL})`,
          borderRadius: 20, padding: "24px", textAlign: "center",
          boxShadow: shadow.gold,
        }}>
          <div style={{ marginBottom: 12 }}><IlluShield w={50} h={58}/></div>
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 11, color: T.navy, letterSpacing: "2px", textTransform: "uppercase", marginBottom: 6 }}>Badge Débloqué</div>
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 24, color: T.navy }}>Jeune Investisseur(e)</div>
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: T.navy2, marginTop: 4 }}>Future Wealth Kids · MDPL Publishing</div>
          <button onClick={() => setClaimed(!claimed)} style={{
            marginTop: 16, background: T.navy, color: T.gold, border: "none",
            borderRadius: 12, padding: "12px 28px", fontFamily: "'DM Sans',sans-serif",
            fontWeight: 700, fontSize: 13, cursor: "pointer",
          }}>
            {claimed ? "✓ Badge réclamé !" : "Réclamer mon badge"}
          </button>
        </div>

        {/* Stats */}
        <Card style={{ padding: "22px" }}>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 20, color: T.navy, margin: "0 0 20px" }}>Ton parcours en chiffres</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            <Stat value="20" label="Chapitres" sub="Complétés" color={T.navy}/>
            <Stat value="50+" label="Activités" sub="Réalisées" color={T.gold}/>
            <Stat value="∞" label="Potentiel" sub="Ton futur" color={T.sage}/>
          </div>
        </Card>

        {/* Compound illustration */}
        <Card style={{ padding: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 18, color: T.navy, margin: 0 }}>Rappel : La courbe magique</h3>
            <Badge label="100$ → $4,526" variant="green" small/>
          </div>
          <IlluCompound w="100%" h={140}/>
        </Card>

        {/* Final reflection */}
        <Card style={{ padding: "22px" }}>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 20, color: T.navy, margin: "0 0 16px" }}>Mon bilan final</h3>
          <WLine label="La chose la plus importante que j'ai apprise" lines={2}/>
          <WLine label="Ma prochaine étape concrète" lines={2}/>
          <WLine label="Mon engagement d'investisseur(e)" lines={2}/>
        </Card>

        {/* Closing */}
        <div style={{ background: T.navy, borderRadius: 20, padding: "32px 24px", textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 16 }}>
            {[...Array(5)].map((_,i) => (
              <div key={i} style={{ color: i === 2 ? T.gold : T.goldL, opacity: i === 2 ? 1 : 0.5 }}><Icon.Star/></div>
            ))}
          </div>
          <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic", fontSize: 20, color: T.white, lineHeight: 1.7, margin: "0 0 16px" }}>
            « Continue d'apprendre, de rêver et d'investir en toi. Le meilleur est à venir. »
          </p>
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 11, color: T.gold, letterSpacing: "1.5px", textTransform: "uppercase" }}>
            Future Wealth Kids · MDPL Publishing
          </div>
          <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, color: "rgba(255,255,255,0.3)", marginTop: 6 }}>futurewealth.ca</div>
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   APP SHELL
═══════════════════════════════════════════════════════════ */
const PAGES = [
  { label: "Couverture",              Component: Cover },
  { label: "Table des Matières",      Component: TOC },
  { label: "Ch.1 — Bienvenue",        Component: Ch1 },
  { label: "Ch.4 — L'Argent",         Component: Ch4 },
  { label: "Ch.8 — Croissance",        Component: Ch8 },
  { label: "Ch.9 — Actions & Quiz",    Component: Ch9 },
  { label: "Ch.10 — Certificat",       Component: Certificate },
  { label: "Ch.14 — Objectifs 18 ans", Component: Ch14 },
  { label: "Ch.16 — Lettre Futur Moi", Component: LetterPage },
  { label: "Ch.20 — Bilan Final",      Component: FinalPage },
];

export default function App() {
  const [page, setPage] = useState(0);
  const [menu, setMenu] = useState(false);
  const ref = useRef(null);

  const go = (p) => {
    setPage(p);
    setMenu(false);
    if (ref.current) ref.current.scrollTop = 0;
    window.scrollTo(0, 0);
  };

  const { label, Component } = PAGES[page];

  return (
    <div ref={ref} style={{ fontFamily: "'DM Sans',sans-serif", background: T.cream, maxWidth: 480, margin: "0 auto" }}>
      <style>{`
        ${FONTS}
        * { box-sizing: border-box; }
        body { margin: 0; background: ${T.cream}; }
        input[type=range] { appearance: none; outline: none; border-radius: 4px; height: 4px; background: ${T.cloud}; }
        input[type=range]::-webkit-slider-thumb { appearance: none; width: 18px; height: 18px; border-radius: 50%; background: ${T.navy}; cursor: pointer; box-shadow: 0 2px 8px rgba(10,22,40,0.2); }
        button { font-family: 'DM Sans', sans-serif; }
      `}</style>

      <NavBar page={page} total={PAGES.length} label={label}
        onPrev={() => go(Math.max(0, page - 1))}
        onNext={() => go(Math.min(PAGES.length - 1, page + 1))}
        onMenu={() => setMenu(true)}/>

      <ProgressStrip pct={(page / (PAGES.length - 1)) * 100}/>

      <MenuOverlay open={menu} onClose={() => setMenu(false)}
        pages={PAGES} current={page} onNav={go}/>

      {page === 1
        ? <TOC onNav={(i) => go(i)}/>
        : <Component/>}

      {/* Bottom nav */}
      <div style={{
        background: T.white, borderTop: `1px solid ${T.cloud}`,
        padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", bottom: 0,
      }}>
        <button onClick={() => go(Math.max(0, page - 1))} disabled={page === 0} style={{
          display: "flex", alignItems: "center", gap: 8,
          background: "none", border: "none", cursor: page === 0 ? "default" : "pointer",
          fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 13,
          color: page === 0 ? T.cloud : T.navy, padding: 0,
        }}>
          <Icon.Arrow dir="left"/> Précédent
        </button>
        <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: T.mist }}>
          {page + 1} / {PAGES.length}
        </div>
        <button onClick={() => go(Math.min(PAGES.length - 1, page + 1))} disabled={page === PAGES.length - 1} style={{
          display: "flex", alignItems: "center", gap: 8,
          background: "none", border: "none", cursor: page === PAGES.length - 1 ? "default" : "pointer",
          fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 13,
          color: page === PAGES.length - 1 ? T.cloud : T.navy, padding: 0,
        }}>
          Suivant <Icon.Arrow/>
        </button>
      </div>
    </div>
  );
}
