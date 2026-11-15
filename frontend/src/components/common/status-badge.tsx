import React from "react";
import type { InvoiceStatus } from "@/lib/types";

interface StatusBadgeProps {
  status: InvoiceStatus | "unbilled" | "invoiced";
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const styles: Record<StatusBadgeProps["status"], string> = {
    paid: "bg-[#dcfce7] text-[#15803d] border-[#bbf7d0]",
    invoiced: "bg-[#dcfce7] text-[#15803d] border-[#bbf7d0]",
    sent: "bg-[#fef3c7] text-[#b45309] border-[#fde68a]",
    unbilled:
      "bg-utils-scent-orange/20 text-foreground border-utils-scent-orange/40",
    draft: "bg-background text-[#5c544d] border-border-color",
    void: "bg-[#fee2e2] text-[#b91c1c] border-[#fecaca]",
  };

  return (
    <span
      className={`rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${styles[status]}`}
    >
      {status}
    </span>
  );
}
