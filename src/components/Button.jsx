import React from 'react';

export default function Button({
  children,
  variant = 'primary',
  size = 'default',
  onClick,
  type = 'button',
  disabled = false,
  loading = false,
  className = '',
  'aria-label': ariaLabel,
  'aria-busy': ariaBusy,
}) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-[6px] font-medium transition-all duration-150 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2';

  const variantStyles = {
    primary: 'bg-[var(--accent-primary)] text-white hover:bg-[var(--accent-hover)]',
    secondary: 'bg-[var(--surface-secondary)] text-[var(--text-primary)] hover:opacity-90',
    outline: 'border border-[var(--border-default)] bg-transparent text-[var(--text-primary)] hover:bg-[var(--surface-secondary)]',
    ghost: 'bg-transparent text-[var(--text-primary)] hover:bg-[var(--surface-secondary)]',
    destructive: 'bg-[var(--status-error)] text-white hover:opacity-90',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    default: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  const disabledStyles = disabled || loading
    ? 'opacity-50 cursor-not-allowed'
    : '';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      aria-label={ariaLabel}
      aria-busy={ariaBusy || loading}
      aria-disabled={disabled || loading}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${disabledStyles} ${className}`}
    >
      {loading && (
        <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" aria-hidden="true" />
      )}
      {children}
    </button>
  );
}
