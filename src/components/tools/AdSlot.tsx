interface AdSlotProps {
  placement: 'above-tool' | 'below-tool' | 'in-content' | 'before-faq' | 'end-of-article';
  className?: string;
}

export default function AdSlot(_props: AdSlotProps) {
  // Suppress ad placeholders until a live ad unit and client are configured.
  return null;
}
