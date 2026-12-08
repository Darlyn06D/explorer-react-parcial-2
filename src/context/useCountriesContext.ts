import { useContext } from "react";
import { CountriesContext } from "./countriesContext";

export function useCountriesContext() {
  const context = useContext(CountriesContext);

  if (!context) {
    throw new Error(
      "useCountriesContext debe utilizarse dentro de CountriesProvider.",
    );
  }

  return context;
}
