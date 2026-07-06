"use client";

interface AdSlotProps {
  placement: 'above-tool' | 'below-tool' | 'in-content' | 'before-faq' | 'end-of-article';
  className?: string;
}

export default function AdSlot({ placement, className = '' }: AdSlotProps) {
  // In a real implementation, this would use a useEffect to call
  // window.adsbygoogle.push({}) once the ad script is loaded.
  // The placeholder renders immediately and reserves space.

  return (
    <div className={`w-full bg-surface-hover/50 border border-border-section border-dashed rounded-lg flex items-center justify-center text-text-muted text-sm font-mono p-4 my-8 min-h-[90px] ${className}`}>
      <span>[ AdSense Placement: {placement} ]</span>
    </div>
  );
}
