"use client";

import React, { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import SpinWheelV2 from "./SpinWheelV2";

// WeightedSpinWheel
// - A single-file React component that renders a weighted prize wheel (SVG)
// - Uses Tailwind classes for layout/styling
// - Props:
//    items: [{ id, label, weight, color? }]
//    size: diameter in px (default 360)
//    onResult: callback(selectedItem)
// Example usage included at bottom of the file.
type WheelItem = {
  id: string;
  label: string;
  weight: number;
  color: string;
};

type WeightedSpinWheelProps = {
  items: WheelItem[];
  size: number;
  onResult: (data: Fragment) => void;
};

type Fragment = {
  start: number;
  end: number;
  mid: number;
  prob: number;
  id: string;
  label: string;
  weight: number;
  color: string;
};

export default function WeightedSpinWheel({
  items = [],
  size = 360,
  onResult = () => {},
}: WeightedSpinWheelProps) {
  return (
    <div className="w-full flex flex-col items-center p-4">
      <SpinWheelV2 />
    </div>
  );
}

// Default colors
export const DEFAULT_COLORS = ["#a0d173", "#d7f5ba"];

// Example usage (exported separately in case you want a quick demo)
export function ExampleWheelDemo() {
  const demoItems = [
    { id: "a", label: "Voucher A", weight: 0, color: "" },
    { id: "b", label: "Voucher B", weight: 0, color: "" },
    { id: "c", label: "Voucher C", weight: 0, color: "" },
    { id: "d", label: "Voucher D", weight: 0, color: "" },
    { id: "e", label: "Voucher E", weight: 0, color: "" },
    { id: "f", label: "Voucher F", weight: 0, color: "" },
    { id: "g", label: "Voucher G", weight: 0, color: "" },
    { id: "h", label: "Voucher H", weight: 0, color: "" },
  ];
  const weight = 360 / demoItems.length

  demoItems.forEach((item, idx) => {
    item.weight = weight;
    if (Math.trunc(idx % 2) === 0) {
      item.color = DEFAULT_COLORS[0];
    } else {
      item.color = DEFAULT_COLORS[1];
    }
  });

  const [last, setLast] = useState<Fragment | null>(null);

  return (
    <div className="p-6">
      <WeightedSpinWheel
        items={demoItems}
        size={350}
        onResult={(it) => setLast(it)}
      />
      <div className="mt-4 text-center">
        Last result: <span className="font-semibold">{last?.label ?? "—"}</span>
      </div>
    </div>
  );
}
