import React from 'react';
import { MaterialIcon } from './MaterialIcon';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  icon?: string;
}

/**
 * Reusable accessible input field aligned with Stitch components/input-field.html.
 */
export function InputField({
  label,
  hint,
  icon,
  id,
  className = '',
  ...inputProps
}: InputFieldProps) {
  const hintId = hint && id ? `${id}-hint` : undefined;
  const paddingClass = icon ? 'pl-10 md:pl-11 pr-4' : 'px-4';

  return (
    <label
      data-component-id={icon ? 'input-field-icon' : 'input-field-text'}
      data-component-type="input-field"
      data-component-variant={icon ? 'with-icon' : 'text'}
      className="flex flex-col gap-1.5"
    >
      <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface">
        {label}
      </span>
      <div className="relative flex items-center">
        {icon ? (
          <MaterialIcon
            name={icon}
            className="absolute left-3 md:left-3.5 text-light-outline text-title-md pointer-events-none"
          />
        ) : null}
        <input
          id={id}
          aria-describedby={hintId}
          className={`w-full ${paddingClass} py-2.5 rounded border border-light-outline-variant bg-light-surface text-light-on-surface placeholder:text-light-outline font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none transition-colors duration-state-change ${className}`.trim()}
          {...inputProps}
        />
      </div>
      {hint ? (
        <span
          id={hintId}
          data-design-text-token="body-sm"
          className="font-body text-body-sm text-light-on-surface-variant"
        >
          {hint}
        </span>
      ) : null}
    </label>
  );
}
