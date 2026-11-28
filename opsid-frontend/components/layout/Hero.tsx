import Image from "next/image";

const benefits = [
  "Operations",
  "Inventory",
  "Maintenance",
  "Energy & Environment",
  "Client Experience",
];

export default function Hero() {
  return (
    <section className="mx-auto max-w-9xl px-5 pb-8 pt-10 sm:px-8 lg:pb-2 lg:pt-7">
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-4">

        {/* LEFT CONTENT */}
        <div className="w-full max-w-none">

          {/* BADGE */}
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold tracking-wide text-blue-700 sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            Workspace Operations Platform
          </span>

          {/* HEADING */}
          <h1 className="mt-7 text-[34px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101936] sm:text-[42px] lg:text-[48px]">
            Operate, Maintain & Optimize Your{" "}
            <span className="text-[#2563EB]">Workspace</span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-6 max-w-lg text-sm leading-7 text-[#64748B] sm:text-base">
            A unified operations platform for facilities, inventory,
            maintenance, energy monitoring and client experience
            across your workspaces.
          </p>

          {/* ACTION BUTTONS */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button className="rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700">
              Sign In to OpsIQ →
            </button>

            <button className="rounded-xl border border-[#D6E1F2] bg-white px-6 py-3.5 text-sm font-semibold text-[#1E293B] transition-all duration-200 hover:border-blue-300 hover:bg-blue-50">
              Request Demo
            </button>
          </div>

          {/* BENEFITS */}
          <div className="mt-9 flex flex-wrap gap-x-5 gap-y-4">
            {benefits.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-xs font-bold text-emerald-600">
                  ✓
                </span>

                <span className="text-xs font-medium text-[#475569] sm:text-sm">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="relative ml-auto h-[330px] w-full overflow-hidden rounded-[32px] bg-gradient-to-br from-blue-100 via-white to-blue-200 p-[3px] sm:h-[430px] lg:h-[420px]">

          {/* WHITE IMAGE FRAME */}
          <div className="relative h-full w-full overflow-hidden rounded-[30px] bg-white">

            {/* LIGHT BLUE GRID BACKGROUND */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(37,99,235,0.07) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(37,99,235,0.07) 1px, transparent 1px)
                `,
                backgroundSize: "48px 48px",
              }}
            />

            {/* BLUE GLOW */}
            <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-blue-400/20 blur-[100px]" />

            {/* LIGHT BLUE GLOW */}
            <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-sky-300/30 blur-[100px]" />

            {/* BLUE CURVED BORDER */}
            <div className="absolute inset-0 rounded-t-full bg-gradient-to-br from-blue-400 via-blue-600 to-blue-300 p-[4px]">

              {/* WHITE INNER SHAPE */}
              <div className="relative h-full w-full overflow-hidden rounded-t-full bg-white">

                {/* SVG CLIP PATH */}
                <svg className="absolute h-0 w-0" aria-hidden="true">
                  <defs>
                    <clipPath
                      id="workspaceImageClip"
                      clipPathUnits="objectBoundingBox"
                    >
                      <path
                        d="
                          M 0.20 0
                          C 0.12 0.08, 0.10 0.20, 0.12 0.32
                          C 0.14 0.44, 0.04 0.48, 0.02 0.62
                          C 0.00 0.78, 0.06 0.88, 0.17 0.90
                          C 0.30 0.91, 0.34 0.86, 0.46 0.90
                          C 0.60 0.95, 0.75 1.00, 0.88 0.94
                          C 0.96 0.91, 1 0.87, 1 0.80
                          L 1 0
                          Z
                        "
                      />
                    </clipPath>
                  </defs>
                </svg>

                {/* WORKSPACE IMAGE */}
                <div
                  className="absolute inset-0"
                  style={{
                    clipPath: "url(#workspaceImageClip)",
                  }}
                >
                  <Image
                    src="/images/Modern Blue-Gray Office Lounge.png"
                    alt="SpaceNest modern workspace"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className="object-cover object-center"
                  />
                </div>

              </div>
            </div>

            {/* BOTTOM BLUE GLOW */}
            <div className="pointer-events-none absolute -bottom-16 left-1/2 h-32 w-3/4 -translate-x-1/2 rounded-full bg-blue-400/20 blur-[70px]" />

          </div>
        </div>


        

      </div>
    </section>
  );
}
