import React from "react";
import Image from "next/image";

export default function ContactView() {
  return (
    <div className="mx-auto max-w-4xl space-y-12 px-4 py-14 sm:px-6 sm:py-20">
      <div className="border-border-color space-y-4 border-b border-dashed pb-8">
        <Image
          src="/images/contact.svg"
          alt="Contact Pagina"
          width={240}
          height={60}
          className="h-auto w-44 sm:w-56"
        />
        <h1 className="text-foreground text-3xl font-extralight sm:text-5xl">
          Tell us what you&apos;re{" "}
          <span className="font-semibold">building.</span>
        </h1>
        <p className="max-w-xl text-sm text-[#5c544d] sm:text-base">
          Share a quick overview of your app, platform, or operational problem.
          We&apos;ll wire up live form delivery once the primary domain is
          connected.
        </p>
      </div>

      <form className="border-border-color space-y-6 rounded-lg border bg-white p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="name"
              className="text-foreground block font-mono text-xs uppercase"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your name"
              className="border-border-color bg-background/50 focus:border-foreground w-full rounded border px-3.5 py-2.5 text-sm outline-none"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-foreground block font-mono text-xs uppercase"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              className="border-border-color bg-background/50 focus:border-foreground w-full rounded border px-3.5 py-2.5 text-sm outline-none"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="message"
            className="text-foreground block font-mono text-xs uppercase"
          >
            Project Scope
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="What problem are we solving, and what timeline are you aiming for?"
            className="border-border-color bg-background/50 focus:border-foreground w-full rounded border px-3.5 py-2.5 text-sm outline-none"
          />
        </div>

        <button
          type="submit"
          className="bg-foreground text-background hover:bg-utils-scent-orange hover:text-foreground rounded px-6 py-3 text-sm font-semibold transition-colors"
        >
          Send inquiry
        </button>
      </form>
    </div>
  );
}
