
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Search,
  ClipboardList,
  Palette,
  Code2,
  ShieldCheck,
  Rocket,
  Laptop,
  Check,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discovery & Research",
    description:
      "We understand your business, goals and requirements to plan the right solution.",
    icon: Search,
    color: "blue",
  },
  {
    number: "02",
    title: "Planning & Strategy",
    description:
      "We create a clear roadmap with the right technology and timeline.",
    icon: ClipboardList,
    color: "purple",
  },
  {
    number: "03",
    title: "UI/UX Design",
    description:
      "We design modern, engaging and user-friendly interfaces.",
    icon: Palette,
    color: "blue",
  },
  {
    number: "04",
    title: "Development",
    description:
      "We build your website using clean, scalable and secure code.",
    icon: Code2,
    color: "purple",
  },
  {
    number: "05",
    title: "Testing & Quality",
    description:
      "We test performance, security and responsiveness for the best experience.",
    icon: ShieldCheck,
    color: "blue",
  },
  {
    number: "06",
    title: "Launch & Support",
    description:
      "We deploy your project and provide ongoing support.",
    icon: Rocket,
    color: "purple",
  },
];

export default function OurProcess() {
  const [activeStep, setActiveStep] = useState(0);
  const [visibleSteps, setVisibleSteps] = useState<number[]>([]);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    stepRefs.current.forEach((element, index) => {
      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleSteps((prev) =>
              prev.includes(index) ? prev : [...prev, index]
            );

            setActiveStep(index);
          }
        },
        {
          threshold: 0.35,
          rootMargin: "-50px 0px -80px 0px",
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  return (
    <section className="relative overflow-hidden bg-white py-24 md:py-32">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 -top-40 h-80 w-80 rounded-full border-[35px] border-blue-50" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-80 w-80 rounded-full border-[35px] border-indigo-50" />

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10 xl:px-16">

        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 xl:gap-20">

          {/* LEFT STICKY CONTENT */}
          <div className="relative lg:sticky lg:top-28 lg:self-start">

            {/* Label */}
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-blue-100 bg-blue-50/70 px-5 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-600 animate-pulse" />
              <span className="text-xs font-bold tracking-[0.2em] text-blue-600">
                OUR PROCESS
              </span>
            </div>

            {/* Heading */}
            <h2 className="max-w-[570px] text-4xl font-bold leading-[1.12] tracking-tight text-gray-950 sm:text-5xl xl:text-[64px]">
              Our Process
              <br />
              for Building
              <span className="block bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                Your Dream
              </span>
              Website
            </h2>

            {/* Description */}
            <p className="mt-7 max-w-[440px] text-base leading-8 text-gray-600 md:text-lg">
              From idea to launch, we follow a streamlined process to
              deliver high-quality, scalable and future-ready web solutions.
            </p>

            {/* Stats */}
            <div className="mt-8 grid max-w-[490px] grid-cols-3 rounded-2xl border border-blue-100 bg-blue-50/40 px-3 py-6 sm:px-5">

              <div className="text-center">
                <h3 className="text-2xl font-bold text-blue-600 sm:text-3xl">
                  6+
                </h3>
                <p className="mt-1 text-xs text-gray-600 sm:text-sm">
                  Steps
                </p>
              </div>

              <div className="border-x border-blue-200 text-center">
                <h3 className="text-2xl font-bold text-blue-600 sm:text-3xl">
                  100%
                </h3>
                <p className="mt-1 text-xs text-gray-600 sm:text-sm">
                  Focus
                </p>
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-bold text-blue-600 sm:text-3xl">
                  On-Time
                </h3>
                <p className="mt-1 text-xs text-gray-600 sm:text-sm">
                  Delivery
                </p>
              </div>

            </div>

            {/* CTA */}
            <a
              href="/contact"
              className="group mt-10 inline-flex items-center gap-4 rounded-full bg-blue-600 px-9 py-5 text-base font-semibold text-white shadow-[0_12px_30px_rgba(37,99,235,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-[0_16px_35px_rgba(37,99,235,0.35)]"
            >
              Start Your Project

              <ArrowUpRight
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            {/* Progress */}
            <div className="mt-10 hidden max-w-[380px] lg:block">
              <div className="mb-3 flex justify-between text-xs font-semibold text-gray-500">
                <span>OUR DEVELOPMENT JOURNEY</span>
                <span className="text-blue-600">
                  {String(activeStep + 1).padStart(2, "0")} / 06
                </span>
              </div>

              <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 to-violet-600 transition-all duration-700"
                  style={{
                    width: `${((activeStep + 1) / steps.length) * 100}%`,
                  }}
                />
              </div>
            </div>

          </div>

          {/* RIGHT PROCESS CONTENT */}
          <div className="relative">

            {/* Decorative Laptop Illustration */}
            <div className="pointer-events-none absolute left-[-100px] top-[32%] z-0 hidden h-64 w-64 items-center justify-center lg:flex xl:left-[-145px]">

              <div className="absolute inset-0 rounded-full border border-blue-100/80 animate-[spin_25s_linear_infinite]" />

              <div className="absolute -right-2 top-0 flex h-16 w-16 rotate-[-12deg] items-center justify-center rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-400 to-violet-700 text-white shadow-xl shadow-violet-200">
                <Check size={34} strokeWidth={3} />
              </div>

              <div className="relative flex h-40 w-52 items-center justify-center rounded-xl border-[7px] border-slate-800 bg-gradient-to-br from-blue-50 to-indigo-100 shadow-[0_20px_50px_rgba(37,99,235,0.22)]">
                <Laptop size={75} strokeWidth={1.2} className="text-blue-600" />

                <div className="absolute inset-x-0 bottom-[-13px] h-3 rounded-b-xl bg-slate-700" />
              </div>

              <div className="absolute -bottom-8 left-4 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-white text-blue-600 shadow-lg">
                <Code2 size={25} />
              </div>

              <Sparkles className="absolute -left-4 top-12 text-blue-400" size={22} />
            </div>

            {/* Connecting Timeline */}
            <div className="absolute bottom-12 left-[24px] top-12 hidden w-px bg-gradient-to-b from-blue-200 via-violet-200 to-blue-200 sm:block" />

            {/* Cards */}
            <div className="relative z-10 space-y-5">

              {steps.map((step, index) => {
                const Icon = step.icon;
                const isActive = activeStep === index;
                const isVisible = visibleSteps.includes(index);
                const isPurple = step.color === "purple";

                return (
                  <div
                    key={step.number}
                    ref={(element) => {
                      stepRefs.current[index] = element;
                    }}
                    className={`group relative transition-all duration-700 ease-out ${
                      isVisible
                        ? "translate-y-0 translate-x-0 opacity-100"
                        : "translate-y-10 opacity-0"
                    }`}
                    style={{
                      transitionDelay: `${index * 70}ms`,
                    }}
                  >

                    {/* Timeline Node */}
                    <div
                      className={`absolute -left-[4px] top-1/2 z-20 hidden h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] bg-white transition-all duration-500 sm:block ${
                        isActive
                          ? "scale-125 border-blue-600 shadow-[0_0_0_5px_rgba(37,99,235,0.12)]"
                          : "border-blue-200"
                      }`}
                    />

                    {/* Card */}
                    <div
                      className={`relative ml-0 overflow-hidden rounded-[24px] border bg-white p-5 shadow-[0_12px_35px_rgba(37,99,235,0.07)] transition-all duration-500 sm:ml-10 sm:p-6 ${
                        index % 2 === 0
                          ? "sm:translate-x-0"
                          : "sm:translate-x-8"
                      } ${
                        isActive
                          ? "border-blue-200 shadow-[0_18px_45px_rgba(37,99,235,0.13)]"
                          : "border-gray-100 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(37,99,235,0.10)]"
                      }`}
                    >

                      {/* Card background number */}
                      <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-6xl font-bold text-blue-50 sm:text-7xl">
                        {step.number}
                      </span>

                      <div className="relative z-10 flex items-center gap-4 sm:gap-6">

                        {/* Icon */}
                        <div
                          className={`flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-[20px] transition-all duration-500 sm:h-[88px] sm:w-[88px] ${
                            isPurple
                              ? "bg-violet-50 text-violet-600 group-hover:bg-violet-100"
                              : "bg-blue-50 text-blue-600 group-hover:bg-blue-100"
                          } ${
                            isActive ? "scale-105" : ""
                          }`}
                        >
                          <Icon size={38} strokeWidth={1.8} />
                        </div>

                        {/* Text */}
                        <div className="min-w-0 flex-1">

                          <span
                            className={`mb-1 block text-sm font-bold ${
                              isPurple ? "text-violet-600" : "text-blue-600"
                            }`}
                          >
                            {step.number}
                          </span>

                          <h3 className="text-lg font-bold leading-snug text-gray-950 sm:text-xl">
                            {step.title}
                          </h3>

                          <p className="mt-2 max-w-[360px] text-sm leading-6 text-gray-600">
                            {step.description}
                          </p>

                        </div>

                      </div>

                      {/* Active bottom indicator */}
                      <div
                        className={`absolute bottom-0 left-0 h-[3px] rounded-full bg-gradient-to-r from-blue-600 to-violet-600 transition-all duration-700 ${
                          isActive ? "w-full" : "w-0"
                        }`}
                      />

                    </div>

                  </div>
                );
              })}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
