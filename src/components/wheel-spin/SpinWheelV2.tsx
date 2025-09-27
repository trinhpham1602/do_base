import React, { useEffect, useState } from "react";
import { DEFAULT_COLORS } from ".";
import { WheelSlice } from "./WheelSlice";
import { Button } from "@/libs/Button";
import { MarkWheelSlice } from "./MarkWheelSlice";
import Image from "next/image";

const WHEEL_ELEMENT_ID = "wheel_spin";
export type Coordinate = {
  x: number;
  y: number;
};

export type WheelSliceData = {
  id: string;
  label: string;
  weight?: number;
  color?: string;
  currentCoordinate: Coordinate;
};

const demoItems: WheelSliceData[] = [
  {
    id: "a",
    label: "Voucher A",
    currentCoordinate: { x: 0, y: 0 },
  },
  {
    id: "b",
    label: "Voucher B",
    currentCoordinate: { x: 0, y: 0 },
  },
  {
    id: "c",
    label: "Voucher C",
    currentCoordinate: { x: 0, y: 0 },
  },
  {
    id: "d",
    label: "Voucher D",
    currentCoordinate: { x: 0, y: 0 },
  },
  {
    id: "e",
    label: "Voucher E",
    currentCoordinate: { x: 0, y: 0 },
  },
  {
    id: "f",
    label: "Voucher F",
    currentCoordinate: { x: 0, y: 0 },
  },
  {
    id: "g",
    label: "Voucher G",
    currentCoordinate: { x: 0, y: 0 },
  },
  {
    id: "h",
    label: "Voucher H",
    currentCoordinate: { x: 0, y: 0 },
  },
];

const size = 500;
const radius = size / 2;
const biggerSize = 524;
const contentParts = 5;

