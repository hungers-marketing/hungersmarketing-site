import React from "react";
import { TrendingUp } from "lucide-react";
import type { BespokeCaseStudyDetails } from "@/types";

interface CaseStudySvgChartProps {
  bespoke: Partial<BespokeCaseStudyDetails>;
  slug: string;
}

export default function CaseStudySvgChart({ bespoke, slug }: CaseStudySvgChartProps) {
  if ("timelinePhases" in bespoke && Array.isArray(bespoke.timelinePhases)) {
    return (
      <div className="w-full bg-white/[0.02] border border-white/10 rounded-2xl p-6 relative overflow-hidden">
        <div className="mb-5 flex items-center gap-2">
          <TrendingUp size={16} style={{ color: bespoke.chartColor }} />
          <span className="text-white/60 text-xs font-semibold uppercase tracking-wider">
            14-day structured delivery with defined outputs per phase.
          </span>
        </div>
        <div className="space-y-3">
          {bespoke.timelinePhases.map((phase: { phase: string; days: string; deliverable: string }) => (
            <div
              key={phase.phase}
              className="rounded-2xl border border-white/10 bg-black/30 p-4">
              <div className="mb-2 flex items-center justify-between gap-4">
                <div className="text-white text-xs font-bold uppercase tracking-wider">
                  {phase.phase}
                </div>
                <div className="text-brand text-xs font-bold">
                  {phase.days}
                </div>
              </div>
              <p className="text-white/55 text-xs leading-relaxed">
                {phase.deliverable}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const values: number[] = bespoke.chartValues || [];
  if (!values.length) return null;

  const maxVal = Math.max(...values);
  const minVal = Math.min(...values);
  const labels: string[] = bespoke.chartLabels || [];

  // Draw SVG elements
  const width = 500;
  const height = 200;
  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 30;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  // Generate coordinate points for SVG path
  const points = values.map((val, idx) => {
    const x = paddingLeft + (idx / Math.max(values.length - 1, 1)) * chartWidth;
    const y =
      paddingTop +
      chartHeight -
      ((val - minVal * 0.5) / Math.max(maxVal - minVal * 0.5, 1)) * chartHeight;
    return { x, y, value: val };
  });

  const pathD = points.reduce((acc, p, idx) => {
    return idx === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, "");

  // Area path closing at the bottom
  const areaD = `${pathD} L ${points[points.length - 1].x} ${height - paddingBottom} L ${points[0].x} ${height - paddingBottom} Z`;

  return (
    <div className="w-full bg-white/[0.02] border border-white/10 rounded-2xl p-6 relative overflow-hidden">
      <div className="absolute top-4 left-6 flex items-center gap-2">
        <TrendingUp size={16} style={{ color: bespoke.chartColor }} />
        <span className="text-white/60 text-xs font-semibold uppercase tracking-wider">
          {bespoke.chartTitle}
        </span>
      </div>
      <div className="mt-8 flex items-end justify-between h-[220px]">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-full overflow-visible">
          <defs>
            <linearGradient
              id={`gradient-${slug}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1">
              <stop
                offset="0%"
                stopColor={bespoke.chartColor}
                stopOpacity="0.45"
              />
              <stop
                offset="100%"
                stopColor={bespoke.chartColor}
                stopOpacity="0.0"
              />
            </linearGradient>
          </defs>

          {[0, 0.5, 1].map((ratio, idx) => {
            const y = paddingTop + ratio * chartHeight;
            return (
              <line
                key={idx}
                x1={paddingLeft}
                y1={y}
                x2={width - paddingRight}
                y2={y}
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            );
          })}

          <path d={areaD} fill={`url(#gradient-${slug})`} />

          <path
            d={pathD}
            fill="none"
            stroke={bespoke.chartColor}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {points.map((p, idx) => (
            <g key={idx}>
              <circle
                cx={p.x}
                cy={p.y}
                r="5"
                fill={bespoke.chartColor}
                stroke="#0A0A0B"
                strokeWidth="2.5"
              />
              <text
                x={p.x}
                y={p.y - 12}
                fill="#FFFFFF"
                fontSize="10"
                fontWeight="bold"
                textAnchor="middle"
                className="font-sans">
                {p.value >= 1000 && bespoke.chartSuffix === "K"
                  ? `${(p.value / 1000).toLocaleString()}${bespoke.chartSuffix}`
                  : p.value >= 1000
                    ? `${p.value / 1000}${bespoke.chartSuffix}`
                    : `${p.value}${bespoke.chartSuffix}`}
              </text>
              <text
                x={p.x}
                y={height - 10}
                fill="rgba(255,255,255,0.4)"
                fontSize="9"
                fontWeight="600"
                textAnchor="middle"
                className="font-sans uppercase tracking-wider">
                {labels[idx]}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
