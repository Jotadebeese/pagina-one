import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Layers, Cpu, Globe } from "lucide-react";

const CAPABILITIES = [
  {
    icon: Globe,
    code: "01 / WEB APPS",
    title: "Custom Web Applications",
    description:
      "Fast, tailored Next.js and TypeScript web applications designed around real business workflows instead of rigid templates.",
  },
  {
    icon: Layers,
    code: "02 / PLATFORMS",
    title: "Booking & Operations Systems",
    description:
      "End-to-end customer portals, property & hospitality booking platforms, inventory dashboards, and internal tools.",
  },
  {
    icon: Cpu,
    code: "03 / ARCHITECTURE",
    title: "Backend APIs & Automation",
    description:
      "Reliable databases, payment integrations, automated notifications, and high-performance services built to scale cleanly.",
  },
];

export default function HomeView() {
  return (
    <div className="mx-auto max-w-6xl space-y-24 px-4 py-14 sm:px-6 sm:py-20">
      {/* Hero */}
      <section className="space-y-8 pt-4 sm:pt-10">
        <div className="border-border-color inline-flex items-center gap-2 rounded-full border border-dashed bg-white px-3 py-1 font-mono text-xs text-[#5c544d]">
          <span className="bg-utils-scent-orange h-2 w-2 rounded-full" />
          THAILAND &amp; REMOTE WORLDWIDE
        </div>

        <div className="space-y-6">
          <Image
            src="/images/full_name_logo_no_space.svg"
            alt="Pagina"
            width={360}
            height={147}
            priority
            className="h-auto w-56 sm:w-80"
          />

          <h1 className="text-foreground max-w-3xl text-3xl leading-[1.12] font-extralight sm:text-5xl lg:text-6xl">
            We build custom{" "}
            <span className="decoration-utils-scent-orange font-semibold underline decoration-4 underline-offset-8">
              web apps, systems &amp; platforms
            </span>{" "}
            from the ground up.
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[#5c544d] sm:text-lg">
            We listen to your operational bottleneck or product idea and solve it
            with clean, reliable software—built for growing businesses in
            Thailand and teams worldwide.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href="/contact"
            className="bg-foreground text-background hover:bg-utils-scent-orange hover:text-foreground inline-flex items-center gap-2 rounded px-6 py-3 text-sm font-semibold transition-colors"
          >
            Start a project
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/work"
            className="border-border-color text-foreground hover:border-foreground inline-flex items-center gap-2 rounded border bg-white px-6 py-3 text-sm font-semibold transition-colors"
          >
            See selected work
          </Link>
        </div>
      </section>

      {/* Capabilities */}
      <section className="border-border-color space-y-8 border-t border-dashed pt-16">
        <div className="space-y-2">
          <p className="font-mono text-xs tracking-widest text-[#716860] uppercase">
            What we build
          </p>
          <h2 className="text-foreground text-2xl font-light sm:text-3xl">
            Practical engineering.{" "}
            <span className="font-semibold">Zero template bloat.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CAPABILITIES.map(({ icon: Icon, code, title, description }) => (
            <div
              key={code}
              className="border-border-color space-y-3 rounded-lg border bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#716860]">{code}</span>
                <Icon className="text-utils-scent-orange h-4 w-4" />
              </div>
              <h3 className="text-foreground text-lg font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-[#5c544d]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
