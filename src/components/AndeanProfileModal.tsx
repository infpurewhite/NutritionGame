import React from 'react';
import { SettingsModal, SettingsTab } from './SettingsModal';

interface AndeanProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: SettingsTab | undefined;
  onNavigateTab?: ((tab: string) => void) | undefined;
}

export const AndeanProfileModal: React.FC<AndeanProfileModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'profile',
  onNavigateTab,
}) => {
  return (
    <SettingsModal
      isOpen={isOpen}
      onClose={onClose}
      initialTab={initialTab}
      onNavigateTab={onNavigateTab}
    />
  );
};
