import React from 'react';

interface ComparisonColumn {
  key: string;
  label: string;
  isPrimary?: boolean;
}

interface ComparisonTableProps {
  title?: string;
  columns: ComparisonColumn[];
  rows: Record<string, React.ReactNode>[];
  caption?: string;
}

/**
 * ComparisonTable
 * Semantic HTML <table> with scope attributes for search bot and AI tabular ingestion.
 */
export default function ComparisonTable({
  title,
  columns,
  rows,
  caption,
}: ComparisonTableProps) {
  return (
    <div className="my-8 overflow-hidden rounded-2xl border border-white/10 bg-black/40">
      {title && (
        <div className="border-b border-white/10 p-4 sm:px-6">
          <h3 className="font-display text-lg text-white font-bold">{title}</h3>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm text-white/80">
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead className="border-b border-white/10 bg-white/[0.04] text-[11px] uppercase tracking-wider text-white/60">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className={`p-3.5 sm:p-4 font-bold ${
                    col.isPrimary ? 'text-brand bg-white/[0.02]' : ''
                  }`}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {rows.map((row, rowIdx) => (
              <tr key={rowIdx} className="hover:bg-white/[0.02] transition-colors">
                {columns.map((col, colIdx) => (
                  <td
                    key={col.key}
                    className={`p-3.5 sm:p-4 ${
                      colIdx === 0 ? 'font-semibold text-white' : ''
                    } ${col.isPrimary ? 'bg-white/[0.01] text-white font-medium' : ''}`}
                  >
                    {row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
