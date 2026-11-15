import type { Metadata } from "next";
import ClientsDirectory from "@/components/clients";

export const metadata: Metadata = {
  title: "Managed Clients",
};

export default function ClientsPage() {
  return <ClientsDirectory />;
}
