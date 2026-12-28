"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import MaxWidth from "../layout/MaxWidth";
import Heading from "../common/Heading";

const caseStudies = [
    {
        number: "01",
        category: "BUSINESS WEBSITE",
        headingParts: [{ text: "Strap World", }],
        description:
            "A modern digital presence for a PET strapping manufacturer, showcasing its product range and connecting with global customers.",
        image: "/images/case_studies/case_studies_1.png",
        tags: ["Next.js", "Tailwind CSS", "Responsive Design"],
        link: "https://strapworld.in",
        external: true,
        color: "#E9F2EE",
    },
    {
        number: "02",
        category: "SAAS APPLICATION",
        headingParts: [{ text: "Multi-Tenant SaaS Platform", }],
        description:
            "A scalable business platform with tenant-based architecture, role management, and centralized operations.",
        image: "/images/case_studies/case_studies_2.png",
        tags: ["React.js", "Node.js", "MongoDB"],
        link: "/contact",
        external: false,
        color: "#EFEDFF",
    },
    {
        number: "03",
        category: "TRAVEL & BOOKING",
        headingParts: [{ text: "Travel Booking Platform", }],
        description:
            "A booking platform combining flight and hotel workflows with a microservices-based backend.",
        image: "/images/case_studies/case_studies_1.png",
        tags: ["Next.js", "Node.js", "Microservices"],
        link: "/contact",
        external: false,
        color: "#FFF0E7",
    },
];

export default function CaseStudies_02() {
    return (
        <section className="bg-white py-10 md:py-12 lg:py-16">
            <MaxWidth className="space-y-10 lg:space-y-16">
                {/* SECTION HEADING */}
                <Heading
                    isAccentLine
                    isVarticle={true}
                    isButtonRightEnd={false}
                    label="OUR PORTFOLIO"
                    headingParts={[
                        { text: "Selected work & ",font:"italic", weight: 400 },
                        { text: "success stories", weight: 600 },
                    ]}
                    description="A closer look at digital experiences and software solutions we've built for different business needs."
                />

                {/* PROJECT SHOWCASE */}
                <div className="space-y-10 lg:space-y-16">
                    {caseStudies.map((project, index) => (
                        <article
                            key={project.number}
                            className="flex items-start gap-8 lg:gap-16"
                        >
                            {/* STICKY VISUAL */}
                            <div
                                className={`w-[55%] ${index % 2 !== 0 ? "lg:order-2" : ""
                                    }`}
                            >
                                <div
                                    className=" rounded-[30px] p-5 sm:p-8 lg:p-10"
                                    style={{ backgroundColor: project.color }}
                                >
                                    {/* <div className="mb-6 flex items-center justify-between">
                                        <span className="text-xs font-bold tracking-[0.2em] text-gray-500">
                                            PROJECT / {project.number}
                                        </span>
                                        <span className="h-2 w-2 rounded-full bg-blue-600" />
                                    </div> */}

                                    <div className="relative aspect-16/10 overflow-hidden rounded-2xl bg-white shadow-xl shadow-gray-900/10">
                                        <Image
                                            src={project.image}
                                            alt={project.image}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            className="object-cover object-top"
                                        />
                                    </div>

                                    {/* <div className="mt-7 flex items-center justify-between">
                                        <span className="text-sm font-medium text-gray-600">
                                            {project.category}
                                        </span>
                                        <span className="text-sm font-semibold text-gray-500">
                                            {project.number} / 03
                                        </span>
                                    </div> */}
                                </div>
                            </div>

                            {/* PROJECT DETAILS */}
                            <div
                                className={`flex w-[45%] my-auto flex-col justify-center space-y-6 py-5 lg:py-1 ${index % 2 !== 0 ? "lg:order-1" : ""
                                    }`}
                            >
                                <span className="text-sm font-bold tracking-[0.18em] text-blue-600">
                                    {project.category}
                                </span>
                                <Heading as="h3" headingParts={project.headingParts} description={project?.description} />

                                <div className="flex flex-wrap gap-2.5">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs font-medium text-gray-700"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="">
                                    <Link
                                        href={project.link}
                                        target={project.external ? "_blank" : undefined}
                                        rel={project.external ? "noopener noreferrer" : undefined}
                                        className="group inline-flex items-center gap-4 text-sm font-semibold text-gray-950"
                                    >
                                        Explore Project
                                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white transition-transform duration-300 group-hover:rotate-45">
                                            {project.external ? (
                                                <ExternalLink size={19} />
                                            ) : (
                                                <ArrowUpRight size={21} />
                                            )}
                                        </span>
                                    </Link>
                                </div>

                                <div className=" border-t border-gray-200 pt-5">
                                    <span className="text-sm text-gray-400">
                                        FEATURED PROJECT
                                    </span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </MaxWidth>
        </section>
    );
}
