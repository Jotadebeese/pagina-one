import React from "react";
import type { Metadata } from "next";
import ContactView from "@/components/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Pagina — custom web apps, software systems, and platforms.",
};

export default function ContactPage() {
  return <ContactView />;
}
