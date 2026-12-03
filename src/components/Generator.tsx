"use client";
import { GENERATORS } from "./generators";

export default function Generator({ name }: { name: string }) {
  const C = GENERATORS[name];
  if (!C) return <div className="my-4 rounded-md border border-dashed border-rose-300 p-3 text-sm text-rose-700">Unknown generator: {name}</div>;
  return <C />;
}
