import React from "react";
import Image from "next/image";
import type { ContactDictionary } from "@/lib/i18n/types";
import ContactSection from "./layouts/contact-section";
import ContactForm from "./components/contact-form";

interface ContactViewProps {
  dict: ContactDictionary;
}

export default function ContactView({ dict }: ContactViewProps) {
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
          {dict.titlePrefix}{" "}
          <span className="font-semibold">{dict.titleBold}</span>
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-[#5c544d] sm:text-base">
          {dict.subtitle}
        </p>
      </div>

      <ContactForm dict={dict} />
    </ContactSection>
  );
}
