import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Hero from "@/components/layout/Hero";

import {
  Building2,
  Zap,
  Layers3,
  UsersRound,
  ChartNoAxesColumnIncreasing,
  ClipboardCheck,
  GraduationCap,
  Wrench,
  Smile,
  MessagesSquare,
} from "lucide-react";

const highlights = [
  {
    title: "Manage",
    description: "Manage multiple centres from one platform",
    icon: Building2,
    color: "text-[#3B83FD]",
    bg: "bg-[#EAF2FF]",
  },
  {
    title: "Monitor",
    description: "Monitor energy usage and environment",
    icon: Zap,
    color: "text-emerald-500",
    bg: "bg-emerald-50",
  },
  {
    title: "Track",
    description: "Track inventory, assets and stock levels",
    icon: Layers3,
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
  {
    title: "Insights",
    description: "Get actionable insights for smarter decisions",
    icon: ChartNoAxesColumnIncreasing,
    color: "text-[#3B83FD]",
    bg: "bg-[#EAF2FF]",
  },
  {
    title: "Gain",
    description: "Gain real-time visibility into performance",
    icon: ChartNoAxesColumnIncreasing,
    color: "text-[#3B83FD]",
    bg: "bg-[#EAF2FF]",
  },
  {
    title: "Feedback",
    description: "Collect feedback and improve client satisfaction",
    icon: MessagesSquare,
    color: "text-[#3B83FD]",
    bg: "bg-[#EAF2FF]",
  },
];

const features = [
  {
    title: "Daily Operations",
    description: "Checklists, tasks and team coordination",
    icon: ClipboardCheck,
  },
  {
    title: "Inventory & Stock",
    description: "Track items, stock levels and purchases",
    icon: GraduationCap,
  },
  {
    title: "Asset & Maintenance",
    description: "Manage assets, schedules and service history",
    icon: Wrench,
  },
  {
    title: "Energy & Environment",
    description: "Monitor energy, AC, temperature and network",
    icon: Zap,
  },
  {
    title: "Client Experience",
    description: "Collect feedback and measure satisfaction",
    icon: Smile,
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#F5F8FD] font-sans text-slate-900">
      <Navbar />

      <Hero />

      {/* HIGHLIGHTS SECTION */}
      <section className="w-full px-5 sm:px-8">
        <div
          className="
            mx-auto grid max-w-9xl
            grid-cols-3 gap-2
            rounded-2xl border border-[#E5EDFA]
            bg-white p-3
            shadow-[0_8px_25px_rgba(59,131,253,0.06)]
            sm:gap-3 sm:p-4
            lg:grid-cols-6 lg:gap-0 lg:p-5
          "
        >
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`
                  flex flex-col items-center  justify-center
                  gap-1.5 rounded-xl
                  border border-[#E5EDFA]
                  bg-white px-2 py-3
                  text-center
                  shadow-[0_3px_10px_rgba(59,131,253,0.08)]
                  transition-all duration-200 
                  hover:-translate-y-0.5 hover:shadow-md

                  lg:flex-row lg:gap-2
                  lg:rounded-none lg:border-0
                  lg:px-3 lg:py-3
                  lg:text-left lg:shadow-none
                  lg:hover:translate-y-0
                  lg:hover:shadow-none

                  ${index !== 0 ? "lg:border-l lg:border-[#EDF1F8]" : ""}
                `}
              >
                {/* Icon */}
                <div
                  className={`
                    flex h-10 w-10 shrink-0
                    items-center justify-center
                    rounded-xl
                    sm:h-11 sm:w-11
                    lg:h-12 lg:w-12
                    ${item.bg}
                  `}
                >
                  <Icon
                    size={24}
                    strokeWidth={1.8}
                    className={`${item.color} lg:size-7`}
                  />
                </div>

                {/* Title and Description */}
                <div className="min-w-0">
                  <h3
                    className="
                      text-xs font-bold
                      tracking-tight text-[#101A38]
                      sm:text-base
                      lg:text-lg
                    "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                      hidden mt-0.5
                      text-xs font-medium
                      leading-4 text-[#64748B]
                      lg:block
                    "
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* KEY FEATURES SECTION */}
      <section className="w-full bg-[#F7F9FF] px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-9xl">
          {/* SECTION HEADING */}
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#5474B8]">
              Key Features
            </p>

            <h2 className="text-[26px] font-bold leading-tight tracking-[-0.025em] text-[#101936] sm:text-[32px] lg:text-[36px]">
              Everything You Need to Run
              <br className="hidden sm:block" />
              Your{" "}
              <span className="text-[#2563EB]">
                Workspace with Clarity & Control
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-[#64748B] sm:text-base">
              A unified platform to streamline daily operations, manage assets
              and maintenance, monitor energy, and enhance client experience —
              all from one place.
            </p>
          </div>

          {/* FEATURE CARDS */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="
                    group flex min-h-41.25
                    flex-col items-center justify-center
                    rounded-2xl border border-[#E4EBFA]
                    bg-white px-4 py-6 text-center
                    shadow-[0_3px_12px_rgba(30,64,175,0.04)]
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:border-blue-200
                    hover:shadow-[0_12px_28px_rgba(30,64,175,0.09)]
                  "
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 transition-colors duration-300 group-hover:bg-blue-100">
                    <Icon
                      size={24}
                      strokeWidth={2}
                      className="text-[#2563EB] transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  <h3 className="text-sm font-bold tracking-tight text-[#101936] sm:text-base">
                    {feature.title}
                  </h3>

                  <p className="mt-2 max-w-[190px] text-xs leading-5 text-[#64748B] sm:text-sm">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
