"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plus, Trash2, Sparkles, Building2 } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import type { InvoiceItem } from "@/lib/types";

export default function InvoiceBuilder() {
  const router = useRouter();

  const [invoiceNumber, setInvoiceNumber] = useState("INV-2026-004");
  const [clientName, setClientName] = useState("Acme Software Pty Ltd");
  const [clientEmail, setClientEmail] = useState("billing@acme.dev");
  const [clientAddress, setClientAddress] = useState(
    "Level 4, 120 Collins Street, Melbourne VIC 3000, Australia",
  );
  const [currency] = useState<"USD" | "AUD" | "EUR" | "GBP">("USD");
  const [issueDate, setIssueDate] = useState("2026-10-14");
  const [dueDate, setDueDate] = useState("2026-10-28");
  const [periodStart, setPeriodStart] = useState("2026-10-01");
  const [periodEnd, setPeriodEnd] = useState("2026-10-14");
  const [taxRate, setTaxRate] = useState(10);
  const [notes, setNotes] = useState(
    "Payment due within 14 days of invoice date. Thank you for your business.",
  );

  const [items, setItems] = useState<InvoiceItem[]>([
    {
      id: "item-1",
      description:
        "Backend Go API Architecture & Database Connection Pooling (Week 1)",
      hours: 38.0,
      rate: 110,
      amount: 4180,
    },
    {
      id: "item-2",
      description:
        "Next.js 15 Frontend Refactor & Invoicing Route Groups (Week 2)",
      hours: 34.5,
      rate: 110,
      amount: 3795,
    },
  ]);

  const handleAddItem = () => {
    setItems([
      ...items,
      {
        id: `item-${Date.now()}`,
        description: "Senior Software Engineering Consulting",
        hours: 8,
        rate: 110,
        amount: 880,
      },
    ]);
  };

  const handleRemoveItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const handleItemChange = (
    id: string,
    field: "description" | "hours" | "rate",
    val: string | number,
  ) => {
    setItems(
      items.map((item) => {
        if (item.id === id) {
          const updated = { ...item, [field]: val };
          if (field === "hours" || field === "rate") {
            const h = field === "hours" ? Number(val) : item.hours;
            const r = field === "rate" ? Number(val) : item.rate;
            updated.amount = (h || 0) * (r || 0);
          }
          return updated;
        }
        return item;
      }),
    );
  };

  const handleImportUnbilled = () => {
    setItems([
      {
        id: "imp-1",
        description:
          "Implemented Go backend router and postgres connection pool (Oct 14)",
        hours: 7.5,
        rate: 110,
        amount: 825,
      },
      {
        id: "imp-2",
        description:
          "Refactored Next.js frontend into marketing and app route groups (Oct 13)",
        hours: 8.0,
        rate: 110,
        amount: 880,
      },
      {
        id: "imp-3",
        description:
          "Database indexing and query execution plan optimization (Oct 12)",
        hours: 7.0,
        rate: 110,
        amount: 770,
      },
    ]);
  };

  const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
  const totalHours = items.reduce(
    (sum, item) => sum + Number(item.hours || 0),
    0,
  );
  const taxAmount = (subtotal * (taxRate || 0)) / 100;
  const totalAmount = subtotal + taxAmount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      `Invoice ${invoiceNumber} generated successfully! Ready to export as immutable PDF.`,
    );
    router.push("/invoices");
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="border-border-color flex items-center justify-between border-b border-dashed pb-4">
        <Link
          href="/invoices"
          className="hover:text-foreground inline-flex items-center gap-1.5 font-mono text-xs text-[#5c544d] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Invoices
        </Link>
        <span className="font-mono text-xs text-[#716860]">
          FORTNIGHTLY INVOICE GENERATOR
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="border-border-color space-y-6 rounded-lg border bg-white p-6 shadow-xs">
          <div className="border-background flex flex-col justify-between gap-4 border-b pb-4 sm:flex-row sm:items-center">
            <div>
              <span className="block font-mono text-[11px] uppercase text-[#716860]">
                INVOICE NUMBER
              </span>
              <input
                type="text"
                value={invoiceNumber}
                onChange={(e) => setInvoiceNumber(e.target.value)}
                className="border-border-color text-foreground focus:border-foreground border-b bg-transparent font-mono text-xl font-bold outline-none"
                required
              />
            </div>

            <button
              type="button"
              onClick={handleImportUnbilled}
              className="border-utils-scent-orange/40 bg-utils-scent-orange/20 text-foreground hover:bg-utils-scent-orange inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-semibold transition-colors"
            >
              <Sparkles className="text-utils-scent-orange h-3.5 w-3.5" />
              Auto-Pull Unbilled Time Logs
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2 md:grid-cols-4">
            <div>
              <label className="mb-1 block font-mono text-[11px] text-[#716860]">
                ISSUE DATE
              </label>
              <input
                type="date"
                value={issueDate}
                onChange={(e) => setIssueDate(e.target.value)}
                className="border-border-color bg-background/30 w-full rounded border px-3 py-2 font-mono outline-none"
                required
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-[11px] text-[#716860]">
                DUE DATE (NET 14)
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="border-border-color bg-background/30 w-full rounded border px-3 py-2 font-mono outline-none"
                required
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-[11px] text-[#716860]">
                PERIOD START
              </label>
              <input
                type="date"
                value={periodStart}
                onChange={(e) => setPeriodStart(e.target.value)}
                className="border-border-color bg-background/30 w-full rounded border px-3 py-2 font-mono outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-[11px] text-[#716860]">
                PERIOD END
              </label>
              <input
                type="date"
                value={periodEnd}
                onChange={(e) => setPeriodEnd(e.target.value)}
                className="border-border-color bg-background/30 w-full rounded border px-3 py-2 font-mono outline-none"
              />
            </div>
          </div>

          <div className="border-border-color bg-background/40 space-y-3 rounded border p-4">
            <span className="block font-mono text-[11px] uppercase text-[#716860]">
              BILL TO CLIENT
            </span>
            <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Client Company Name"
                className="border-border-color w-full rounded border bg-white px-3 py-2 font-semibold outline-none"
                required
              />
              <input
                type="email"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                placeholder="Billing Email"
                className="border-border-color w-full rounded border bg-white px-3 py-2 font-mono outline-none"
                required
              />
              <input
                type="text"
                value={clientAddress}
                onChange={(e) => setClientAddress(e.target.value)}
                placeholder="Billing Address"
                className="border-border-color w-full rounded border bg-white px-3 py-2 outline-none sm:col-span-2"
              />
            </div>
          </div>
        </div>

        <div className="border-border-color space-y-4 rounded-lg border bg-white p-6 shadow-xs">
          <div className="border-background flex items-center justify-between border-b pb-3">
            <h2 className="text-foreground text-sm font-bold">
              Line Items ({items.length}) •{" "}
              <span className="font-mono text-xs text-[#716860]">
                {totalHours.toFixed(1)} Total Hours
              </span>
            </h2>
            <button
              type="button"
              onClick={handleAddItem}
              className="border-border-color text-foreground hover:border-foreground inline-flex items-center gap-1 rounded border bg-white px-2.5 py-1 text-xs font-semibold transition-colors"
            >
              <Plus className="text-utils-scent-orange h-3 w-3" />
              Add Line
            </button>
          </div>

          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="border-border-color/70 bg-background/30 flex flex-col items-start gap-2 rounded border p-3 text-xs sm:flex-row sm:items-center"
              >
                <div className="w-full flex-1">
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) =>
                      handleItemChange(item.id, "description", e.target.value)
                    }
                    className="border-border-color w-full rounded border bg-white px-2.5 py-1.5 outline-none"
                    required
                  />
                </div>
                <div className="flex w-full items-center gap-2 sm:w-auto">
                  <input
                    type="number"
                    step="0.25"
                    value={item.hours}
                    onChange={(e) =>
                      handleItemChange(
                        item.id,
                        "hours",
                        parseFloat(e.target.value) || 0,
                      )
                    }
                    className="border-border-color w-20 rounded border bg-white px-2 py-1.5 text-right font-mono outline-none"
                    required
                  />
                  <input
                    type="number"
                    step="1"
                    value={item.rate}
                    onChange={(e) =>
                      handleItemChange(
                        item.id,
                        "rate",
                        parseFloat(e.target.value) || 0,
                      )
                    }
                    className="border-border-color w-24 rounded border bg-white px-2 py-1.5 text-right font-mono outline-none"
                    required
                  />
                  <div className="text-foreground w-28 text-right font-mono text-sm font-bold">
                    {formatCurrency(item.amount, currency)}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveItem(item.id)}
                    className="p-1.5 text-[#716860] transition-colors hover:text-[#dc2626]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="border-border-color flex flex-col justify-between gap-6 border-t border-dashed pt-4 text-xs sm:flex-row">
            <div className="space-y-3 sm:max-w-xs">
              <label className="block font-mono text-[11px] text-[#716860]">
                PAYMENT & BANK NOTES
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="border-border-color bg-background/30 w-full rounded border px-3 py-2 text-xs outline-none"
              />
            </div>

            <div className="space-y-2 text-right sm:w-64">
              <div className="flex justify-between font-mono">
                <span className="text-[#716860]">Subtotal:</span>
                <span className="text-foreground font-bold">
                  {formatCurrency(subtotal, currency)}
                </span>
              </div>
              <div className="flex items-center justify-between font-mono">
                <span className="flex items-center gap-1 text-[#716860]">
                  Tax Rate (%)
                  <input
                    type="number"
                    value={taxRate}
                    onChange={(e) =>
                      setTaxRate(parseFloat(e.target.value) || 0)
                    }
                    className="border-border-color w-12 rounded border bg-white px-1 py-0.5 text-right"
                  />
                </span>
                <span className="text-foreground font-bold">
                  {formatCurrency(taxAmount, currency)}
                </span>
              </div>
              <div className="border-border-color flex justify-between border-t pt-2 font-mono text-base">
                <span className="text-foreground font-bold">Total Due:</span>
                <span className="text-utils-scent-orange font-extrabold">
                  {formatCurrency(totalAmount, currency)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-border-color space-y-2 rounded-lg border bg-white p-5 text-xs">
          <div className="text-foreground flex items-center gap-2 text-sm font-bold">
            <Building2 className="text-utils-scent-orange h-4 w-4" />
            Remittance Wire Instructions (Embedded in PDF)
          </div>
          <div className="grid grid-cols-1 gap-3 pt-1 font-mono text-[11px] text-[#5c544d] sm:grid-cols-3">
            <div>
              <span className="block text-[#716860]">Beneficiary:</span>
              <span className="text-foreground font-semibold">
                Juan Diego Bedoya
              </span>
            </div>
            <div>
              <span className="block text-[#716860]">Bank Name / SWIFT:</span>
              <span className="text-foreground font-semibold">
                Wise / CommBank (CBAUAU2S)
              </span>
            </div>
            <div>
              <span className="block text-[#716860]">Routing / BSB:</span>
              <span className="text-foreground font-semibold">
                063-000 • Acc: 12345678
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <Link
            href="/invoices"
            className="border-border-color hover:border-foreground rounded border bg-white px-4 py-2 text-xs font-semibold text-[#5c544d] transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="bg-utils-scent-orange text-foreground rounded px-6 py-2.5 text-xs font-semibold shadow-xs transition-colors hover:bg-[#e08800]"
          >
            Generate & Lock Invoice →
          </button>
        </div>
      </form>
    </div>
  );
}
