import React from 'react';

interface NeedsReviewTagProps {
  label?: '[NEEDS REVIEW]' | '[UNCLEAR LICENSING]';
  reason?: string;
  className?: string;
}

export function NeedsReviewTag({
  label = '[NEEDS REVIEW]',
  reason = 'Pending medical/editorial verification before publication.',
  className = '',
}: NeedsReviewTagProps) {
  return (
    <span
      title={reason}
      className={`inline-flex items-center px-2 py-0.5 rounded bg-accent-soft text-on-accent-soft font-mono text-label-sm tracking-normal align-middle ${className}`.trim()}
    >
      {label}
    </span>
  );
}
