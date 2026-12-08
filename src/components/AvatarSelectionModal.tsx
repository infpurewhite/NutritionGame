import React from 'react';
import { SettingsModal } from './SettingsModal';

interface AvatarSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAvatar?: (avatarId: string) => void;
}

export const AvatarSelectionModal: React.FC<AvatarSelectionModalProps> = ({
  isOpen,
  onClose,
}) => {
  return <SettingsModal isOpen={isOpen} onClose={onClose} initialTab="avatar" />;
};
