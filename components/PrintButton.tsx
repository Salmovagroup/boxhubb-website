"use client";

import { Icon } from "@/components/ui";

export function PrintButton({ label = "Print or save as PDF" }: { label?: string }) {
  return (
    <button className="btn btn-lime shine" type="button" onClick={() => window.print()}>
      <Icon name="doc" />
      {label}
    </button>
  );
}
