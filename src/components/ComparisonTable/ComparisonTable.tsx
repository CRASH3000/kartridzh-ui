import { useId, type ReactNode } from 'react';
import { joinClasses } from '../../shared/joinClasses.js';
import styles from './ComparisonTable.module.css';

export interface ComparisonColumn {
  id: string;
  title: string;
}

export interface ComparisonRow {
  id: string;
  title: string;
  values: Readonly<Record<string, ReactNode>>;
}

export interface ComparisonTableProps {
  caption: string;
  columns: readonly ComparisonColumn[];
  rows: readonly ComparisonRow[];
  rowHeading?: string;
  highlight?: string;
  density?: 'standard' | 'compact';
  className?: string;
}

export function ComparisonTable({
  caption,
  columns,
  rows,
  rowHeading = 'Характеристика',
  highlight,
  density = 'standard',
  className,
}: ComparisonTableProps) {
  const captionId = useId();

  return (
    <div
      className={joinClasses(styles.scroller, className)}
      role="region"
      aria-labelledby={captionId}
      tabIndex={0}
    >
      <table className={styles.table} data-density={density}>
        <caption className={styles.caption} id={captionId}>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">{rowHeading}</th>
            {columns.map(column => (
              <th key={column.id} scope="col" data-highlight={column.id === highlight || undefined}>
                {column.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row.id}>
              <th scope="row">{row.title}</th>
              {columns.map(column => (
                <td key={column.id} data-highlight={column.id === highlight || undefined}>
                  {row.values[column.id] ?? '—'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
