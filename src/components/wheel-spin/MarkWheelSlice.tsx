import React from "react";
import { WheelSliceData } from "./SpinWheelV2";

type WheelSliceProps = {
  size: number;
  idx: number;
  initDeg: number;
  contentParts: number;
  addOnDeg?: number,
  data?: WheelSliceData;
};

export const MarkWheelSlice: React.FC<WheelSliceProps> = ({ size, idx, initDeg }) => {
  return (
    <div
      style={{
        width: 1,
        height: size / 2,
        transformOrigin: "bottom left",
        transform: `rotate(${initDeg * idx}deg)`,
      }}
      className="absolute z-50 flex left-1/2"
    >
      <div className="relative">
        <div className="absolute w-3 h-3 -left-1.5 top-1.5 rounded-full bg-amber-600"></div>
      </div>
    </div>
  );
};
