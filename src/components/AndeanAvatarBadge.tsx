import React from 'react';
import { getAvatarById } from '../data/andeanAvatars';

interface AndeanAvatarBadgeProps {
  avatarId?: string | undefined;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | undefined;
  showBorder?: boolean | undefined;
  className?: string | undefined;
  alt?: string | undefined;
  onClick?: (() => void) | undefined;
}

const SIZE_CLASSES = {
  xs: 'w-6 h-6',
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-14 h-14',
  xl: 'w-20 h-20',
};

const BORDER_PADDING = {
  xs: 'p-0.5',
  sm: 'p-0.5',
  md: 'p-[2px]',
  lg: 'p-[3px]',
  xl: 'p-1',
};

export const AndeanAvatarBadge: React.FC<AndeanAvatarBadgeProps> = ({
  avatarId,
  size = 'md',
  showBorder = true,
  className = '',
  alt,
  onClick,
}) => {
  const avatar = getAvatarById(avatarId);
  const sizeClass = SIZE_CLASSES[size];
  const borderPadding = BORDER_PADDING[size];

  return (
    <div
      onClick={onClick}
      className={`relative inline-flex items-center justify-center shrink-0 ${
        onClick ? 'cursor-pointer transition hover:scale-105 active:scale-95' : ''
      } ${className}`}
      title={`${avatar.name} - Toca para cambiar avatar o ajustes`}
    >
      {showBorder ? (
        <div
          className={`rounded-full bg-gradient-to-tr ${avatar.accentBorder} ${borderPadding} shadow-[0_0_10px_rgba(245,158,11,0.45)] ring-1.5 ring-amber-300/70`}
        >
          <div className="rounded-full bg-[#18110c] p-[1.5px] overflow-hidden">
            <img
              src={avatar.imageUrl}
              alt={alt || avatar.name}
              referrerPolicy="no-referrer"
              className={`${sizeClass} rounded-full object-cover bg-gradient-to-b from-[#2e2017] to-[#120d0a] block transition-transform duration-200 hover:scale-110`}
              loading="lazy"
            />
          </div>
        </div>
      ) : (
        <div className="rounded-full overflow-hidden p-[1px] bg-amber-500/40 shadow-sm">
          <img
            src={avatar.imageUrl}
            alt={alt || avatar.name}
            referrerPolicy="no-referrer"
            className={`${sizeClass} rounded-full object-cover bg-[#120f0d] block`}
            loading="lazy"
          />
        </div>
      )}
    </div>
  );
};
