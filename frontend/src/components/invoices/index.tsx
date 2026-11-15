"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Download, FileText } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Invoice, InvoiceStatus } from "@/lib/types";
import PageHeader from "@/components/common/page-header";
import StatusBadge from "@/components/common/status-badge";

const INITIAL_INVOICES: Invoice[] = [
  {
    id: "inv-4",
    invoiceNumber: "INV-2026-004",
    clientId: "c-1",
    clientName: "Acme Software Pty Ltd",
    clientEmail: "billing@acme.dev",
    status: "draft",
    issueDate: "2026-10-14",
    dueDate: "2026-10-28",
    periodStart: "2026-10-01",
    periodEnd: "2026-10-14",
    currency: "USD",
    subtotal: 7975,
    taxRate: 10,
    taxAmount: 797.5,
    totalAmount: 8772.5,
    notes: "Payment due within 14 days. Wire instructions attached.",
    createdAt: "2026-10-14T12:00:00Z",
    items: [],
  },
  {
    id: "inv-3",
    invoiceNumber: "INV-2026-003",
    clientId: "c-1",
    clientName: "Acme Software Pty Ltd",
    clientEmail: "billing@acme.dev",
    status: "sent",
    issueDate: "2026-10-01",
    dueDate: "2026-10-15",
    periodStart: "2026-09-15",
    periodEnd: "2026-09-30",
    currency: "USD",
    subtotal: 8000,
    taxRate: 10,
    taxAmount: 800,
    totalAmount: 8800,
    notes: "Fortnightly billing cycle #3.",
    createdAt: "2026-10-01T12:00:00Z",
    items: [],
  },
  {
    id: "inv-2",
    invoiceNumber: "INV-2026-002",
    clientId: "c-1",
    clientName: "Acme Software Pty Ltd",
    clientEmail: "billing@acme.dev",
    status: "paid",
    issueDate: "2026-09-15",
    dueDate: "2026-09-29",
    periodStart: "2026-09-01",
    periodEnd: "2026-09-14",
    currency: "USD",
    subtotal: 8000,
    taxRate: 10,
    taxAmount: 800,
    totalAmount: 8800,
    notes: "Paid in full via international SWIFT transfer.",
    createdAt: "2026-09-15T12:00:00Z",
    items: [],
  },
];

export default function InvoicesLedger() {
  const [invoices, setInvoices] = useState<Invoice[]>(INITIAL_INVOICES);
  const [filter, setFilter] = useState<"all" | InvoiceStatus>("all");

  const filteredInvoices =
    filter === "all"
      ? invoices
      : invoices.filter((inv) => inv.status === filter);

  const markAsPaid = (id: string) => {
    setInvoices(
      invoices.map((inv) => (inv.id === id ? { ...inv, status: "paid" } : inv)),
    );
  };

  const totalPaid = invoices
    .filter((inv) => inv.status === "paid")
    .reduce((sum, inv) => sum + inv.totalAmount, 0);

  const totalOutstanding = invoices
    .filter((inv) => inv.status === "sent")
    .reduce((sum, inv) => sum + inv.totalAmount, 0);

  return (
    <div className="space-y-8">
      <PageHeader
        badgeText="FINANCIAL LEDGER"
        badgeIcon={<FileText className="text-utils-scent-orange h-3.5 w-3.5" />}
        titlePrefix="Client"
        titleBold="Invoices"
        subtitle="Auditable, immutable PDF billing records compiled directly from your time logs."
        actions={
          <Link
            href="/invoices/new"
            className="bg-foreground text-background hover:bg-utils-scent-orange hover:text-foreground inline-flex items-center gap-2 rounded px-4 py-2 text-xs font-semibold shadow-xs transition-all"
          >
            <Plus className="h-3.5 w-3.5" />
            + New Invoice
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="border-border-color rounded-lg border bg-white p-4 shadow-xs">
          <span className="block font-mono text-[11px] text-[#716860]">
            OUTSTANDING (PENDING)
          </span>
          <span className="font-mono text-2xl font-bold text-[#b45309]">
            {formatCurrency(totalOutstanding)}
          </span>
        </div>
        <div className="border-border-color rounded-lg border bg-white p-4 shadow-xs">
          <span className="block font-mono text-[11px] text-[#716860]">
            COLLECTED YTD
          </span>
          <span className="font-mono text-2xl font-bold text-[#15803d]">
            {formatCurrency(totalPaid)}
          </span>
        </div>
        <div className="border-border-color rounded-lg border bg-white p-4 shadow-xs">
          <span className="block font-mono text-[11px] text-[#716860]">
            TOTAL INVOICES ISSUED
          </span>
          <span className="text-foreground font-mono text-2xl font-bold">
            {invoices.length} records
          </span>
        </div>
      </div>

      <div className="border-border-color flex items-center gap-2 border-b pb-2 font-mono text-xs">
        {(["all", "draft", "sent", "paid", "void"] as const).map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`rounded px-3 py-1.5 font-semibold uppercase transition-colors ${
              filter === status
                ? "bg-foreground text-background"
                : "hover:bg-background hover:text-foreground text-[#716860]"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="border-border-color overflow-hidden rounded-lg border bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-border-color bg-background/60 border-b font-mono text-[11px] text-[#716860]">
              <tr>
                <th className="px-4 py-2.5">INVOICE #</th>
                <th className="px-4 py-2.5">CLIENT</th>
                <th className="px-4 py-2.5">BILLING PERIOD</th>
                <th className="px-4 py-2.5">DUE DATE</th>
                <th className="px-4 py-2.5 text-right">TOTAL AMOUNT</th>
                <th className="px-4 py-2.5 text-center">STATUS</th>
                <th className="px-4 py-2.5 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-background divide-y">
              {filteredInvoices.map((inv) => (
                <tr
                  key={inv.id}
                  className="hover:bg-background/30 transition-colors"
                >
                  <td className="text-foreground px-4 py-3.5 font-mono font-bold">
                    {inv.invoiceNumber}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-foreground block font-semibold">
                      {inv.clientName}
                    </span>
                    <span className="font-mono text-[11px] text-[#716860]">
                      {inv.clientEmail}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-[#5c544d]">
                    {inv.periodStart && inv.periodEnd
                      ? `${formatDate(inv.periodStart)} – ${formatDate(inv.periodEnd)}`
                      : formatDate(inv.issueDate)}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-[#716860]">
                    {formatDate(inv.dueDate)}
                  </td>
                  <td className="text-foreground px-4 py-3.5 text-right font-mono text-sm font-bold">
                    {formatCurrency(inv.totalAmount, inv.currency)}
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <StatusBadge status={inv.status} />
                  </td>
                  <td className="space-x-2 px-4 py-3.5 text-right">
                    {inv.status === "sent" && (
                      <button
                        onClick={() => markAsPaid(inv.id)}
                        className="rounded border border-[#15803d]/30 bg-[#dcfce7]/60 px-2.5 py-1 text-[11px] font-medium text-[#15803d] transition-colors hover:bg-[#dcfce7]"
                      >
                        Mark Paid
                      </button>
                    )}
                    <button
                      onClick={() =>
                        alert(`Downloading PDF for ${inv.invoiceNumber}...`)
                      }
                      className="border-border-color text-foreground hover:border-foreground inline-flex items-center gap-1 rounded border bg-white px-2.5 py-1 text-[11px] font-medium transition-colors"
                    >
                      <Download className="text-utils-scent-orange h-3 w-3" />
                      PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
