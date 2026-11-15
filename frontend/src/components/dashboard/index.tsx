"use client";

import React from "react";
import Link from "next/link";
import { Clock, Plus, CheckCircle2, AlertCircle, FileText } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import PageHeader from "@/components/common/page-header";
import StatusBadge from "@/components/common/status-badge";

export default function Dashboard() {
  const fortnightHours = 72.5;
  const targetHours = 80.0;
  const percentFortnight = Math.min(
    100,
    Math.round((fortnightHours / targetHours) * 100),
  );

  return (
    <div className="space-y-8">
      <PageHeader
        badgeText="ACTIVE BILLING PERIOD"
        titlePrefix="Contractor"
        titleBold="Dashboard"
        subtitle={
          <>
            Current cycle:{" "}
            <span className="text-foreground font-mono font-medium">
              Oct 01 – Oct 14, 2026
            </span>{" "}
            (Day 14 of 14)
          </>
        }
        actions={
          <>
            <Link
              href="/time"
              className="border-border-color text-foreground hover:border-foreground inline-flex items-center gap-2 rounded border bg-white px-4 py-2 text-xs font-semibold shadow-xs transition-all"
            >
              <Clock className="text-utils-scent-orange h-3.5 w-3.5" />
              Log Hours
            </Link>
            <Link
              href="/invoices/new"
              className="bg-foreground text-background hover:bg-utils-scent-orange hover:text-foreground inline-flex items-center gap-2 rounded px-4 py-2 text-xs font-semibold shadow-xs transition-all"
            >
              <Plus className="h-3.5 w-3.5" />
              Generate Invoice
            </Link>
          </>
        }
      />

      {/* Metrics Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="border-border-color space-y-3 rounded-lg border bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between font-mono text-xs text-[#716860]">
            <span>HOURS (FORTNIGHT)</span>
            <span className="text-foreground font-semibold">
              {percentFortnight}%
            </span>
          </div>
          <p className="text-foreground text-3xl font-extrabold">
            {fortnightHours}{" "}
            <span className="text-sm font-normal text-[#716860]">
              / {targetHours} hrs
            </span>
          </p>
          <div className="bg-background h-2 w-full overflow-hidden rounded-full">
            <div
              className="bg-utils-scent-orange h-full rounded-full transition-all duration-500"
              style={{ width: `${percentFortnight}%` }}
            />
          </div>
        </div>

        <div className="border-border-color space-y-2 rounded-lg border bg-white p-5 shadow-xs">
          <div className="font-mono text-xs text-[#716860]">
            UNBILLED AMOUNT
          </div>
          <p className="text-foreground text-3xl font-extrabold">
            {formatCurrency(7975)}
          </p>
          <p className="flex items-center gap-1 text-xs text-[#5c544d]">
            <span className="bg-utils-scent-orange h-1.5 w-1.5 rounded-full" />
            Ready to compile into invoice
          </p>
        </div>

        <div className="border-border-color space-y-2 rounded-lg border bg-white p-5 shadow-xs">
          <div className="font-mono text-xs text-[#716860]">OUTSTANDING</div>
          <p className="text-foreground text-3xl font-extrabold">
            {formatCurrency(8800)}
          </p>
          <p className="flex items-center gap-1 font-mono text-xs text-[#b45309]">
            <AlertCircle className="h-3 w-3" />
            INV-2026-003 due in 4 days
          </p>
        </div>

        <div className="border-border-color space-y-2 rounded-lg border bg-white p-5 shadow-xs">
          <div className="font-mono text-xs text-[#716860]">BILLED YTD</div>
          <p className="text-foreground text-3xl font-extrabold">
            {formatCurrency(48200)}
          </p>
          <p className="flex items-center gap-1 text-xs text-[#15803d]">
            <CheckCircle2 className="h-3 w-3" />
            100% collection rate
          </p>
        </div>
      </div>

      {/* Fortnight Action Banner */}
      <div className="border-border-color flex flex-col justify-between gap-4 rounded-lg border bg-white p-5 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <StatusBadge status="unbilled" />
          <h2 className="text-foreground pt-1 text-base font-bold">
            Fortnightly Pay Period (Oct 01 – Oct 14) is ready for billing
          </h2>
          <p className="text-xs text-[#5c544d]">
            72.5 unbilled hours recorded for Acme Software Pty Ltd ($7,975.00 +
            GST).
          </p>
        </div>
        <Link
          href="/invoices/new"
          className="bg-utils-scent-orange text-foreground inline-flex shrink-0 items-center gap-2 rounded px-4 py-2.5 text-xs font-semibold shadow-xs transition-colors hover:bg-[#e08800]"
        >
          Generate Invoice #INV-2026-004 →
        </Link>
      </div>

      {/* Two Column Grid: Recent Unbilled Logs + Recent Invoices */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="border-border-color overflow-hidden rounded-lg border bg-white shadow-xs">
          <div className="border-border-color flex items-center justify-between border-b p-4">
            <div className="flex items-center gap-2">
              <Clock className="text-utils-scent-orange h-4 w-4" />
              <h3 className="text-foreground text-sm font-bold">
                Recent Unbilled Logs
              </h3>
            </div>
            <Link
              href="/time"
              className="hover:text-foreground font-mono text-xs text-[#5c544d] underline"
            >
              View All Logs →
            </Link>
          </div>

          <div className="divide-background divide-y text-xs">
            {[
              {
                date: "Oct 14, 2026",
                desc: "Implemented Go backend router and postgres pool migration",
                hours: "7.5 hrs",
                amount: "$825.00",
              },
              {
                date: "Oct 13, 2026",
                desc: "Refactored Next.js frontend into marketing and app route groups",
                hours: "8.0 hrs",
                amount: "$880.00",
              },
              {
                date: "Oct 12, 2026",
                desc: "Database indexing and query execution plan optimization",
                hours: "7.0 hrs",
                amount: "$770.00",
              },
            ].map((log, idx) => (
              <div
                key={idx}
                className="hover:bg-background/40 flex items-center justify-between gap-4 p-4 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-foreground font-semibold">
                      Acme Software
                    </span>
                    <span className="text-[#716860]">•</span>
                    <span className="font-mono text-[#716860]">{log.date}</span>
                  </div>
                  <p className="text-[#5c544d]">{log.desc}</p>
                </div>
                <div className="shrink-0 text-right">
                  <span className="text-foreground font-mono text-sm font-bold">
                    {log.hours}
                  </span>
                  <span className="block font-mono text-[#716860]">
                    {log.amount}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-border-color overflow-hidden rounded-lg border bg-white shadow-xs">
          <div className="border-border-color flex items-center justify-between border-b p-4">
            <div className="flex items-center gap-2">
              <FileText className="text-utils-scent-orange h-4 w-4" />
              <h3 className="text-foreground text-sm font-bold">
                Recent Invoices
              </h3>
            </div>
            <Link
              href="/invoices"
              className="hover:text-foreground font-mono text-xs text-[#5c544d] underline"
            >
              All Invoices →
            </Link>
          </div>

          <div className="divide-background divide-y text-xs">
            {[
              {
                num: "INV-2026-003",
                status: "sent" as const,
                meta: "Acme Software Pty Ltd • Due Oct 18, 2026",
                amount: 8800,
                hours: "80.0 hrs",
              },
              {
                num: "INV-2026-002",
                status: "paid" as const,
                meta: "Acme Software Pty Ltd • Paid Sep 30, 2026",
                amount: 8800,
                hours: "80.0 hrs",
              },
              {
                num: "INV-2026-001",
                status: "paid" as const,
                meta: "Acme Software Pty Ltd • Paid Sep 15, 2026",
                amount: 8250,
                hours: "75.0 hrs",
              },
            ].map((inv) => (
              <div
                key={inv.num}
                className="hover:bg-background/40 flex items-center justify-between gap-4 p-4 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-foreground font-mono font-bold">
                      {inv.num}
                    </span>
                    <StatusBadge status={inv.status} />
                  </div>
                  <p className="text-[#5c544d]">{inv.meta}</p>
                </div>
                <div className="shrink-0 text-right">
                  <span className="text-foreground font-mono text-sm font-bold">
                    {formatCurrency(inv.amount)}
                  </span>
                  <span className="block text-[#716860]">{inv.hours}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
