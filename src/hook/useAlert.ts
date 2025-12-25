import { useContext } from "react";
import { AlertContext } from "../context/AlertContext";

export default function useAlert(): AlertContext {
  const context = useContext(AlertContext);

  if (context === undefined || context === null) {
    throw new Error("useAlert must be used within an AlertProvider");
  }

  return context;
}
