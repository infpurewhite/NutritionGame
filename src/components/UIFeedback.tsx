import React from 'react';
import { motion } from 'motion/react';
import { RefreshCw, SearchX, AlertCircle, Sparkles, ArrowRight } from 'lucide-react';

interface LoadingSkeletonProps {
  type?: 'card' | 'list' | 'badge' | 'metric';
  count?: number;
  className?: string;
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  type = 'card',
  count = 1,
  className = '',
}) => {
  const items = Array.from({ length: count }, (_, i) => i);

  if (type === 'card') {
    return (
      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 ${className}`}>
        {items.map((key) => (
          <div
            key={key}
            className="p-4 rounded-2xl bg-[#181412] border border-[#2e2621] animate-pulse space-y-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-stone-800 shrink-0" />
              <div className="flex-1 space-y-1.5">
                <div className="h-3.5 bg-stone-800 rounded-md w-3/4" />
                <div className="h-2.5 bg-stone-900 rounded-md w-1/2" />
              </div>
            </div>
            <div className="space-y-1.5 pt-1">
              <div className="h-2 bg-stone-900 rounded-md w-full" />
              <div className="h-2 bg-stone-900 rounded-md w-5/6" />
            </div>
            <div className="flex justify-between pt-2 border-t border-stone-800/60">
              <div className="h-4 bg-stone-800 rounded-md w-1/3" />
              <div className="h-4 bg-stone-800 rounded-md w-1/4" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'list') {
    return (
      <div className={`space-y-2.5 ${className}`}>
        {items.map((key) => (
          <div
            key={key}
            className="p-3.5 rounded-xl bg-[#181412] border border-[#2e2621] animate-pulse flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5 flex-1">
              <div className="w-8 h-8 rounded-lg bg-stone-800 shrink-0" />
              <div className="flex-1 space-y-1">
                <div className="h-3 bg-stone-800 rounded-md w-2/3" />
                <div className="h-2 bg-stone-900 rounded-md w-1/3" />
              </div>
            </div>
            <div className="w-16 h-6 bg-stone-800 rounded-lg shrink-0" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`animate-pulse bg-stone-850 rounded-xl h-24 ${className}`} />
  );
};

interface EmptyStateProps {
  icon?: React.ElementType | undefined;
  title: string;
  description: string;
  actionLabel?: string | undefined;
  onAction?: (() => void) | undefined;
  secondaryActionLabel?: string | undefined;
  onSecondaryAction?: (() => void) | undefined;
  className?: string | undefined;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon = SearchX,
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`p-6 sm:p-8 rounded-3xl bg-[#171412] border border-[#2e2621] text-center space-y-3.5 shadow-xl ${className}`}
    >
      <div className="w-12 h-12 mx-auto rounded-2xl bg-amber-500/15 text-amber-400 flex items-center justify-center border border-amber-500/30">
        <Icon className="w-6 h-6" />
      </div>

      <div className="space-y-1">
        <h3 className="text-sm sm:text-base font-bold text-stone-100 font-serif">
          {title}
        </h3>
        <p className="text-xs text-stone-400 max-w-md mx-auto leading-relaxed">
          {description}
        </p>
      </div>

      {(actionLabel || secondaryActionLabel) && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {actionLabel && onAction && (
            <button
              type="button"
              onClick={onAction}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:brightness-110 text-white text-xs font-bold transition shadow-md flex items-center gap-1.5 cursor-pointer min-h-[44px] touch-manipulation"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{actionLabel}</span>
            </button>
          )}

          {secondaryActionLabel && onSecondaryAction && (
            <button
              type="button"
              onClick={onSecondaryAction}
              className="px-4 py-2.5 rounded-xl bg-[#221c17] hover:bg-[#2c241e] border border-stone-700 text-stone-300 hover:text-stone-100 text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer min-h-[44px] touch-manipulation"
            >
              <span>{secondaryActionLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}
    </motion.div>
  );
};
