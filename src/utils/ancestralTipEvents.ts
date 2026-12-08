export const OPEN_ANCESTRAL_TIP_EVENT = 'nutriandina:open-ancestral-tip';

export const openAncestralTipModal = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_ANCESTRAL_TIP_EVENT));
  }
};
