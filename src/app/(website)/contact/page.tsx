import Heading from "@/src/components/common/Heading";
import CommonBanner from "@/src/components/CommonBanner";
import ContactForm from "@/src/components/form/ContactForm";
import MaxWidth from "@/src/components/layout/MaxWidth";
import { staticData } from "@/src/utills/Data";
import Image from "next/image";
import React from "react";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact SoftQivo | Discuss Your Digital Project",

  description:
    "Get in touch with SoftQivo to discuss your website, software, mobile app, UI/UX, backend, or cloud development project.",

  alternates: {
    canonical: "https://softqivo.com/contact",
  },

  openGraph: {
    title: "Contact SoftQivo | Discuss Your Digital Project",

    description:
      "Talk to SoftQivo about your next website, software, mobile application, UI/UX, backend, or cloud development project.",

    url: "https://softqivo.com/contact",

    siteName: "SoftQivo",

    type: "website",

    images: [
      {
        url: "https://softqivo.com/images/og/contact.jpg",
        width: 1200,
        height: 630,
        alt: "Contact SoftQivo",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Contact SoftQivo | Discuss Your Digital Project",

    description:
      "Talk to SoftQivo about your next website, software, mobile application, UI/UX, backend, or cloud development project.",

    images: ["https://softqivo.com/images/og/contact.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const Page = () => {
  const { label, headingParts, description, data } = staticData?.contact;
  return (
    <div className="pt-10 lg:pt-16">
      {/* <CommonBanner label="Contact us" title={"Let’s talk."} /> */}
      <MaxWidth className="py-10 md:py-12 lg:py-24 grid grid-cols-1 lg:grid-cols-[50%_45%] flex justify-between gap-[1rem] lg:gap-[4rem]">
        <div className="my-auto">
          <Heading accentColor="#000000" headingParts={headingParts} label={"label"} description={description} />
          <div className="pt-[2rem] space-y-8 w-full lg:w-[60%]">
            {data?.map((item, idx: number) => {
              return (
                <div key={idx} className="flex gap-4 ">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center">
                    <div className="flex h-6 w-6 items-center justify-center [&>svg]:h-8 [&>svg]:w-8">
                      {item?.icon}
                    </div>
                  </div>
                  <span className="space-y-2">
                    <h5>{item?.title}</h5>
                    <p>{item?.description}</p>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        <ContactForm />
      </MaxWidth>
      {/* Google Map */}
      <section className="w-full">
        <iframe
          title="SoftQivo Office Location"
          src="https://www.google.com/maps?q=Noida,Uttar%20Pradesh,India&output=embed"
          width="100%"
          height="450"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="w-full"
        />
      </section>
    </div>
  );
};

export default Page;
