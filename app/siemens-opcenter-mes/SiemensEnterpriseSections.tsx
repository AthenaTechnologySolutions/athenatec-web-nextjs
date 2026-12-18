import Image from "next/image";
import {
  BarChart3,
  Check,
  ChevronsRight,
  ClipboardList,
  Database,
  Handshake,
  Headset,
  Layers,
  Network,
  Settings,
  ShieldCheck,
  Target,
  Wrench,
} from "lucide-react";

const integrationItems = [
  {
    title: "ERP Integration",
    desc: "Integrate production orders, material, inventory and manufacturing data.",
    icon: Database,
  },
  {
    title: "PLM Integration",
    desc: "Connect product engineering and manufacturing execution.",
    icon: Settings,
  },
  {
    title: "Equipment Integration",
    desc: "Establish connectivity to shop-floor equipment using SECS/GEM, OPC UA, TCP/IP and serial.",
    icon: Wrench,
  },
  {
    title: "Quality Systems Integration",
    desc: "Enable exchange of inspection results, process data and quality information.",
    icon: ShieldCheck,
  },
  {
    title: "Factory Applications Integration",
    desc: "Integrate ancillary manufacturing systems for coordinated operations and information flow.",
    icon: Layers,
  },
];

const integrationTechnologies = [
  "Opcenter Connect MOM",
  "File Integration",
  "Database Connectivity",
  "Web API",
  "OPC UA",
  "SECS/GEM",
  "TCP/IP",
  "Serial Communication",
];

const lifecyclePillars = [
  {
    title: "Consulting &\nSolution Design",
    icon: ClipboardList,
    points: [
      "Requirements assessment",
      "Manufacturing process analysis",
      "Solution design",
      "Process reengineering",
    ],
  },
  {
    title: "Implementation\n& Engineering",
    icon: Settings,
    points: [
      "Opcenter configuration",
      "Custom development",
      "Workflow implementation",
      "Project management",
    ],
  },
  {
    title: "Integration &\nValidation",
    icon: Network,
    points: [
      "ERP/PLM integration",
      "Equipment integration",
      "Systems integration testing",
      "Automated testing",
    ],
  },
  {
    title: "Support & Continuous\nImprovement",
    icon: Headset,
    points: [
      "User training",
      "Deployment hypercare",
      "Application support",
      "Troubleshooting and enhancements",
    ],
  },
];

const lifecycleSteps = [
  { label: "Assess & Design", icon: Target },
  { label: "Build & Implement", icon: Layers },
  { label: "Integrate & Validate", icon: Handshake },
  { label: "Support & Optimise", icon: BarChart3 },
];

/**
 * Factory Systems Integration & Opcenter Implementation Lifecycle sections
 * for the Siemens Opcenter MES page.
 */
