import React, { memo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Lock, CheckCircle2, Star, Navigation } from 'lucide-react';
import { VerticalNodeDef } from '../data/altitudinalSectorsData';
import { AndeanWorldDefinition } from '../data/andeanWorldsData';
import { retroAudio } from '../utils/retroAudio';
import { haptics } from '../utils/haptics';

export interface MapStageNodeProps {
  nodeDef: VerticalNodeDef;
  index: number;
  isAccessible: boolean;
  isCompleted: boolean;
  isCurrentAvatar: boolean;
  avatarEmoji: string;
  palette: AndeanWorldDefinition['palette'];
  onNodeClick: (nodeDef: VerticalNodeDef, indexInWorld: number) => void;
}

const MapStageNodeComponent: React.FC<MapStageNodeProps> = ({
  nodeDef,
  index,
  isAccessible,
  isCompleted,
  isCurrentAvatar,
  avatarEmoji,
  palette,
  onNodeClick,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const stars = isCompleted ? 3 : isAccessible ? 1 : 0;

  const handleTileClick = (e: React.MouseEvent) => {
    onNodeClick(nodeDef, index);
  };

  return (
    <div
      id={`node-${nodeDef.sectorId}`}
      className="relative w-full"
    >
      <div
        className={`relative flex flex-col items-center justify-center transition-opacity duration-200 ${
          !isAccessible ? 'opacity-40 grayscale select-none' : 'opacity-100'
        }`}
        style={{
          left: `${nodeDef.xPercent}%`,
          transform:
            nodeDef.xPercent === 50
              ? 'translateX(-50%)'
              : nodeDef.xPercent < 50
              ? 'translateX(-30%)'
              : 'translateX(-70%)',
        }}
      >
        {/* Animated Avatar Marker over Current Node */}
        {isCurrentAvatar && isAccessible && (
          <motion.div
            initial={prefersReducedMotion ? { y: 0 } : { y: -8 }}
            animate={prefersReducedMotion ? { y: 0 } : { y: [0, -7, 0] }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    repeat: Infinity,
                    duration: 1.8,
                    ease: 'easeInOut',
                  }
            }
            className="absolute -top-12 z-30 flex flex-col items-center pointer-events-none will-change-transform transform-gpu"
            style={{ willChange: 'transform', transform: 'translateZ(0)' }}
          >
            <div className="text-2xl filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)]">
              {avatarEmoji}
            </div>
            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-black/85 border border-white/20 text-[9px] font-mono text-amber-300 font-bold whitespace-nowrap shadow-md">
              <Navigation className="w-2.5 h-2.5 text-amber-400 rotate-45" />
              <span>Tú estás aquí</span>
            </div>
          </motion.div>
        )}

        {/* Circular SMB3 Node Stage Button */}
        <button
          onClick={handleTileClick}
          aria-label={`${nodeDef.shortName} (${nodeDef.altitudeDisplay})`}
          data-testid={`stage-node-${nodeDef.sectorId}`}
          aria-disabled={!isAccessible}
          className={`relative group w-20 h-20 sm:w-22 sm:h-22 rounded-full border-4 flex flex-col items-center justify-center transition-all duration-150 active:translate-y-1 focus:outline-hidden ${
            !isAccessible
              ? 'bg-[#15110e] border-stone-800 shadow-none cursor-not-allowed opacity-50 ring-0'
              : isCompleted
              ? `bg-gradient-to-tr ${nodeDef.colorScheme.bgGradient} ${nodeDef.colorScheme.border} ${nodeDef.colorScheme.shadow3D} cursor-pointer hover:brightness-110`
              : prefersReducedMotion
              ? `bg-gradient-to-tr ${nodeDef.colorScheme.bgGradient} border-amber-300 ${nodeDef.colorScheme.shadow3D} ring-4 ring-amber-400 ring-offset-2 ring-offset-black cursor-pointer hover:brightness-110`
              : `bg-gradient-to-tr ${nodeDef.colorScheme.bgGradient} ${nodeDef.colorScheme.border} ${nodeDef.colorScheme.shadow3D} ring-4 ${palette.nodeHalo} ring-offset-2 ring-offset-black cursor-pointer hover:brightness-110 animate-pulse will-change-transform transform-gpu`
          }`}
          style={
            !isCompleted && isAccessible && !prefersReducedMotion
              ? { willChange: 'transform', transform: 'translateZ(0)' }
              : undefined
          }
        >
          {!isAccessible ? (
            <div className="flex flex-col items-center justify-center">
              <Lock className="w-6 h-6 text-stone-500 mb-0.5" />
              <span className="text-[9px] font-mono font-bold text-stone-500 uppercase tracking-wider">
                Bloqueado
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <span className="text-3xl filter drop-shadow-md leading-none">
                {nodeDef.biomeEmoji}
              </span>
              {isCompleted && (
                <span className="absolute -top-1 -right-1 bg-amber-400 rounded-full p-0.5 shadow-md">
                  <CheckCircle2 className="w-4 h-4 fill-amber-300 text-stone-950" />
                </span>
              )}
            </div>
          )}
        </button>

        {/* 1-to-3 Star Rating */}
        <div className="flex items-center gap-0.5 mt-2 justify-center">
          {[1, 2, 3].map((star) => (
            <Star
              key={star}
              className={`w-3.5 h-3.5 ${
                star <= stars
                  ? 'text-yellow-400 fill-yellow-400 drop-shadow-[0_0_4px_rgba(250,204,21,0.7)]'
                  : 'text-stone-700 fill-stone-900'
              }`}
            />
          ))}
        </div>

        {/* Text Label & Altitude Pin */}
        <div className="mt-1.5 flex flex-col items-center text-center max-w-[140px]">
          <span className="text-xs font-bold text-stone-200 line-clamp-1 group-hover:text-white transition-colors">
            {nodeDef.shortName}
          </span>

          {/* Altitude Pin Badge */}
          <span className="mt-0.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/60 border border-stone-800 text-[10px] font-mono font-bold text-cyan-300 shadow-xs">
            <span>📍</span>
            <span>{nodeDef.altitudeDisplay}</span>
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * Custom memo comparison: re-render a node tile ONLY if its specific completion status,
 * accessibility, avatar focus, or key theme properties change.
 */
function areMapStageNodePropsEqual(
  prevProps: MapStageNodeProps,
  nextProps: MapStageNodeProps
): boolean {
  return (
    prevProps.isCompleted === nextProps.isCompleted &&
    prevProps.isAccessible === nextProps.isAccessible &&
    prevProps.isCurrentAvatar === nextProps.isCurrentAvatar &&
    prevProps.nodeDef.sectorId === nextProps.nodeDef.sectorId &&
    prevProps.avatarEmoji === nextProps.avatarEmoji &&
    prevProps.palette.themeName === nextProps.palette.themeName &&
    prevProps.palette.nodeHalo === nextProps.palette.nodeHalo
  );
}

export const MapStageNode = memo(MapStageNodeComponent, areMapStageNodePropsEqual);
export default MapStageNode;
