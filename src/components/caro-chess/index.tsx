'use client'
import { ChessMap } from "./ChessMap";
import { InputPlayer } from "./InputPlayer";

export default function CaroChessComponent() {
    return (
      <div className="flex flex-col justify-center items-center">
        <InputPlayer />
        <ChessMap />
      </div>
  );
}