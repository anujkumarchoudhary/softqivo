"use client";

import Image from "next/image";
import MaxWidth from "../layout/MaxWidth";
import { useInViewOnce } from "@/src/hooks/useInViewOnce";
import { staticData } from "@/src/utills/Data";

import SaveAndCancel from "./SaveAndCancel";
import { useResponsive } from "@/src/hooks/useResponsive";
import img_1 from "../../../public/images/partner/Better-Business-Bureau.png";
import img_2 from "../../../public/images/partner/clutch.png";
import BackgroundEffects from "../BackgroundEffects";
import { useState } from "react";
import GetEnquiryForm from "../form/GetEnquiryForm";
import { Sparkles } from "lucide-react";
import CustomerCommunity from "../ui/CustomerCommunity";
import Icon from "@/src/utills/iconMap ";
import { BsCodeSlash } from "react-icons/bs";

const partners = [
    {
        name: "AWS",
        image: img_1,
    },
    {
        name: "AWS",
        image: img_2,
    },
    // {
    //   name: "DigitalOcean",
    //   image: img_2,
    // },
    // {
    //   name: "Google",
    //   image: img_3,
    // },
    // {
    //   name: "Microsoft",
    //   image: img_4,
    // },
    // {
    //   name: "Vercel",
    //   image: img_5,
    // },
];

const ServiceBanner = ({ data }: any) => {
    const [open, setOpen] = useState(false);
    const { isMobile, isTablet, isDesktop } = useResponsive();
    const { ref, isVisible } = useInViewOnce<HTMLDivElement>();
    const { label, headingParts, description, button, button2 } =
        staticData?.home?.banner;

    return (
        <section
            ref={ref}
            id="hero-banner"
            className="h-fit pt-12 lg:h-screen w-full overflow-hidden bg-white bg-center bg-no-repeat"
        // style={{
        //   backgroundImage:
        //     "url('/images/home/modern-software-development-vector-24033583 (1).avif')",
        // }}
        >
            {/* <div className="absolute top-0 left-0 w-full h-full bg-linear-to-r from-black/60 via-black/60 to-transparent" /> */}

            {/* Content */}
            <MaxWidth className="my-auto lg:absolute lg:top-1/2 lg:left-1/2 lg:-translate-y-1/2 lg:-translate-x-1/2 pt-20">
                <div className="grid  grid-cols-1 lg:grid-cols-[45%_55%] justify-between md:gap-2 z-10">
                    <div className="space-y-10 my-auto">
                        <div className="block">
                            <div className={` space-y-3  `}>
                                {/* Label */}
                                {label && (
                                    <div
                                        className={``}
                                    >
                                        {<div className={`flex items-center gap-5 justify-center lg:justify-normal`}>
                                            <span
                                                className="
                              flex
                              h-8
                              w-8
                              items-center
                              justify-center
                              rounded-full
                              border
                              border-black/10
                              bg-white/[0.04]
                            "
                                            >
                                                <BsCodeSlash className="h-3.5 w-3.5 text-purple-600"  />
                                                {/* <Sparkles className="h-3.5 w-3.5 text-purple-400" /> */}
                                            </span>
                                            <span
                                                className={`
                      uppercase inline-block
                      rounded-full
                      bg-transparent
                      px-0 py-2
                      text-[10px]
                      lg:text-[12px]
                      tracking-[0.25em]
                      font-semibold
                    `}
                                                style={{
                                                    color: "#000000",
                                                }}
                                            >
                                                {data?.label}
                                            </span>
                                        </div>}

                                    </div>
                                )}


                                {/* Heading */}
                                <h1 className="text-4xl md:text-5xl text-center lg:text-left lg:text-[clamp(2.15rem,5vw,3.5rem)] leading-tight font-semibold text-white">
                                    {data?.headingParts?.map((part: any, index: number) => (
                                        <span
                                            key={index}
                                            style={{
                                                color: part.color || "#FFFFFF",
                                                fontFamily:
                                                    part.font === "playfair"
                                                        ? "var(--font-playfair)"
                                                        : "inherit",
                                                fontStyle: part.style || "normal",
                                                fontWeight: part.weight || "400",
                                            }}
                                        >
                                            {part.text}
                                        </span>
                                    ))}
                                </h1>

                                {/* Description */}
                                {data?.description && (
                                    <p
                                        className={`
                    leading-8
                    text-center lg:text-left
                    mt-6 lg:mt-8
                  `}
                                        style={{
                                            color: "#000000",
                                        }}
                                    >
                                        {data?.description}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Buttons */}
                        <div
                            className={`flex gap-4}`}
                        >
                            <SaveAndCancel
                                saveText="Start a Project"
                                cancelText="Explore Our Work"
                                handleClick={() => setOpen(!open)}
                                handleClick2={() => {
                                    document
                                        .getElementById("case-studies")
                                        ?.scrollIntoView({
                                            behavior: "smooth",
                                            block: "start",
                                        });
                                }}
                                className="mx-auto lg:mx-0"
                            />
                        </div>

                        <div className="flex gap-10 mt-20">
                            {data?.keyHighlights?.map((item: any, idx: number) => {
                                return (
                                    <div key={idx} className="w-30 ">
                                        <Image src={item?.icon} width={50} height={50} alt={item.text} />
                                        <p className="text-[16px] font-medium leading-5">{item.text}</p>
                                    </div>
                                )
                            })}
                            {/* <CustomerCommunity /> */}
                        </div>
                    </div>
                    <div className="relative h-full w-full aspect-square">
                        <Image src={data?.img} alt="Banner Image" fill className="object-contain" />
                    </div>
                </div>
            </MaxWidth>
            <GetEnquiryForm isOpen={open} handleClose={() => setOpen(false)} />
        </section>
    );
};

export default ServiceBanner;
