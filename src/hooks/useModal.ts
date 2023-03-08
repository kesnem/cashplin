import { ModalContext } from "@/contexts/ModalContext";
import { useContext } from "react";

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("Missing Modal Context");
  return ctx;
}
