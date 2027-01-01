"use client";
import React from "react";
import MaxWidth from "./MaxWidth";
import { footerMenuData } from "@/src/data/menu";
import Icon from "@/src/utills/iconMap ";
import Image from "next/image";
import FinalCTA from "../FinalCTA";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#121417]">
      {/* Purple localized glow + grid */}
      {/* <div className="pointer-events-none absolute -left-24 -top-24 h-[420px] w-[520px] opacity-70">
        <div className="absolute inset-0 rounded-full bg-purple-600/[0.12] blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `
          linear-gradient(rgba(168,85,247,0.8) 1px, transparent 1px),
          linear-gradient(90deg, rgba(168,85,247,0.8) 1px, transparent 1px)
        `,
            backgroundSize: "45px 45px",
            maskImage:
              "radial-gradient(ellipse at center, black 0%, transparent 72%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 0%, transparent 72%)",
          }}
        />
      </div> */}

      {/* Blue localized glow + grid */}
      {/* <div className="pointer-events-none absolute -bottom-28 -right-24 h-[420px] w-[520px] opacity-70">
        <div className="absolute inset-0 rounded-full bg-blue-600/[0.12] blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `
          linear-gradient(rgba(37,99,235,0.8) 1px, transparent 1px),
          linear-gradient(90deg, rgba(37,99,235,0.8) 1px, transparent 1px)
        `,
            backgroundSize: "45px 45px",
            maskImage:
              "radial-gradient(ellipse at center, black 0%, transparent 72%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 0%, transparent 72%)",
          }}
        />
      </div> */}
      <MaxWidth className="pt-10 md:pt-12 lg:pt-20 pb-4 md:pb-6 lg:pb-8 space-y-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[25%_65%] justify-between lg:gap-4 ">
          {/* Brand */}
          <div className="-mt-4">
            <Image
              src="/new_logo.png"
              width={245}
              height={50}
              alt="logo"
              style={{
                width: "clamp(180px, 18vw, 245px)",
                height: "auto",
              }}
            />

            <p className="mt-2 text-[16px] leading-7 text-white/70">
              We build scalable digital solutions, modern web applications, and
              custom software.
            </p>
            {/* Social Icons */}
            <div className="mt-7 flex items-center gap-3">
              <div className="group"><a
                href="https://www.linkedin.com/company/softqivo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FaLinkedinIn"
                className="flex h-12 w-12 items-center justify-center rounded-[10px] border border-white/15 transition group-hover:border-white hover:bg-white hover:text-black"
              >
                <Icon name="FaLinkedinIn" size={25} className="text-white group-hover:text-black" />
              </a></div>

              <div className="group"><a
                href="https://www.instagram.com/softqivo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FaInstagram"
                className="flex h-12 w-12 items-center justify-center rounded-[10px] border border-white/15 transition group-hover:border-white hover:bg-white hover:text-black"
              >
                <Icon name="FaInstagram" size={25} className="text-white group-hover:text-black" />
              </a></div>

              <div className="group"><a
                href="https://x.com/softqivo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SoftQivo on X"
                className="flex h-12 w-12 items-center justify-center rounded-[10px] border border-white/15 transition group-hover:border-white hover:bg-white hover:text-black"
              >
                <Icon name="FaTwitter" size={25} className="text-white group-hover:text-black" />
              </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[25%_35%_45%] space-y-10">
            {/* Quick Links */}
            <div>
              <h3 className="mb-5 text-[22px] uppercase text-white font-medium">
                Quick Links
              </h3>

              <ul className="space-y-2">
                {footerMenuData.slice(0, 5).map((menu, idx) => (
                  <li key={idx}>
                    <a
                      href={`${menu.link}`}
                      className="group flex items-center gap-2 text-[16px] text-white/70 transition hover:text-white"
                    >
                      {/* <Icon
                        name="chevronRight"
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      /> */}
                      <MdOutlineKeyboardDoubleArrowRight />

                      <span>{menu.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* service Links */}
            <div>
              <h3 className="mb-5 text-[22px] uppercase text-white font-medium">
                Service Links
              </h3>

              <ul className="space-y-2">
                {footerMenuData.slice(5, 10).map((menu, idx) => (
                  <li key={idx}>
                    <a
                      href={`${menu.link}`}
                      className="group flex items-center gap-2 text-[16px] font-normal text-white/70 transition hover:text-white"
                    >
                      {/* <Icon
                        name="chevronRight"
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      /> */}
                      <MdOutlineKeyboardDoubleArrowRight />

                      <span className="font-normal">{menu.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="mb-5 text-[22px] uppercase text-white font-medium">
                Stay in the Loop
              </h3>
              <p className="text-[16px] text-white/80">Subscribe for market insights, latest trends, and valuable strategies.</p>


            </div>

          </div>
        </div>
        <div className="bg-white/5 w-full h-px" />
        <div className="block lg:flex justify-between">

          {/* Phone */}
          <div className="flex gap-3">
            <div className="mt-1 shrink-0">
              <Icon name="phone" size={20} className="text-white" />
            </div>



            <div>
              <p className="mb-1 text-[18px] font-medium text-white">Phone</p>

              <a
                href="tel:+919953176985"
                className="text-[16px] text-white/65 transition hover:text-white"
              >
                +91 99531 76985
              </a>
            </div>
          </div>
          {/* Email */}
          <div className="flex gap-3">
            <div className="mt-1 shrink-0">
              <Icon name="mail" size={20} className="text-white" />
            </div>

            <div>
              <p className="mb-1 text-[18px] font-medium text-white">Mail</p>

              <a
                href="mailto:softqivo@gmail.com"
                className="text-[16px] text-white/65 transition hover:text-white"
              >
                softqivo@gmail.com
              </a>
            </div>
          </div>
          {/* Address */}
          <div className="flex gap-3">
            <Icon name="location" size={20} className="mt-1 shrink-0 text-white" />

            <a
              href="https://share.google/E7oFNNvoY9Nm77Ais"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <p className="mb-1 text-[18px] font-medium text-white">
                Head Office
              </p>

              <p className="text-[16px] lg:text-[16px] leading-7 text-white/65 transition-colors group-hover:text-white">
                A-21, 2nd Floor, BSI Business Park, Sector-63, <br className="hidden lg:block" /> Noida, Uttar Pradesh, India
              </p>
            </a>
          </div>


        </div>
        <div className="bg-white/5 w-full h-px" />
        <div className="flex flex-col items-center justify-between gap-3  text-sm text-white/50 md:flex-row">
          <p>© {new Date().getFullYear()} SoftQivo Technology. All rights reserved.</p>

          <div className="flex gap-5">
            <a href="/privacy-policy" className="transition hover:text-white">
              Privacy Policy
            </a>

            <a href="/terms-of-service" className="transition hover:text-white">
              Terms & Conditions
            </a>
          </div>
        </div>
      </MaxWidth>

      {/* Bottom Bar */}
      {/* <div className="border-t border-white/10">
        <MaxWidth className="flex flex-col items-center justify-between gap-3 py-5 text-sm text-white/50 md:flex-row">
    
        </MaxWidth>
      </div> */}
    </footer>
  );
};

export default Footer;
