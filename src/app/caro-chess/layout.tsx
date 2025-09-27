import { CaroChessProvider } from "@/context/CaroChessContext"
import { ChildrenProp } from "@/types/common"

export default function CaroChessLayout({children}:  ChildrenProp) {
    return <CaroChessProvider>{children}</CaroChessProvider>;
}