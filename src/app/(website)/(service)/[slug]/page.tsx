import { serviceData } from '@/src/utills/serviceData'
import CommonBanner from '@/src/components/CommonBanner'
import FinalCTA from '@/src/components/FinalCTA'
import WhySoftQivo from '@/src/components/WhySoftQivo'
import ProcessSection2 from '@/src/components/ProcessSection2'
import OurServices from '@/src/components/OurServices'
import JsonLd from '@/@core/lib/schema/JsonLd'
import { servicePageSchema } from '@/@core/lib/schema/pages/servicePageSchema'
import ServiceBanner from '@/src/components/common/ServiceBanner'
import Services from '@/src/components/Services'
import FAQ from '@/src/components/FAQ'
import Feedback from '@/src/components/Feedback'
import ProcessSection3 from '@/src/components/ProcessSection3'
import OurProcess from '@/src/components/OurProcess/OurProcess'
import CaseStudies from '@/src/components/CaseStudies/CaseStudies'
import CaseStudies_01 from '@/src/components/CaseStudies/CaseStudies_01'
import CaseStudies_02 from '@/src/components/CaseStudies/CaseStudies_02'

import type { Metadata } from "next";
import WebDevelopmentServices from '@/src/components/Services/WebDevelopmentServices'

export const metadata: Metadata = {
    title: "Web Development Services | Custom Website Development – SoftQivo",
    description:
        "SoftQivo builds modern, responsive, and SEO-friendly websites using Next.js, React, and Node.js. Get custom web development solutions for your business.",
    keywords: [
        "web development company",
        "website development services",
        "custom web development",
        "Next.js development",
        "React.js development",
        "business website development",
        "full-stack development",
        "SoftQivo",
    ],
    alternates: {
        canonical: "/web-development-services",
    },
    openGraph: {
        title: "Custom Web Development Services | SoftQivo",
        description:
            "Build a powerful online presence with modern, responsive, and scalable website development solutions from SoftQivo Technology.",
        url: "/web-development-services",
        siteName: "SoftQivo Technology",
        type: "website",
        images: [
            {
                url: "https://softqivo.com/images/og/web-development.png",
                width: 1200,
                height: 630,
                alt: "Web Development Services – SoftQivo Technology",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Custom Web Development Services | SoftQivo",
        description:
            "Modern, responsive, and scalable website development solutions for your business.",
        images: ["https://softqivo.com/images/og/web-development.png"],
    },
};
const page = () => {
  const { banner, services, process } = serviceData

  return (
    <>
      <JsonLd data={servicePageSchema} />
      <div>
        <ServiceBanner data={banner} />
        <Services data={services} />
        {/* <WebDevelopmentServices/> */}
        <CaseStudies_02 />
        <WhySoftQivo />
        <OurProcess />
        <Feedback />
        <FAQ />
                <FinalCTA />

      </div>
    </>
  )
}

export default page