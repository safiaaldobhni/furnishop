// src/components/Input.tsx
import React from 'react';
import clsx from 'clsx';

type InputVariant = 'primary' | 'secondary' | 'error';

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  variant?: InputVariant;
  label?: string;
  errorMessage?: string;
};

const variantClasses: Record<InputVariant, string> = {
  primary: 'border border-gray-300 focus:border-primary focus:ring-primary',
  secondary: 'border border-secondary focus:border-secondary-dark focus:ring-secondary-dark',
  error: 'border border-red-500 focus:border-red-700 focus:ring-red-700',
};

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ variant = 'primary', label, errorMessage, className, ...props }, ref) => {
    return (
      <div className="flex flex-col">
        {label && (
          <label className="mb-1 text-sm font-medium text-textPrimary">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={clsx(
            'w-full sm:w-auto flex-1 px-4 py-2 rounded-md text-black focus:outline-none',
            variantClasses[variant],
            className
          )}
          {...props}
        />
        {errorMessage && (
          <p className="mt-1 text-sm text-red-600">{errorMessage}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
