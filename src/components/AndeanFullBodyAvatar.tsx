import React from 'react';
import { getAvatarById } from '../data/andeanAvatars';

interface AndeanFullBodyAvatarProps {
  avatarId: string;
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  showShadow?: boolean;
  showPedestal?: boolean;
  animated?: boolean;
  highContrast?: boolean;
}

export const AndeanFullBodyAvatar: React.FC<AndeanFullBodyAvatarProps> = ({
  avatarId,
  className = '',
  size = 'md',
  showShadow = true,
  showPedestal = true,
  animated = true,
  highContrast = true,
}) => {
  const avatar = getAvatarById(avatarId);

  // Size mapping
  const sizeClasses = {
    xs: 'w-16 h-24',
    sm: 'w-24 h-36',
    md: 'w-36 h-54 sm:w-44 sm:h-66',
    lg: 'w-52 h-78 sm:w-60 sm:h-90',
    xl: 'w-72 h-108 sm:w-80 sm:h-120',
    full: 'w-full h-auto aspect-[2/3]',
  };

  const idPrefix = `fba-${avatarId}`;

  /**
   * Helper component: Symmetrical Super Mario Bros 3 Style Retro Eye
   * Features: crisp black outline, classic vertical capsule shape, vibrant iris,
   * centered dark pupil, specular catchlight shine, and cheerful curved eyebrow.
   */
  const renderSMB3Eye = (
    cx: number,
    cy: number,
    irisGradId: string
  ) => {
    return (
      <g transform={`translate(${cx}, ${cy})`}>
        {/* Retro Mario 3 Curved Eyebrow */}
        <path
          d="M-14,-22 Q0,-30 14,-22"
          stroke="#090604"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
        {/* Outer Black Contour / Shadow */}
        <ellipse cx="0" cy="0" rx="15" ry="20" fill="#090604" />
        {/* White Sclera Background */}
        <ellipse cx="0" cy="0" rx="12.5" ry="17.5" fill="#ffffff" />
        {/* Vibrant Iris Capsule */}
        <ellipse cx="0" cy="2" rx="10" ry="14" fill={`url(#${irisGradId})`} />
        {/* Inner Black Pupil */}
        <ellipse cx="0" cy="3" rx="6.5" ry="9" fill="#090604" />
        {/* Classic Retro Nintendo Specular White Shine Highlight */}
        <circle cx="-3.5" cy="-3.5" r="4" fill="#ffffff" />
        <circle cx="3" cy="7" r="1.8" fill="#ffffff" opacity="0.85" />
      </g>
    );
  };

  /**
   * Helper component: Symmetrical Rosy Cheeks
   */
  const renderSMB3Cheeks = (leftX: number, rightX: number, y: number, color = '#fb7185') => (
    <>
      <ellipse cx={leftX} cy={y} rx="12" ry="7" fill={color} opacity="0.75" />
      <ellipse cx={rightX} cy={y} rx="12" ry="7" fill={color} opacity="0.75" />
    </>
  );

  /**
   * Helper component: Symmetrical Mario 3 Rounded Boots / Ojotas
   */
  const renderSMB3Boots = (
    leftX = 124,
    rightX = 196,
    y = 432,
    bootColor = '#451a03',
    buckleColor = '#f59e0b'
  ) => (
    <>
      {/* Left Boot */}
      <ellipse cx={leftX} cy={y} rx="20" ry="11" fill={bootColor} stroke="#090604" strokeWidth="3" />
      <path d={`${leftX - 16} ${y + 6} Q${leftX} ${y + 11} ${leftX + 16} ${y + 6}`} stroke="#090604" strokeWidth="3.5" fill="none" />
      <rect x={leftX - 6} y={y - 8} width="12" height="6" rx="2" fill={buckleColor} stroke="#090604" strokeWidth="1.5" />

      {/* Right Boot (Mirrored perfectly) */}
      <ellipse cx={rightX} cy={y} rx="20" ry="11" fill={bootColor} stroke="#090604" strokeWidth="3" />
      <path d={`${rightX - 16} ${y + 6} Q${rightX} ${y + 11} ${rightX + 16} ${y + 6}`} stroke="#090604" strokeWidth="3.5" fill="none" />
      <rect x={rightX - 6} y={y - 8} width="12" height="6" rx="2" fill={buckleColor} stroke="#090604" strokeWidth="1.5" />
    </>
  );

  /**
   * Helper component: Symmetrical Hero Power Pose Arms (Hands on hips, classic SMB3 overworld stance)
   */
  const renderSMB3HeroArms = (
    torsoY = 280,
    armColor = '#b91c1c',
    cuffColor = '#f59e0b',
    skinColor = '#fed7aa'
  ) => (
    <>
      {/* Left Arm on Hip */}
      <path
        d={`M105 ${torsoY - 30} Q70 ${torsoY} 95 ${torsoY + 25}`}
        stroke={armColor}
        strokeWidth="18"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={`M105 ${torsoY - 30} Q70 ${torsoY} 95 ${torsoY + 25}`}
        stroke="#090604"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="95" cy={torsoY + 25} r="10" fill={skinColor} stroke="#090604" strokeWidth="3" />
      <rect x="88" y={torsoY + 14} width="14" height="6" rx="2" fill={cuffColor} stroke="#090604" strokeWidth="1.5" />

      {/* Right Arm on Hip (Symmetric) */}
      <path
        d={`M215 ${torsoY - 30} Q250 ${torsoY} 225 ${torsoY + 25}`}
        stroke={armColor}
        strokeWidth="18"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={`M215 ${torsoY - 30} Q250 ${torsoY} 225 ${torsoY + 25}`}
        stroke="#090604"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="225" cy={torsoY + 25} r="10" fill={skinColor} stroke="#090604" strokeWidth="3" />
      <rect x="218" y={torsoY + 14} width="14" height="6" rx="2" fill={cuffColor} stroke="#090604" strokeWidth="1.5" />
    </>
  );

  /**
   * Helper component: Radiant Contrast Backlight + Symmetrical Stepped Pedestal
   */
  const renderPedestalAndBacklight = (glowColor: string, ringColor = '#facc15') => (
    <>
      {/* Radiant High-Contrast Background Aura */}
      <ellipse
        cx="160"
        cy="220"
        rx="145"
        ry="175"
        fill={`url(#${idPrefix}-contrast-glow)`}
        opacity="0.5"
      />
      {/* Grounded Soft Shadow */}
      {showShadow && (
        <ellipse cx="160" cy="448" rx="80" ry="12" fill="#090604" opacity="0.55" />
      )}
      {/* Stepped Pedestal Base */}
      {showPedestal && (
        <>
          <ellipse
            cx="160"
            cy="450"
            rx="100"
            ry="22"
            fill={`url(#${idPrefix}-contrast-glow)`}
            opacity="0.4"
          />
          <ellipse
            cx="160"
            cy="450"
            rx="94"
            ry="18"
            fill="none"
            stroke={ringColor}
            strokeWidth="3.5"
            strokeDasharray="8 6"
            opacity="0.9"
          />
          <ellipse
            cx="160"
            cy="450"
            rx="84"
            ry="15"
            fill="none"
            stroke="#ef4444"
            strokeWidth="2"
            opacity="0.75"
          />
        </>
      )}
    </>
  );

  // Custom Symmetrical Super Mario Bros 3 Style SVG illustrations
  const renderFullBodySVG = () => {
    switch (avatarId) {
      case 'oso_jukumari':
        return (
          <svg viewBox="0 0 320 480" className="w-full h-full drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id={`${idPrefix}-contrast-glow`} cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                <stop offset="55%" stopColor="#d97706" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#78350f" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`${idPrefix}-chullo`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f43f5e" />
                <stop offset="50%" stopColor="#e11d48" />
                <stop offset="100%" stopColor="#9f1239" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-fur`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#382517" />
                <stop offset="50%" stopColor="#25180f" />
                <stop offset="100%" stopColor="#150d08" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-spectacle`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="60%" stopColor="#fef3c7" />
                <stop offset="100%" stopColor="#fde68a" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-eye-amber`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#78350f" />
                <stop offset="50%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#fbbf24" />
              </linearGradient>
            </defs>

            {renderPedestalAndBacklight('#f59e0b')}

            {/* Symmetrical Legs */}
            <rect x="110" y="360" width="36" height="70" rx="14" fill={`url(#${idPrefix}-fur)`} stroke="#090604" strokeWidth="3.5" />
            <rect x="174" y="360" width="36" height="70" rx="14" fill={`url(#${idPrefix}-fur)`} stroke="#090604" strokeWidth="3.5" />
            {renderSMB3Boots(126, 194, 432, '#25180f', '#f59e0b')}

            {/* Symmetrical Chubby Bear Torso */}
            <ellipse cx="160" cy="300" rx="72" ry="78" fill={`url(#${idPrefix}-fur)`} stroke="#090604" strokeWidth="3.5" />

            {/* Symmetrical Aguayo Chest Plate with Tiwanaku Bands */}
            <path d="M96 240 L224 240 L234 345 L86 345 Z" fill="#b91c1c" stroke="#090604" strokeWidth="3" />
            <rect x="96" y="270" width="128" height="12" fill="#f59e0b" />
            <rect x="96" y="286" width="128" height="12" fill="#10b981" />
            <rect x="96" y="302" width="128" height="12" fill="#06b6d4" />
            {/* Golden Central Medallion */}
            <circle cx="160" cy="275" r="14" fill="#facc15" stroke="#090604" strokeWidth="2.5" />
            <circle cx="160" cy="275" r="7" fill="#b91c1c" />

            {/* Symmetrical Bear Arms on Hips (Classic Hero Pose) */}
            {renderSMB3HeroArms(290, '#25180f', '#f59e0b', '#382517')}

            {/* Symmetrical Round Bear Ears */}
            <circle cx="96" cy="130" r="26" fill={`url(#${idPrefix}-fur)`} stroke="#090604" strokeWidth="3.5" />
            <circle cx="96" cy="130" r="14" fill="#f43f5e" opacity="0.5" />
            <circle cx="224" cy="130" r="26" fill={`url(#${idPrefix}-fur)`} stroke="#090604" strokeWidth="3.5" />
            <circle cx="224" cy="130" r="14" fill="#f43f5e" opacity="0.5" />

            {/* Symmetrical Round Head */}
            <ellipse cx="160" cy="170" rx="72" ry="65" fill={`url(#${idPrefix}-fur)`} stroke="#090604" strokeWidth="3.5" />

            {/* Symmetrical Chullo with Centered Golden Peak & Earflaps */}
            <path d="M96 145 C96 85 130 50 160 44 C190 50 224 85 224 145 Z" fill={`url(#${idPrefix}-chullo)`} stroke="#090604" strokeWidth="3" />
            <path d="M102 135 L218 135" stroke="#fef08a" strokeWidth="5" strokeDasharray="6 4" />
            <circle cx="160" cy="42" r="12" fill="#fef08a" stroke="#090604" strokeWidth="2" />
            {/* Twin Earflaps falling symmetrically */}
            <path d="M96 140 L84 185 L108 170 Z" fill={`url(#${idPrefix}-chullo)`} stroke="#090604" strokeWidth="2" />
            <path d="M224 140 L236 185 L212 170 Z" fill={`url(#${idPrefix}-chullo)`} stroke="#090604" strokeWidth="2" />
            <line x1="86" y1="185" x2="86" y2="230" stroke="#fef08a" strokeWidth="3" />
            <circle cx="86" cy="230" r="5" fill="#f43f5e" stroke="#090604" strokeWidth="1.5" />
            <line x1="234" y1="185" x2="234" y2="230" stroke="#fef08a" strokeWidth="3" />
            <circle cx="234" cy="230" r="5" fill="#f43f5e" stroke="#090604" strokeWidth="1.5" />

            {/* Symmetrical Spectacles Patch */}
            <path
              d="M125 152 C108 152 100 168 108 186 C116 204 136 206 148 200 C156 196 160 190 160 190 C160 190 164 196 172 200 C184 206 204 204 212 186 C220 168 212 152 195 152 C180 152 170 162 160 166 C150 162 140 152 125 152 Z"
              fill={`url(#${idPrefix}-spectacle)`}
              stroke="#090604"
              strokeWidth="2.5"
            />

            {/* Symmetrical Cute Muzzle & Smile */}
            <ellipse cx="160" cy="198" rx="28" ry="18" fill={`url(#${idPrefix}-spectacle)`} stroke="#090604" strokeWidth="2.5" />
            <ellipse cx="160" cy="190" rx="9" ry="6" fill="#090604" />
            <path d="M150 200 Q160 210 170 200" stroke="#090604" strokeWidth="3.5" fill="none" strokeLinecap="round" />

            {/* Symmetrical Rosy Cheeks */}
            {renderSMB3Cheeks(116, 204, 194)}

            {/* Symmetrical Super Mario 3 Retro Eyes */}
            {renderSMB3Eye(130, 172, `${idPrefix}-eye-amber`)}
            {renderSMB3Eye(190, 172, `${idPrefix}-eye-amber`)}
          </svg>
        );

      case 'loro_paraba':
        return (
          <svg viewBox="0 0 320 480" className="w-full h-full drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id={`${idPrefix}-contrast-glow`} cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#047857" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`${idPrefix}-feather-red`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fb7185" />
                <stop offset="50%" stopColor="#e11d48" />
                <stop offset="100%" stopColor="#9f1239" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-wing`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="50%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#047857" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-eye-cyan`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0e7490" />
                <stop offset="50%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#67e8f9" />
              </linearGradient>
            </defs>

            {renderPedestalAndBacklight('#10b981', '#34d399')}

            {/* Symmetrical Tail Feathers */}
            <path d="M145 350 L135 440 L160 455 L185 440 L175 350 Z" fill={`url(#${idPrefix}-wing)`} stroke="#090604" strokeWidth="3" />

            {/* Symmetrical Bird Legs & Feet */}
            <rect x="126" y="375" width="12" height="50" rx="6" fill="#f59e0b" stroke="#090604" strokeWidth="2.5" />
            <rect x="182" y="375" width="12" height="50" rx="6" fill="#f59e0b" stroke="#090604" strokeWidth="2.5" />
            <ellipse cx="132" cy="430" rx="16" ry="8" fill="#d97706" stroke="#090604" strokeWidth="2.5" />
            <ellipse cx="188" cy="430" rx="16" ry="8" fill="#d97706" stroke="#090604" strokeWidth="2.5" />

            {/* Symmetrical Plump Parrot Body */}
            <ellipse cx="160" cy="285" rx="68" ry="76" fill={`url(#${idPrefix}-feather-red)`} stroke="#090604" strokeWidth="3.5" />
            <ellipse cx="160" cy="300" rx="40" ry="50" fill="#facc15" stroke="#090604" strokeWidth="2.5" />

            {/* Symmetrical Folded Wings on Left & Right */}
            <path d="M102 240 Q65 270 78 345 Q105 320 115 255 Z" fill={`url(#${idPrefix}-wing)`} stroke="#090604" strokeWidth="3" />
            <path d="M218 240 Q255 270 242 345 Q215 320 205 255 Z" fill={`url(#${idPrefix}-wing)`} stroke="#090604" strokeWidth="3" />

            {/* Symmetrical Golden Andean Pectoral Medallion */}
            <circle cx="160" cy="275" r="16" fill="#f59e0b" stroke="#090604" strokeWidth="2.5" />
            <circle cx="160" cy="275" r="8" fill="#b91c1c" />

            {/* Symmetrical Feather Crest on Crown */}
            <path d="M142 98 Q130 55 120 70 Q135 85 142 100 Z" fill="#10b981" stroke="#090604" strokeWidth="2" />
            <path d="M160 95 Q160 45 160 60 Q160 80 160 95 Z" fill="#facc15" stroke="#090604" strokeWidth="2" />
            <path d="M178 98 Q190 55 200 70 Q185 85 178 100 Z" fill="#e11d48" stroke="#090604" strokeWidth="2" />

            {/* Symmetrical Round Head */}
            <circle cx="160" cy="165" r="62" fill={`url(#${idPrefix}-feather-red)`} stroke="#090604" strokeWidth="3.5" />
            {/* White Eye Patches */}
            <circle cx="132" cy="165" r="26" fill="#fffbeb" stroke="#090604" strokeWidth="2" />
            <circle cx="188" cy="165" r="26" fill="#fffbeb" stroke="#090604" strokeWidth="2" />

            {/* Symmetrical Curved Paraba Beak */}
            <path d="M150 168 Q160 154 170 168 Q160 208 150 168 Z" fill="#facc15" stroke="#090604" strokeWidth="3" />

            {/* Symmetrical Rosy Cheeks */}
            {renderSMB3Cheeks(115, 205, 185)}

            {/* Symmetrical Super Mario 3 Retro Eyes */}
            {renderSMB3Eye(132, 162, `${idPrefix}-eye-cyan`)}
            {renderSMB3Eye(188, 162, `${idPrefix}-eye-cyan`)}
          </svg>
        );

      case 'capibara':
        return (
          <svg viewBox="0 0 320 480" className="w-full h-full drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id={`${idPrefix}-contrast-glow`} cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#b45309" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#451a03" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`${idPrefix}-fur-capi`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#b45309" />
                <stop offset="50%" stopColor="#92400e" />
                <stop offset="100%" stopColor="#713f12" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-eye-choco`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#451a03" />
                <stop offset="50%" stopColor="#78350f" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
            </defs>

            {renderPedestalAndBacklight('#f59e0b')}

            {/* Symmetrical Legs */}
            <rect x="114" y="370" width="34" height="60" rx="12" fill="#713f12" stroke="#090604" strokeWidth="3" />
            <rect x="172" y="370" width="34" height="60" rx="12" fill="#713f12" stroke="#090604" strokeWidth="3" />
            {renderSMB3Boots(128, 192, 432, '#451a03', '#f59e0b')}

            {/* Symmetrical Chubby Capibara Torso */}
            <ellipse cx="160" cy="305" rx="78" ry="82" fill={`url(#${idPrefix}-fur-capi)`} stroke="#090604" strokeWidth="3.5" />

            {/* Symmetrical Woven Andean Tunic / Aguayo Band */}
            <path d="M92 250 L228 250 L238 355 L82 355 Z" fill="#b45309" stroke="#090604" strokeWidth="3" />
            <rect x="92" y="280" width="136" height="14" fill="#065f46" />
            <rect x="92" y="300" width="136" height="14" fill="#f59e0b" />
            {/* Centered Golden Inca Chakana Buckle */}
            <rect x="148" y="294" width="24" height="24" rx="4" fill="#fde047" stroke="#090604" strokeWidth="2" />
            <circle cx="160" cy="306" r="4" fill="#b91c1c" />

            {/* Symmetrical Paws on Hips */}
            {renderSMB3HeroArms(295, '#92400e', '#f59e0b', '#78350f')}

            {/* Symmetrical Round Ears */}
            <circle cx="102" cy="130" r="18" fill="#78350f" stroke="#090604" strokeWidth="3" />
            <circle cx="102" cy="130" r="10" fill="#fb7185" opacity="0.6" />
            <circle cx="218" cy="130" r="18" fill="#78350f" stroke="#090604" strokeWidth="3" />
            <circle cx="218" cy="130" r="10" fill="#fb7185" opacity="0.6" />

            {/* Symmetrical Head */}
            <ellipse cx="160" cy="175" rx="74" ry="64" fill={`url(#${idPrefix}-fur-capi)`} stroke="#090604" strokeWidth="3.5" />

            {/* Symmetrical Blue Andean Chullo */}
            <path d="M108 148 C108 88 135 55 160 48 C185 55 212 88 212 148 Z" fill="#0284c7" stroke="#090604" strokeWidth="3" />
            <circle cx="160" cy="46" r="12" fill="#fef08a" stroke="#090604" strokeWidth="2" />
            <path d="M112 136 L208 136" stroke="#fef08a" strokeWidth="5" strokeDasharray="5 3" />
            {/* Symmetrical Earflaps */}
            <path d="M108 145 L98 180 L118 168 Z" fill="#0284c7" stroke="#090604" strokeWidth="2" />
            <path d="M212 145 L222 180 L202 168 Z" fill="#0284c7" stroke="#090604" strokeWidth="2" />

            {/* Symmetrical Boxy-Cute Capibara Snout & Smile */}
            <ellipse cx="160" cy="204" rx="34" ry="22" fill="#78350f" stroke="#090604" strokeWidth="2.5" />
            <ellipse cx="150" cy="196" rx="4" ry="6" fill="#090604" />
            <ellipse cx="170" cy="196" rx="4" ry="6" fill="#090604" />
            <path d="M148 210 Q160 220 172 210" stroke="#090604" strokeWidth="3.5" fill="none" strokeLinecap="round" />

            {/* Symmetrical Rosy Cheeks */}
            {renderSMB3Cheeks(115, 205, 195)}

            {/* Symmetrical Super Mario 3 Retro Eyes */}
            {renderSMB3Eye(128, 170, `${idPrefix}-eye-choco`)}
            {renderSMB3Eye(192, 170, `${idPrefix}-eye-choco`)}
          </svg>
        );

      case 'mono_yungas':
        return (
          <svg viewBox="0 0 320 480" className="w-full h-full drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id={`${idPrefix}-contrast-glow`} cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#047857" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`${idPrefix}-fur-mono`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="50%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#92400e" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-eye-jade`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#047857" />
                <stop offset="50%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#6ee7b7" />
              </linearGradient>
            </defs>

            {renderPedestalAndBacklight('#10b981')}

            {/* Symmetrical Legs */}
            <rect x="116" y="365" width="30" height="65" rx="10" fill={`url(#${idPrefix}-fur-mono)`} stroke="#090604" strokeWidth="3" />
            <rect x="174" y="365" width="30" height="65" rx="10" fill={`url(#${idPrefix}-fur-mono)`} stroke="#090604" strokeWidth="3" />
            {renderSMB3Boots(128, 192, 432, '#451a03', '#10b981')}

            {/* Symmetrical Torso & Emerald Vest */}
            <ellipse cx="160" cy="295" rx="64" ry="75" fill={`url(#${idPrefix}-fur-mono)`} stroke="#090604" strokeWidth="3.5" />
            <path d="M106 240 L214 240 L222 345 L98 345 Z" fill="#059669" stroke="#090604" strokeWidth="3" />
            <line x1="160" y1="240" x2="160" y2="345" stroke="#fde047" strokeWidth="3" />
            <circle cx="160" cy="270" r="4" fill="#fde047" />
            <circle cx="160" cy="295" r="4" fill="#fde047" />
            <circle cx="160" cy="320" r="4" fill="#fde047" />

            {/* Symmetrical Arms on Hips (Mario Hero Stance) */}
            {renderSMB3HeroArms(285, '#d97706', '#059669', '#fed7aa')}

            {/* Symmetrical Round Monkey Ears */}
            <circle cx="95" cy="165" r="26" fill={`url(#${idPrefix}-fur-mono)`} stroke="#090604" strokeWidth="3" />
            <circle cx="95" cy="165" r="16" fill="#fed7aa" />
            <circle cx="225" cy="165" r="26" fill={`url(#${idPrefix}-fur-mono)`} stroke="#090604" strokeWidth="3" />
            <circle cx="225" cy="165" r="16" fill="#fed7aa" />

            {/* Symmetrical Head */}
            <circle cx="160" cy="165" r="64" fill={`url(#${idPrefix}-fur-mono)`} stroke="#090604" strokeWidth="3.5" />
            {/* Symmetrical Peach Face Mask */}
            <ellipse cx="160" cy="178" rx="44" ry="38" fill="#fed7aa" stroke="#090604" strokeWidth="2.5" />

            {/* Symmetrical Cute Nose & Joyful Smile */}
            <ellipse cx="160" cy="188" rx="6" ry="4" fill="#451a03" />
            <path d="M146 196 Q160 210 174 196" stroke="#090604" strokeWidth="3.5" fill="none" strokeLinecap="round" />

            {/* Symmetrical Rosy Cheeks */}
            {renderSMB3Cheeks(126, 194, 192)}

            {/* Symmetrical Super Mario 3 Retro Eyes */}
            {renderSMB3Eye(134, 164, `${idPrefix}-eye-jade`)}
            {renderSMB3Eye(186, 164, `${idPrefix}-eye-jade`)}
          </svg>
        );

      case 'inti_sun':
        return (
          <svg viewBox="0 0 320 480" className="w-full h-full drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id={`${idPrefix}-contrast-glow`} cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#fde047" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#b45309" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`${idPrefix}-sun-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-eye-solar`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#78350f" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#fef08a" />
              </linearGradient>
            </defs>

            {renderPedestalAndBacklight('#f59e0b')}

            {/* Symmetrical Solar Crown Rays (12 Radiant Rays) */}
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <line
                key={deg}
                x1="160"
                y1="160"
                x2={160 + 94 * Math.cos((deg * Math.PI) / 180)}
                y2={160 + 94 * Math.sin((deg * Math.PI) / 180)}
                stroke="#f59e0b"
                strokeWidth="7"
                strokeLinecap="round"
              />
            ))}

            {/* Symmetrical Legs */}
            <rect x="118" y="355" width="30" height="75" rx="10" fill="#d97706" stroke="#090604" strokeWidth="3" />
            <rect x="172" y="355" width="30" height="75" rx="10" fill="#d97706" stroke="#090604" strokeWidth="3" />
            {renderSMB3Boots(128, 192, 432, '#451a03', '#fde047')}

            {/* Symmetrical Royal Crimson Unku with Gold Armor */}
            <path d="M100 230 L220 230 L230 360 L90 360 Z" fill="#b91c1c" stroke="#090604" strokeWidth="3.5" />
            <rect x="116" y="250" width="88" height="48" rx="8" fill="#facc15" stroke="#090604" strokeWidth="2.5" />
            <circle cx="160" cy="274" r="15" fill="#b91c1c" stroke="#090604" strokeWidth="2" />

            {/* Symmetrical Arms on Hips (Hero Pose) */}
            {renderSMB3HeroArms(285, '#b91c1c', '#facc15', '#f59e0b')}

            {/* Symmetrical Round Solar Head */}
            <circle cx="160" cy="160" r="68" fill={`url(#${idPrefix}-sun-gold)`} stroke="#090604" strokeWidth="3.5" />

            {/* Symmetrical Tiwanaku Diadem */}
            <rect x="122" y="108" width="76" height="18" rx="4" fill="#b91c1c" stroke="#090604" strokeWidth="2.5" />
            <circle cx="160" cy="117" r="6" fill="#fef08a" stroke="#090604" strokeWidth="1.5" />
            <circle cx="140" cy="117" r="4" fill="#facc15" />
            <circle cx="180" cy="117" r="4" fill="#facc15" />

            {/* Symmetrical Sweet Smile */}
            <path d="M148 188 Q160 200 172 188" stroke="#090604" strokeWidth="3.5" fill="none" strokeLinecap="round" />

            {/* Symmetrical Rosy Cheeks */}
            {renderSMB3Cheeks(118, 202, 182, '#f43f5e')}

            {/* Symmetrical Super Mario 3 Retro Eyes */}
            {renderSMB3Eye(130, 160, `${idPrefix}-eye-solar`)}
            {renderSMB3Eye(190, 160, `${idPrefix}-eye-solar`)}
          </svg>
        );

      case 'condor_mallku':
        return (
          <svg viewBox="0 0 320 480" className="w-full h-full drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id={`${idPrefix}-contrast-glow`} cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#0284c7" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`${idPrefix}-eye-sapphire`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0369a1" />
                <stop offset="50%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#7dd3fc" />
              </linearGradient>
            </defs>

            {renderPedestalAndBacklight('#0284c7')}

            {/* Symmetrical Wings Spread on Left & Right */}
            <path d="M108 240 Q40 215 25 285 Q75 330 115 305 Z" fill="#1e293b" stroke="#090604" strokeWidth="3" />
            <path d="M212 240 Q280 215 295 285 Q245 330 205 305 Z" fill="#1e293b" stroke="#090604" strokeWidth="3" />

            {/* Symmetrical Legs */}
            <rect x="118" y="360" width="30" height="70" rx="8" fill="#475569" stroke="#090604" strokeWidth="3" />
            <rect x="172" y="360" width="30" height="70" rx="8" fill="#475569" stroke="#090604" strokeWidth="3" />
            {renderSMB3Boots(128, 192, 432, '#1e293b', '#38bdf8')}

            {/* Symmetrical Warrior Torso */}
            <ellipse cx="160" cy="305" rx="64" ry="76" fill="#0f172a" stroke="#090604" strokeWidth="3.5" />
            <path d="M106 240 L214 240 L222 360 L98 360 Z" fill="#0369a1" stroke="#090604" strokeWidth="3" />
            <line x1="160" y1="240" x2="160" y2="360" stroke="#fde047" strokeWidth="3" />

            {/* Symmetrical White Feather Ruff Collar */}
            <ellipse cx="160" cy="190" rx="50" ry="22" fill="#f8fafc" stroke="#090604" strokeWidth="3" />

            {/* Symmetrical Condor Head */}
            <circle cx="160" cy="150" r="50" fill="#0f172a" stroke="#090604" strokeWidth="3.5" />
            {/* Symmetrical Red Caruncle Crest on Crown */}
            <path d="M148 110 Q160 88 172 110 Z" fill="#dc2626" stroke="#090604" strokeWidth="2.5" />
            {/* Symmetrical Hooked Golden Beak */}
            <path d="M148 162 Q160 150 172 162 Q160 190 148 162 Z" fill="#facc15" stroke="#090604" strokeWidth="2.5" />

            {/* Symmetrical Rosy Cheeks */}
            {renderSMB3Cheeks(118, 202, 168, '#38bdf8')}

            {/* Symmetrical Super Mario 3 Retro Eyes */}
            {renderSMB3Eye(130, 148, `${idPrefix}-eye-sapphire`)}
            {renderSMB3Eye(190, 148, `${idPrefix}-eye-sapphire`)}
          </svg>
        );

      case 'puma_sacred':
        return (
          <svg viewBox="0 0 320 480" className="w-full h-full drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id={`${idPrefix}-contrast-glow`} cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#78350f" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`${idPrefix}-eye-emerald`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#064e3b" />
                <stop offset="50%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#6ee7b7" />
              </linearGradient>
            </defs>

            {renderPedestalAndBacklight('#10b981')}

            {/* Symmetrical Legs */}
            <rect x="116" y="355" width="32" height="75" rx="10" fill="#92400e" stroke="#090604" strokeWidth="3" />
            <rect x="172" y="355" width="32" height="75" rx="10" fill="#92400e" stroke="#090604" strokeWidth="3" />
            {renderSMB3Boots(128, 192, 432, '#451a03', '#f59e0b')}

            {/* Symmetrical Feline Torso */}
            <ellipse cx="160" cy="300" rx="66" ry="76" fill="#b45309" stroke="#090604" strokeWidth="3.5" />
            <path d="M102 235 L218 235 L228 350 L92 350 Z" fill="#78350f" stroke="#090604" strokeWidth="3" />
            <path d="M125 245 L195 245 L160 295 Z" fill="#d97706" stroke="#090604" strokeWidth="2.5" />

            {/* Symmetrical Feline Paws on Hips */}
            {renderSMB3HeroArms(290, '#92400e', '#f59e0b', '#b45309')}

            {/* Symmetrical Pointed Feline Ears */}
            <polygon points="102,130 122,88 144,128" fill="#78350f" stroke="#090604" strokeWidth="3" />
            <polygon points="110,126 122,96 136,124" fill="#fb7185" opacity="0.6" />
            <polygon points="218,130 198,88 176,128" fill="#78350f" stroke="#090604" strokeWidth="3" />
            <polygon points="210,126 198,96 184,124" fill="#fb7185" opacity="0.6" />

            {/* Symmetrical Round Puma Head */}
            <circle cx="160" cy="165" r="64" fill="#b45309" stroke="#090604" strokeWidth="3.5" />

            {/* Symmetrical White Snout & Nose */}
            <ellipse cx="160" cy="188" rx="26" ry="18" fill="#fef3c7" stroke="#090604" strokeWidth="2.5" />
            <ellipse cx="160" cy="180" rx="7" ry="5" fill="#090604" />
            <path d="M152 188 Q156 196 160 190 Q164 196 168 188" stroke="#090604" strokeWidth="3" fill="none" />

            {/* Symmetrical Whiskers */}
            <line x1="120" y1="185" x2="142" y2="187" stroke="#090604" strokeWidth="2" />
            <line x1="122" y1="192" x2="142" y2="191" stroke="#090604" strokeWidth="2" />
            <line x1="200" y1="185" x2="178" y2="187" stroke="#090604" strokeWidth="2" />
            <line x1="198" y1="192" x2="178" y2="191" stroke="#090604" strokeWidth="2" />

            {/* Symmetrical Rosy Cheeks */}
            {renderSMB3Cheeks(118, 202, 185)}

            {/* Symmetrical Super Mario 3 Retro Eyes */}
            {renderSMB3Eye(130, 160, `${idPrefix}-eye-emerald`)}
            {renderSMB3Eye(190, 160, `${idPrefix}-eye-emerald`)}
          </svg>
        );

      case 'amauta_chasqui':
      default:
        return (
          <svg viewBox="0 0 320 480" className="w-full h-full drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id={`${idPrefix}-contrast-glow`} cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#881337" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`${idPrefix}-unku`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#b91c1c" />
                <stop offset="50%" stopColor="#991b1b" />
                <stop offset="100%" stopColor="#7f1d1d" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-skin`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fed7aa" />
                <stop offset="60%" stopColor="#fba86c" />
                <stop offset="100%" stopColor="#ea8341" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-eye-warm`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#451a03" />
                <stop offset="50%" stopColor="#b45309" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
            </defs>

            {renderPedestalAndBacklight('#f43f5e')}

            {/* Symmetrical Legs & Runner Feet */}
            <rect x="118" y="350" width="30" height="80" rx="10" fill={`url(#${idPrefix}-skin)`} stroke="#090604" strokeWidth="3" />
            <rect x="172" y="350" width="30" height="80" rx="10" fill={`url(#${idPrefix}-skin)`} stroke="#090604" strokeWidth="3" />
            {renderSMB3Boots(128, 192, 434, '#451a03', '#f59e0b')}

            {/* Symmetrical Inca Ceremonial Unku Tunic */}
            <path d="M100 220 L220 220 L230 355 L90 355 Z" fill={`url(#${idPrefix}-unku)`} stroke="#090604" strokeWidth="3.5" />

            {/* Symmetrical Geometric Tocapus across chest */}
            <g transform="translate(112, 255)">
              <rect x="0" y="0" width="20" height="20" fill="#fef08a" stroke="#090604" strokeWidth="2" />
              <rect x="25" y="0" width="20" height="20" fill="#0284c7" stroke="#090604" strokeWidth="2" />
              <rect x="50" y="0" width="20" height="20" fill="#16a34a" stroke="#090604" strokeWidth="2" />
              <rect x="75" y="0" width="20" height="20" fill="#f97316" stroke="#090604" strokeWidth="2" />
            </g>
            {/* Symmetrical Golden Belt */}
            <rect x="94" y="300" width="132" height="18" fill="#f59e0b" stroke="#090604" strokeWidth="2.5" />
            <rect x="148" y="296" width="24" height="26" rx="4" fill="#fef08a" stroke="#090604" strokeWidth="2.5" />

            {/* Symmetrical Arms on Hips (Classic Super Mario Bros 3 Hero Pose) */}
            {renderSMB3HeroArms(285, '#991b1b', '#f59e0b', '#fed7aa')}

            {/* Symmetrical Round Head */}
            <circle cx="160" cy="165" r="60" fill={`url(#${idPrefix}-skin)`} stroke="#090604" strokeWidth="3.5" />

            {/* Symmetrical Multicolored Aguayo Chullo */}
            <path d="M112 145 C112 85 136 52 160 46 C184 52 208 85 208 145 Z" fill="#b91c1c" stroke="#090604" strokeWidth="3" />
            <path d="M118 135 L202 135" stroke="#fef08a" strokeWidth="5" strokeDasharray="5 3" />
            <circle cx="160" cy="44" r="12" fill="#fef08a" stroke="#090604" strokeWidth="2" />
            {/* Twin Earflaps falling symmetrically */}
            <path d="M114 140 L102 185 L122 170 Z" fill="#b91c1c" stroke="#090604" strokeWidth="2" />
            <path d="M206 140 L218 185 L198 170 Z" fill="#b91c1c" stroke="#090604" strokeWidth="2" />
            <line x1="104" y1="185" x2="104" y2="235" stroke="#fef08a" strokeWidth="3" />
            <circle cx="104" cy="235" r="5" fill="#f43f5e" stroke="#090604" strokeWidth="1.5" />
            <line x1="216" y1="185" x2="216" y2="235" stroke="#fef08a" strokeWidth="3" />
            <circle cx="216" cy="235" r="5" fill="#f43f5e" stroke="#090604" strokeWidth="1.5" />

            {/* Symmetrical Button Nose & Smile */}
            <ellipse cx="160" cy="182" rx="4" ry="3" fill="#9a3412" />
            <path d="M150 190 Q160 200 170 190" stroke="#090604" strokeWidth="3.5" fill="none" strokeLinecap="round" />

            {/* Symmetrical Rosy Cheeks */}
            {renderSMB3Cheeks(122, 198, 185)}

            {/* Symmetrical Super Mario 3 Retro Eyes */}
            {renderSMB3Eye(132, 162, `${idPrefix}-eye-warm`)}
            {renderSMB3Eye(188, 162, `${idPrefix}-eye-warm`)}
          </svg>
        );

      case 'llama_vicuna':
        return (
          <svg viewBox="0 0 320 480" className="w-full h-full drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id={`${idPrefix}-contrast-glow`} cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#fde047" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#78350f" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`${idPrefix}-wool`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="40%" stopColor="#fef3c7" />
                <stop offset="100%" stopColor="#fde68a" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-eye-honey`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#451a03" />
                <stop offset="50%" stopColor="#b45309" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
            </defs>

            {renderPedestalAndBacklight('#f59e0b')}

            {/* Symmetrical Legs & Hooves */}
            <rect x="118" y="340" width="24" height="90" rx="10" fill={`url(#${idPrefix}-wool)`} stroke="#090604" strokeWidth="3" />
            <rect x="178" y="340" width="24" height="90" rx="10" fill={`url(#${idPrefix}-wool)`} stroke="#090604" strokeWidth="3" />
            <ellipse cx="130" cy="433" rx="16" ry="8" fill="#1c1917" stroke="#090604" strokeWidth="2.5" />
            <ellipse cx="190" cy="433" rx="16" ry="8" fill="#1c1917" stroke="#090604" strokeWidth="2.5" />

            {/* Symmetrical Fluffy Torso & Aguayo Blanket */}
            <ellipse cx="160" cy="300" rx="68" ry="62" fill={`url(#${idPrefix}-wool)`} stroke="#090604" strokeWidth="3.5" />
            <path d="M106 265 L214 265 L220 335 L100 335 Z" fill="#e11d48" stroke="#090604" strokeWidth="3" />
            <path d="M110 295 L210 295" stroke="#fde047" strokeWidth="5" strokeDasharray="5 3" />

            {/* Symmetrical Ceremonial Collar & Centered Golden Bell */}
            <path d="M130 238 Q160 265 190 238" stroke="#e11d48" strokeWidth="7" fill="none" />
            <circle cx="160" cy="260" r="11" fill="#facc15" stroke="#090604" strokeWidth="2.5" />

            {/* Symmetrical Upright Ears with Colorful Pompoms */}
            <polygon points="126,125 104,65 136,105" fill={`url(#${idPrefix}-wool)`} stroke="#090604" strokeWidth="3" />
            <polygon points="124,120 110,75 132,105" fill="#fb7185" opacity="0.6" />
            <circle cx="104" cy="65" r="9" fill="#e11d48" stroke="#090604" strokeWidth="2" />

            <polygon points="194,125 216,65 184,105" fill={`url(#${idPrefix}-wool)`} stroke="#090604" strokeWidth="3" />
            <polygon points="196,120 210,75 188,105" fill="#fb7185" opacity="0.6" />
            <circle cx="216" cy="65" r="9" fill="#06b6d4" stroke="#090604" strokeWidth="2" />

            {/* Symmetrical Fluffy Head */}
            <circle cx="160" cy="165" r="64" fill={`url(#${idPrefix}-wool)`} stroke="#090604" strokeWidth="3.5" />
            {/* Symmetrical Forehead Curls */}
            <circle cx="144" cy="115" r="14" fill="#ffffff" stroke="#090604" strokeWidth="2" />
            <circle cx="160" cy="110" r="16" fill="#ffffff" stroke="#090604" strokeWidth="2" />
            <circle cx="176" cy="115" r="14" fill="#ffffff" stroke="#090604" strokeWidth="2" />

            {/* Symmetrical Cute White Snout */}
            <ellipse cx="160" cy="188" rx="26" ry="18" fill="#ffffff" stroke="#090604" strokeWidth="2.5" />
            <ellipse cx="160" cy="182" rx="6" ry="4" fill="#451a03" />
            <path d="M152 188 Q156 194 160 190 Q164 194 168 188" stroke="#090604" strokeWidth="2.5" fill="none" strokeLinecap="round" />

            {/* Symmetrical Rosy Cheeks */}
            {renderSMB3Cheeks(118, 202, 185)}

            {/* Symmetrical Super Mario 3 Retro Eyes */}
            {renderSMB3Eye(130, 160, `${idPrefix}-eye-honey`)}
            {renderSMB3Eye(190, 160, `${idPrefix}-eye-honey`)}
          </svg>
        );

      case 'chakana_cross':
        return (
          <svg viewBox="0 0 320 480" className="w-full h-full drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id={`${idPrefix}-contrast-glow`} cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`${idPrefix}-turq`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#67e8f9" />
                <stop offset="50%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#0e7490" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-eye-cosmic`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#083344" />
                <stop offset="50%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#67e8f9" />
              </linearGradient>
            </defs>

            {renderPedestalAndBacklight('#06b6d4')}

            {/* Symmetrical Glowing Chakana Stepped Cross in Background */}
            <g transform="translate(160, 220) scale(0.9)">
              <path
                d="M-24,-72 H24 V-48 H48 V-24 H72 V24 H48 V48 H24 V72 H-24 V48 H-48 V24 H-72 V-24 H-48 V-48 H-24 Z"
                fill={`url(#${idPrefix}-turq)`}
                stroke="#090604"
                strokeWidth="4"
                opacity="0.65"
              />
              <circle cx="0" cy="0" r="18" fill="none" stroke="#fef08a" strokeWidth="3" />
            </g>

            {/* Symmetrical Legs */}
            <rect x="118" y="355" width="30" height="75" rx="8" fill="#1e1b4b" stroke="#090604" strokeWidth="3" />
            <rect x="172" y="355" width="30" height="75" rx="8" fill="#1e1b4b" stroke="#090604" strokeWidth="3" />
            {renderSMB3Boots(128, 192, 432, '#0f172a', '#06b6d4')}

            {/* Symmetrical Tiwanaku Cosmic Tunic */}
            <path d="M100 225 L220 225 L230 360 L90 360 Z" fill="#1e1b4b" stroke="#090604" strokeWidth="3.5" />
            <rect x="98" y="300" width="124" height="18" fill="#d97706" stroke="#090604" strokeWidth="2.5" />

            {/* Symmetrical Hands Holding Centered Golden Chakana Amulet */}
            <g transform="translate(160, 315)">
              <circle cx="0" cy="0" r="20" fill="#f59e0b" opacity="0.35" />
              <path
                d="M-10,-26 H10 V-16 H18 V-8 H26 V8 H18 V16 H10 V26 H-10 V16 H-18 V8 H-26 V-8 H-18 V-16 H-10 Z"
                fill="#fde047"
                stroke="#090604"
                strokeWidth="2.5"
              />
              <circle cx="-32" cy="0" r="10" fill="#fed7aa" stroke="#090604" strokeWidth="2.5" />
              <circle cx="32" cy="0" r="10" fill="#fed7aa" stroke="#090604" strokeWidth="2.5" />
            </g>

            {/* Symmetrical Round Celestial Head */}
            <circle cx="160" cy="165" r="60" fill="#fed7aa" stroke="#090604" strokeWidth="3.5" />

            {/* Symmetrical Celestial Diadem */}
            <path d="M122 130 Q160 115 198 130" stroke="#fde047" strokeWidth="7" fill="none" strokeLinecap="round" />
            <circle cx="160" cy="118" r="7" fill="#06b6d4" stroke="#090604" strokeWidth="2" />

            {/* Symmetrical Nose & Smile */}
            <ellipse cx="160" cy="182" rx="3.5" ry="2.5" fill="#9a3412" />
            <path d="M150 190 Q160 200 170 190" stroke="#090604" strokeWidth="3.5" fill="none" strokeLinecap="round" />

            {/* Symmetrical Rosy Cheeks */}
            {renderSMB3Cheeks(122, 198, 185)}

            {/* Symmetrical Super Mario 3 Retro Eyes */}
            {renderSMB3Eye(132, 162, `${idPrefix}-eye-cosmic`)}
            {renderSMB3Eye(188, 162, `${idPrefix}-eye-cosmic`)}
          </svg>
        );

      case 'pachamama_earth':
        return (
          <svg viewBox="0 0 320 480" className="w-full h-full drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id={`${idPrefix}-contrast-glow`} cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#065f46" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`${idPrefix}-pacha-eye`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#064e3b" />
                <stop offset="50%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#6ee7b7" />
              </linearGradient>
            </defs>

            {renderPedestalAndBacklight('#10b981')}

            {/* Symmetrical Braided Hair Falling on Left & Right */}
            <path d="M110 180 C100 240 115 320 115 400" stroke="#151110" strokeWidth="16" strokeLinecap="round" />
            <circle cx="115" cy="400" r="8" fill="#f43f5e" stroke="#090604" strokeWidth="2" />
            <path d="M210 180 C220 240 205 320 205 400" stroke="#151110" strokeWidth="16" strokeLinecap="round" />
            <circle cx="205" cy="400" r="8" fill="#06b6d4" stroke="#090604" strokeWidth="2" />

            {/* Symmetrical Woven Aguayo Dress / Lliclla */}
            <path d="M98 230 L222 230 L236 375 L84 375 Z" fill="#e11d48" stroke="#090604" strokeWidth="3.5" />
            <path d="M100 300 L220 300" stroke="#fef08a" strokeWidth="5" />
            <path d="M90 340 L230 340" stroke="#10b981" strokeWidth="5" />

            {/* Symmetrical Centered Silver Tupu Brooch */}
            <circle cx="160" cy="275" r="14" fill="#e2e8f0" stroke="#090604" strokeWidth="2.5" />
            <circle cx="160" cy="275" r="6" fill="#facc15" />

            {/* Symmetrical Hands on Hips */}
            {renderSMB3HeroArms(290, '#e11d48', '#facc15', '#fed7aa')}

            {/* Symmetrical Head */}
            <circle cx="160" cy="165" r="60" fill="#fed7aa" stroke="#090604" strokeWidth="3.5" />

            {/* Symmetrical Quinoa Golden Crown */}
            <path d="M122 128 Q160 112 198 128" stroke="#facc15" strokeWidth="7" fill="none" strokeLinecap="round" />
            <circle cx="138" cy="116" r="6" fill="#f43f5e" stroke="#090604" strokeWidth="1.5" />
            <circle cx="160" cy="110" r="7" fill="#facc15" stroke="#090604" strokeWidth="1.5" />
            <circle cx="182" cy="116" r="6" fill="#10b981" stroke="#090604" strokeWidth="1.5" />

            {/* Symmetrical Nose & Serene Smile */}
            <ellipse cx="160" cy="182" rx="3.5" ry="2.5" fill="#9a3412" />
            <path d="M150 190 Q160 200 170 190" stroke="#090604" strokeWidth="3.5" fill="none" strokeLinecap="round" />

            {/* Symmetrical Rosy Cheeks */}
            {renderSMB3Cheeks(122, 198, 185)}

            {/* Symmetrical Super Mario 3 Retro Eyes */}
            {renderSMB3Eye(132, 162, `${idPrefix}-pacha-eye`)}
            {renderSMB3Eye(188, 162, `${idPrefix}-pacha-eye`)}
          </svg>
        );

      case 'kantuta_flower':
        return (
          <svg viewBox="0 0 320 480" className="w-full h-full drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id={`${idPrefix}-contrast-glow`} cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`${idPrefix}-dress`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#dc2626" />
                <stop offset="45%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-eye-ruby`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#831843" />
                <stop offset="50%" stopColor="#db2777" />
                <stop offset="100%" stopColor="#f472b6" />
              </linearGradient>
            </defs>

            {renderPedestalAndBacklight('#f43f5e')}

            {/* Symmetrical Emerald Fairy Leaf Wings */}
            <path d="M142 220 C95 180 55 210 45 260 C70 275 115 260 142 220 Z" fill="#10b981" stroke="#090604" strokeWidth="3" opacity="0.9" />
            <path d="M178 220 C225 180 265 210 275 260 C250 275 205 260 178 220 Z" fill="#10b981" stroke="#090604" strokeWidth="3" opacity="0.9" />

            {/* Symmetrical Tricolor Kantuta Bell Gown */}
            <path d="M106 230 L214 230 L238 375 L82 375 Z" fill={`url(#${idPrefix}-dress)`} stroke="#090604" strokeWidth="3.5" />
            <path d="M96 335 L224 335" stroke="#fef08a" strokeWidth="4" />
            <path d="M86 360 L234 360" stroke="#10b981" strokeWidth="4" />

            {/* Symmetrical Hands on Hips */}
            {renderSMB3HeroArms(285, '#dc2626', '#fef08a', '#fed7aa')}

            {/* Symmetrical Round Head */}
            <circle cx="160" cy="165" r="60" fill="#fed7aa" stroke="#090604" strokeWidth="3.5" />

            {/* Symmetrical Kantuta Bell Headdress */}
            <path d="M118 140 C118 90 138 58 160 50 C182 58 202 90 202 140 Z" fill="#dc2626" stroke="#090604" strokeWidth="3" />
            <path d="M128 140 L192 140" stroke="#facc15" strokeWidth="5" />
            <circle cx="160" cy="48" r="8" fill="#10b981" stroke="#090604" strokeWidth="2" />

            {/* Symmetrical Nose & Smile */}
            <ellipse cx="160" cy="182" rx="3.5" ry="2.5" fill="#9a3412" />
            <path d="M150 190 Q160 200 170 190" stroke="#090604" strokeWidth="3.5" fill="none" strokeLinecap="round" />

            {/* Symmetrical Rosy Cheeks */}
            {renderSMB3Cheeks(122, 198, 185)}

            {/* Symmetrical Super Mario 3 Retro Eyes */}
            {renderSMB3Eye(132, 162, `${idPrefix}-eye-ruby`)}
            {renderSMB3Eye(188, 162, `${idPrefix}-eye-ruby`)}
          </svg>
        );
    }
  };

  return (
    <div
      className={`relative flex flex-col items-center justify-end select-none ${sizeClasses[size]} ${className}`}
    >
      {/* High-Contrast Luminous Studio Aura */}
      {highContrast && (
        <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-t from-amber-500/25 via-orange-500/15 to-transparent blur-lg pointer-events-none scale-110" />
      )}

      {/* Dynamic character SVG with crisp high contrast drop-shadow */}
      <div
        className={`w-full h-full flex items-center justify-center ${
          highContrast
            ? 'filter drop-shadow-[0_4px_14px_rgba(0,0,0,0.95)] drop-shadow-[0_0_3px_rgba(251,191,36,0.6)]'
            : 'drop-shadow-xl'
        } ${animated ? 'animate-[pulse_4s_ease-in-out_infinite]' : ''}`}
      >
        {renderFullBodySVG()}
      </div>

      {/* Explorer Name & Role Label Badge */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-0.5 rounded-full bg-stone-950/95 border border-amber-400 text-[10px] font-black text-amber-300 shadow-xl backdrop-blur-sm pointer-events-none">
        {avatar.name}
      </div>
    </div>
  );
};
