import type { Metadata } from "next";
import InvoiceBuilder from "@/components/invoices/components/invoice-builder";

export const metadata: Metadata = {
  title: "New Invoice",
};

export default function NewInvoicePage() {
  return <InvoiceBuilder />;
}
