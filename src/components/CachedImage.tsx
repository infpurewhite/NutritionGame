import React, { useState, useEffect } from 'react';

export interface CachedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackEmoji?: string;
  fallbackText?: string;
}

/**
 * CachedImage Component
 * 
 * Reusable image component with:
 * - Native lazy loading (`loading="lazy"`)
 * - Privacy and referrer isolation (`referrerPolicy="no-referrer"`)
 * - Offline / failure fallback rendering an inline SVG silhouette + Andean emoji
 * - Automatic reset if `src` updates
 */
export const CachedImage: React.FC<CachedImageProps> = ({
  src,
  alt = 'Plato o ingrediente andino',
  className = '',
  loading = 'lazy',
  referrerPolicy = 'no-referrer',
  fallbackEmoji = '🍲',
  fallbackText,
  onError,
  ...props
}) => {
  const [hasError, setHasError] = useState(false);

  // Reset error state if image source changes
  useEffect(() => {
    setHasError(false);
  }, [src]);

  const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    setHasError(true);
    if (onError) {
      onError(e);
    }
  };

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt || 'Imagen offline no disponible'}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#241c18] to-[#15110f] border border-amber-900/30 text-stone-400 select-none overflow-hidden relative ${className}`}
      >
        {/* Subtle decorative mountain vector pattern */}
        <div className="absolute inset-0 opacity-15 pointer-events-none flex items-center justify-center">
          <svg
            className="w-full h-full text-amber-500/40"
            viewBox="0 0 100 60"
            preserveAspectRatio="none"
            fill="currentColor"
          >
            <polygon points="0,60 25,25 45,45 70,15 100,60" />
          </svg>
        </div>

        {/* Foreground iconography */}
        <div className="relative z-10 flex flex-col items-center justify-center p-1 text-center">
          <span className="text-xl sm:text-2xl drop-shadow filter">{fallbackEmoji}</span>
          {fallbackText && (
            <span className="text-[10px] text-stone-400 font-medium line-clamp-1 mt-0.5">
              {fallbackText}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy={referrerPolicy}
      onError={handleError}
      className={className}
      {...props}
    />
  );
};
