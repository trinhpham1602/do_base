import React from "react";
import { Coordinate, WheelSliceData } from "./SpinWheelV2";

type WheelSliceProps = {
  center: Coordinate;
  size: number;
  idx: number;
  initDeg: number;
  contentParts: number;
  elementId: string;
  addOnDeg?: number;
  data: WheelSliceData;
};

export const WheelSlice: React.FC<WheelSliceProps> = ({
  size,
  idx,
  initDeg,
  contentParts,
  elementId,
  data,
}) => {
  // console.log("center", center);
  const { color, label } = data;
  const radians = (initDeg * Math.PI) / 180;
  const percentClipPath = Math.round(Math.tan(radians) * 100);
  return (
    <div
      id={elementId}
      style={{
        width: size / 2,
        height: size / 2,
        transformOrigin: "bottom left",
        transform: `rotate(${initDeg * idx}deg)`,
        clipPath: `polygon(0 0, ${percentClipPath}% 0, 0 100%)`,
        backgroundColor: color,
      }}
      className="absolute flex left-1/2"
    >
      <div
        className="relative"
        style={{
          transform: `rotate(${initDeg / 2}deg)`,
          width: `${Math.round(((Math.sin(radians / 2) * 3) / 2) * 100)}%`,
          transformOrigin: "bottom left",
        }}
      >
        <div
          style={{
            top: `${100 / contentParts}%`,
            left: `-${Math.round(((Math.sin(radians / 2) * 3) / 4) * 100)}%`,
          }}
          className="absolute"
        >
          <p>{label}</p>
        </div>
      </div>
    </div>
  );
};
