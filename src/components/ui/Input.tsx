import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
  ReactNode,
} from 'react';
import { cn } from '@/lib/utils';

interface FieldProps {
  label?: string;
  error?: string;
  hint?: string;
  required?: boolean;
}

const inputBase =
  'w-full rounded-xl border-2 border-navy-200 bg-white px-4 py-3 text-sm text-ink placeholder:text-navy-300 transition-colors focus:border-magenta-500 focus:outline-none min-h-[44px]';

/** Campo de texto padrão (e-mail, nome, telefone, senha...). */
export function Input({
  label,
  error,
  hint,
  required,
  className,
  id,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & FieldProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-bold text-navy-800">
          {label} {required && <span className="text-magenta-600">*</span>}
        </label>
      )}
      <input
        id={inputId}
        className={cn(inputBase, error && 'border-red-400', className)}
        {...props}
      />
      {hint && !error && <p className="mt-1 text-xs text-navy-300">{hint}</p>}
      {error && <p className="mt-1 text-xs font-semibold text-red-600">{error}</p>}
    </div>
  );
}

/** Área de texto multilinha. */
export function Textarea({
  label,
  error,
  hint,
  required,
  className,
  id,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & FieldProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-bold text-navy-800">
          {label} {required && <span className="text-magenta-600">*</span>}
        </label>
      )}
      <textarea
        id={inputId}
        className={cn(inputBase, 'min-h-[120px] resize-y', error && 'border-red-400', className)}
        {...props}
      />
      {hint && !error && <p className="mt-1 text-xs text-navy-300">{hint}</p>}
      {error && <p className="mt-1 text-xs font-semibold text-red-600">{error}</p>}
    </div>
  );
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}

/** Select estilizado. */
export function Select({
  label,
  error,
  required,
  className,
  id,
  children,
  ...props
}: SelectProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-bold text-navy-800">
          {label} {required && <span className="text-magenta-600">*</span>}
        </label>
      )}
      <select id={inputId} className={cn(inputBase, error && 'border-red-400', className)} {...props}>
        {children}
      </select>
      {error && <p className="mt-1 text-xs font-semibold text-red-600">{error}</p>}
    </div>
  );
}