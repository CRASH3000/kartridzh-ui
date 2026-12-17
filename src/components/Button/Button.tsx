import { useState, type ComponentProps, type MouseEvent, type PointerEvent } from 'react';
import { joinClasses } from '../../shared/joinClasses.js';
import styles from './Button.module.css';

const controllerKeys = ['×', 'A', 'B', '△', 'Y', '□'] as const;

export interface ButtonProps extends ComponentProps<'button'> {
  /** Степень визуального акцента. */
  variant?: 'solid' | 'outline' | 'quiet';
  /** Размер управляющего элемента. */
  size?: 'sm' | 'md' | 'lg';
  /** Добавляет символ контроллера, который меняется при наведении. */
  controller?: boolean;
  /** Сохраняет фокус и блокирует повторную активацию на время действия. */
  loading?: boolean;
}

export function Button({
  variant = 'solid',
  size = 'md',
  controller = false,
  loading = false,
  type = 'button',
  className,
  disabled,
  children,
  onClick,
  onPointerEnter,
  'aria-busy': busy,
  'aria-disabled': ariaDisabled,
  ...props
}: ButtonProps) {
  const [keyIndex, setKeyIndex] = useState(0);
  const unavailable = loading || ariaDisabled === true || ariaDisabled === 'true';

  function handlePointerEnter(event: PointerEvent<HTMLButtonElement>) {
    if (controller && !disabled && !unavailable && event.pointerType !== 'touch') {
      setKeyIndex(index => (index + 1) % controllerKeys.length);
    }
    onPointerEnter?.(event);
  }

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (unavailable) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  }

  return (
    <button
      {...props}
      className={joinClasses(styles.button, className)}
      type={type}
      data-variant={variant}
      data-size={size}
      disabled={disabled}
      aria-disabled={unavailable || undefined}
      aria-busy={loading || busy}
      onPointerEnter={handlePointerEnter}
      onClick={handleClick}
    >
      {controller && (
        <span className={styles.key} aria-hidden="true">
          {controllerKeys[keyIndex]}
        </span>
      )}
      <span className={styles.label}>{children}</span>
      {loading && <span className={styles.spinner} aria-hidden="true" />}
    </button>
  );
}
