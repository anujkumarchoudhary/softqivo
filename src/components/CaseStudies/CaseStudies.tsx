
// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { ArrowUpRight, ExternalLink, MoveUpRight } from "lucide-react";

// import MaxWidth from "../layout/MaxWidth";
// import Heading from "../common/Heading";

// const caseStudies = [
//     {
//         number: "01",
//         category: "BUSINESS WEBSITE",
//         title: "Strap World",
//         description:
//             "A modern corporate website for a PET strapping manufacturer, showcasing its products, manufacturing capabilities, and global presence.",
//         image: "/images/case_studies/case_studies_1.png",
//         tags: ["Next.js", "Tailwind CSS", "Responsive Design"],
//         link: "https://strapworld.in",
//         industry: "Manufacturing",
//         type: "Corporate Website",
//     },
//     {
//         number: "02",
//         category: "SAAS APPLICATION",
//         title: "Multi-Tenant SaaS Platform",
//         description:
//             "A scalable SaaS solution designed with tenant-based architecture, role management, and centralized business operations.",
//         image: "/images/case_studies/case_studies_2.png",
//         tags: ["React.js", "Node.js", "MongoDB"],
//         link: "/contact",
//         industry: "Business Technology",
//         type: "SaaS Platform",
//     },
//     {
//         number: "03",
//         category: "TRAVEL & BOOKING",
//         title: "Travel Booking Platform",
//         description:
//             "An integrated travel solution featuring flight and hotel booking workflows, supported by scalable backend microservices.",
//         image: "/images/case_studies/case_studies_1.png",
//         tags: ["Next.js", "Node.js", "Microservices"],
//         link: "/contact",
//         industry: "Travel & Hospitality",
//         type: "Booking Platform",
//     },
// ];

// export default function CaseStudies() {
//     return (
//         <section className="relative overflow-clip bg-white py-16 md:py-24 lg:py-28">

//             <MaxWidth>

//                 {/* Section Header */}
//                 <div className="mb-16 flex flex-col justify-between gap-8 lg:mb-24 lg:flex-row lg:items-end">

//                     <div className="max-w-2xl">

//                         <Heading
//                             isAccentLine={true}
//                             label="FEATURED PROJECTS"
//                             headingParts={[
//                                 { text: "Ideas Into " },
//                                 { text: "Real Solutions." },
//                             ]}
//                             description="A closer look at the digital experiences we've built. Discover how we combine technology, creativity, and engineering to solve real business challenges."
//                         />

//                     </div>

//                     <Link
//                         href="/projects"
//                         className="group inline-flex w-fit shrink-0 items-center gap-3 border-b border-gray-300 pb-3 text-sm font-semibold text-gray-900 transition-all duration-300 hover:border-blue-600 hover:text-blue-600"
//                     >
//                         Explore All Projects

//                         <ArrowUpRight
//                             size={19}
//                             className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
//                         />
//                     </Link>

//                 </div>

//                 {/* Projects */}
//                 <div className="space-y-20 md:space-y-28">

//                     {caseStudies.map((project, index) => {

//                         const isReverse = index % 2 !== 0;

//                         return (

//                             <article
//                                 key={project.number}
//                                 className="group relative"
//                             >

//                                 <div
//                                     className={`grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16 xl:gap-20 ${
//                                         isReverse ? "" : ""
//                                     }`}
//                                 >

//                                     {/* Project Image */}
//                                     <div
//                                         className={`relative ${
//                                             isReverse ? "lg:order-2" : "lg:order-1"
//                                         }`}
//                                     >

//                                         {/* Background Number */}
//                                         <span
//                                             className={`pointer-events-none absolute -top-12 z-0 text-[110px] font-bold leading-none tracking-tighter text-blue-50 md:-top-16 md:text-[160px] ${
//                                                 isReverse
//                                                     ? "right-0"
//                                                     : "left-0"
//                                             }`}
//                                         >
//                                             {project.number}
//                                         </span>

//                                         {/* Image Container */}
//                                         <div className="relative z-10 aspect-[4/3] overflow-hidden rounded-2xl bg-[#F2F5FA]">

//                                             <Image
//                                                 src={project.image}
//                                                 alt={`${project.title} website preview`}
//                                                 fill
//                                                 priority={index === 0}
//                                                 sizes="(max-width: 1024px) 100vw, 50vw"
//                                                 className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
//                                             />

//                                             {/* Project Link */}
//                                             <a
//                                                 href={project.link}
//                                                 target={
//                                                     project.link.startsWith("http")
//                                                         ? "_blank"
//                                                         : undefined
//                                                 }
//                                                 rel={
//                                                     project.link.startsWith("http")
//                                                         ? "noopener noreferrer"
//                                                         : undefined
//                                                 }
//                                                 aria-label={`View ${project.title}`}
//                                                 className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-gray-900 shadow-lg transition-all duration-300 hover:scale-110 hover:bg-blue-600 hover:text-white"
//                                             >
//                                                 <ExternalLink size={20} />
//                                             </a>

