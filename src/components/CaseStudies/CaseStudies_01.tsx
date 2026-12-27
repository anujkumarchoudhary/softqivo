
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import MaxWidth from "../layout/MaxWidth";
import Heading from "../common/Heading";

const projects = [
    {
        number: "01",
        category: "BUSINESS WEBSITE",
        title: "Strap World",
        description:
            "A modern digital experience for a PET strapping manufacturer, designed to showcase products and reach global customers.",
        image: "/images/case_studies/case_studies_1.png",
        tags: ["Next.js", "Tailwind CSS"],
        link: "https://strapworld.in",
        external: true,
    },
    {
        number: "02",
        category: "SAAS APPLICATION",
        title: "Multi-Tenant SaaS",
        description:
            "A scalable platform with tenant-based architecture and centralized business management.",
        image: "/images/case_studies/case_studies_2.png",
        tags: ["React.js", "Node.js", "MongoDB"],
        link: "/contact",
        external: false,
    },
    {
        number: "03",
        category: "TRAVEL & BOOKING",
        title: "Travel Booking Platform",
        description:
            "Flight and hotel booking workflows powered by backend microservices.",
        image: "/images/case_studies/case_studies_1.png",
        tags: ["Next.js", "Microservices"],
        link: "/contact",
        external: false,
    },
];

export default function CaseStudies_01() {
    const featured = projects[0];

    return (
        <section className="overflow-hidden bg-white py-24 lg:py-32">
            <MaxWidth>
                {/* HEADER */}
                <div className="mb-14 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-end">
                    <div className="max-w-2xl">
                        <Heading
                            isAccentLine={true}
                            label="OUR PORTFOLIO"
                            headingParts={[
                                { text: "Built with purpose. " },
                                { text: "Made to perform." },
                            ]}
                            description="A selection of digital products and web experiences created to solve real business challenges."
                        />
                    </div>

                    <Link
                        href="/contact"
                        className="group inline-flex w-fit items-center gap-3 border-b border-gray-300 pb-3 text-sm font-semibold text-gray-900 transition hover:border-blue-600 hover:text-blue-600"
                    >
                        Have a project in mind?
                        <ArrowUpRight
                            size={18}
                            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </Link>
                </div>

                {/* FEATURED PROJECT */}
                <Link
                    href={featured.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block overflow-hidden rounded-[28px] bg-[#F0F4FA]"
                >
                    <div className="grid  lg:grid-cols-[50%_50%]">
                        <div className="relative z-10 flex flex-col justify-between p-7 sm:p-10 lg:p-12">
                            <div className="flex items-center justify-between">
                                <span className="rounded-full border border-blue-200 bg-white/70 px-4 py-2 text-[11px] font-semibold tracking-wider text-blue-700">
                                    FEATURED PROJECT
                                </span>
                                <span className="text-sm font-semibold text-gray-400">
                                    01 / 03
                                </span>
                            </div>

                            <div className="mt-12 lg:mt-16">
                                <p className="text-xs font-bold tracking-[0.2em] text-blue-600">
                                    {featured.category}
                                </p>

                                <h3 className="mt-4 text-4xl font-semibold tracking-tight text-gray-950 sm:text-5xl lg:text-6xl">
                                    {featured.title}
                                </h3>

                                <p className="mt-5 max-w-md text-sm leading-7 text-gray-500">
                                    {featured.description}
                                </p>

                                <div className="mt-7 flex flex-wrap gap-2">
                                    {featured.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="rounded-full bg-white px-3.5 py-2 text-xs font-medium text-gray-600"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-10 flex items-center gap-3 text-sm font-semibold text-gray-950">
                                View Case Study
                                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white transition-transform duration-300 group-hover:rotate-45">
                                    <ExternalLink size={18} />
                                </span>
                            </div>
                        </div>

                        <div className="relative aspect-16/10">
                            {/* <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#F0F4FA] via-[#F0F4FA]/20 to-transparent lg:w-1/3" /> */}
                            <Image
                                src={featured.image}
                                alt={featured.title}
                                fill
                                priority
                                sizes="(max-width: 768px) 100vw, 60vw"
                                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.035]"
                            />
                        </div>
                    </div>
                </Link>

                {/* OTHER PROJECTS */}
                <div className="mb-8 mt-20 flex items-end justify-between">
                    <div>
                        <p className="text-xs font-bold tracking-[0.2em] text-blue-600">
                            MORE PROJECTS
                        </p>
                        <h3 className="mt-3 text-3xl font-semibold tracking-tight text-gray-950 sm:text-4xl">
                            More of what we build.
                        </h3>
                    </div>
                    <span className="hidden text-sm text-gray-400 sm:block">
                        02 — 03
                    </span>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {projects.slice(1).map((project, index) => (
                        <article
                            key={project.number}
                            className={`group overflow-hidden rounded-[26px] border border-gray-100 ${
                                index === 0 ? "bg-[#F1F0FF]" : "bg-[#FFF4EC]"
                            }`}
                        >
                            <div className="relative aspect-[16/10] overflow-hidden bg-white/50">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                                />
                                <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-[11px] font-bold tracking-wider text-gray-600">
                                    {project.category}
                                </span>
                            </div>

                            <div className="p-7 sm:p-9">
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <span className="text-xs font-semibold text-gray-400">
                                            PROJECT {project.number}
                                        </span>
                                        <h4 className="mt-3 text-2xl font-semibold tracking-tight text-gray-950 sm:text-3xl">
                                            {project.title}
                                        </h4>
                                    </div>

                                    <Link
                                        href={project.link}
                                        aria-label={`Explore ${project.title}`}
                                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-gray-900 transition-all duration-300 hover:bg-blue-600 hover:text-white"
                                    >
                                        <ArrowUpRight size={21} />
                                    </Link>
                                </div>

                                <p className="mt-4 max-w-lg text-sm leading-7 text-gray-500">
                                    {project.description}
                                </p>

                                <div className="mt-6 flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="rounded-full border border-gray-200/80 bg-white/70 px-3.5 py-2 text-xs font-medium text-gray-600"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </MaxWidth>
        </section>
    );
}
