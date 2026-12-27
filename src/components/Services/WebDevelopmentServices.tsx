
"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Monitor,
  Server,
  Layers3,
  CloudCog,
  Workflow,
  ShoppingCart,
  Blocks,
  FileCode,
  Cloud,
  Gauge,
} from "lucide-react";

import MaxWidth from "../layout/MaxWidth";
import Heading from "../common/Heading";

const services = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Modern, responsive and scalable websites built around your business goals.",
    href: "/web-development-services",
    icon: Code2,
  },
  {
    number: "02",
    title: "Frontend Development",
    description:
      "Interactive interfaces and seamless user experiences with React and Next.js.",
    href: "#",
    icon: Monitor,
  },
  {
    number: "03",
    title: "Backend Development",
    description:
      "Secure server-side systems, business logic and scalable database architecture.",
    href: "#",
    icon: Server,
  },
  {
    number: "04",
    title: "Full-Stack Development",
    description:
      "Complete web applications connecting frontend, backend and databases.",
    href: "#",
    icon: Layers3,
  },
  {
    number: "05",
    title: "SaaS Development",
    description:
      "Scalable SaaS platforms with multi-tenancy, subscriptions and user management.",
    href: "/saas-development",
    icon: CloudCog,
  },
  {
    number: "06",
    title: "API Development",
    description:
      "Reliable REST APIs, GraphQL services and third-party integrations.",
    href: "#",
    icon: Workflow,
  },
  {
    number: "07",
    title: "E-commerce Development",
    description:
      "Custom online stores with payment gateways, product and order management.",
    href: "#",
    icon: ShoppingCart,
  },
  {
    number: "08",
    title: "Custom Software Development",
    description:
      "Business-focused software designed to automate workflows and solve problems.",
    href: "#",
    icon: Blocks,
  },
  {
    number: "09",
    title: "CMS Development",
    description:
      "Flexible content management solutions for effortless digital publishing.",
    href: "#",
    icon: FileCode,
  },
  {
    number: "10",
    title: "Cloud & DevOps",
    description:
      "Cloud infrastructure, CI/CD pipelines and automated deployment workflows.",
    href: "#",
    icon: Cloud,
  },
  {
    number: "11",
    title: "Maintenance & Optimization",
    description:
      "Continuous improvements in website speed, security and reliability.",
    href: "#",
    icon: Gauge,
  },
];

export default function WebDevelopmentServices() {
  return (
    <section className="relative overflow-hidden bg-[#F7F9FC] py-24 md:py-32">
      <MaxWidth>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.85fr_1.5fr] lg:gap-20">

          {/* LEFT INTRO */}
          <div className="relative">
            <div className="lg:sticky lg:top-28">
              <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-blue-100 bg-white px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-[#fb9100]" />
                <span className="text-xs font-semibold tracking-[0.16em] text-[#1b5a96]">
                  WHAT WE DO
                </span>
              </div>

              <h2 className="max-w-xl text-4xl font-semibold leading-[1.12] tracking-tight text-[#102C46] sm:text-5xl xl:text-[62px]">
                Everything You Need to
                <span className="mt-2 block text-[#1b5a96]">
                  Build for the Web.
                </span>
              </h2>

              <p className="mt-7 max-w-md text-base leading-8 text-slate-500">
                From the first line of code to complete digital platforms,
                we bring together the right technologies to build reliable,
                scalable and high-performing web solutions.
              </p>

              <Link
                href="/contact"
                className="group mt-9 inline-flex items-center gap-4 rounded-full bg-[#1b5a96] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#fb9100]"
              >
                Discuss Your Project
                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              {/* BOTTOM STAT */}
              <div className="mt-16 border-t border-slate-200 pt-7">
                <div className="flex items-end gap-3">
                  <span className="text-6xl font-semibold tracking-tighter text-[#1b5a96]">
                    11
                  </span>
                  <span className="pb-2 text-sm font-medium text-slate-500">
                    Development Services
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-400">
                  One technology partner for your digital journey.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SERVICES */}
          <div className="relative">
            <div className="mb-7 flex items-center justify-between">
              <p className="text-xs font-semibold tracking-[0.18em] text-slate-400">
                OUR EXPERTISE
              </p>
              <span className="text-xs font-medium text-slate-400">
                01 — 11
              </span>
            </div>

            <div className="border-t border-slate-200">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <Link
                    key={service.number}
                    href={service.href}
                    className="group relative grid grid-cols-[42px_1fr_40px] items-start gap-4 border-b border-slate-200 py-7 transition-all duration-300 sm:grid-cols-[52px_1fr_44px] sm:gap-6 sm:py-8"
                  >
                    {/* HOVER ACCENT */}
                    <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#1b5a96] transition-all duration-500 group-hover:w-full" />

                    {/* ICON */}
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#1b5a96] shadow-[0_3px_15px_rgba(15,40,70,0.05)] transition-all duration-300 group-hover:bg-[#1b5a96] group-hover:text-white sm:h-12 sm:w-12">
                      <Icon size={21} strokeWidth={1.8} />
                    </div>

                    {/* CONTENT */}
                    <div>
                      <div className="mb-2 flex flex-wrap items-center gap-3">
                        <span className="text-[11px] font-semibold tracking-wider text-[#fb9100]">
                          {service.number}
                        </span>

                        <h3 className="text-lg font-semibold text-[#102C46] transition-colors duration-300 group-hover:text-[#1b5a96] sm:text-xl">
                          {service.title}
                        </h3>
                      </div>

                      <p className="max-w-lg text-sm leading-7 text-slate-500">
                        {service.description}
                      </p>
                    </div>

                    {/* ARROW */}
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-all duration-300 group-hover:border-[#1b5a96] group-hover:bg-[#1b5a96] group-hover:text-white sm:h-10 sm:w-10">
                      <ArrowUpRight size={18} />
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="mt-8 flex items-center gap-3 text-sm text-slate-400">
              <span className="h-px w-10 bg-[#fb9100]" />
              Built with purpose. Engineered for performance.
            </div>
          </div>
        </div>
      </MaxWidth>
    </section>
  );
}