//                                         </div>

//                                         {/* Image Bottom Accent */}
//                                         <div
//                                             className={`absolute -bottom-3 z-0 h-3 w-2/3 rounded-full bg-blue-600/10 ${
//                                                 isReverse ? "right-8" : "left-8"
//                                             }`}
//                                         />

//                                     </div>

//                                     {/* Project Details */}
//                                     <div
//                                         className={`relative z-10 ${
//                                             isReverse ? "lg:order-1" : "lg:order-2"
//                                         }`}
//                                     >

//                                         {/* Category */}
//                                         <div className="mb-7 flex items-center gap-3">

//                                             <span className="h-2 w-2 rounded-full bg-blue-600" />

//                                             <span className="text-xs font-bold tracking-[0.2em] text-blue-600">
//                                                 {project.category}
//                                             </span>

//                                         </div>

//                                         {/* Project Title */}
//                                         <h3 className="max-w-xl text-3xl font-bold leading-tight tracking-tight text-gray-950 transition-colors duration-300 group-hover:text-blue-600 md:text-4xl xl:text-5xl">
//                                             {project.title}
//                                         </h3>

//                                         {/* Description */}
//                                         <p className="mt-6 max-w-lg text-base leading-8 text-gray-600">
//                                             {project.description}
//                                         </p>

//                                         {/* Project Information */}
//                                         <div className="mt-8 grid max-w-lg grid-cols-2 gap-6 border-y border-gray-100 py-6">

//                                             <div>
//                                                 <span className="text-xs font-semibold tracking-wider text-gray-400">
//                                                     INDUSTRY
//                                                 </span>

//                                                 <p className="mt-2 text-sm font-semibold text-gray-900">
//                                                     {project.industry}
//                                                 </p>
//                                             </div>

//                                             <div>
//                                                 <span className="text-xs font-semibold tracking-wider text-gray-400">
//                                                     PROJECT TYPE
//                                                 </span>

//                                                 <p className="mt-2 text-sm font-semibold text-gray-900">
//                                                     {project.type}
//                                                 </p>
//                                             </div>

//                                         </div>

//                                         {/* Technology */}
//                                         <div className="mt-7">

//                                             <span className="text-xs font-bold tracking-wider text-gray-400">
//                                                 TECHNOLOGIES USED
//                                             </span>

//                                             <div className="mt-4 flex flex-wrap gap-2">

//                                                 {project.tags.map((tag) => (

//                                                     <span
//                                                         key={tag}
//                                                         className="rounded-full border border-gray-200 px-4 py-2 text-xs font-medium text-gray-600 transition-colors duration-300 group-hover:border-blue-200"
//                                                     >
//                                                         {tag}
//                                                     </span>

//                                                 ))}

//                                             </div>

//                                         </div>

//                                         {/* View Project */}
//                                         <a
//                                             href={project.link}
//                                             target={
//                                                 project.link.startsWith("http")
//                                                     ? "_blank"
//                                                     : undefined
//                                             }
//                                             rel={
//                                                 project.link.startsWith("http")
//                                                     ? "noopener noreferrer"
//                                                     : undefined
//                                             }
//                                             className="group/link mt-9 inline-flex items-center gap-3 text-sm font-bold text-gray-950 transition-colors duration-300 hover:text-blue-600"
//                                         >
//                                             View Case Study

//                                             <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 transition-all duration-300 group-hover/link:border-blue-600 group-hover/link:bg-blue-600 group-hover/link:text-white">
//                                                 <MoveUpRight size={17} />
//                                             </span>
//                                         </a>

//                                     </div>

//                                 </div>

//                             </article>

//                         );
//                     })}

//                 </div>

//                 {/* Bottom CTA */}
//                 <div className="relative mt-24 overflow-hidden rounded-2xl border border-blue-100 bg-[#F5F8FF] px-7 py-12 md:px-12 md:py-14">

//                     <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border-[35px] border-blue-100/50" />

//                     <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">

//                         <div>

//                             <span className="text-xs font-bold tracking-[0.2em] text-blue-600">
//                                 LET'S BUILD SOMETHING
//                             </span>

//                             <h3 className="mt-4 text-2xl font-bold text-gray-950 md:text-4xl">
//                                 Have an idea worth building?
//                             </h3>

//                             <p className="mt-3 max-w-xl text-sm leading-7 text-gray-600 md:text-base">
//                                 Let's turn your vision into a powerful digital solution.
//                             </p>

//                         </div>

//                         <Link
//                             href="/contact"
//                             className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-lg bg-blue-600 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700"
//                         >
//                             Start Your Project

//                             <ArrowUpRight
//                                 size={19}
//                                 className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
//                             />
//                         </Link>

//                     </div>

//                 </div>

//             </MaxWidth>

