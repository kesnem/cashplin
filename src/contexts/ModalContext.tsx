import ModalComponent from "@/components/Dashboard/Modal/ModalComponent";
import React, { createContext, ReactNode, useCallback, useState } from "react";

interface IDefaultProps {
  children: React.ReactNode;
}

interface IModalContextData {
  isOpen: boolean;
  setIsOpen(): void;
  setComponent(component: any): void;
}

export const ModalContext = createContext({} as IModalContextData);

export function ModalProvider({ children }: IDefaultProps) {
  const [isOpen, setIsOpen] = useState(false);

  const [component, setComponents] = useState("");

  const updateOpen = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return (
    <ModalContext.Provider
      value={{
        isOpen,
        setIsOpen: updateOpen,
        setComponent: setComponents,
      }}
    >
      {children}
      <ModalComponent children={component} />
    </ModalContext.Provider>
  );
}
