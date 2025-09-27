import { useCaroChessContext } from "@/context/CaroChessContext";
import { Button } from "@/libs/Button";
import { Player } from "@/types/player";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useEffect } from "react";

const player1: Player = {
  checkedIcon: (
    <div className="w-7 h-7 flex items-center justify-center">
      <XMarkIcon className="text-blue-500" />
    </div>
  ),
  name: "Người chơi 1",
  id: "nguoichoi1",
};

const player2: Player = {
  checkedIcon: (
    <div className="w-5 h-5 border-2 border-red-500 rounded-full"></div>
  ),
  name: "Người chơi 2",
  id: "nguoichoi2",
};

export const InputPlayer = () => {
  const { addPlayers, players, setWhoNext } = useCaroChessContext() || {};

  useEffect(() => {
    addPlayers([player1, player2]);
    setWhoNext(player1);
  }, [])
  return (
    <div className="flex gap-5">
      {players.map((p) => (
        <div className="flex items-center gap-2" key={p.id}>
          <p className="self-center">{p.name}</p>
          {p.checkedIcon}
        </div>
      ))}
    </div>
  );
};
