import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import CTAButton from "@/components/common/cta-button";

/**
 * Hero section introducing Pagina's positioning for custom web apps and systems.
 */
export default function HeroSection() {
  return (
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
        <CTAButton href="/contact" variant="primary">
          Start a project
          <ArrowRight className="h-4 w-4" />
        </CTAButton>
        <CTAButton href="/work" variant="secondary">
          See selected work
        </CTAButton>
      </div>
    </section>
  );
}
