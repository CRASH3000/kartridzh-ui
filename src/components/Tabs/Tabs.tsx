import { MantineProvider, Tabs as MantineTabs } from '@mantine/core';
import type { ReactNode } from 'react';
import { joinClasses } from '../../shared/joinClasses.js';
import styles from './Tabs.module.css';

export interface TabItem {
  value: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: readonly TabItem[];
  label: string;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  variant?: 'folder' | 'underline';
  className?: string;
}

export function Tabs({
  items,
  label,
  value,
  defaultValue = items.find(item => !item.disabled)?.value ?? null,
  onValueChange,
  variant = 'folder',
  className,
}: TabsProps) {
  return (
    <MantineProvider
      withCssVariables={false}
      withGlobalClasses={false}
      withStaticClasses={false}
      getRootElement={() => undefined}
    >
      <MantineTabs
        unstyled
        classNames={{ root: joinClasses(styles.root, className), list: styles.list, tab: styles.tab, panel: styles.panel }}
        data-kr-variant={variant}
        value={value}
        defaultValue={defaultValue}
        onChange={onValueChange}
      >
        <MantineTabs.List aria-label={label}>
          {items.map(item => (
            <MantineTabs.Tab key={item.value} value={item.value} disabled={item.disabled}>
              {item.label}
            </MantineTabs.Tab>
          ))}
        </MantineTabs.List>
        {items.map(item => (
          <MantineTabs.Panel key={item.value} value={item.value}>
            {item.content}
          </MantineTabs.Panel>
        ))}
      </MantineTabs>
    </MantineProvider>
  );
}
