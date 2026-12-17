"use client";

export default function PrintButton() {
  return (
    <button type="button" className="button" onClick={() => window.print()}>
      일정표 인쇄
    </button>
  );
}
