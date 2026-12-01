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

            {/* Floating tech badges */}
{[
  {
    name: "React",
    position: "-left-4 top-6 sm:-left-8",
    delay: "0s",
    borderGlow: "from-cyan-400/50 via-sky-500/20 to-transparent",
    shadowGlow: "shadow-cyan-500/15 hover:shadow-cyan-500/30",
    dotColor: "bg-cyan-400",
    icon: (
      <svg className="h-4 w-4 text-cyan-500 transition-transform duration-700 group-hover:rotate-180 dark:text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    position: "-right-4 top-10 sm:-right-8",
    delay: "0.7s",
    borderGlow: "from-slate-400/50 via-indigo-400/20 to-transparent dark:from-white/40",
    shadowGlow: "shadow-indigo-500/15 hover:shadow-indigo-500/30",
    dotColor: "bg-slate-900 dark:bg-white",
    icon: (
      <svg className="h-4 w-4 text-slate-900 dark:text-white" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.8 14.8L9.6 8.8v6.4H8.2V7.2h1.5l6.1 7.9V7.2h1.4v9.6h-1.4z" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    position: "-left-5 top-[44%] sm:-left-10",
    delay: "1.4s",
    borderGlow: "from-blue-500/50 via-indigo-500/20 to-transparent",
    shadowGlow: "shadow-blue-500/15 hover:shadow-blue-500/30",
    dotColor: "bg-blue-500",
    icon: (
      <span className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-linear-to-br from-blue-500 to-blue-700 text-[9px] font-extrabold tracking-tighter text-white shadow-xs">
        TS
      </span>
    ),
  },
  {
    name: "Node.js",
    position: "-right-5 top-[47%] sm:-right-10",
    delay: "2.1s",
    borderGlow: "from-emerald-500/50 via-teal-500/20 to-transparent",
    shadowGlow: "shadow-emerald-500/15 hover:shadow-emerald-500/30",
    dotColor: "bg-emerald-500",
    icon: (
      <svg className="h-4 w-4 text-emerald-600 dark:text-emerald-400" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2 3 7v10l9 5 9-5V7l-9-5zm0 2.3 6.8 3.8v7.8L12 19.7l-6.8-3.8V8.1L12 4.3z" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    ),
  },
  {
    name: "Express.js",
    position: "-left-4 bottom-10 sm:-left-8",
    delay: "2.8s",
    borderGlow: "from-amber-500/50 via-orange-500/20 to-transparent",
    shadowGlow: "shadow-amber-500/15 hover:shadow-amber-500/30",
    dotColor: "bg-amber-500",
    icon: (
      <span className="flex h-4 w-4 items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/15 text-[9px] font-extrabold text-amber-600 dark:text-amber-400">
        ex
      </span>
    ),
  },
  {
    name: "MongoDB",
    position: "-right-4 bottom-8 sm:-right-8",
    delay: "3.5s",
    borderGlow: "from-green-500/50 via-emerald-500/20 to-transparent",
    shadowGlow: "shadow-green-500/15 hover:shadow-green-500/30",
    dotColor: "bg-green-500",
    icon: (
      <svg className="h-4 w-4 text-green-600 dark:text-green-400" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C9.5 6.2 7 9.4 7 13.2c0 3.3 2.1 5.8 4.5 6.6V22h1v-2.2c2.4-.8 4.5-3.3 4.5-6.6C17 9.4 14.5 6.2 12 2zm0 15.8V6.5c1.6 2.5 2.8 4.7 2.8 6.8 0 2.2-1.2 3.9-2.8 4.5z" />
      </svg>
    ),
  },
].map((tech) => (
  <div
    key={tech.name}
    style={{ animationDelay: tech.delay }}
    className={`animate-float group absolute ${tech.position} z-10 rounded-full bg-linear-to-br ${tech.borderGlow} p-[1px] shadow-xl ${tech.shadowGlow} transition-all duration-300 hover:-translate-y-1 hover:scale-105`}
  >
    <div className="flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-2 text-xs font-semibold tracking-tight text-slate-800 ring-1 ring-inset ring-white/60 backdrop-blur-xl sm:px-4 sm:py-2 sm:text-sm dark:bg-slate-950/85 dark:text-slate-100 dark:ring-white/10">
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100/80 dark:bg-slate-800/80">
        {tech.icon}
      </span>
      <span>{tech.name}</span>
      <span className={`h-1.5 w-1.5 rounded-full ${tech.dotColor} opacity-75 transition-opacity group-hover:opacity-100`} />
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
