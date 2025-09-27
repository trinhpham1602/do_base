"use client";

import { ChildrenProp } from "@/types/common";
import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useState,
} from "react";

type ThemValue = "dark" | "light";
type AppContextType = {
  theme: ThemValue;
  setTheme: Dispatch<SetStateAction<ThemValue>>;
};
const defaultAppValue: AppContextType = {
  theme: "dark",
  setTheme: () => undefined,
};
const AppContext = createContext(defaultAppValue);

export const AppProvider = ({ children }: ChildrenProp) => {
  const [theme, setTheme] = useState<ThemValue>("dark");
  const testValue: AppContextType = {
    theme,
    setTheme,
  };
  return (
    <AppContext.Provider value={testValue}>{children}</AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
