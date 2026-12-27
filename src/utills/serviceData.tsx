import { color } from "framer-motion";

export const serviceData = {
  banner: {
    label: "WEB DEVELOPMENT SERVICES",
    headingParts: [{ text: "Build Powerful Web Solutions with SoftQivo", color: "#000000", weight: 600 }],
    description: "From custom business websites to advanced web applications, we design and develop scalable, high-performance digital solutions that help your business grow.",
    button: "Get Started",
    button2: "Learn More",
    keyHighlights: [{ icon: "/images/service/icons/icon_1.png", text: "Fast Performance" }, { icon: "/images/service/icons/icon_2.png", text: "Secure & Reliable" }, { icon: "/images/service/icons/icon_3.png", text: "Fully Responsive" }, { icon: "/images/service/icons/icon_4.png", text: "Dedicated Support" }],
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
          "We build modern, responsive, and scalable websites tailored to your business needs, combining performance, security, and seamless functionality.",
        href: "/web-development-services",
        icon: "Code2",
      },
      // {
      //   title: "Frontend Development",
      //   description:
      //     "We create interactive and responsive user interfaces using React.js, Next.js, and modern frontend technologies for seamless user experiences.",
      //   href: "#",
      //   icon: "Monitor",
      // },
      // {
      //   title: "Backend Development",
      //   description:
      //     "We develop robust backend systems, business logic, database architecture, and secure server-side solutions built for performance and scalability.",
      //   href: "#",
      //   icon: "Server",
      // },
      {
        title: "Full-Stack Development",
        description:
          "We build complete web applications by combining modern frontend technologies, powerful backend systems, databases, and third-party integrations.",
        href: "#",
        icon: "Layers3",
      },
      {
        title: "SaaS Application Development",
        description:
          "We develop scalable SaaS platforms with multi-tenant architecture, subscription management, user roles, dashboards, and business automation.",
        href: "/saas-development",
        icon: "CloudCog",
      },
      {
        title: "API Development & Integration",
        description:
          "We build secure REST APIs and GraphQL services, integrate third-party platforms, and connect applications for seamless data exchange.",
        href: "#",
        icon: "Workflow",
      },
      {
        title: "E-commerce Development",
        description:
          "We develop custom e-commerce platforms with product management, secure payment gateways, order processing, and streamlined shopping experiences.",
        href: "#",
        icon: "ShoppingCart",
      },
      {
        title: "Custom Software Development",
        description:
          "We create tailored software solutions that automate business workflows, solve operational challenges, and support your unique business requirements.",
        href: "#",
        icon: "Blocks",
      },
      {
        title: "CMS Development",
        description:
          "We build flexible content management systems that make it easy to manage website content, media, pages, and digital experiences.",
        href: "#",
        icon: "FileCode",
      },
      {
        title: "Cloud & DevOps",
        description:
          "We implement cloud infrastructure, CI/CD pipelines, automated deployments, monitoring, and scalable hosting environments.",
        href: "#",
        icon: "Cloud",
      },
      {
        title: "Website Maintenance & Optimization",
        description:
          "We improve website speed, security, SEO performance, and reliability through ongoing maintenance and technical optimization.",
        href: "#",
        icon: "Gauge",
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