"use client";
import { Distribution, Diversification, ReturnDecomposition, RiskReturnHistory } from "./diagrams/ch11";
import { Beta, SML, TwoStock } from "./diagrams/ch12";
import { FundingRounds, IpoTimeline, RightsIssue } from "./diagrams/ch14";
import { BondPriceYield, Convertible, Seniority } from "./diagrams/ch15";

const REGISTRY: Record<string, React.ComponentType> = {
  "return-decomposition": ReturnDecomposition,
  distribution: Distribution,
  "risk-return-history": RiskReturnHistory,
  diversification: Diversification,
  "two-stock": TwoStock,
  beta: Beta,
  sml: SML,
  "funding-rounds": FundingRounds,
  "ipo-timeline": IpoTimeline,
  "rights-issue": RightsIssue,
  "bond-price-yield": BondPriceYield,
  seniority: Seniority,
  convertible: Convertible,
};


export default function Diagram({ name }: { name: string }) {
  const C = REGISTRY[name];
  if (!C) return <div className="my-4 rounded-md border border-dashed border-rose-300 p-3 text-sm text-rose-700">Unknown diagram: {name}</div>;
  return <C />;
}