//         </section>
//     );
// }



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
        title: "Strap World",
        description:
            "A modern business website for a PET strapping manufacturer, built to showcase products, strengthen its digital presence, and generate business enquiries.",
        image: "/images/case_studies/case_studies_1.png",
        tags: ["Next.js", "Tailwind CSS", "Responsive Design"],
        link: "https://strapworld.in",
        external: true,
        background: "#EAF3EF",
    },
    {
        number: "02",
        category: "SAAS APPLICATION",
        title: "Multi-Tenant SaaS Platform",
        description:
            "A scalable SaaS platform featuring tenant-based architecture, role management, and centralized business operations.",
        image: "/images/case_studies/case_studies_2.png",
        tags: ["React.js", "Node.js", "MongoDB"],
        link: "/contact",
        external: false,
        background: "#EFEDFF",
    },
    {
        number: "03",
        category: "TRAVEL & BOOKING",
        title: "Travel Booking Platform",
        description:
            "A travel booking solution with flight and hotel booking workflows powered by backend microservices.",
        image: "/images/case_studies/case_studies_1.png",
        tags: ["Next.js", "Node.js", "Microservices"],
        link: "/contact",
        external: false,
        background: "#FFF1E8",
    },
];

export default function CaseStudies() {
    return (
        <section className="relative overflow-clip bg-white py-20 lg:py-32">
            <MaxWidth>
                <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

                    {/* LEFT STICKY CONTENT */}
                    <div className="self-start lg:sticky lg:top-28">
                        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold tracking-wider text-blue-700">
                            <span className="h-2 w-2 rounded-full bg-blue-600" />
                            OUR SELECTED WORK
                        </span>

                        <Heading
                            isAccentLine={true}
                            label="CASE STUDIES"
                            headingParts={[
                                { text: "Ideas turned into " },
                                { text: "digital experiences",  },
                            ]}
                            description="Explore how we turn business challenges into modern digital solutions through thoughtful design and reliable technology."
                        />

                        <p className="mt-7 max-w-md text-base leading-7 text-gray-500">
                            From business websites to scalable SaaS platforms,
                            we build digital products designed to solve real
                            problems and support business growth.
                        </p>

                        <Link
                            href="/contact"
                            className="mt-9 inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-700"
                        >
                            Start Your Project
                            <ArrowUpRight size={18} />
                        </Link>

                        <div className="mt-14 hidden border-t border-gray-200 pt-6 lg:block">
                            <p className="text-sm text-gray-400">
                                Selected projects
                            </p>
                            <p className="mt-1 text-3xl font-semibold text-gray-900">
                                01 — 03
                            </p>
                        </div>
                    </div>

                    {/* RIGHT STICKY PROJECT CARDS */}
                    <div className="relative space-y-10 lg:space-y-0">
                        {caseStudies.map((project, index) => (
                            <article
                                key={project.number}
                                className="relative lg:sticky lg:mb-8"
                                style={{
                                    top: `${112 + index * 22}px`,
                                    zIndex: index + 1,
                                }}
                            >
                                <div
                                    className="overflow-hidden rounded-[28px] border border-gray-200 shadow-[0_15px_50px_rgba(20,35,70,0.08)]"
                                    style={{
                                        backgroundColor: project.background,
                                    }}
                                >
                                    {/* CARD HEADER */}
                                    <div className="flex items-center justify-between px-6 pt-6 sm:px-8 sm:pt-8">
                                        <span className="rounded-full bg-white/80 px-4 py-2 text-[11px] font-bold tracking-wider text-gray-600">
                                            {project.category}
                                        </span>

                                        <span className="text-3xl font-semibold text-gray-400/60">
                                            {project.number}
                                        </span>
                                    </div>

                                    {/* PROJECT IMAGE */}
                                    <div className="relative mx-5 mt-6 aspect-[16/10] overflow-hidden rounded-2xl bg-white sm:mx-8">
                                        <Image
                                            src={project.image}
                                            alt={project.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 55vw"
                                            className="object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                                        />
                                    </div>

                                    {/* CARD CONTENT */}
                                    <div className="px-6 pb-7 pt-6 sm:px-8 sm:pb-9">
                                        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                                            <div className="max-w-lg">
                                                <h3 className="text-2xl font-semibold tracking-tight text-gray-950 sm:text-3xl">
                                                    {project.title}
                                                </h3>

                                                <p className="mt-3 text-sm leading-7 text-gray-600">
                                                    {project.description}
                                                </p>
                                            </div>

                                            <Link
                                                href={project.link}
                                                target={project.external ? "_blank" : undefined}
                                                rel={project.external ? "noopener noreferrer" : undefined}
                                                aria-label={`View ${project.title}`}
                                                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-gray-900 transition-all duration-300 hover:bg-blue-600 hover:text-white"
                                            >
                                                {project.external ? (
                                                    <ExternalLink size={20} />
                                                ) : (
                                                    <ArrowUpRight size={22} />
                                                )}
                                            </Link>
                                        </div>

                                        {/* TECHNOLOGY TAGS */}
                                        <div className="mt-6 flex flex-wrap gap-2">
                                            {project.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="rounded-full border border-gray-300/70 bg-white/70 px-3.5 py-2 text-xs font-medium text-gray-700"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </MaxWidth>
        </section>
    );
}




