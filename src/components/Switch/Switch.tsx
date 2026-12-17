import type { ComponentProps } from 'react';
import { joinClasses } from '../../shared/joinClasses.js';
import styles from './Switch.module.css';

export interface SwitchProps extends Omit<ComponentProps<'input'>, 'type' | 'size' | 'role' | 'children'> {
  /** Стабильное название настройки, например «Тёмная тема». */
  label: string;
  size?: 'sm' | 'md';
  variant?: 'solid' | 'outline';
}

export function Switch({ label, className, size = 'md', variant = 'solid', ...props }: SwitchProps) {
  return (
    <label className={joinClasses(styles.root, className)} data-size={size} data-variant={variant}>
      <input {...props} className={styles.input} type="checkbox" role="switch" />
      <span className={styles.track} aria-hidden="true">
        <span className={styles.thumb} />
      </span>
      <span className={styles.label}>{label}</span>
    </label>
  );
}
