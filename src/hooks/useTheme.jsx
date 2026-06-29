import { createContext, useContext } from "react";
import { useLocalStorage } from "./useLocalStorage";

const ThemeContext = createContext();

export function useTheme() {
  return useContext(ThemeContext);
}

export { ThemeContext };