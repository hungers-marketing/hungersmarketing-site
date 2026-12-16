"use client";
import { StatCounterProps } from "@/types";

export default function StatCounter({
  end,
  suffix = "",
  prefix = "",
  decimals = 0,
}: StatCounterProps) {
  const value = end.toFixed(decimals);
  return (
    <span data-count={end}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
