import { useCaroChessContext } from "@/context/CaroChessContext";
import { Player } from "@/types/player";
import { useState } from "react";
import { twMerge } from "tailwind-merge";
import BaseDialog from "../common/Dialog";
import { Button } from "@/libs/Button";

type Coordinate = {
  x: number;
  y: number;
};

const Position = ({
  className,
  x,
  y,
  commitChecked,
}: {
  className: string;
  x: number;
  y: number;
  size: number;
  commitChecked: (x: number, y: number, whoChecked: Player) => void;
}) => {
  const { whoNext } = useCaroChessContext();
  const [isCheck, setIsCheck] = useState(false);
  const [whoChecked, setWhoChecked] = useState<Player>();

  const confirmCheck = () => {
    setIsCheck(true);
    if (whoNext) {
      setWhoChecked(whoNext);
      commitChecked(x, y, whoNext);
    }
  };

  return (
    <div
      onClick={() => {
        if (!isCheck) {
          confirmCheck();
        }
      }}
      className={twMerge(
        "w-7 h-7 border border-gray-300 rounded-xs flex justify-center items-center",
        className,
        isCheck ? "cursor-not-allowed" : "cursor-pointer"
      )}
    >
      {isCheck && whoChecked && whoChecked.checkedIcon}
    </div>
  );
};
type WinState = { status: boolean; states: Coordinate[] };

export const ChessMap = () => {
  const { setWhoNext, players, whoNext } = useCaroChessContext();
  const [winState, setWinState] = useState<WinState>({
    status: false,
    states: [],
  });
  const [finish, setFinish] = useState(false)
  const [checkedState, setCheckedState] = useState<{
    [whoChecked: string]: Coordinate[];
  }>({});

  const commitChecked = (x: number, y: number, whoChecked: Player) => {
    let belongCheckedStates = [];
    if (!checkedState[whoChecked.id]) {
      belongCheckedStates = [{ x, y }];
    } else {
      belongCheckedStates = [...checkedState[whoChecked.id], { x, y }];
    }

    for (let i = 0; i < belongCheckedStates.length; i++) {
      const winSpace = buildWinStatesPerPoint(belongCheckedStates[i]);
      for (const c of winSpace) {
        const win = c.every((p) =>
          belongCheckedStates.find(
            (checked) => checked.x == p.x && checked.y == p.y
          )
        );
        if (win) {
          setWinState({ status: true, states: c });
          setFinish(true)
          return;
        }
      }
    }

    const newCheckedStates = {
      ...checkedState,
      [whoChecked.id]: belongCheckedStates,
    };
    setCheckedState(newCheckedStates);
    setWhoNext(players.filter((p) => p.id !== whoChecked.id)[0]);
  };

  const buildWinStatesPerPoint = (p: Coordinate) => {
    if (!p) {
      return [];
    }
    const { x, y } = p;
    // the same col, same row
    const possibleCases = [];
    let temp = [{ x, y }];
    for (let i = 1; i <= 4; i++) {
      temp.push({ x: x + i, y });
    }
    possibleCases.push(temp);
    temp = [{ x, y }];

    for (let i = 1; i <= 4; i++) {
      temp.push({ x: x - i, y });
    }
    possibleCases.push(temp);
    temp = [{ x, y }];
    for (let i = 1; i <= 4; i++) {
      temp.push({ x, y: y + i });
    }

    possibleCases.push(temp);
    temp = [{ x, y }];
    for (let i = 1; i <= 4; i++) {
      temp.push({ x, y: y - i });
    }

    possibleCases.push(temp);
    temp = [{ x, y }];
    for (let i = 1; i <= 4; i++) {
      temp.push({ x: x + i, y: y + i });
    }

    possibleCases.push(temp);
    temp = [{ x, y }];
    for (let i = 1; i <= 4; i++) {
      temp.push({ x: x - i, y: y - i });
    }

    possibleCases.push(temp);
    temp = [{ x, y }];
    for (let i = 1; i <= 4; i++) {
      temp.push({ x: x + i, y: y - i });
    }

    possibleCases.push(temp);
    temp = [{ x, y }];
    for (let i = 1; i <= 4; i++) {
      temp.push({ x: x - i, y: y + i });
    }

    possibleCases.push(temp);
    temp = [];
    return possibleCases;
  };

  const reset = () => {
    setFinish(false);
    setCheckedState({})
    setWinState({
      status: false,
      states: [],
    });
    setWhoNext(players.filter((p) => p.id !== whoNext?.id)[0]);
  }
  const size = 25;
  const map = [];
  for (let x = 0; x < size; x++) {
    const row = [];
    for (let y = 0; y < size; y++) {
      const position = (
        <Position
          className={
            winState.status && winState.states.find((s) => s.x == x && s.y == y)
              ? "bg-green-500"
              : ""
          }
          commitChecked={commitChecked}
          key={`${x}_${y}`}
          x={x}
          y={y}
          size={size}
        />
      );
      row.push(position);
    }
    map.push(
      <div key={x} className="flex gap-0.5">
        {row}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-0.5">
      {!finish && <div>Đến lượt: {whoNext?.name}</div>}
      {!finish && map}
      {finish && (
        <div className="flex gap-2 items-center">
          <p>{whoNext?.name} chiến thắng</p>
          <Button onClick={reset}>Reset</Button>
        </div>
      )}
    </div>
  );
};
