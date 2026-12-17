import { useId, type ComponentProps } from 'react';
import { joinClasses } from '../../shared/joinClasses.js';
import styles from './TextField.module.css';

export interface TextFieldProps extends Omit<ComponentProps<'input'>, 'size' | 'type'> {
  /** Постоянная видимая подпись поля. */
  label: string;
  /** Подсказка, показываемая рядом с полем. */
  hint?: string;
  /** Объяснение ошибки и способ её исправить. */
  error?: string;
  type?: 'text' | 'search' | 'email' | 'url' | 'tel' | 'password' | 'number';
  size?: 'md' | 'lg';
  variant?: 'outline' | 'filled';
}

export function TextField({
  label,
  hint,
  error,
  type = 'text',
  size = 'md',
  variant = 'outline',
  id,
  className,
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const descriptionIds = [describedBy, hintId, errorId].filter(Boolean).join(' ');

  return (
    <div className={joinClasses(styles.field, className)} data-variant={variant} data-size={size}>
      <label className={styles.label} htmlFor={inputId}>{label}</label>
      <div className={styles.control}>
        {type === 'search' && <span className={styles.searchIcon} aria-hidden="true" />}
        <input
          {...props}
          id={inputId}
          className={styles.input}
          type={type}
          aria-describedby={descriptionIds || undefined}
          aria-invalid={error ? true : invalid}
        />
      </div>
      {hint && <p className={styles.hint} id={hintId}>{hint}</p>}
      {error && <p className={styles.error} id={errorId} role="alert">{error}</p>}
    </div>
  );
}
