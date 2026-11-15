"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Clock, Plus, Trash2 } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { TimeEntry } from "@/lib/types";
import PageHeader from "@/components/common/page-header";
import StatusBadge from "@/components/common/status-badge";

const INITIAL_ENTRIES: TimeEntry[] = [
  {
    id: "t-1",
    clientId: "c-1",
    clientName: "Acme Software Pty Ltd",
    date: "2026-10-14",
    hours: 7.5,
    hourlyRate: 110,
    description: "Implemented Go backend router and postgres connection pool",
    project: "Core Engine",
    billable: true,
    invoiced: false,
    createdAt: "2026-10-14T10:00:00Z",
  },
  {
    id: "t-2",
    clientId: "c-1",
    clientName: "Acme Software Pty Ltd",
    date: "2026-10-13",
    hours: 8.0,
    hourlyRate: 110,
    description:
      "Refactored Next.js frontend into marketing and app route groups",
    project: "Web Platform",
    billable: true,
    invoiced: false,
    createdAt: "2026-10-13T10:00:00Z",
  },
  {
    id: "t-3",
    clientId: "c-1",
    clientName: "Acme Software Pty Ltd",
    date: "2026-10-12",
    hours: 7.0,
    hourlyRate: 110,
    description: "Database indexing and query execution plan optimization",
    project: "Core Engine",
    billable: true,
    invoiced: false,
    createdAt: "2026-10-12T10:00:00Z",
  },
];

