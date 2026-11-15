import type { Metadata } from "next";
import InvoicesLedger from "@/components/invoices";

export const metadata: Metadata = {
  title: "Client Invoices",
};

export default function InvoicesPage() {
  return <InvoicesLedger />;
}
