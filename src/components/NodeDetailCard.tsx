import React from 'react';
import {
  ProductTechnicalSheetModal,
  ProductTechnicalSheetModalProps,
} from './ProductTechnicalSheetModal';
import { VerticalNodeDef } from './UnifiedAltitudinalEcosystem';
import { ExplorationSector, SectorProduct } from '../data/bolivianExplorationData';

import { AndeanIngredient } from '../types/nutrition';

export interface NodeDetailCardProps {
  isOpen: boolean;
  onClose: () => void;
  nodeDef: VerticalNodeDef | null;
  sectorData: ExplorationSector | null;
  product: SectorProduct | null;
  isCompleted: boolean;
  isAccessible: boolean;
  stars: number; // 0 to 3
  onStartChallenge?: (() => void) | undefined;
  onOpenCodex?: ((ingredient?: AndeanIngredient) => void) | undefined;
  onNavigateToPantry?: ((ingredientId: string) => void) | undefined;
  onNavigateToKitchen?: ((id: string) => void) | undefined;
  onUnlockViaVideo?: ((product: SectorProduct, sector: ExplorationSector, nodeDef: VerticalNodeDef) => void) | undefined;
  onUnlockSuccess?: ((product: SectorProduct, sector: ExplorationSector, nodeDef: VerticalNodeDef) => void) | undefined;
  bonusXP?: number | undefined;
  requiresTrivia?: boolean | undefined;
}

/**
 * NodeDetailCard - Modal card displaying superfood technical sheet and unlock challenge
 */
export const NodeDetailCard: React.FC<NodeDetailCardProps> = ({
  isOpen,
  onClose,
  nodeDef,
  sectorData,
  product,
  isCompleted,
  isAccessible,
  stars,
  onStartChallenge,
  onOpenCodex,
  onNavigateToPantry = () => {},
  onNavigateToKitchen,
  onUnlockViaVideo,
  onUnlockSuccess,
  bonusXP = 150,
}) => {
  return (
    <ProductTechnicalSheetModal
      isOpen={isOpen}
      onClose={onClose}
      nodeDef={nodeDef}
      sectorData={sectorData}
      product={product}
      isCompleted={isCompleted}
      isAccessible={isAccessible}
      stars={stars}
      bonusXP={bonusXP}
      onUnlockSuccess={(p, s, n) => {
        if (onUnlockSuccess) {
          onUnlockSuccess(p, s, n);
        } else if (onUnlockViaVideo) {
          onUnlockViaVideo(p, s, n);
        } else if (onStartChallenge) {
          onStartChallenge();
        }
      }}
      onNavigateToPantry={onNavigateToPantry}
      onNavigateToKitchen={onNavigateToKitchen}
      onOpenCodex={(ing) => {
        if (onOpenCodex) onOpenCodex(ing);
      }}
    />
  );
};

export default NodeDetailCard;
