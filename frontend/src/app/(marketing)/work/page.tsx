import React from "react";
import type { Metadata } from "next";
import WorkView from "@/components/work";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected web applications, booking platforms, and custom software systems built by Pagina.",
};

export default function WorkPage() {
  return <WorkView />;
}
