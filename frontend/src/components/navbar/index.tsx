"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { LayoutDashboard, Clock, FileText, Users, Plus } from "lucide-react";
import NavLink from "./components/nav-link";

export default function AppNavbar() {
  return (
    <header className="border-border-color sticky top-0 z-30 border-b bg-white shadow-xs">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="group flex items-center gap-2">
            <Image
              src="/images/square_logo.svg"
              alt="Pagina logo"
              width={26}
              height={26}
              className="transition-transform group-hover:scale-105"
            />
            <span className="text-foreground text-lg font-bold tracking-tight">
              PAGINA
            </span>
            <span className="border-utils-scent-orange/40 bg-utils-scent-orange/20 text-foreground rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase">
              APP
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            <NavLink href="/dashboard">
              <LayoutDashboard className="h-3.5 w-3.5" />
              Dashboard
            </NavLink>
            <NavLink href="/time">
              <Clock className="h-3.5 w-3.5" />
              Time Logs
            </NavLink>
            <NavLink href="/invoices">
              <FileText className="h-3.5 w-3.5" />
              Invoices
            </NavLink>
            <NavLink href="/clients">
              <Users className="h-3.5 w-3.5" />
              Clients
            </NavLink>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/time"
            className="border-border-color text-foreground hover:border-foreground inline-flex items-center gap-1.5 rounded border bg-white px-3 py-1.5 text-xs font-medium transition-colors"
          >
            <Clock className="text-utils-scent-orange h-3.5 w-3.5" />
            <span className="hidden sm:inline">Log Hours</span>
          </Link>
          <Link
            href="/invoices/new"
            className="bg-foreground text-background hover:bg-utils-scent-orange hover:text-foreground inline-flex items-center gap-1.5 rounded px-3.5 py-1.5 text-xs font-medium shadow-xs transition-all"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New Invoice</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
