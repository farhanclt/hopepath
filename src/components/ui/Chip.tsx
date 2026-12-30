import React from 'react';
import { MaterialIcon } from './MaterialIcon';

export type ChipVariant = 'action' | 'filter' | 'with-icon' | 'secondary';

interface ChipProps {
  variant?: ChipVariant;
  icon?: string;
  selected?: boolean;
  className?: string;
  children: React.ReactNode;
}

const CHIP_CLASSES: Record<ChipVariant, string> = {
  action:
    'inline-flex items-center px-3.5 py-1.5 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md',
  filter:
    'inline-flex items-center px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md',
  'with-icon':
    'inline-flex items-center gap-1.5 md:gap-2 px-3 py-1 rounded-full bg-accent-soft text-on-accent-soft font-label text-label-md',
  secondary:
    'inline-flex items-center px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md',
};

/**
 * Reusable badge/chip aligned with Stitch components/chip.html.
 */
export function Chip({
  variant = 'action',
  icon,
  className = '',
  children,
}: ChipProps) {
  return (
    <span
      data-component-id={`chip-${variant}`}
      data-component-type="chip"
      data-component-variant={variant}
      className={`${CHIP_CLASSES[variant]} ${className}`.trim()}
    >
      {icon ? <MaterialIcon name={icon} className="text-body-sm" /> : null}
      <span data-design-text-token="label-md">{children}</span>
    </span>
  );
}
