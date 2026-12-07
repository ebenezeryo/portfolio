"use client";

export default function PrintCVButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="btn-primary rounded-lg px-5 py-3 text-sm font-semibold"
    >
      Print CV
    </button>
  );
}