export default function SiemensEnterpriseSections() {
  return (
    <>
      {/* ── 1. FACTORY SYSTEMS INTEGRATION ────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#f4f9fe_0%,#e6f2fc_55%,#f2f8fe_100%)] py-14 sm:py-16 lg:py-20">
        {/* Subtle ambient cyan radial glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#17ace4]/12 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-[1.02fr_1.35fr_1.08fr] lg:gap-6">
            {/* Left Copy */}
            <div>
              <div className="mb-3 flex items-center gap-2.5">
                <span className="h-[2.5px] w-6 rounded-full bg-[#eab308]" />
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#1c4584]">
                  Factory Systems Integration
                </span>
              </div>

              <h2 className="text-2xl font-extrabold leading-[1.15] tracking-tight text-[#0c234b] sm:text-3xl lg:text-[2rem]">
                Connecting the Factory.
                <br />
                Integrating the Enterprise.
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#334155] sm:text-[15px]">
                Manufacturing execution does not operate in isolation. It depends on
                the seamless exchange of information between enterprise applications,
                production equipment, automation platforms and quality systems.
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-[15px]">
                Athena integrates Siemens Opcenter with the systems and assets that
                drive manufacturing operations.
              </p>
            </div>

            {/* Center Hub-and-Spoke Diagram Image */}
            <div className="relative mx-auto flex w-full max-w-[500px] items-center justify-center">
              <Image
                src="/assets/images/siemens-opcenter-hub.png"
                alt="Siemens Opcenter MES Factory Systems Integration"
                width={1000}
                height={700}
                sizes="(max-width: 1024px) 100vw, 500px"
                className="h-auto w-full object-contain drop-shadow-[0_14px_32px_rgba(12,35,75,0.12)]"
              />
            </div>

            {/* Right Integration List Card */}
            <div className="rounded-2xl border border-[#17ace4]/25 bg-white/95 p-5 shadow-[0_14px_40px_rgba(15,38,84,0.08)] backdrop-blur-sm">
              <div className="divide-y divide-slate-100">
                {integrationItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3.5 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf5fc] text-[#1c4584]">
                        <Icon size={18} strokeWidth={1.9} />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-[#0c234b]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Integration Technologies Strip */}
          <div className="mt-8 flex flex-col gap-4 rounded-xl border border-sky-200/70 bg-white/85 px-5 py-4 shadow-sm backdrop-blur-sm lg:flex-row lg:items-center lg:gap-8">
            <div className="shrink-0 border-b border-slate-200 pb-2 text-sm font-extrabold leading-tight text-[#0c234b] lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
              Integration
              <br className="hidden lg:inline" /> Technologies
            </div>

            <div className="grid flex-1 grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4">
              {integrationTechnologies.map((tech) => (
                <div
                  key={tech}
                  className="flex items-center gap-2 text-xs font-semibold text-[#1e293b] sm:text-[13px]"
                >
                  <Check size={14} strokeWidth={3} className="shrink-0 text-[#eab308]" />
                  <span>{tech}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. OPCENTER IMPLEMENTATION & LIFECYCLE SERVICES ───────────────── */}
      <section className="relative overflow-hidden border-t border-sky-100 bg-[linear-gradient(125deg,#f8fbff_0%,#e8f3fc_45%,#d7ebfb_75%,#eef6fd_100%)] py-14 sm:py-16 lg:py-20">
        {/* Background blue tech glow on right/bottom-left to match reference */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(14,116,214,0.34)_0%,rgba(23,172,228,0.16)_45%,transparent_75%)] blur-2xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -left-24 h-[320px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(23,172,228,0.28)_0%,rgba(28,69,132,0.12)_50%,transparent_75%)] blur-2xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-[0.82fr_2.18fr] lg:gap-7">
            {/* Left Intro */}
            <div className="lg:pt-2">
              <div className="mb-3 flex items-center gap-2.5">
                <span className="h-[2.5px] w-6 rounded-full bg-[#eab308]" />
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#1c4584]">
                  Opcenter Implementation &amp; Lifecycle Services
                </span>
              </div>

              <h2 className="text-2xl font-extrabold leading-[1.15] tracking-tight text-[#0c234b] sm:text-3xl lg:text-[2rem]">
                From Strategy to
                <br />
                Successful Execution.
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#334155] sm:text-[15px]">
                Athena provides end-to-end Siemens Opcenter services, supporting
                manufacturers from initial assessment and solution design to
                implementation, integration, validation and ongoing application
                support.
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-[15px]">
                Our approach combines manufacturing domain knowledge, Opcenter
                engineering expertise and structured delivery practices to build
                solutions aligned with each customer&apos;s operational requirements.
              </p>
            </div>

            {/* Right 4-Step Interlocking Chevron Cards + Lifecycle Approach Bar */}
            <div className="space-y-5">
              <div className="soc-chevron-grid">
                {lifecyclePillars.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  const isFirst = idx === 0;
                  const isLast = idx === lifecyclePillars.length - 1;

                  return (
                    <div
                      key={pillar.title}
                      className={`group soc-chevron-wrap ${
                        isFirst ? "soc-chevron-wrap--first" : "soc-chevron-wrap--next"
                      }`}
                    >
                      {/* Cyan/Blue Chevron Accent Edge peeking between steps */}
                      {!isLast && <div aria-hidden className="soc-chevron-accent" />}

                      {/* Main White Frosted Chevron Card */}
                      <div className="soc-chevron-card">
                        <div className="mb-3.5 text-[#1c4584] transition-colors group-hover:text-[#0284c7]">
                          <Icon size={34} strokeWidth={1.65} />
                        </div>

                        <h3 className="whitespace-pre-line text-[15px] font-bold leading-snug text-[#0c234b]">
                          {pillar.title}
                        </h3>

                        <ul className="mt-3.5 space-y-2">
                          {pillar.points.map((pt) => (
                            <li
                              key={pt}
                              className="flex items-start gap-2 text-xs leading-snug text-[#334155]"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#0284c7]" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Lifecycle Approach Bar */}
              <div className="flex flex-col overflow-hidden rounded-xl border border-sky-200/75 bg-white/95 shadow-[0_10px_28px_rgba(12,35,75,0.07)] lg:flex-row lg:items-stretch">
                <div
                  style={{
                    clipPath:
                      "polygon(0 0, 100% 0, calc(100% - 14px) 100%, 0 100%)",
                  }}
                  className="bg-[linear-gradient(135deg,#1c4584_0%,#0c234b_100%)] px-4 py-3 pr-7 text-xs font-bold leading-tight text-white lg:flex lg:shrink-0 lg:items-center xl:px-5 xl:pr-8 xl:text-[13px]"
                >
                  <span>
                    Our
                    <br className="hidden lg:inline" /> Lifecycle Approach
                  </span>
                </div>

                <div className="flex flex-1 flex-wrap items-center justify-between gap-2 px-3.5 py-3 lg:flex-nowrap xl:gap-3 xl:px-5">
                  {lifecycleSteps.map((step, idx) => {
                    const StepIcon = step.icon;
                    return (
                      <div key={step.label} className="flex items-center gap-2 xl:gap-2.5">
                        <div className="flex items-center gap-2 whitespace-nowrap">
                          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#1c4584] xl:h-8 xl:w-8">
                            <StepIcon size={18} strokeWidth={1.75} />
                          </div>
                          <div>
                            <span className="block text-[11.5px] font-bold text-[#0c234b] xl:text-[12.5px]">
                              {step.label}
                            </span>
                            <span className="mt-0.5 block h-[2.5px] w-5 rounded-full bg-[#eab308]" />
                          </div>
                        </div>
                        {idx < lifecycleSteps.length - 1 && (
                          <ChevronsRight
                            size={15}
                            className="hidden shrink-0 text-[#17ace4] sm:block"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

