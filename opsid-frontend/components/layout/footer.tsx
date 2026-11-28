
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CirclePlay,
  Layers,
  Grid2X2,
  BookOpen,
  Building2,
  MapPin,
  Phone,
  Mail,
  Globe,
} from "lucide-react";

const footerLinks = [
  {
    title: "Product",
    icon: Layers,
    links: [
      "Features",
      "Daily Operations",
      "Inventory Management",
      "Asset Management",
      "Energy Analytics",
      "Client Experience",
    ],
  },
  {
    title: "Solutions",
    icon: Grid2X2,
    links: [
      "Coworking Spaces",
      "Managed Offices",
      "Facility Management",
      "Workspace Monitoring",
      "Multi-Centre Operations",
      "Enterprise Solutions",
    ],
  },
  {
    title: "Resources",
    icon: BookOpen,
    links: [
      "Documentation",
      "Help Centre",
      "FAQs",
      "Blogs & Insights",
      "Release Notes",
      "Request a Demo",
    ],
  },
  {
    title: "Company",
    icon: Building2,
    links: [
      "About Us",
      "Contact Us",
      "Careers",
      "Privacy Policy",
      "Terms & Conditions",
      "Security",
    ],
  },
];

export default function Footer() {
  return (
    <>
      {/* CTA SECTION */}
      <section className="bg-white px-4 pb-12 pt-12 sm:px-6">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-r from-[#EAF2FF] to-[#F4F8FF] lg:grid-cols-2">

          {/* CTA Image */}
          <div className="relative min-h-[240px] overflow-hidden lg:min-h-[245px]">
            <Image
              src="/images/spacenest-office.jpg"
              alt="SpaceNest modern coworking office"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#EAF2FF]/30" />
          </div>

          {/* CTA Content */}
          <div className="relative flex flex-col justify-center px-6 py-9 sm:px-10 lg:px-8">
            <div className="absolute bottom-7 right-7 grid grid-cols-4 gap-3 opacity-60">
              {Array.from({ length: 16 }).map((_, i) => (
                <span
                  key={i}
                  className="h-1 w-1 rounded-full bg-blue-500"
                />
              ))}
            </div>

            <h2 className="relative z-10 text-2xl font-extrabold leading-tight tracking-tight text-[#0B1940] sm:text-3xl">
              Ready to Simplify Your Workspace Operations?
            </h2>

            <p className="relative z-10 mt-3 max-w-xl text-base leading-relaxed text-[#172C58] sm:text-lg">
              Get a personalized demo and see how SpaceNest OpsIQ can
              transform your facility management.
            </p>

            <div className="relative z-10 mt-6 flex flex-wrap gap-3">
              <Link
                href="/request-demo"
                className="inline-flex items-center gap-3 rounded-xl bg-[#1055EE] px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-blue-700 sm:text-base"
              >
                <CalendarDays size={22} />
                Request a Demo
                <ArrowRight size={20} />
              </Link>

              <Link
                href="/overview"
                className="inline-flex items-center gap-3 rounded-xl border-[1.5px] border-[#1055EE] bg-white/60 px-5 py-3.5 text-sm font-bold text-[#0B1940] transition hover:bg-blue-50 sm:text-base"
              >
                <CirclePlay size={25} />
                Watch Overview
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
     

<footer className="relative overflow-hidden bg-[#F8FAFC] text-[#0F172A]">

  {/* Top Accent Line */}
  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#2563EB] via-[#60A5FA] to-[#0B1F44]" />

  <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8">

    {/* MAIN FOOTER */}
    <div className="grid gap-10 border-b border-[#E2E8F0] pb-9 lg:grid-cols-[1.35fr_3.2fr] lg:gap-12">

      {/* BRAND INFORMATION */}
      <div className="border-b border-[#E2E8F0] pb-8 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">

        <Link href="/" className="mb-5 flex items-center gap-3">

          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#DBEAFE]">
            <div className="text-4xl font-black text-[#2563EB]">
              ◈
            </div>
          </div>

          <span className="text-2xl font-extrabold leading-tight tracking-tight text-[#0F172A]">
            SpaceNest
            <br />
            OpsIQ
          </span>

        </Link>

        <p className="mb-4 text-sm font-bold text-[#2563EB] sm:text-base">
          Workspace Operations Platform
        </p>

        <p className="max-w-sm text-sm leading-7 text-[#475569]">
          A unified platform to manage workspace operations,
          inventory, maintenance, energy monitoring and client
          experience across your locations.
        </p>

      </div>

      {/* FOOTER NAVIGATION */}
      <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">

        {footerLinks.map((section) => {
          const Icon = section.icon;

          return (
            <div key={section.title}>

              <h3 className="mb-5 flex items-center gap-2.5 text-sm font-bold tracking-tight text-[#0F172A] sm:text-base">
                <Icon
                  size={20}
                  strokeWidth={2}
                  className="text-[#2563EB]"
                />
                {section.title}
              </h3>

              <ul className="space-y-3">

                {section.links.map((link) => (
                  <li key={link}>

                    <Link
                      href="#"
                      className="inline-flex items-center text-[13px] font-medium text-[#475569] transition-all duration-200 hover:translate-x-1 hover:text-[#2563EB] sm:text-sm"
                    >
                      {link}

                      {link === "Careers" && (
                        <span className="ml-2 rounded-full bg-[#DBEAFE] px-2 py-0.5 text-[10px] font-bold text-[#2563EB]">
                          Hiring
                        </span>
                      )}

                    </Link>

                  </li>
                ))}

              </ul>

            </div>
          );
        })}

      </div>

    </div>

    {/* CONTACT INFORMATION */}
    <div className="grid gap-7 border-b border-[#E2E8F0] py-8 sm:grid-cols-2 lg:grid-cols-4">

      {/* OFFICE ADDRESS */}
      <div className="flex gap-3.5 lg:border-r lg:border-[#E2E8F0]">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DBEAFE]">
          <MapPin size={21} className="text-[#2563EB]" />
        </div>

        <div>
          <h4 className="text-sm font-bold text-[#0F172A]">
            Our Office
          </h4>

          <p className="mt-1.5 text-xs leading-6 text-[#475569] sm:text-sm">
            SpaceNest Offices LLP
            <br />
            Okhla NSIC, New Delhi – 110020, India
          </p>
        </div>

      </div>

      {/* PHONE */}
      <div className="flex gap-3.5 lg:border-r lg:border-[#E2E8F0] lg:pl-5">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DBEAFE]">
          <Phone size={21} className="text-[#2563EB]" />
        </div>

        <div>
          <h4 className="text-sm font-bold text-[#0F172A]">
            Call Us
          </h4>

          <a
            href="tel:+911146527800"
            className="mt-1.5 block text-xs font-medium text-[#475569] transition hover:text-[#2563EB] sm:text-sm"
          >
            +91 11 4652 7800
          </a>
        </div>

      </div>

      {/* EMAIL */}
      <div className="flex gap-3.5 lg:border-r lg:border-[#E2E8F0] lg:pl-5">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DBEAFE]">
          <Mail size={21} className="text-[#2563EB]" />
        </div>

        <div>
          <h4 className="text-sm font-bold text-[#0F172A]">
            Email Us
          </h4>

          <a
            href="mailto:opsiq@spacenest.com"
            className="mt-1.5 block break-all text-xs font-medium text-[#475569] transition hover:text-[#2563EB] sm:text-sm"
          >
            opsiq@spacenest.com
          </a>
        </div>

      </div>

      {/* WEBSITE */}
      <div className="flex gap-3.5 lg:pl-5">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DBEAFE]">
          <Globe size={21} className="text-[#2563EB]" />
        </div>

        <div>
          <h4 className="text-sm font-bold text-[#0F172A]">
            Visit
          </h4>

          <a
            href="https://www.spacenest.com/opsiq"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1.5 block break-all text-xs font-medium text-[#475569] transition hover:text-[#2563EB] sm:text-sm"
          >
            www.spacenest.com/opsiq
          </a>
        </div>

      </div>

    </div>

    {/* COPYRIGHT SECTION */}
    <div className="mt-7 flex flex-col items-center justify-between gap-5 rounded-xl bg-[#0B1F44] px-5 py-5 text-center md:flex-row md:text-left">

      <p className="text-xs font-medium text-slate-300 sm:text-sm">
        © 2026 SpaceNest OpsIQ. All rights reserved.
      </p>

      <div className="flex flex-wrap justify-center gap-4 sm:gap-6">

        <Link
          href="/privacy-policy"
          className="text-xs font-medium text-slate-300 transition hover:text-white sm:text-sm"
        >
          Privacy Policy
        </Link>

        <span className="hidden text-white/30 sm:block">|</span>

        <Link
          href="/terms"
          className="text-xs font-medium text-slate-300 transition hover:text-white sm:text-sm"
        >
          Terms & Conditions
        </Link>

        <span className="hidden text-white/30 sm:block">|</span>

        <Link
          href="/cookies"
          className="text-xs font-medium text-slate-300 transition hover:text-white sm:text-sm"
        >
          Cookies
        </Link>

      </div>

    </div>

  </div>
</footer>


    </>
  );
}
