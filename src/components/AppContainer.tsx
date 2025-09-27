"use client";

import { useAppContext } from "@/context/AppContext";
import { ChildrenProp } from "@/types/common";

export default function AppContainer({ children }: ChildrenProp) {
  const { theme } = useAppContext() || {};
  const bgColor = theme === "dark" ? "bg-amber-800" : "bg-amber-200";
  return <div>{children}</div>;
}
