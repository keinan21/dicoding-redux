import React from 'react';

export default function FormField({
  label,
  id,
  type = 'text',
  value,
  onChange,
  helperText,
  error,
  required = false,
  placeholder,
  as = 'input',
  className = '',
}) {
  const inputId = id || label.toLowerCase().replace(/\s+/g, '-');
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;

  const baseInputStyles =
    'w-full px-3 py-2 rounded-[6px] border border-[var(--border-default)] bg-[var(--surface-primary)] text-[var(--text-primary)] placeholder-[var(--text-tertiary)] transition-colors duration-150 ease-out focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)] focus:ring-offset-1';

  const errorStyles = error ? 'border-[var(--status-error)] focus:border-[var(--status-error)] focus:ring-[var(--status-error)]' : '';

  const renderInput = () => {
    if (as === 'textarea') {
      return (
        <textarea
          id={inputId}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errorId : helperText ? helperId : undefined}
          className={`${baseInputStyles} ${errorStyles} min-h-[80px] resize-y`}
        />
      );
    }
    if (as === 'select') {
      return (
        <select
          id={inputId}
          value={value}
          onChange={onChange}
          required={required}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errorId : helperText ? helperId : undefined}
          className={`${baseInputStyles} ${errorStyles}`}
        >
          <option value="">Pilih...</option>
          {placeholder && <option value="">{placeholder}</option>}
        </select>
      );
    }
    return (
      <input
        id={inputId}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : helperText ? helperId : undefined}
        className={`${baseInputStyles} ${errorStyles}`}
      />
    );
  };

  return (
    <div className={`mb-4 ${className}`}>
      <label htmlFor={inputId} className="block mb-1 text-sm font-medium text-[var(--text-primary)]">
        {label}
        {required && <span className="text-[var(--status-error)] ml-1" aria-hidden="true">*</span>}
      </label>
      {renderInput()}
      {error && (
        <p id={errorId} className="mt-1 text-sm text-[var(--status-error)]" role="alert">
          {error}
        </p>
      )}
      {helperText && !error && (
        <p id={helperId} className="mt-1 text-sm text-[var(--text-tertiary)]">
          {helperText}
        </p>
      )}
    </div>
  );
}
