import React from "react";
import Image from "next/image";
import { Mail, MessageSquare, Phone } from "lucide-react";
import type { ContactDictionary } from "@/lib/i18n/types";
import ContactForm from "./components/contact-form";
import ContactSection from "./layouts/contact-section";

interface ContactViewProps {
  dict: ContactDictionary;
}

const CHANNEL_ICONS = [MessageSquare, Phone, Mail] as const;

export default function ContactView({ dict }: ContactViewProps) {
  return (
    <ContactSection>
      <div className="border-border-color space-y-4 border-b border-dashed pb-8">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-[#716860] uppercase">
          <span className="bg-utils-scent-orange h-2 w-2 rounded-full" />
          {dict.badge}
        </div>
        <Image
          src="/images/contact.svg"
          alt="Contact Pagina"
          width={240}
          height={60}
          className="h-auto w-44 sm:w-52"
        />
        <h1 className="text-foreground text-3xl font-extralight sm:text-5xl">
          {dict.titlePrefix}{" "}
          <span className="font-semibold">{dict.titleBold}</span>
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[#5c544d] sm:text-base">
          {dict.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <ContactForm dict={dict} />
        </div>

        <aside className="space-y-4 lg:col-span-4">
          <div className="border-border-color bg-utils-scent-gray-01/25 space-y-4 rounded-lg border border-dashed p-6">
            <div className="space-y-1.5">
              <h2 className="text-foreground text-lg font-semibold">
                {dict.channelsTitle}
              </h2>
              <p className="text-xs leading-relaxed text-[#5c544d]">
                {dict.channelsSubtitle}
              </p>
            </div>

            <div className="space-y-3">
              {dict.channels.map((channel, idx) => {
                const Icon = CHANNEL_ICONS[idx % CHANNEL_ICONS.length];
                return (
                  <div
                    key={channel.label}
                    className="border-border-color rounded border bg-white p-4"
                  >
                    <div className="flex items-center gap-2 font-mono text-[11px] text-[#716860] uppercase">
                      <Icon className="text-utils-scent-orange h-3.5 w-3.5" />
                      <span>{channel.label}</span>
                    </div>
                    {channel.href ? (
                      <a
                        href={channel.href}
                        className="text-foreground hover:text-utils-scent-orange mt-1 block font-mono text-sm font-semibold underline underline-offset-4"
                      >
                        {channel.value}
                      </a>
                    ) : (
                      <p className="text-foreground mt-1 font-mono text-sm font-semibold">
                        {channel.value}
                      </p>
                    )}
                    <p className="mt-1 text-xs text-[#5c544d]">
                      {channel.hint}
                    </p>
                  </div>
                );
              })}
            </div>

            <p className="border-border-color border-t border-dashed pt-3 font-mono text-[11px] text-[#5c544d]">
              {dict.responseSla}
            </p>
          </div>
        </aside>
      </div>
    </ContactSection>
  );
}
