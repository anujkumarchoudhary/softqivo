import { color } from "framer-motion";

export const bannerData = {
    banner: {
        label: "WEB DEVELOPMENT SERVICES",
        headingParts: [{ text: "Build Powerful Web Solutions with SoftQivo", color:"#000000", weight:600 }],
        description: "From custom business websites to advanced web applications, we design and develop scalable, high-performance digital solutions that help your business grow.",
        button: "Get Started",
        button2: "Learn More",
        keyHighlights:[{icon:"/images/service/icons/icon_1.png",text:"Fast Performance"}, {icon:"/images/service/icons/icon_2.png",text:"Secure & Reliable"}, {icon:"/images/service/icons/icon_3.png",text:"Fully Responsive"}, {icon:"/images/service/icons/icon_4.png",text:"Dedicated Support"}],
        img: "/images/service/web_development.png"
    },
        services: {
      label: "What We Do",

      headingParts: [
        {
          text: "End-to-end digital solutions to",
          color: "#111118",
          style: "normal",
          weight: "600",
        },
        {
          text: " grow your business.",
          color: "#111118",
          style: "normal",
          weight: "600",
          gradient:
            "linear-gradient(90deg, #A855F7 0%, #7C3AED 50%, #2563EB 100%)",
        },
      ],

      description:
        "From strategy and design to development and deployment, we build reliable digital products that combine great experiences, scalable technology, and measurable business value.",

      list: [
        {
          title: "Web Development",
          description:
            "We build fast, responsive websites and web applications with modern technologies, clean architecture, strong security, and scalable performance across devices.",
          href: "/web-development-services",
          icon: "Code2",
        },
        {
          title: "App Development",
          description:
            "We develop intuitive mobile applications with engaging user experiences, reliable performance, scalable architecture, and business-focused features for modern platforms.",
          href: "#",
          icon: "Smartphone",
        },
        {
          title: "UI/UX Design",
          description:
            "We design intuitive digital experiences through research, clear interfaces, thoughtful interactions, and user-focused design that improves usability and engagement.",
          href: "#",
          icon: "Palette",
        },
        {
          title: "Graphi Design",
          description:
            "We build secure, scalable backend systems and APIs that power applications, connect third-party services, manage data efficiently, and support reliable performance.",
          href: "#",
          icon: "Boxes",
        },
        {
          title: "Cloud & DevOps",
          description:
            "We build reliable cloud infrastructure and DevOps workflows that improve deployment, scalability, security, monitoring, automation, and operational efficiency.",
          href: "#",
          icon: "Cloud",
        },
                {
          title: "Digital Marketing",
          description:
            "We develop custom software tailored to your business workflows, combining secure architecture, powerful functionality, integrations, and scalable technology.",
          href: "#",
          icon: "Layers3",
        },
      ],
    },
     process: {
      label: "Our Process",
      headingParts: [
        {
          text: "We don't just build.",
          color: "#ffffff",
          style: "normal",
          weight: "600",
        },
        {
          text: " We build with purpose.",
          style: "normal",
          weight: "600",
          gradient: "linear-gradient(90deg, #A855F7, #3B82F6)",

        },
      ],

      description:
        "A focused process that turns ideas into meaningful digital products — from the first conversation to continuous growth.",

      steps: [
        {
          number: "01",
          title: "Discover",
          description:
            "We start by understanding your business, your audience, and the opportunity behind your idea.",
          tag: "CLARITY",
        },
        {
          number: "02",
          title: "Define",
          description:
            "We turn ideas into a focused direction — defining the experience, structure, and technology required.",
          tag: "STRATEGY",
        },
        {
          number: "03",
          title: "Create",
          description:
            "We design and build the product with precision, combining thoughtful UX with reliable technology.",
          tag: "EXECUTION",
        },
        {
          number: "04",
          title: "Evolve",
          description:
            "We launch, learn, refine, and continue improving the product as your business moves forward.",
          tag: "GROWTH",
        },
      ],

      result: {
        label: "The Result",
        text: "A digital product that doesn't just look good —",
        highlight: " it works for your business.",
      },
    },
}