import React from "react";
import Image from "next/image";
import ContactSection from "./layouts/contact-section";
import ContactForm from "./components/contact-form";

export default function ContactView() {
  return (
    <ContactSection>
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
        <p className="max-w-xl text-sm leading-relaxed text-[#5c544d] sm:text-base">
          Share a quick overview of your app, booking platform, or operational
          bottleneck. You&apos;ll hear directly from the engineer building your
          system.
        </p>
      </div>

      <ContactForm />
    </ContactSection>
  );
}
