import React, { useMemo } from 'react';
import { Lock, CheckCircle2, Sparkles } from 'lucide-react';
import { AndeanWorldDefinition } from '../data/andeanWorldsData';
import { VerticalNodeDef } from '../data/altitudinalSectorsData';
import { MapStageNode } from './MapStageNode';

export interface SMB3MapStageProps {
  world: AndeanWorldDefinition;
  clearedNodes: string[];
  activeAvatarSectorId: string;
  avatarEmoji: string;
  isWorldUnlocked: boolean;
  isPreviousWorldCompleted: boolean;
  onNodeClick: (nodeDef: VerticalNodeDef, indexInWorld: number) => void;
}

export const SMB3MapStage: React.FC<SMB3MapStageProps> = ({
  world,
  clearedNodes,
  activeAvatarSectorId,
  avatarEmoji,
  isWorldUnlocked,
  onNodeClick,
}) => {
  const nodeRowHeight = 135;
  const topStartOffset = 65;
  const totalPathHeight = world.nodes.length * nodeRowHeight + 80;

  // Bézier curved path for this world
  const bezierPathD = useMemo(() => {
    const points = world.nodes.map((node, i) => ({
      x: node.xPercent,
      y: topStartOffset + i * nodeRowHeight,
    }));

    if (points.length === 0) return '';
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p1 = points[i];
      const p2 = points[i + 1];
      const midY = (p1.y + p2.y) / 2;
      d += ` C ${p1.x} ${midY}, ${p2.x} ${midY}, ${p2.x} ${p2.y}`;
    }
    return d;
  }, [world.nodes]);

  // Is node unlocked within this world
  const isNodeUnlockedInWorld = (index: number): boolean => {
    if (!isWorldUnlocked) return false;
    if (index === 0) return true;

    const currentNode = world.nodes[index];
    if (currentNode && clearedNodes.includes(currentNode.sectorId)) return true;

    const prevNode = world.nodes[index - 1];
    return Boolean(prevNode && clearedNodes.includes(prevNode.sectorId));
  };

  const isWorldCompleted = world.nodes.every((n) => clearedNodes.includes(n.sectorId));

  return (
    <div
      className={`relative w-full rounded-3xl border-2 ${world.palette.border} bg-gradient-to-b ${world.palette.bgGradient} p-4 sm:p-6 shadow-2xl overflow-hidden transition-all duration-300`}
    >
      {/* Decorative Aguayo pixel ribbon */}
      <div
        className={`absolute top-0 left-0 right-0 h-1.5 opacity-90 rounded-t-3xl ${
          world.palette.themeName === 'emerald'
            ? 'bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500'
            : world.palette.themeName === 'amber'
            ? 'bg-gradient-to-r from-amber-600 via-yellow-500 to-orange-500'
            : 'bg-gradient-to-r from-rose-600 via-pink-500 to-purple-600'
        }`}
      />

      {/* World Stage Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center text-2xl shadow-inner shrink-0">
            {world.emoji}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-widest font-black text-stone-400">
                Mundo {world.worldNumber} • {world.altitudeRange}
              </span>
              {isWorldCompleted && (
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-mono text-[10px] font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Conquistado
                </span>
              )}
            </div>
            <h3 className="text-base sm:text-lg font-black text-stone-100 font-display">
              {world.name}
            </h3>
            <p className="text-xs text-stone-400">{world.subtitle}</p>
          </div>
        </div>

        {/* Milestone reward preview */}
        <div className="flex items-center gap-2 self-start sm:self-auto px-3 py-1.5 rounded-2xl bg-black/50 border border-white/10 text-xs font-mono">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span className="text-stone-300 font-bold">Recompensa:</span>
          <span className="text-amber-400 font-black">+{world.rewardXP} XP</span>
        </div>
      </div>

      {/* World Locked Overlay if not unlocked yet */}
      {!isWorldUnlocked ? (
        <div className="relative py-16 flex flex-col items-center justify-center text-center space-y-3 z-20">
          <div className="w-16 h-16 rounded-3xl bg-stone-900/90 border-2 border-stone-800 flex items-center justify-center shadow-lg">
            <Lock className="w-8 h-8 text-stone-500" />
          </div>
          <div className="max-w-xs">
            <h4 className="text-sm font-bold text-stone-200">Mundo {world.worldNumber} Bloqueado</h4>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              Completa todos los nodos del Mundo {world.worldNumber - 1} para desbloquear este piso
              ecológico.
            </p>
          </div>
        </div>
      ) : (
        /* Serpentine SMB3 Exploration Stage Canvas */
        <div
          className="relative w-full max-w-md md:max-w-lg mx-auto mt-6 z-10"
          style={{ minHeight: `${totalPathHeight}px` }}
        >
          {/* Curved connecting path SVG */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
            viewBox={`0 0 100 ${totalPathHeight}`}
            preserveAspectRatio="none"
          >
            {/* Outer road shadow */}
            <path
              d={bezierPathD}
              stroke="#0a0806"
              strokeWidth="16"
              fill="none"
              strokeLinecap="round"
            />
            {/* Inner road bed */}
            <path
              d={bezierPathD}
              stroke="#1f1813"
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
            />
            {/* Dashed center line in world palette */}
            <path
              d={bezierPathD}
              stroke={world.palette.pathStroke}
              strokeWidth="2.5"
              strokeDasharray="6 6"
              fill="none"
              opacity="0.85"
            />
          </svg>

          {/* Node buttons rendered along the curved serpentine path using MapStageNode */}
          <div className="relative space-y-12 sm:space-y-14 pt-4">
            {world.nodes.map((nodeDef, idx) => (
              <MapStageNode
                key={nodeDef.sectorId}
                nodeDef={nodeDef}
                index={idx}
                isAccessible={isNodeUnlockedInWorld(idx)}
                isCompleted={clearedNodes.includes(nodeDef.sectorId)}
                isCurrentAvatar={activeAvatarSectorId === nodeDef.sectorId}
                avatarEmoji={avatarEmoji}
                palette={world.palette}
                onNodeClick={onNodeClick}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SMB3MapStage;
