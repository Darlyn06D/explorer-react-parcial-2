import { type ReactNode } from "react";
import { CountriesContext } from "./countriesContext";
import { useCountries } from "../hooks/useCountries";

interface CountriesProviderProps {
  children: ReactNode;
}

export function CountriesProvider({ children }: CountriesProviderProps) {
  const countriesState = useCountries();

  return (
    <CountriesContext.Provider value={countriesState}>
      {children}
    </CountriesContext.Provider>
  );
}
