
"use client";

import { useEffect, useRef, useState } from "react";
import {
    Search,
    ClipboardList,
    Palette,
    Code2,
    ShieldCheck,
    Rocket,
    ArrowUpRight,
    ArrowDown,
} from "lucide-react";

import MaxWidth from "../layout/MaxWidth";
import Heading from "../common/Heading";

const processSteps = [
    {
        number: "01",
        title: "Discovery & Consultation",
        description:
            "We start by understanding your business, target audience, goals, and project requirements to define the right direction.",
        icon: Search,
        color: "#2563EB",
    },
    {
        number: "02",
        title: "Planning & Strategy",
        description:
            "We create a clear roadmap, define the technology stack, plan features, and establish a scalable architecture.",
        icon: ClipboardList,
        color: "#7045F5",
    },
    {
        number: "03",
        title: "UI/UX Design",
        description:
            "We transform ideas into intuitive interfaces with thoughtful layouts, engaging experiences, and responsive designs.",
        icon: Palette,
        color: "#2563EB",
    },
    {
        number: "04",
        title: "Development",
        description:
            "We bring designs to life using modern technologies, clean code, and scalable development practices.",
        icon: Code2,
        color: "#7045F5",
    },
    {
        number: "05",
        title: "Testing & Quality",
        description:
            "We test every feature, optimize performance, and verify responsiveness, functionality, and security.",
        icon: ShieldCheck,
        color: "#2563EB",
    },
    {
        number: "06",
        title: "Launch & Support",
        description:
            "We launch your project, monitor its performance, and provide ongoing maintenance and technical support.",
        icon: Rocket,
        color: "#7045F5",
    },
];

export default function OurProcess() {
    const [activeStep, setActiveStep] = useState(0);
    const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = Number(
                            (entry.target as HTMLElement).dataset.index
                        );

                        setActiveStep(index);
                    }
                });
            },
            {
                rootMargin: "-35% 0px -45% 0px",
                threshold: 0,
            }
        );

        stepRefs.current.forEach((step) => {
            if (step) observer.observe(step);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <section className="relative overflow-clip bg-white py-10 md:py-12 lg:py-16">

            <MaxWidth className="">

                {/* Section Layout */}
                <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">

                    {/* Sticky Left Content */}
                    <div className="lg:sticky lg:top-28 lg:self-start">

                        <Heading
                            isAccentLine={true}
                            label="OUR PROCESS"
                            headingParts={[
                                {
                                    text: "Our Simple & Effective Web Development Process",
                                },
                            ]}
                            description="From the first conversation to the final launch, we follow a structured approach to build high-quality, scalable, and future-ready digital solutions."
                        />

                        {/* Active Step Indicator */}
                        <div className="mt-12 hidden lg:block">

                            <div className="mb-4 flex items-center justify-between">

                                <span className="text-sm font-semibold text-gray-500">
                                    DEVELOPMENT JOURNEY
                                </span>

                                <span className="text-sm font-bold text-blue-600">
                                    {String(activeStep + 1).padStart(2, "0")} / 06
                                </span>

                            </div>

                            <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">

                                <div
                                    className="h-full rounded-full bg-blue-600 transition-all duration-500"
                                    style={{
                                        width: `${((activeStep + 1) / 6) * 100}%`,
                                    }}
                                />

                            </div>

                            <div className="mt-5 flex items-center gap-3 text-sm text-gray-400">

                                <ArrowDown size={17} className="animate-bounce" />

                                Scroll to explore our process

                            </div>

                        </div>

                        {/* CTA */}
                        <a
                            href="/contact"
                            className="mt-10 inline-flex items-center gap-3 rounded-lg bg-blue-600 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700"
                        >
                            Start Your Project

                            <ArrowUpRight size={19} />
                        </a>

                    </div>

                    {/* Animated Right Process Cards */}
                    <div className="relative">

                        {/* Vertical Timeline */}
                        <div className="absolute bottom-10 left-[27px] top-10 hidden w-px bg-gray-200 sm:block">

                            <div
                                className="w-full bg-blue-600 transition-all duration-500"
                                style={{
                                    height: `${((activeStep + 1) / 6) * 100}%`,
                                }}
                            />

                        </div>

                        {/* Process Steps */}
                        <div className="space-y-8">

                            {processSteps.map((step, index) => {

                                const Icon = step.icon;
                                const isActive = activeStep === index;

                                return (
                                    <div
                                        key={step.number}
                                        ref={(el) => {
                                            stepRefs.current[index] = el;
                                        }}
                                        data-index={index}
                                        className={`group relative flex gap-5 rounded-2xl border p-6 transition-all duration-500 sm:gap-7 sm:p-8 ${
                                            isActive
                                                ? "translate-x-0 border-blue-200 bg-[#F8FAFF] shadow-[0_15px_45px_rgba(37,99,235,0.09)]"
                                                : "border-gray-100 bg-white hover:border-blue-100"
                                        }`}
                                    >

                                        {/* Icon */}
                                        <div className="relative z-10 shrink-0">

                                            <div
                                                className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-500 sm:h-16 sm:w-16 ${
                                                    isActive
                                                        ? "scale-110 shadow-lg"
                                                        : "bg-gray-50"
                                                }`}
                                                style={{
                                                    backgroundColor: isActive
                                                        ? step.color
                                                        : "#F3F4F6",
                                                    color: isActive
                                                        ? "#FFFFFF"
                                                        : step.color,
                                                }}
                                            >
                                                <Icon
                                                    size={27}
                                                    strokeWidth={1.8}
                                                />
                                            </div>

                                        </div>

                                        {/* Content */}
                                        <div className="min-w-0 flex-1">

                                            <div className="mb-3 flex items-center gap-3">

                                                <span
                                                    className="text-sm font-bold tracking-widest transition-colors duration-300"
                                                    style={{
                                                        color: isActive
                                                            ? step.color
                                                            : "#9CA3AF",
                                                    }}
                                                >
                                                    STEP {step.number}
                                                </span>

                                                {isActive && (
                                                    <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600" />
                                                )}

                                            </div>

                                            <h3
                                                className={`text-xl font-bold transition-colors duration-300 sm:text-2xl ${
                                                    isActive
                                                        ? "text-black"
                                                        : "text-gray-700"
                                                }`}
                                            >
                                                {step.title}
                                            </h3>

                                            <p className="mt-3 text-sm leading-7 text-gray-500 sm:text-base">
                                                {step.description}
                                            </p>

                                            <div
                                                className={`mt-6 h-1 rounded-full transition-all duration-700 ${
                                                    isActive
                                                        ? "w-20"
                                                        : "w-10"
                                                }`}
                                                style={{
                                                    backgroundColor: step.color,
                                                }}
                                            />

                                        </div>

                                        {/* Step Number Background */}
                                        <span className="pointer-events-none absolute bottom-2 right-5 text-6xl font-bold text-gray-100/70 sm:text-7xl">
                                            {step.number}
                                        </span>

                                    </div>
                                );
                            })}

                        </div>

                    </div>

                </div>

            </MaxWidth>

        </section>
    );
}
