import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import type { Locale } from "@/lib/i18n";
import type { ProjectItem } from "../types";

const PROJECTS_BY_LOCALE: Record<Locale, ProjectItem[]> = {
  en: [
    {
      slug: "paradise-pool-villas",
      category: "hospitality",
      tag: "HOSPITALITY / DIRECT BOOKING",
      title: "Paradise Pool Villas",
      clientLocation: "Chiang Mai, Thailand",
      year: "2026",
      metricBadge: "Next.js 16 · Cache Components · Custom Admin",
      url: "https://paradisepoolvillas.com",
      summary:
        "Replaced a slow legacy PHP villa catalog with a static-first Next.js 16 + Neon PostgreSQL platform and custom /admin portal engineered for direct bookings.",
      challenge:
        "The legacy PHP property site suffered from slow mobile page loads, brittle image management, and heavy reliance on manual inquiries while guests compared villas against fast OTA listings.",
      architecture:
        "Migrated the storefront to Next.js 16 with cacheComponents and cacheLife(\"max\"), backed by Drizzle ORM, Neon PostgreSQL, Vercel Blob media storage, and permanent 301 redirects preserving all legacy PHP SEO URLs.",
      decisions: [
        "Built a custom /admin CMS for villa pricing, capacities, galleries, and drag-and-drop ordering rather than paying recurring third-party SaaS fees.",
        "Used on-demand updateTag() + revalidatePath() mutations on every admin save so public pages remain cached on edge CDNs without DB reads.",
        "Structured dedicated capacity brackets (/villas/6-10, /villas/11-20, /villas/20-plus), JSON-LD schemas, and llms.txt for search and AI discovery.",
      ],
      outcomes: [
        "Sub-second mobile navigation and preserved SEO equity across legacy URLs via clean 301 mapping.",
        "Zero-friction direct LINE and inquiry handoffs reducing dependence on high-commission OTAs.",
        "Full owner self-service over villa galleries, seasonal notes, FAQs, and featured order.",
      ],
      stack: ["Next.js 16", "TypeScript", "Drizzle ORM", "Neon Postgres", "Vercel Blob", "Tailwind CSS v4"],
    },
    {
      slug: "legal-document-saas",
      category: "saas",
      tag: "MULTI-TENANT SAAS / AUTOMATION",
      title: "Legal Document Automation SaaS",
      clientLocation: "Melbourne, Australia",
      year: "2025",
      metricBadge: "0-to-1 MVP · 3 Months · Stripe + GCP Workers",
      summary:
        "Designed, built, and shipped a multi-tenant legal document SaaS MVP from scratch as sole engineer—featuring Stripe subscriptions, organization RBAC, and Dockerized PDF generation.",
      challenge:
        "Legal teams needed customers to draft complex multi-template legal agreements online, pay by subscription tier, collaborate inside organizations, and receive merged print-ready PDFs without blocking the web UI.",
      architecture:
        "Built a Next.js + Payload CMS + Neon PostgreSQL core paired with a containerized Express.js microservice running docxtemplater and headless LibreOffice inside Docker on Google Cloud.",
      decisions: [
        "Decoupled heavy template merging and PDF conversion into an asynchronous 60-second worker queue communicating with the GCP Docker container.",
        "Implemented multi-tenant organization accounts with role-based access control, Resend invite flows, and tiered Stripe paywalls.",
        "Stored generated user artifacts securely in Vercel Blob linked directly to organization ownership records.",
      ],
      outcomes: [
        "Took product from zero to production launch in 3 months as sole full-stack engineer.",
        "Automated multi-document assembly that previously required manual paralegal formatting.",
        "Eliminated UI timeouts during heavy PDF generation through background worker queues.",
      ],
      stack: ["Next.js", "PostgreSQL", "Stripe API", "Docker", "Google Cloud", "LibreOffice", "Resend"],
    },
    {
      slug: "headless-commerce",
      category: "commerce",
      tag: "HEADLESS COMMERCE / BUNDLES",
      title: "Headless Commerce Platforms",
      clientLocation: "Australia & Remote",
      year: "2025",
      metricBadge: "3 Storefronts · Shopify + MedusaJS",
      summary:
        "Engineered custom Next.js App Router storefronts backed by Shopify Storefront API and standalone MedusaJS + Stripe backends for digital and physical product brands.",
      challenge:
        "Standard e-commerce themes restricted custom multi-pack discount rules, slowed down mobile product pages, and lacked automated digital fulfillment after Stripe checkout.",
      architecture:
        "Delivered two custom Next.js SSR/Server-Action storefronts on the Shopify Storefront API and a standalone MedusaJS + PostgreSQL backend deployed on Railway with Stripe webhooks.",
      decisions: [
        "Used Next.js App Router Server Actions and React Suspense boundaries so product shells render immediately while dynamic cart state hydrates cleanly.",
        "Built custom promotional bundle logic and dynamic pack discount rules outside rigid template theme limits.",
        "Implemented automated post-checkout webhook fulfillment emailing digital assets immediately on payment confirmation.",
      ],
      outcomes: [
        "Faster mobile product discovery and higher conversion clarity on custom bundle offers.",
        "Zero manual file fulfillment for digital products after Stripe payment webhooks.",
        "Clean SEO metadata pulled directly from commerce collections without theme bloat.",
      ],
      stack: ["Next.js", "TypeScript", "Shopify Storefront API", "MedusaJS", "Stripe", "PostgreSQL"],
    },
    {
      slug: "forthweb",
      category: "tools",
      tag: "BROWSER SYSTEMS / WEBCODECS",
      title: "Forthweb Local Media Studio",
      clientLocation: "Global Web Tool",
      year: "2026",
      metricBadge: "100% Client-Side · WebCodecs + Canvas",
      url: "https://jotadebeese.com/projects/forthweb",
      summary:
        "Built hardware-accelerated image and video compression tools running 100% inside the browser via WebCodecs, Canvas, and Web Audio API—delivering zero server upload latency.",
      challenge:
        "Traditional online compressors force users to upload hundreds of megabytes of private footage to slow cloud servers with strict file caps and recurring compute costs.",
      architecture:
        "Engineered a sequential FIFO WebCodecs processing pipeline in React + TypeScript with Web Audio waveform trimming, split-slider visual inspection, and JSZip batch exports.",
      decisions: [
        "Executed video transcoding (MP4/WebM) and EXIF-safe image compression locally in the browser—dropping server compute and egress costs to $0.",
        "Added adaptive 3-tier device guardrails, CRF/Bitrate/Fit-to-Size ceiling protection, and iOS WebKit WebP-to-JPEG auto-fallback.",
        "Designed a desktop-grade workbench UI with synchronized before/after comparison and zero external backend dependency.",
      ],
      outcomes: [
        "Zero server bandwidth or cloud transcoding bill regardless of traffic volume.",
        "Instant privacy-first processing with frame-accurate audio stripping and clip trimming.",
        "Demonstrates Pagina's deep systems engineering capability across browser APIs and UI craft.",
      ],
      stack: ["TypeScript", "React", "WebCodecs API", "Web Audio API", "Canvas", "Tailwind CSS"],
    },
  ],
  th: [
    {
      slug: "paradise-pool-villas",
      category: "hospitality",
      tag: "ธุรกิจที่พัก / ระบบจองตรง",
      title: "Paradise Pool Villas",
      clientLocation: "เชียงใหม่, ประเทศไทย",
      year: "2026",
      metricBadge: "Next.js 16 · Cache Components · ระบบแอดมิน",
      url: "https://paradisepoolvillas.com",
      summary:
        "อัปเกรดเว็บไซต์พูลวิลล่าจาก PHP เดิมสู่แพลตฟอร์ม Next.js 16 + Neon PostgreSQL พร้อมระบบจัดการหลังบ้าน /admin ที่โหลดไวและออกแบบเพื่อลดการพึ่งพา OTA",
      challenge:
        "เว็บไซต์เดิมโหลดช้าบนมือถือ จัดการรูปภาพและลำดับวิลล่ายาก และเสียเปรียบแพลตฟอร์มตัวกลางอย่าง Agoda/Booking ที่มีประสบการณ์ใช้งานที่เร็วกว่า",
      architecture:
        "ย้ายระบบสู่ Next.js 16 ที่เปิดใช้ cacheComponents และ cacheLife(\"max\") เชื่อมต่อ Drizzle ORM, Neon PostgreSQL และ Vercel Blob พร้อมตั้งค่า 301 Redirect รักษาอันดับ SEO เดิมทั้งหมด",
      decisions: [
        "สร้างระบบหลังบ้าน /admin เฉพาะทางสำหรับจัดการราคา จำนวนผู้เข้าพัก รูปภาพ และเรียงลำดับวิลล่าเอง โดยไม่ต้องเสียค่าบริการ CMS รายเดือน",
        "ใช้ updateTag() และ revalidatePath() ทุกครั้งที่แอดมินบันทึกข้อมูล ทำให้หน้าเว็บสาธารณะแคชบน CDN ตลอดเวลาโดยไม่ยิงฐานข้อมูลซ้ำ",
        "วางโครงสร้างหมวดหมู่ตามจำนวนผู้เข้าพัก (/villas/6-10, /villas/11-20, /villas/20-plus) พร้อม JSON-LD และ llms.txt สำหรับ Google และ AI Search",
      ],
      outcomes: [
        "หน้าเว็บโหลดไวบนมือถือ 4G/5G และรักษาทราฟฟิก SEO จาก URL เดิมได้ครบถ้วน",
        "ลูกค้าติดต่อจองตรงผ่าน LINE และแบบฟอร์มได้สะดวกขึ้น ลดค่าคอมมิชชันตัวกลาง",
        "เจ้าของธุรกิจจัดการแกลเลอรี ข้อมูลวิลล่า และหน้าแรกได้ด้วยตัวเองทันที",
      ],
      stack: ["Next.js 16", "TypeScript", "Drizzle ORM", "Neon Postgres", "Vercel Blob", "Tailwind CSS v4"],
    },
    {
      slug: "legal-document-saas",
      category: "saas",
      tag: "MULTI-TENANT SAAS / ระบบอัตโนมัติ",
      title: "แพลตฟอร์มสร้างเอกสารกฎหมายอัตโนมัติ (SaaS)",
      clientLocation: "เมลเบิร์น, ออสเตรเลีย",
      year: "2025",
      metricBadge: "0-to-1 MVP · 3 เดือน · Stripe + GCP Workers",
      summary:
        "ออกแบบและพัฒนาแพลตฟอร์ม SaaS สำหรับธุรกิจกฎหมายแบบ Multi-tenant ตั้งแต่เริ่มต้นจนเปิดตัวใน 3 เดือน พร้อมระบบสมาชิกองค์กร Stripe และ Microservice สร้างไฟล์ PDF",
      challenge:
        "ลูกค้าองค์กรต้องการระบบกรอกฟอร์มสร้างสัญญาทางกฎหมายหลายฉบับพร้อมกัน มีระบบแบ่งสิทธิ์ทีมงาน การชำระเงินรายเดือน และรวมไฟล์ PDF โดยไม่ทำให้หน้าเว็บค้าง",
      architecture:
        "พัฒนาแกนหลักด้วย Next.js + Payload CMS + Neon PostgreSQL เชื่อมต่อ Express.js Microservice บน Google Cloud Docker ที่ใช้ docxtemplater และ LibreOffice สำหรับเรนเดอร์และรวม PDF",
      decisions: [
        "แยกงานประมวลผลเอกสารหนักไปทำงานเบื้องหลังผ่านคิวงานอัตโนมัติทุก 60 วินาที เพื่อไม่ให้บล็อกการตอบสนองของหน้าเว็บ",
        "วางระบบ Organization RBAC ให้ผู้ดูแลเชิญสมาชิกทีมผ่าน Resend และควบคุมการเข้าถึงฟีเจอร์ตามแพ็กเกจ Stripe",
        "จัดเก็บเอกสารที่สร้างเสร็จอย่างปลอดภัยบน Vercel Blob ผูกสิทธิ์ตรงกับเจ้าของเอกสารและองค์กร",
      ],
      outcomes: [
        "เปิดตัวระบบโปรดักชันจากศูนย์ภายใน 3 เดือนในฐานะวิศวกรหลักเพียงคนเดียว",
        "ลดเวลาการจัดทำเอกสารสัญญาที่เดิมต้องจัดรูปแบบด้วยมือซ้ำๆ",
        "รองรับการสร้างเอกสารหลายไฟล์พร้อมกันได้อย่างเสถียรโดยไม่เกิด Timeout",
      ],
      stack: ["Next.js", "PostgreSQL", "Stripe API", "Docker", "Google Cloud", "LibreOffice", "Resend"],
    },
    {
      slug: "headless-commerce",
      category: "commerce",
      tag: "HEADLESS COMMERCE / ระบบจัดชุดสินค้า",
      title: "แพลตฟอร์มอีคอมเมิร์ซ Headless",
      clientLocation: "ออสเตรเลียและต่างประเทศ",
      year: "2025",
      metricBadge: "3 ร้านค้า · Shopify + MedusaJS",
      summary:
        "พัฒนาหน้าร้าน Next.js App Router เชื่อมต่อ Shopify Storefront API และระบบหลังบ้าน MedusaJS + Stripe พร้อมส่งสินค้าดิจิทัลอัตโนมัติหลังชำระเงิน",
      challenge:
        "เทมเพลตร้านค้าทั่วไปไม่สามารถรองรับกฎส่วนลดแบบจัดเซ็ตสินค้าเฉพาะทางได้ ทำให้หน้าสินค้าบนมือถือช้าและต้องส่งไฟล์ดิจิทัลให้ลูกค้าด้วยมือ",
      architecture:
        "พัฒนาหน้าร้านแบบ SSR และ Server Actions ด้วย Next.js 2 โปรเจกต์บน Shopify Storefront API และอีก 1 ระบบหลังบ้านอิสระด้วย MedusaJS + PostgreSQL บน Railway เชื่อม Stripe Webhook",
      decisions: [
        "ใช้ React Suspense และ Server Actions ให้โครงหน้าสินค้าแสดงผลทันทีขณะโหลดสถานะตะกร้าสินค้าแบบเรียลไทม์",
        "เขียนตรรกะการจัดชุดสินค้า (Bundle) และคำนวณส่วนลดอัตโนมัติที่ยืดหยุ่นเกินข้อจำกัดของธีมสำเร็จรูป",
        "เขียนระบบหลังบ้านรับ Webhook จาก Stripe เพื่อส่งลิงก์ดาวน์โหลดสินค้าดิจิทัลให้ลูกค้าทางอีเมลทันทีหลังจ่ายเงิน",
      ],
      outcomes: [
        "หน้าเว็บเร็วขึ้นและปิดการขายโปรโมชันแบบจัดชุดสินค้าได้ชัดเจนยิ่งขึ้น",
        "ตัดงานแอดมินในการส่งไฟล์สินค้าดิจิทัลหลังการขายออกไป 100%",
        "ดึงข้อมูลสินค้าและ SEO Metadata อัตโนมัติโดยไม่ต้องมีสคริปต์ธีมหนักๆ",
      ],
      stack: ["Next.js", "TypeScript", "Shopify Storefront API", "MedusaJS", "Stripe", "PostgreSQL"],
    },
    {
      slug: "forthweb",
      category: "tools",
      tag: "BROWSER SYSTEMS / WEBCODECS",
      title: "Forthweb — สตูดิโอบีบอัดสื่อในเบราว์เซอร์",
      clientLocation: "เว็บทูลระดับสากล",
      year: "2026",
      metricBadge: "ประมวลผลฝั่งผู้ใช้ 100% · WebCodecs + Canvas",
      url: "https://jotadebeese.com/projects/forthweb",
      summary:
        "พัฒนาเครื่องมือบีบอัดรูปภาพและวิดีโอระดับฮาร์ดแวร์ที่ทำงานในเบราว์เซอร์ 100% ด้วย WebCodecs, Canvas และ Web Audio API ไม่ต้องอัปโหลดไฟล์ขึ้นเซิร์ฟเวอร์",
      challenge:
        "เครื่องมือออนไลน์ทั่วไปบังคับให้อัปโหลดไฟล์วิดีโอขนาดใหญ่ขึ้นคลาวด์ ซึ่งช้า เสี่ยงต่อความเป็นส่วนตัว และสร้างภาระค่าเซิร์ฟเวอร์ประมวลผลสูงมาก",
      architecture:
        "ออกแบบระบบคิวประมวลผลแบบลำดับ (Sequential FIFO) ด้วย TypeScript และ WebCodecs รองรับทั้ง MP4/WebM พร้อมแสดงรูปคลื่นเสียง Web Audio สำหรับตัดต่อคลิปและส่งออกไฟล์ ZIP",
      decisions: [
        "ประมวลผลวิดีโอและหมุนภาพ EXIF อัตโนมัติบนเครื่องผู้ใช้โดยตรง ทำให้ต้นทุน Bandwidth และ Compute ฝั่งเซิร์ฟเวอร์เป็น $0",
        "วางระบบปรับระดับประสิทธิภาพ 3 ระดับตามสเปกอุปกรณ์ พร้อมโหมดควบคุมขนาดไฟล์และระบบแปลง WebP เป็น JPEG อัตโนมัติสำหรับ iOS",
        "สร้าง UI เปรียบเทียบก่อน-หลังแบบเรียลไทม์ที่ใช้งานได้ลื่นไหลเหมือนโปรแกรมเดสก์ท็อป",
      ],
      outcomes: [
        "รองรับผู้ใช้งานจำนวนมากได้โดยแทบไม่มีค่าใช้จ่ายเซิร์ฟเวอร์เพิ่ม",
        "ความปลอดภัยและความเป็นส่วนตัวสูง ไฟล์ไม่ถูกส่งออกจากเครื่องผู้ใช้",
        "พิสูจน์ศักยภาพการเขียนระบบซับซ้อนด้วย Web API และงานคราฟต์ UI ของ Pagina",
      ],
      stack: ["TypeScript", "React", "WebCodecs API", "Web Audio API", "Canvas", "Tailwind CSS"],
    },
  ],
};

/**
 * Returns published case studies per locale cached with Next.js 16 "use cache".
 */
export async function getProjects(locale: Locale): Promise<ProjectItem[]> {
  "use cache";
  cacheTag(CACHE_TAGS.PROJECTS, `projects-${locale}`);
  cacheLife("max");

  return PROJECTS_BY_LOCALE[locale];
}

/**
 * Resolves a single case study by slug for a locale, cached via Next.js 16 "use cache".
 */
export async function getProjectBySlug(
  locale: Locale,
  slug: string,
): Promise<ProjectItem | null> {
  "use cache";
  cacheTag(CACHE_TAGS.PROJECTS, CACHE_TAGS.CASE_STUDIES, `case-study-${slug}`);
  cacheLife("max");

  return (
    PROJECTS_BY_LOCALE[locale].find((project) => project.slug === slug) ?? null
  );
}

/**
 * Returns all static case study slugs for generateStaticParams() and sitemap.ts.
 */
export function getAllProjectSlugs(): string[] {
  return PROJECTS_BY_LOCALE.en.map((project) => project.slug);
}
