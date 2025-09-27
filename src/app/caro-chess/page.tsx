import CaroChessComponent from "@/components/caro-chess";
import { Suspense } from "react";

export default async function CaroChessPage() {
  return (
    <Suspense fallback={<div>Loading chess map</div>}>
      <CaroChessComponent />
    </Suspense>
  );
}
