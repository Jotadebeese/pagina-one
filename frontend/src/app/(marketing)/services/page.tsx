import React from "react";
import type { Metadata } from "next";
import ServicesView from "@/components/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Productized web platforms, custom operations systems, and technical engineering retainers by Pagina.",
};

export default function ServicesPage() {
  return <ServicesView />;
}
