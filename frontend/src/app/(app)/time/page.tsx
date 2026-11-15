import type { Metadata } from "next";
import TimeWorkbench from "@/components/time";

export const metadata: Metadata = {
  title: "Daily Time Logs",
};

export default function TimeLogsPage() {
  return <TimeWorkbench />;
}