const SpinWheel: React.FC = () => {
  const [center, setCenter] = useState<Coordinate>({ x: 0, y: 0 });
  const [winCoordinate, setWinCoordinate] = useState<Coordinate>();
  const [deg, setDeg] = useState(0);
  const [openCongratulation, setOpenCongratulation] = useState(false);
  const [sliceData, setSliceData] = useState<WheelSliceData[]>([]);
  const elements: React.ReactNode[] = [];
  const markElement: React.ReactNode[] = [];
  const calcRadians = (deg: number) => {
    return (deg * Math.PI) / 180;
  };
  useEffect(() => {
    const wheelElement = document.getElementById(WHEEL_ELEMENT_ID);
    if (wheelElement) {
      const pos = wheelElement.getBoundingClientRect();
      const centerX = pos.x + radius;
      const centerY = pos.y + radius;
      setCenter({ x: centerX, y: centerY });
      const winX = pos.x + radius;
      const winY = pos.y;
      setWinCoordinate({x: winX, y: winY});
      // init coordinate
      const initDeg = 360 / demoItems.length;
      const prepareData: WheelSliceData[] = [];

      // call api
      demoItems.forEach((item, idx) => {
        item.weight = initDeg;
        if (Math.trunc(idx % 2) === 0) {
          item.color = DEFAULT_COLORS[0];
        } else {
          item.color = DEFAULT_COLORS[1];
        }
        const radians = calcRadians(initDeg);
        const initX =
          Math.cos(Math.PI / 2 - radians * idx) * radius + centerX;
        const initY = -Math.sin(Math.PI / 2 - radians * idx) * radius + centerY;
        item.currentCoordinate = { x: initX, y: initY };
        prepareData.push(item);
      });
      setSliceData(prepareData);
    }
  }, []);

  const initDeg = 360 / demoItems.length;

  sliceData.forEach((item, idx) => {
    item.weight = initDeg;
    if (Math.trunc(idx % 2) === 0) {
      item.color = DEFAULT_COLORS[0];
    } else {
      item.color = DEFAULT_COLORS[1];
    }
    elements.push(
      <WheelSlice
        elementId={`wheel_slice_${idx}`}
        center={center}
        key={Math.random().toString()}
        size={size}
        idx={idx}
        initDeg={initDeg}
        contentParts={contentParts}
        addOnDeg={deg}
        data={item}
      />
    );

    markElement.push(
      <MarkWheelSlice
        key={Math.random().toString()}
        size={biggerSize}
        idx={idx}
        initDeg={initDeg}
        contentParts={contentParts}
      />
    );
  });

  const randomFloat = (min: number, max: number) => {
    return Math.random() * (max - min) + min;
  };

  function findAngleDeg(
    currentCoordinate: Coordinate,
    center: Coordinate,
    newCoordinate: Coordinate
  ) {
    const dx = currentCoordinate.x - center.x;
    const dy = currentCoordinate.y - center.y;
    const dxp = newCoordinate.x - center.x;
    const dyp = newCoordinate.y - center.y;

    // angle between vectors (dx, dy) and (dxp, dyp)
    const angle1 = Math.atan2(dy, dx);
    const angle2 = Math.atan2(dyp, dxp);

    // difference
    let theta = angle2 - angle1;

    // normalize angle to [-PI, PI]
    if (theta > Math.PI) theta -= 2 * Math.PI;
    if (theta < -Math.PI) theta += 2 * Math.PI;

    return (theta * 180) / Math.PI;
  }

  const handleTurn = () => {
    setOpenCongratulation(false);
    const idWin = "d";
    const targetSlice = sliceData.find(slice => slice.id === idWin);
    if (targetSlice && winCoordinate) {
      const addOnDeg = findAngleDeg(
        targetSlice.currentCoordinate,
        center,
        winCoordinate
      );
      const newDegress = deg + 10 * 2 * 180 + addOnDeg;
      const newData = sliceData.map((slice) => {
        const currentCoordinate = slice.currentCoordinate;
        const dx = currentCoordinate.x - center.x;
        const dy = currentCoordinate.y - center.y;

        const cosA = Math.cos(calcRadians(newDegress));
        const sinA = Math.sin(calcRadians(newDegress));
        const nx = center.x + dx * cosA - dy * sinA;
        const ny = center.y + dx * sinA + dy * cosA;
        slice.currentCoordinate = { x: nx, y: ny };

        return slice;
      });

      setSliceData(newData);
      setDeg(newDegress);

      setTimeout(() => {
        setOpenCongratulation(true);
      }, 10 * 1000);
    }
  };

  return (
    <div className="flex items-center flex-col gap-5">
      <div
        style={{ width: biggerSize, height: biggerSize }}
        className="relative flex justify-center items-center"
      >
        <div className="absolute">
          <div
            id={WHEEL_ELEMENT_ID}
            style={{
              width: size,
              height: size,
              transform: `rotate(${deg}deg)`,
              transformOrigin: "50% 50%",
              transition: "transform 10s cubic-bezier(.18,.85,.32,1)",
            }}
            className="rounded-full border relative overflow-hidden"
          >
            {elements}
            <div className="absolute flex justify-center items-center rounded-full w-16 h-16 bg-gray-600 z-50 top-[calc(50%-var(--spacing)*8)] left-[calc(50%-var(--spacing)*8)]">
              <div className="w-6 h-6 rounded-full bg-white"></div>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center absolute">
          <div
            style={{
              width: biggerSize,
              height: biggerSize,
              transform: `rotate(${deg}deg)`,
              transition: "transform 10s cubic-bezier(.18,.85,.32,1)",
            }}
            className="rounded-full relative overflow-hidden"
          >
            {markElement}
          </div>
        </div>
        {openCongratulation && (
          <Image
            className="absolute z-40 w-full h-full"
            width={200}
            height={200}
            alt="confetti"
            src={"/confetti.gif"}
          />
        )}
      </div>
      <Button onClick={handleTurn}>Turn</Button>
    </div>
  );
};

export default SpinWheel;
