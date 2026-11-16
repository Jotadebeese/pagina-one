import React from "react";
import type { Metadata } from "next";
import ProcessView from "@/components/process";

export const metadata: Metadata = {
  title: "Process",
  description:
    "How Pagina scopes, architects, tests, and launches custom web applications and software systems.",
};

export default function ProcessPage() {
  return <ProcessView />;
}