export default function TimeWorkbench() {
  const [entries, setEntries] = useState<TimeEntry[]>(INITIAL_ENTRIES);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [clientName, setClientName] = useState("Acme Software Pty Ltd");
  const [hours, setHours] = useState("7.5");
  const [rate, setRate] = useState("110");
  const [project, setProject] = useState("Core Engine");
  const [description, setDescription] = useState("");
  const [billable, setBillable] = useState(true);

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || !hours) return;

    const newEntry: TimeEntry = {
      id: `t-${Date.now()}`,
      clientId: "c-1",
      clientName,
      date,
      hours: parseFloat(hours),
      hourlyRate: parseFloat(rate),
      description: description.trim(),
      project: project.trim() || undefined,
      billable,
      invoiced: false,
      createdAt: new Date().toISOString(),
    };

    setEntries([newEntry, ...entries]);
    setDescription("");
  };

  const handleDelete = (id: string) => {
    setEntries(entries.filter((entry) => entry.id !== id));
  };

  const totalUnbilledHours = entries
    .filter((e) => !e.invoiced)
    .reduce((sum, e) => sum + e.hours, 0);

  const totalUnbilledAmount = entries
    .filter((e) => !e.invoiced && e.billable)
    .reduce((sum, e) => sum + e.hours * e.hourlyRate, 0);

  return (
    <div className="space-y-8">
      <PageHeader
        badgeText="PRECISION TIME TRACKER"
        badgeIcon={<Clock className="text-utils-scent-orange h-3.5 w-3.5" />}
        titlePrefix="Daily"
        titleBold="Time Logs"
        subtitle="Log engineering tasks in under 5 seconds. Everything stays staged until compiled into a final invoice."
        actions={
          <div className="flex items-center gap-4">
            <div className="border-border-color rounded border bg-white px-3 py-1.5 text-right font-mono text-xs">
              <span className="block text-[#716860]">UNBILLED POOL</span>
              <span className="text-foreground text-sm font-bold">
                {totalUnbilledHours.toFixed(1)} hrs
              </span>{" "}
              <span className="text-utils-scent-orange font-semibold">
                ({formatCurrency(totalUnbilledAmount)})
              </span>
            </div>
            <Link
              href="/invoices/new"
              className="bg-foreground text-background hover:bg-utils-scent-orange hover:text-foreground rounded px-3.5 py-2 text-xs font-semibold shadow-xs transition-all"
            >
              Invoice These Hours →
            </Link>
          </div>
        }
      />

      <div className="border-border-color space-y-4 rounded-lg border bg-white p-6 shadow-xs">
        <h2 className="text-foreground flex items-center gap-2 text-sm font-bold">
          <Plus className="text-utils-scent-orange h-4 w-4" />
          Log New Work Session
        </h2>

        <form onSubmit={handleAddEntry} className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-6">
            <div>
              <label className="mb-1 block font-mono text-[11px] text-[#716860]">
                DATE
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="border-border-color bg-background/30 focus:border-foreground w-full rounded border px-3 py-2 font-mono text-xs outline-none focus:bg-white"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1 block font-mono text-[11px] text-[#716860]">
                CLIENT
              </label>
              <select
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="border-border-color bg-background/30 focus:border-foreground w-full rounded border px-3 py-2 text-xs outline-none focus:bg-white"
              >
                <option value="Acme Software Pty Ltd">
                  Acme Software Pty Ltd
                </option>
                <option value="HyperScale Labs">HyperScale Labs</option>
                <option value="NextGen Cloud">NextGen Cloud</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block font-mono text-[11px] text-[#716860]">
                HOURS
              </label>
              <input
                type="number"
                step="0.25"
                min="0.25"
                max="24"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                className="border-border-color bg-background/30 focus:border-foreground w-full rounded border px-3 py-2 font-mono text-xs outline-none focus:bg-white"
                required
              />
            </div>

            <div>
              <label className="mb-1 block font-mono text-[11px] text-[#716860]">
                RATE ($/HR)
              </label>
              <input
                type="number"
                step="1"
                min="0"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                className="border-border-color bg-background/30 focus:border-foreground w-full rounded border px-3 py-2 font-mono text-xs outline-none focus:bg-white"
                required
              />
            </div>

            <div>
              <label className="mb-1 block font-mono text-[11px] text-[#716860]">
                PROJECT
              </label>
              <input
                type="text"
                value={project}
                onChange={(e) => setProject(e.target.value)}
                className="border-border-color bg-background/30 focus:border-foreground w-full rounded border px-3 py-2 text-xs outline-none focus:bg-white"
              />
            </div>
          </div>

          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <div className="flex-1">
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What did you build or ship? (e.g. Implemented Postgres connection pool & JWT auth)"
                className="border-border-color bg-background/30 focus:border-foreground w-full rounded border px-3.5 py-2.5 text-xs outline-none focus:bg-white"
                required
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="flex cursor-pointer items-center gap-2 text-xs text-[#5c544d] select-none">
                <input
                  type="checkbox"
                  checked={billable}
                  onChange={(e) => setBillable(e.target.checked)}
                  className="border-border-color text-utils-scent-orange rounded"
                />
                <span>Billable</span>
              </label>

              <button
                type="submit"
                className="bg-utils-scent-orange text-foreground shrink-0 rounded px-5 py-2.5 text-xs font-semibold shadow-xs transition-colors hover:bg-[#e08800]"
              >
                + Log Entry
              </button>
            </div>
          </div>
        </form>
      </div>

      <div className="border-border-color overflow-hidden rounded-lg border bg-white shadow-xs">
        <div className="border-border-color flex items-center justify-between border-b p-4">
          <h3 className="text-foreground text-sm font-bold">
            Recorded Sessions ({entries.length})
          </h3>
          <span className="font-mono text-xs text-[#716860]">
            Sort: Most Recent
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-border-color bg-background/60 border-b font-mono text-[11px] text-[#716860]">
              <tr>
                <th className="px-4 py-2.5">DATE</th>
                <th className="px-4 py-2.5">CLIENT</th>
                <th className="px-4 py-2.5">PROJECT</th>
                <th className="px-4 py-2.5">DESCRIPTION</th>
                <th className="px-4 py-2.5 text-right">HOURS</th>
                <th className="px-4 py-2.5 text-right">RATE</th>
                <th className="px-4 py-2.5 text-right">AMOUNT</th>
                <th className="px-4 py-2.5 text-center">STATUS</th>
                <th className="px-4 py-2.5 text-center">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-background divide-y">
              {entries.map((entry) => (
                <tr
                  key={entry.id}
                  className="hover:bg-background/30 transition-colors"
                >
                  <td className="px-4 py-3 font-mono whitespace-nowrap text-[#716860]">
                    {formatDate(entry.date)}
                  </td>
                  <td className="text-foreground px-4 py-3 font-semibold whitespace-nowrap">
                    {entry.clientName}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {entry.project ? (
                      <span className="border-border-color bg-background rounded border px-2 py-0.5 font-mono text-[10px] text-[#5c544d]">
                        {entry.project}
                      </span>
                    ) : (
                      <span className="text-[#716860]">—</span>
                    )}
                  </td>
                  <td className="text-foreground max-w-md px-4 py-3">
                    {entry.description}
                  </td>
                  <td className="text-foreground px-4 py-3 text-right font-mono font-bold">
                    {entry.hours.toFixed(1)}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-[#716860]">
                    ${entry.hourlyRate}/h
                  </td>
                  <td className="text-foreground px-4 py-3 text-right font-mono font-bold">
                    {formatCurrency(entry.hours * entry.hourlyRate)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <StatusBadge
                      status={entry.invoiced ? "invoiced" : "unbilled"}
                    />
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => handleDelete(entry.id)}
                      className="rounded p-1 text-[#716860] transition-colors hover:text-[#dc2626]"
                      title="Delete log"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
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
