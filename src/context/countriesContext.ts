import { createContext } from "react";
import type { useCountries } from "../hooks/useCountries";

export type CountriesContextValue = ReturnType<typeof useCountries>;

export const CountriesContext = createContext<CountriesContextValue | null>(null);
