"use client";
import type { ComponentType } from "react";
import { Card } from "./generators/Card";
import { beta, capm, totalReturn, twoStockVolatility, varianceVolatility } from "./generators/ch11-12";
import { bondPriceMaker, conversion, postMoney, underpricing } from "./generators/ch14-15";

function TotalReturn() { return <Card title="Unlimited practice: realised returns and averages" make={totalReturn} seed={1104} />; }
function VarianceVolatility() { return <Card title="Unlimited practice: variance, volatility and intervals" make={varianceVolatility} seed={1102} />; }
function TwoStockVolatility() { return <Card title="Unlimited practice: two-stock portfolio" make={twoStockVolatility} seed={1216} />; }
function Beta() { return <Card title="Unlimited practice: beta" make={beta} seed={1207} />; }
function Capm() { return <Card title="Unlimited practice: CAPM" make={capm} seed={1207} />; }
function PostMoney() { return <Card title="Unlimited practice: funding rounds and valuation" make={postMoney} seed={1403} />; }
function Underpricing() { return <Card title="Unlimited practice: IPO costs and rights issues" make={underpricing} seed={1403} />; }
function BondPrice() { return <Card title="Unlimited practice: bond prices" make={bondPriceMaker} seed={1515} />; }
function Conversion() { return <Card title="Unlimited practice: convertibles and yield to call" make={conversion} seed={1508} />; }

/** Registry of unlimited-practice generators, embedded in lessons as <div data-generator="name"></div>. */
export const GENERATORS: Record<string, ComponentType> = {
  "total-return": TotalReturn,
  "variance-volatility": VarianceVolatility,
  "two-stock-volatility": TwoStockVolatility,
  beta: Beta,
  capm: Capm,
  "post-money": PostMoney,
  "bond-price": BondPrice,
  "underpricing": Underpricing,
  "conversion": Conversion,
};
