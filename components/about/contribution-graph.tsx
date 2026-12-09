'use client';

import { useMemo, useState } from 'react';

interface ContributionGraphProps {
  from: string;
  levels: string;
  counts: number[];
  total: number;
}

const DAY_MS = 86_400_000;
const MONTH_FMT = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' });
const FULL_DATE_FMT = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

interface Cell {
  date: string;
  label: string;
  count: number;
  level: number;
}

export function ContributionGraph({ from, levels, counts, total }: ContributionGraphProps) {
  const [selected, setSelected] = useState<Cell | null>(null);

  const { weeks, monthLabels } = useMemo(() => {
    const startMs = Date.parse(`${from}T00:00:00Z`);
    const totalDays = levels.length;
    const cols: (Cell | null)[][] = [];
    const labels: { col: number; text: string }[] = [];
    let lastMonth = -1;

    for (let i = 0; i < totalDays; i++) {
      const col = Math.floor(i / 7);
      const row = i % 7;
      if (!cols[col]) cols[col] = new Array(7).fill(null);

      const d = new Date(startMs + i * DAY_MS);
      const iso = d.toISOString().slice(0, 10);
      const count = counts[i] ?? 0;
      const level = Math.min(4, Math.max(0, Number(levels[i] ?? '0')));

      cols[col][row] = {
        date: iso,
        label: FULL_DATE_FMT.format(d),
        count,
        level,
      };

      const month = d.getUTCMonth();
      if (row === 0 && month !== lastMonth) {
        if (labels.length === 0 || col - labels[labels.length - 1].col >= 3) {
          labels.push({ col, text: MONTH_FMT.format(d) });
        }
        lastMonth = month;
      }
    }
    const trimmedLabels = labels.filter((m) => cols.length - m.col >= 3);
    return { weeks: cols, monthLabels: trimmedLabels };
  }, [from, levels, counts]);

  const cellSize = 11;
  const gap = 3;
  const step = cellSize + gap;
  const leftPad = 28;
  const rightPad = 6;
  const topPad = 20;
  const width = leftPad + weeks.length * step + rightPad;
  const height = topPad + 7 * step;

  return (
    <div className="mt-8">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-mono text-[12px] text-meta" aria-live="polite">
          {selected ? (
            <>
              <span className="font-medium text-ink">{selected.count.toLocaleString()}</span>{' '}
              {selected.count === 1 ? 'contribution' : 'contributions'} on {selected.label}
            </>
          ) : (
            <>
              <span className="font-medium text-ink">{total.toLocaleString()}</span> contributions in the last 12 months · Hover or tap any day
            </>
          )}
        </p>
        <div className="flex items-center gap-1.5 font-mono text-[11px] text-meta" aria-hidden="true">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((lvl) => (
            <span
              key={lvl}
              className="inline-block h-[10px] w-[10px] rounded-[2px]"
              style={{ background: `var(--heat-${lvl})` }}
            />
          ))}
          <span>More</span>
        </div>
      </div>

      <div
        className="overflow-x-auto border border-line-soft bg-bg-muted/60 px-4 py-4"
        onMouseLeave={() => setSelected(null)}
      >
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`GitHub contribution graph showing ${total.toLocaleString()} contributions over the last year`}
          className="block h-auto w-full min-w-[680px]"
        >
          {monthLabels.map((m) => (
            <text
              key={`${m.col}-${m.text}`}
              x={leftPad + m.col * step}
              y={11}
              fill="var(--meta)"
              fontSize="10"
              fontFamily="var(--font-mono)"
            >
              {m.text}
            </text>
          ))}

          {[
            { row: 1, label: 'Mon' },
            { row: 3, label: 'Wed' },
            { row: 5, label: 'Fri' },
          ].map((d) => (
            <text
              key={d.label}
              x={0}
              y={topPad + d.row * step + 9}
              fill="var(--meta)"
              fontSize="10"
              fontFamily="var(--font-mono)"
            >
              {d.label}
            </text>
          ))}

          {weeks.map((week, col) =>
            week.map((cell, row) => {
              if (!cell) return null;
              const isSelected = selected?.date === cell.date;
              return (
                <rect
                  key={cell.date}
                  x={leftPad + col * step}
                  y={topPad + row * step}
                  width={cellSize}
                  height={cellSize}
                  rx={2}
                  ry={2}
                  fill={`var(--heat-${cell.level})`}
                  stroke={isSelected ? 'var(--ink)' : 'none'}
                  strokeWidth={isSelected ? 1.25 : 0}
                  tabIndex={0}
                  role="button"
                  aria-label={`${cell.count} ${cell.count === 1 ? 'contribution' : 'contributions'} on ${cell.label}`}
                  onMouseEnter={() => setSelected(cell)}
                  onFocus={() => setSelected(cell)}
                  onClick={() => setSelected(cell)}
                  className="cursor-pointer outline-none"
                />
              );
            }),
          )}
        </svg>
      </div>
    </div>
  );
}
