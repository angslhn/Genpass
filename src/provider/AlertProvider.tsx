import { useState } from "react";

import { AlertContext } from "../context/AlertContext";

import type { ReactNode, JSX } from "react";

export default function AlertProvider({ children }: { children: ReactNode }): JSX.Element {
  const [alert, setAlert] = useState<boolean>(false);

  function setState(value: boolean) {
    setAlert(value);
  }

  return <AlertContext.Provider value={{ alert, setAlert: setState }}>{children}</AlertContext.Provider>;
}
