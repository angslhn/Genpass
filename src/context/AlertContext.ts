import { createContext } from "react";

export type AlertContext = {
  alert: boolean;
  setAlert: (value: boolean) => void;
};

export const AlertContext = createContext<AlertContext>({ alert: false, setAlert: () => {} });
