import type { ComponentProps, MouseEvent } from 'react';
import { joinClasses } from '../../shared/joinClasses.js';
import styles from './Navigation.module.css';

export interface NavigationItem {
  href: string;
  label: string;
  current?: 'page' | 'location';
}

export interface NavigationProps extends Omit<ComponentProps<'nav'>, 'onNavigate' | 'children'> {
  items: readonly NavigationItem[];
  label?: string;
  variant?: 'strip' | 'quiet';
  onNavigate?: (item: NavigationItem, event: MouseEvent<HTMLAnchorElement>) => void;
}

export function Navigation({
  items,
  label = 'Навигация',
  variant = 'strip',
  onNavigate,
  className,
  ...props
}: NavigationProps) {
  return (
    <nav {...props} aria-label={label} data-variant={variant} className={joinClasses(styles.nav, className)}>
      <ul className={styles.list}>
        {items.map(item => (
          <li key={item.href}>
            <a
              className={styles.link}
              href={item.href}
              aria-current={item.current}
              onClick={event => onNavigate?.(item, event)}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
