import React from 'react';
import styles from './Calendar.module.css';

export interface CalendarProps {
  /** the date to render and highlight (must be a Date instance) */
  date: Date;
}

/**
 * Renders a simple calendar for the month/year of the provided `date` prop.
 * - First row: month + year
 * - Second row: days of week (Sun..Sat)
 * - Following rows: date cells aligned to weekdays
 * - The cell matching `date` is highlighted
 */
const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function range(start: number, endInclusive: number) {
  const out: number[] = [];
  for (let i = start; i <= endInclusive; i += 1) out.push(i);
  return out;
}

const Calendar: React.FC<CalendarProps> = ({ date }) => {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    // Defensive: fall back to current date if invalid
    // (Alternatively could throw — but library components often guard)
    // eslint-disable-next-line no-param-reassign

    date = new Date();
  }

  const year = date.getFullYear();
  const month = date.getMonth(); // 0..11
  const selectedDay = date.getDate();

  // First day of the month (weekday 0..6)
  const firstOfMonth = new Date(year, month, 1);
  const startWeekday = firstOfMonth.getDay();

  // Number of days in month
  const lastOfMonth = new Date(year, month + 1, 0);
  const daysInMonth = lastOfMonth.getDate();

  // Build list of cells: leading nulls for alignment, then 1..daysInMonth
  const cells: (number | null)[] = [
    ...Array.from({ length: startWeekday }).map(() => null),
    ...range(1, daysInMonth),
  ];

  // Ensure total cells is multiple of 7 (fill trailing nulls)
  const trailing = (7 - (cells.length % 7)) % 7;
  for (let i = 0; i < trailing; i += 1) cells.push(null);

  const monthLabel = date.toLocaleString('default', { month: 'long' });

  return (
    <div className={styles.calendar}>
      <div className={styles.header} role="heading" aria-level={1}>
        {monthLabel} {year}
      </div>

      <div className={styles.weekdays} aria-hidden>
        {DAYS.map((d) => (
          <div key={d} className={styles.weekday}>
            {d}
          </div>
        ))}
      </div>

      <div className={styles.grid} role="table" aria-label={`Calendar for ${monthLabel} ${year}`}>
        {cells.map((c, idx) => {
          const isSelected = c === selectedDay;
          const className = [
            styles.cell,
            c === null ? styles.empty : '',
            isSelected ? styles.selected : '',
          ]
            .filter(Boolean)
            .join(' ');

          // Use aria-selected on actual dates for accessibility
          return (
            <div
              key={idx}
              role="gridcell"
              aria-selected={isSelected || undefined}
              className={className}
            >
              {c === null ? '' : <span className={styles.dayNumber}>{c}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;
