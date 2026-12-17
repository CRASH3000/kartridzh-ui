import { createContext, useContext, useId, useState, type ComponentProps } from 'react';
import { joinClasses } from '../../shared/joinClasses.js';
import styles from './Accordion.module.css';

export interface AccordionProps extends Omit<ComponentProps<'div'>, 'defaultValue'> {
  /** Управляемый ключ раскрытой секции или null, если все закрыты. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  variant?: 'lined' | 'boxed';
}

export interface AccordionItemProps extends ComponentProps<'div'> {
  value: string;
  disabled?: boolean;
}

export interface AccordionTriggerProps extends Omit<ComponentProps<'button'>, 'onClick'> {
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}

const AccordionContext = createContext<{
  value: string | null;
  toggleItem: (value: string) => void;
} | null>(null);

const ItemContext = createContext<{
  triggerId: string;
  panelId: string;
  open: boolean;
  disabled: boolean;
  toggle: () => void;
} | null>(null);

function AccordionRoot({
  value,
  defaultValue = null,
  onValueChange,
  variant = 'lined',
  className,
  children,
  ...props
}: AccordionProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const activeValue = value === undefined ? uncontrolledValue : value;

  function toggleItem(itemValue: string) {
    const nextValue = activeValue === itemValue ? null : itemValue;
    if (value === undefined) setUncontrolledValue(nextValue);
    onValueChange?.(nextValue);
  }

  return (
    <AccordionContext.Provider value={{ value: activeValue, toggleItem }}>
      <div {...props} className={joinClasses(styles.root, className)} data-variant={variant}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

function Item({ value, disabled = false, className, children, ...props }: AccordionItemProps) {
  const accordion = useContext(AccordionContext);
  const id = useId();
  if (!accordion) throw new Error('Accordion.Item requires Accordion');
  const open = accordion.value === value;

  return (
    <ItemContext.Provider value={{
      triggerId: `${id}-trigger`,
      panelId: `${id}-panel`,
      open,
      disabled,
      toggle: () => accordion.toggleItem(value),
    }}>
      <div {...props} className={joinClasses(styles.item, className)} data-open={open || undefined}>
        {children}
      </div>
    </ItemContext.Provider>
  );
}

function Trigger({
  headingLevel = 3,
  className,
  disabled,
  children,
  ...props
}: AccordionTriggerProps) {
  const item = useContext(ItemContext);
  if (!item) throw new Error('Accordion.Trigger requires Accordion.Item');
  const Heading = `h${headingLevel}` as const;

  return (
    <Heading className={styles.heading}>
      <button
        {...props}
        type="button"
        id={item.triggerId}
        className={joinClasses(styles.trigger, className)}
        disabled={disabled || item.disabled}
        aria-expanded={item.open}
        aria-controls={item.panelId}
        onClick={item.toggle}
      >
        <span>{children}</span>
        <span className={styles.indicator} aria-hidden="true">{item.open ? '−' : '+'}</span>
      </button>
    </Heading>
  );
}

function Panel({ children, className, ...props }: ComponentProps<'div'>) {
  const item = useContext(ItemContext);
  if (!item) throw new Error('Accordion.Panel requires Accordion.Item');

  return (
    <div
      {...props}
      className={joinClasses(styles.panel, className)}
      id={item.panelId}
      role="region"
      aria-labelledby={item.triggerId}
      hidden={!item.open}
    >
      {children}
    </div>
  );
}

export const Accordion = Object.assign(AccordionRoot, { Item, Trigger, Panel });
