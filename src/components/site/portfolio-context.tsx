import { createContext, useContext, type ReactNode } from "react";
import { type Portfolio, fallbackPortfolio } from "@/data/portfolio";
const PortfolioContext = createContext<Portfolio>(fallbackPortfolio);
export const usePortfolio = () => useContext(PortfolioContext);
export function PortfolioProvider({ data, children }: { data: Portfolio; children: ReactNode }) {
  return <PortfolioContext.Provider value={data}>{children}</PortfolioContext.Provider>;
}
