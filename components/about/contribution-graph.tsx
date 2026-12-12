'use client';

import { useCallback, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';

interface ContributionGraphProps {
  from: string;
  levels: string;
  /** Comma-separated daily contribution counts matching `levels.length`. */
  countsCsv: string;
  total: number;
}

const DAY_MS = 86_400_000;
const CELL = 11;
const GAP = 3;
const STEP = CELL + GAP;
const LEFT_PAD = 28;
const RIGHT_PAD = 6;
const TOP_PAD = 20;

const MONTH_FMT = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' });
const FULL_DATE_FMT = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

interface CellInfo {
  index: number;
  col: number;
  row: number;
  label: string;
  count: number;
}

export function ContributionGraph({ from, levels, countsCsv, total }: ContributionGraphProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const { startMs, countList, weekCount, monthLabels, levelPaths } = useMemo(() => {
    const start = Date.parse(`${from}T00:00:00Z`);
    const parsedCounts = countsCsv ? countsCsv.split(',').map((n) => Number(n) || 0) : [];
    const totalDays = levels.length;
    const cols = Math.ceil(totalDays / 7);
    const labels: { col: number; text: string }[] = [];
    const buckets = ['', '', '', '', ''];
    let lastMonth = -1;

    for (let i = 0; i < totalDays; i++) {
      const col = Math.floor(i / 7);
      const row = i % 7;
      const lvl = Math.min(4, Math.max(0, Number(levels[i] ?? '0')));
      const x = LEFT_PAD + col * STEP;
      const y = TOP_PAD + row * STEP;
      buckets[lvl] += `M${x} ${y}h${CELL}v${CELL}h-${CELL}z`;

      if (row === 0) {
        const d = new Date(start + i * DAY_MS);
        const month = d.getUTCMonth();
        if (month !== lastMonth) {
          if (labels.length === 0 || col - labels[labels.length - 1].col >= 3) {
            labels.push({ col, text: MONTH_FMT.format(d) });
          }
          lastMonth = month;
        }
      }
    }

    return {
      startMs: start,
      countList: parsedCounts,
      weekCount: cols,
      monthLabels: labels.filter((m) => cols - m.col >= 3),
      levelPaths: buckets,
    };
  }, [from, levels, countsCsv]);

  const width = LEFT_PAD + weekCount * STEP + RIGHT_PAD;
  const height = TOP_PAD + 7 * STEP;

  const activeCell: CellInfo | null = useMemo(() => {
    if (activeIndex === null || activeIndex < 0 || activeIndex >= levels.length) return null;
    const d = new Date(startMs + activeIndex * DAY_MS);
    return {
      index: activeIndex,
      col: Math.floor(activeIndex / 7),
      row: activeIndex % 7,
      label: FULL_DATE_FMT.format(d),
      count: countList[activeIndex] ?? 0,
    };
  }, [activeIndex, levels.length, startMs, countList]);

  const pickAtPointer = useCallback(
    (e: MouseEvent<SVGSVGElement>) => {
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const sx = ((e.clientX - rect.left) / rect.width) * width;
      const sy = ((e.clientY - rect.top) / rect.height) * height;
      const col = Math.floor((sx - LEFT_PAD) / STEP);
      const row = Math.floor((sy - TOP_PAD) / STEP);
      if (col < 0 || col >= weekCount || row < 0 || row > 6) {
        setActiveIndex(null);
        return;
      }
      const idx = col * 7 + row;
      setActiveIndex(idx < levels.length ? idx : null);
    },
    [width, height, weekCount, levels.length],
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<SVGSVGElement>) => {
      if (levels.length === 0) return;
      const cur = activeIndex ?? levels.length - 1;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setActiveIndex(Math.max(0, cur - 7));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setActiveIndex(Math.min(levels.length - 1, cur + 7));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex(Math.max(0, cur - 1));
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex(Math.min(levels.length - 1, cur + 1));
      } else if (e.key === 'Escape') {
        setActiveIndex(null);
      }
    },
    [activeIndex, levels.length],
  );

  return (
    <div className="mt-8">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-mono text-[12px] text-meta" aria-live="polite">
          {activeCell ? (
            <>
              <span className="font-medium text-ink">{activeCell.count.toLocaleString()}</span>{' '}
              {activeCell.count === 1 ? 'contribution' : 'contributions'} on {activeCell.label}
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
        className="overflow-x-auto rounded-[16px] bg-soft px-4 py-4 shadow-[inset_0_0_0_1px_var(--line-soft)]"
        onMouseLeave={() => setActiveIndex(null)}
      >
        <svg
          ref={svgRef}
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          tabIndex={0}
          aria-label={`GitHub contribution graph showing ${total.toLocaleString()} contributions over the last year. Use arrow keys to inspect individual days.`}
          onMouseMove={pickAtPointer}
          onClick={pickAtPointer}
          onFocus={() => setActiveIndex((prev) => prev ?? levels.length - 1)}
          onBlur={() => setActiveIndex(null)}
          onKeyDown={handleKeyDown}
          className="block h-auto w-full min-w-[680px] cursor-pointer outline-none"
        >
          {monthLabels.map((m) => (
            <text
              key={`${m.col}-${m.text}`}
              x={LEFT_PAD + m.col * STEP}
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
              y={TOP_PAD + d.row * STEP + 9}
              fill="var(--meta)"
              fontSize="10"
              fontFamily="var(--font-mono)"
            >
              {d.label}
            </text>
          ))}

          {levelPaths.map(
            (d, lvl) =>
              d && <path key={lvl} d={d} fill={`var(--heat-${lvl})`} shapeRendering="crispEdges" />,
          )}

          {activeCell && (
            <rect
              x={LEFT_PAD + activeCell.col * STEP}
              y={TOP_PAD + activeCell.row * STEP}
              width={CELL}
              height={CELL}
              fill="none"
              stroke="var(--ink)"
              strokeWidth={1.5}
              pointerEvents="none"
            />
          )}
        </svg>
      </div>
    </div>
  );
}
