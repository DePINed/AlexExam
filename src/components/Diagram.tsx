"use client";
import { Distribution, Diversification, ReturnDecomposition, RiskReturnHistory } from "./diagrams/ch11";
import { Beta, SML, TwoStock } from "./diagrams/ch12";
import { FundingRounds, IpoTimeline, RightsIssue } from "./diagrams/ch14";
import { BondPriceYield, Convertible, Seniority } from "./diagrams/ch15";
import { GrowthOf100, VarianceSteps, InsuranceRisk, VolatilityVsReturn, NewsAndReturns } from "./diagrams/more11";
import { PortfolioWeights, CorrelationScatter, PortfolioBeta, AlphaOnSml, CapmBuilder } from "./diagrams/more12";
import { FinancingLifecycle, IpoMethods, UnderpricingPop, IpoPuzzles, SeoTypes, WinnersCurse, Dilution } from "./diagrams/more14";
import { DebtMap, BondCashflows, CallableBond, SinkingFund, BondMarkets, CovenantTradeoff, PremiumParDiscount } from "./diagrams/more15";
import { FormulaFinder, SymbolDecoder, QuestionMap } from "./diagrams/tools";
import FinancialCalculator from "./calc/FinancialCalculator";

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
  "growth-of-100": GrowthOf100,
  "variance-steps": VarianceSteps,
  "insurance-risk": InsuranceRisk,
  "volatility-vs-return": VolatilityVsReturn,
  "news-and-returns": NewsAndReturns,
  "portfolio-weights": PortfolioWeights,
  "correlation-scatter": CorrelationScatter,
  "portfolio-beta": PortfolioBeta,
  "alpha-on-sml": AlphaOnSml,
  "capm-builder": CapmBuilder,
  "financing-lifecycle": FinancingLifecycle,
  "ipo-methods": IpoMethods,
  "underpricing-pop": UnderpricingPop,
  "ipo-puzzles": IpoPuzzles,
  "seo-types": SeoTypes,
  "winners-curse": WinnersCurse,
  "dilution": Dilution,
  "debt-map": DebtMap,
  "bond-cashflows": BondCashflows,
  "callable-bond": CallableBond,
  "sinking-fund": SinkingFund,
  "bond-markets": BondMarkets,
  "covenant-tradeoff": CovenantTradeoff,
  "premium-par-discount": PremiumParDiscount,
  "formula-finder": FormulaFinder,
  "symbol-decoder": SymbolDecoder,
  "question-map": QuestionMap,
};


export default function Diagram({ name }: { name: string }) {
  // "financial-calculator" or "financial-calculator:<recipe id>" opens the simulator on that example
  if (name === "financial-calculator" || name.startsWith("financial-calculator:")) return <FinancialCalculator initialRecipe={name.split(":")[1]} />;
  const C = REGISTRY[name];
  if (!C) return <div className="my-4 rounded-md border border-dashed border-rose-300 p-3 text-sm text-rose-700">Unknown diagram: {name}</div>;
  return <C />;
}
