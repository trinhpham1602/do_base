"use client"

import { ChildrenProp } from "@/types/common";
import { Player } from "@/types/player";
import { createContext, useContext, useState } from "react";

type CaroChessState = {
  whoNext: Player | null;
  setWhoNext: (player: Player) => void;
  players: Player[];
  addPlayers: (players: Player[]) => void;
};

const initCaroChess: CaroChessState = {
  whoNext: null,
  setWhoNext: () => undefined,
  players: [],
  addPlayers: () => undefined,
};
const CaroChessContext = createContext<CaroChessState>(initCaroChess);

export const CaroChessProvider = ({ children }: ChildrenProp) => {
  const [whoNext, setWhoNext] = useState<Player | null>(null);
  const [players, setPlayers] = useState<Player[]>([]);

  const addPlayers = (players: Player[]) => {
    setPlayers(players)
  };

  return (
    <CaroChessContext.Provider
      value={{ whoNext, setWhoNext, players, addPlayers }}
    >
      {children}
    </CaroChessContext.Provider>
  );
};

export const useCaroChessContext = () => {
  return useContext(CaroChessContext);
};
