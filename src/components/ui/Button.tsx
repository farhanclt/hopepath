import Link from 'next/link';
import React from 'react';
import { MaterialIcon } from './MaterialIcon';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'icon';

interface BaseButtonProps {
  variant?: ButtonVariant;
  leadingIcon?: string;
  trailingIcon?: string;
  iconClassName?: string;
  fullWidthOnMobile?: boolean;
  className?: string;
  children?: React.ReactNode;
}

type LinkButtonProps = BaseButtonProps & {
  href: string;
  ariaLabel?: string;
};

type NativeButtonProps = BaseButtonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'inline-flex items-center justify-center gap-2 px-5 py-3 md:px-6 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change disabled:opacity-50 disabled:cursor-not-allowed',
  secondary:
    'inline-flex items-center justify-center gap-2 px-5 py-3 md:px-6 rounded bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant font-label text-label-lg hover:bg-light-secondary hover:text-light-on-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary transition-colors duration-state-change ease-state-change',
  tertiary:
    'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-light-primary font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change',
  icon: 'inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change',
};

/**
 * Reusable button aligned with Stitch components/button.html.
 */
export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    leadingIcon,
    trailingIcon,
    iconClassName = 'text-title-md',
    fullWidthOnMobile = false,
    className = '',
    children,
  } = props;

  const widthClass = fullWidthOnMobile ? 'w-full sm:w-auto' : '';
  const classes = `${VARIANT_CLASSES[variant]} ${widthClass} ${className}`.trim();

  const content = (
    <>
      {leadingIcon ? <MaterialIcon name={leadingIcon} className={iconClassName} /> : null}
      {children ? <span data-design-text-token="label-lg">{children}</span> : null}
      {trailingIcon ? <MaterialIcon name={trailingIcon} className={iconClassName} /> : null}
    </>
  );

  if (typeof props.href === 'string') {
    return (
      <Link
        href={props.href}
        aria-label={props.ariaLabel}
        data-component-id={`button-${variant}`}
        data-component-type="button"
        data-component-variant={variant}
        className={classes}
      >
        {content}
      </Link>
    );
  }

  const nativeProps: React.ButtonHTMLAttributes<HTMLButtonElement> = {
    id: props.id,
    name: props.name,
    disabled: props.disabled,
    onClick: props.onClick,
    'aria-label': props['aria-label'],
    'aria-expanded': props['aria-expanded'],
    'aria-controls': props['aria-controls'],
    'aria-pressed': props['aria-pressed'],
    title: props.title,
  };

  return (
    <button
      type={props.type ?? 'button'}
      data-component-id={`button-${variant}`}
      data-component-type="button"
      data-component-variant={variant}
      className={classes}
      {...nativeProps}
    >
      {content}
    </button>
  );
}
