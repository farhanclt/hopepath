import Link from 'next/link';
import React from 'react';

export type CardVariant = 'elevated' | 'action' | 'interactive';

interface BaseCardProps {
  variant?: CardVariant;
  className?: string;
  children: React.ReactNode;
}

interface LinkCardProps extends BaseCardProps {
  href: string;
  focusColor?: 'primary' | 'secondary' | 'tertiary';
}

interface ArticleCardProps extends BaseCardProps {
  href?: undefined;
}

export type CardProps = LinkCardProps | ArticleCardProps;

const FOCUS_HOVER_CLASSES = {
  primary:
    'hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary',
  secondary:
    'hover:border-light-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary',
  tertiary:
    'hover:border-light-tertiary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-tertiary',
};

/**
 * Reusable card aligned with Stitch components/card.html.
 */
export function Card(props: CardProps) {
  const { variant = 'elevated', className = '', children } = props;

  if (typeof props.href === 'string') {
    const focusColor = props.focusColor ?? 'primary';
    return (
      <Link
        href={props.href}
        data-component-id="card-interactive"
        data-component-type="card"
        data-component-variant="interactive"
        className={`rounded-lg bg-light-surface border border-light-outline-variant transition-colors duration-state-change ${FOCUS_HOVER_CLASSES[focusColor]} ${className}`.trim()}
      >
        {children}
      </Link>
    );
  }

  return (
    <article
      data-component-id={`card-${variant}`}
      data-component-type="card"
      data-component-variant={variant}
      className={`rounded-lg bg-light-surface border border-light-outline-variant ${className}`.trim()}
    >
      {children}
    </article>
  );
}
