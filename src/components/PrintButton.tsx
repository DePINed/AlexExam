"use client";
export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print rounded-md border border-zinc-300 px-3 py-1.5 text-sm font-medium hover:border-zinc-500"
    >
      Print / save as PDF
    </button>
  );
}
