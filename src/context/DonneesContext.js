import { createContext, useContext } from "react";

export const DonneesContext = createContext(null);

export function useDonnees() {
  return useContext(DonneesContext);
}