import Image from "next/image";
import Link from "next/link";
import { profile, socials } from "@/data/portfolio";
import Reveal from "./Reveal";
import SocialLinks from "./SocialLinks";
import {
  ArrowRightIcon,
  DownloadIcon,
  MapPinIcon,
} from "@/lib/icons";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="animate-float -z-10 absolute top-24 -left-32 h-80 w-80 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="animate-float-slow absolute right-0 -bottom-24 -z-10 h-96 w-96 rounded-full bg-fuchsia-500/10 blur-3xl" />
        <div className="animate-float absolute top-1/2 left-1/2 -z-10 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/10 blur-3xl" />
        <div
          className="absolute inset-0 -z-20 opacity-[0.35] dark:opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(100,116,139,0.35) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left: intro */}
        <div>
          <Reveal>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
              <span className="animate-pulse-dot h-2 w-2 rounded-full bg-emerald-500" />
              {profile.available ? "Available for work" : "Currently busy"}
            </p>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              Hi, I&apos;m{" "}
              <span className="bg-linear-to-r from-indigo-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
                {profile.name}
              </span>
              <span className="text-indigo-500">.</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            {/* Professional designation */}
            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xl font-semibold text-slate-700 sm:text-2xl dark:text-slate-200">
              <span className="text-slate-500 dark:text-slate-400">— a</span>
              {profile.designations.map((designation, index) => (
                <span key={designation} className="inline-flex items-center gap-3">
                  <span className="text-indigo-500 dark:text-indigo-400">
                    {designation}
                  </span>
                  {index < profile.designations.length - 1 && (
                    <span className="text-slate-300 dark:text-slate-600">/</span>
                  )}
                </span>
              ))}
            </p>
          </Reveal>

          <Reveal delay={300}>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 dark:text-slate-400">
              {profile.tagline}
            </p>
          </Reveal>

          <Reveal delay={400}>
            <p className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <MapPinIcon className="h-4 w-4 text-indigo-500" />
              {profile.location}
            </p>
          </Reveal>

          {/* Resume + socials */}
          <Reveal delay={500}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {/* Resume: put your file at public/resume.pdf */}
                <a
                  href={profile.resumeUrl}
                  download="Mehadi_Hasan_Resume.pdf"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-linear-to-r from-indigo-500 to-fuchsia-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/40 hover:brightness-110 sm:text-base"
                >
                  <DownloadIcon className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-0.5" />
                  Download Resume
                </a>
                <Link
                  href="/#projects"
                  className="group inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3.5 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-500 hover:text-indigo-500 sm:text-base dark:border-slate-600 dark:text-slate-200 dark:hover:border-indigo-400 dark:hover:text-indigo-400"
                >
                  View My Work
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={600}>
            <div className="mt-8">
              <SocialLinks socials={socials} />
            </div>
          </Reveal>

          <Reveal delay={700}>
            <div className="mt-8 grid max-w-md grid-cols-3 gap-3 text-center">
              {[
                { value: profile.yearsOfExperience, label: "Years Experience" },
                { value: profile.projectsCompleted, label: "Projects Done" },
                { value: profile.happyClients, label: "Happy Clients" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200/70 bg-white/50 px-3 py-4 backdrop-blur-sm transition-colors hover:border-indigo-400 dark:border-slate-800 dark:bg-white/3"
                >
                  <p className="text-xl font-bold text-indigo-500 sm:text-2xl dark:text-indigo-400">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Right: photo */}
        <Reveal delay={300} className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <div className="relative">
            {/* Glow ring */}
            <div
              className="absolute -inset-4 rounded-[2.5rem] bg-linear-to-tr from-indigo-500/30 via-fuchsia-500/20 to-sky-500/30 blur-2xl"
              aria-hidden="true"
            />
            <div className="animate-float-slow relative overflow-hidden rounded-4xl border-4 border-white/80 shadow-2xl dark:border-slate-800">
              <Image
                src={profile.photo}
                alt={`Professional photo of ${profile.name}`}
                width={480}
                height={560}
                preload
                className="h-auto w-full object-cover"
              />
            </div>

            {/* Floating tech badges — Flagship Master HUD Edition */}
{[
  {
    name: "React",
    role: "UI Library",
    position: "-left-4 top-5 sm:-left-10",
    delay: "0s",
    aura: "from-cyan-400/25 to-sky-500/5",
    borderHover: "hover:border-cyan-400/60",
    shadowGlow: "shadow-cyan-500/15 hover:shadow-cyan-500/35",
    iconBg: "bg-cyan-500/10 text-cyan-500 dark:bg-cyan-400/15 dark:text-cyan-400",
    pingColor: "bg-cyan-400",
    icon: (
      <svg className="h-4 w-4 transition-transform duration-700 group-hover:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    role: "App Router",
    position: "-right-4 top-9 sm:-right-10",
    delay: "0.7s",
    aura: "from-indigo-400/25 to-fuchsia-500/5",
    borderHover: "hover:border-indigo-400/60 dark:hover:border-white/50",
    shadowGlow: "shadow-indigo-500/15 hover:shadow-indigo-500/35",
    iconBg: "bg-slate-900/10 text-slate-900 dark:bg-white/15 dark:text-white",
    pingColor: "bg-indigo-400 dark:bg-white",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.8 14.8L9.6 8.8v6.4H8.2V7.2h1.5l6.1 7.9V7.2h1.4v9.6h-1.4z" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    role: "Type Safe",
    position: "-left-5 top-[43%] sm:-left-12",
    delay: "1.4s",
    aura: "from-blue-500/25 to-indigo-500/5",
    borderHover: "hover:border-blue-400/60",
    shadowGlow: "shadow-blue-500/15 hover:shadow-blue-500/35",
    iconBg: "bg-blue-500/15 text-blue-600 dark:bg-blue-400/15 dark:text-blue-400",
    pingColor: "bg-blue-500",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
        <rect x="2" y="2" width="20" height="20" rx="4" />
        <path
          d="M7.5 10.5H12.5M10 10.5V17M14.2 15.8C14.7 16.4 15.5 16.8 16.4 16.8C17.5 16.8 18.2 16.2 18.2 15.3C18.2 14.4 17.5 14 16.2 13.6C15 13.2 14.3 12.7 14.3 11.7C14.3 10.7 15.1 10 16.3 10C17.1 10 17.8 10.3 18.2 10.8"
          stroke="white"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    ),
  },
  {
    name: "Node.js",
    role: "Runtime",
    position: "-right-5 top-[46%] sm:-right-12",
    delay: "2.1s",
    aura: "from-emerald-500/25 to-teal-500/5",
    borderHover: "hover:border-emerald-400/60",
    shadowGlow: "shadow-emerald-500/15 hover:shadow-emerald-500/35",
    iconBg: "bg-emerald-500/15 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-400",
    pingColor: "bg-emerald-500",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 1.8 3 7v10l9 5.2 9-5.2V7l-9-5.2zm0 2.3 7 4v7.8l-7 4-7-4V8.1l7-4z" />
        <path d="M12 8.2 8.5 10.2v3.6L12 15.8l3.5-2v-3.6L12 8.2z" />
      </svg>
    ),
  },
  {
    name: "Express.js",
    role: "REST API",
    position: "-left-4 bottom-8 sm:-left-10",
    delay: "2.8s",
    aura: "from-amber-500/25 to-orange-500/5",
    borderHover: "hover:border-amber-400/60",
    shadowGlow: "shadow-amber-500/15 hover:shadow-amber-500/35",
    iconBg: "bg-amber-500/15 text-amber-600 dark:bg-amber-400/15 dark:text-amber-400",
    pingColor: "bg-amber-500",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 14h7a3.5 3.5 0 1 0-3.5-3.5v4A3.5 3.5 0 0 0 11 18h1" />
        <path d="m15 11 5 7M20 11l-5 7" />
      </svg>
    ),
  },
  {
    name: "MongoDB",
    role: "Database",
    position: "-right-4 bottom-6 sm:-right-10",
    delay: "3.5s",
    aura: "from-green-500/25 to-emerald-500/5",
    borderHover: "hover:border-green-400/60",
    shadowGlow: "shadow-green-500/15 hover:shadow-green-500/35",
    iconBg: "bg-green-500/15 text-green-600 dark:bg-green-400/15 dark:text-green-400",
    pingColor: "bg-green-500",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C9.4 6.2 6.8 9.5 6.8 13.3c0 3.3 2.1 5.9 4.6 6.7V22h1.2v-2c2.5-.8 4.6-3.4 4.6-6.7C17.2 9.5 14.6 6.2 12 2zm.1 16V6.4c1.6 2.5 2.9 4.8 2.9 6.9 0 2.3-1.2 4-2.9 4.7z" />
      </svg>
    ),
  },
].map((tech) => (
  <div
    key={tech.name}
    style={{ animationDelay: tech.delay }}
    className={`animate-float group absolute ${tech.position} z-10 cursor-default select-none`}
  >
    {/* Ambient brand aura behind card */}
    <div
      className={`pointer-events-none absolute -inset-1 rounded-2xl bg-linear-to-r ${tech.aura} opacity-60 blur-md transition-opacity duration-300 group-hover:opacity-100`}
      aria-hidden="true"
    />

    {/* Glass HUD Pill */}
    <div
      className={`relative flex items-center gap-2.5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/85 px-3 py-2 shadow-xl ${tech.shadowGlow} ring-1 ring-inset ring-white/70 backdrop-blur-xl transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-105 ${tech.borderHover} sm:px-3.5 sm:py-2.5 dark:border-slate-700/70 dark:bg-slate-900/85 dark:ring-white/10`}
    >
      {/* Top specular crystal highlight */}
      <span
        className="pointer-events-none absolute inset-x-3 top-0 h-px bg-linear-to-r from-transparent via-white to-transparent opacity-80 dark:via-white/30"
        aria-hidden="true"
      />

      {/* Icon container */}
      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl ${tech.iconBg} transition-transform duration-300 group-hover:scale-110 sm:h-8 sm:w-8`}>
        {tech.icon}
      </span>

      {/* Title + Architectural Role */}
      <div className="flex flex-col leading-none">
        <span className="text-xs font-bold tracking-tight text-slate-900 sm:text-sm dark:text-white">
          {tech.name}
        </span>
        <span className="mt-0.5 text-[9px] font-medium tracking-wider text-slate-500 uppercase sm:text-[10px] dark:text-slate-400">
          {tech.role}
        </span>
      </div>

      {/* Live Radar Pulse Indicator */}
      <span className="relative ml-0.5 flex h-2 w-2 shrink-0">
        <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${tech.pingColor} opacity-60`} />
        <span className={`relative inline-flex h-2 w-2 rounded-full ${tech.pingColor}`} />
      </span>
    </div>
  </div>
))}
        
          </div>
        </Reveal>
      </div>

      {/* Scroll hint */}
      <Link
        href="/#about"
        aria-label="Scroll to about section"
        className="animate-bounce-once absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-slate-400 transition-colors hover:text-indigo-500 sm:block"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-6 w-6">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </Link>
    </section>
  );
}
