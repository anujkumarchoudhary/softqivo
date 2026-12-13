"use client";

import Image from "next/image";
import MaxWidth from "../layout/MaxWidth";
import { useInViewOnce } from "@/src/hooks/useInViewOnce";
import { staticData } from "@/src/utills/Data";
import Heading from "./Heading";
// import banner_img from "../../../public/images/home/image_6.png";
import banner_img from "../../../public/images/home/image_6.png";

import SaveAndCancel from "./SaveAndCancel";
import { useResponsive } from "@/src/hooks/useResponsive";
import img_1 from "../../../public/images/partner/Better-Business-Bureau.png";
import img_2 from "../../../public/images/partner/clutch.png";
import img_3 from "../../../public/images/partner/google.png";
import img_4 from "../../../public/images/partner/microsoft.png";
import img_5 from "../../../public/images/partner/vercel.png";
import { GrSecure } from "react-icons/gr";
import { MdSecurity } from "react-icons/md";
import { SiFsecure } from "react-icons/si";
import BackgroundEffects from "../BackgroundEffects";
import { useState } from "react";
import GetEnquiryForm from "../form/GetEnquiryForm";
import bgImage from '../../../public/images/home/banner_001.jpg'
import { Sparkles } from "lucide-react";
import CustomerCommunity from "../ui/CustomerCommunity";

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
                                                <Sparkles className="h-3.5 w-3.5 text-purple-400" />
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
                                                {label}
                                            </span>
                                        </div>}

                                    </div>
                                )}


                                {/* Heading */}
                                <h1 className="text-4xl md:text-5xl text-center lg:text-left lg:text-[clamp(2.15rem,5vw,3.5rem)] leading-tight font-semibold text-white">
                                    {headingParts?.map((part, index) => (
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
                                {description && (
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
                                        {description}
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

                        <div className="hidden md:block mt-10 lg:mt-15 space-y-4">
                            <h3 className="text-dark font-semibold text-[clamp(14px,2vw,20px)] uppercase">
                                Trusted By Business Workplace
                            </h3>
                            {/* <div className="flex gap-4 lg:gap-4 ">
                {partners.map((partner, index) => (
                  <div key={index} className="flex items-center justify-center">
                    <Image
                      src={partner.image}
                      width={150}
                      height={60}
                      alt={partner.name}
                    />
                  </div>
                ))}
              </div> */}
                            <CustomerCommunity />
                        </div>
                    </div>
                    <div className="relative h-full w-full aspect-square">
                        <Image src={banner_img} alt="Banner Image" fill className="object-contain" />
                    </div>
                </div>
            </MaxWidth>
            <GetEnquiryForm isOpen={open} handleClose={() => setOpen(false)} />
        </section>
    );
};

export default ServiceBanner;
