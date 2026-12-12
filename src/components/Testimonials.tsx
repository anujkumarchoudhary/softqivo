
"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import MaxWidth from "./layout/MaxWidth";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Business Owner",
    company: "Healthcare Solutions",
    review:
      "Working with SoftQivo was a great experience. Their team understood our requirements perfectly and delivered a modern, reliable and user-friendly digital solution. Their attention to detail and commitment to quality made the entire process seamless.",
    rating: 5,
    image: "/images/testimonials/client-1.webp",
  },
  {
    name: "Rahul Mehta",
    role: "Founder",
    company: "Technology Startup",
    review:
      "SoftQivo transformed our idea into a powerful digital product. The development process was smooth, communication was excellent, and the final platform exceeded our expectations. Highly recommended for custom software development.",
    rating: 5,
    image: "/images/testimonials/client-2.webp",
  },
  {
    name: "Ananya Verma",
    role: "Marketing Director",
    company: "Digital Business",
    review:
      "The team delivered an excellent website with impressive performance and a clean user experience. They were professional, responsive and focused on delivering the right solution for our business.",
    rating: 5,
    image: "/images/testimonials/client-3.webp",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const current = testimonials[active];

  const next = () => {
    setActive((prev) => (prev + 1) % testimonials.length);
  };

  const previous = () => {
    setActive(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const secondary =
    testimonials[(active + 1) % testimonials.length];

  return (
    <section className="relative overflow-hidden bg-[#f7f7fa] py-20 md:py-28">

      {/* Background decoration */}
      <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-purple-200/30 blur-[120px]" />
      <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-blue-200/30 blur-[120px]" />

      <MaxWidth className="relative mx-auto  px-5 md:px-10">

        {/* Main Container */}
        <div className="rounded-[28px] bg-white p-6 shadow-[0_15px_60px_rgba(0,0,0,0.06)] sm:p-10 md:rounded-[40px] md:p-14 lg:p-16">

          {/* Header */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-6 md:mb-10">

            <div>
              {/* <span className="mb-3 block text-xs font-semibold uppercase tracking-[3px] text-purple-600">
                Client Testimonials
              </span> */}

              <h2 className="text-3xl font-bold tracking-tight text-[#101828] md:text-4xl lg:text-[48px]">
                What Our{" "}
                <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Clients Say
                </span>
              </h2>

              <p className="mt-3 text-sm text-gray-500 md:text-base">
                Building trust through technology and meaningful partnerships.
              </p>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-4">

              <span className="mr-2 text-sm font-medium text-gray-500">
                <span className="text-purple-600">
                  {String(active + 1).padStart(2, "0")}
                </span>
                {" / "}
                {String(testimonials.length).padStart(2, "0")}
              </span>

              <button
                onClick={previous}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-purple-200 text-purple-600 transition-all hover:bg-purple-600 hover:text-white md:h-12 md:w-12"
              >
                <ArrowLeft size={19} />
              </button>

              <button
                onClick={next}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-purple-600 text-white shadow-lg shadow-purple-200 transition-all hover:bg-blue-600 md:h-12 md:w-12"
              >
                <ArrowRight size={19} />
              </button>
            </div>
          </div>

          {/* Testimonial Card */}
          <div className="grid overflow-hidden rounded-3xl bg-[#f8f7fc] lg:grid-cols-[1.3fr_0.9fr]">

            {/* Review Content */}
            <div className="flex flex-col justify-between p-7 md:p-10 lg:p-12">

              <div>
                <Quote
                  size={38}
                  className="mb-6 fill-purple-600 text-purple-600"
                />

                <p
                  key={active}
                  className="max-w-2xl text-lg leading-[1.8] text-gray-700 transition-all md:text-xl lg:text-[21px]"
                >
                  {current.review}
                </p>
              </div>

              {/* Client Details */}
              <div className="mt-10 flex flex-wrap items-end justify-between gap-5">

                <div>
                  <h3 className="text-base font-bold text-[#101828]">
                    {current.name}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {current.role}, {current.company}
                  </p>
                </div>

                <div>
                  <div className="mb-1 flex gap-1">
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <Star
                        key={i}
                        size={17}
                        className="fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>

                  <span className="text-xs font-medium text-gray-500">
                    {current.rating}.0 - Star Rating
                  </span>
                </div>

              </div>
            </div>

            {/* Client Images */}
            <div className="flex min-h-[280px] items-end justify-center gap-5 px-6 pt-8 md:min-h-[340px] md:gap-7 lg:justify-end lg:px-10">

              {/* Main Client */}
              <div className="relative h-[230px] w-[58%] max-w-[230px] overflow-hidden rounded-t-[24px] rounded-b-[12px] bg-[#e4e0f3] md:h-[300px]">
                <Image
                  src={current.image}
                  alt={current.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 58vw, 230px"
                  className="object-cover object-top"
                />
              </div>

              {/* Secondary Client */}
              <div className="relative mb-0 h-[125px] w-[30%] max-w-[145px] overflow-hidden rounded-t-[18px] rounded-b-[10px] bg-[#e5eaf5] md:h-[150px]">
                <Image
                  src={secondary.image}
                  alt={secondary.name}
                  fill
                  sizes="(max-width: 768px) 30vw, 145px"
                  className="object-cover object-top"
                />
              </div>

            </div>
          </div>

          {/* Bottom indicator */}
          <div className="mt-7 flex justify-center gap-2">
            {testimonials.map((item, index) => (
              <button
                key={item.name}
                onClick={() => setActive(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  active === index
                    ? "w-9 bg-purple-600"
                    : "w-3 bg-gray-200 hover:bg-purple-300"
                }`}
              />
            ))}
          </div>

        </div>
      </MaxWidth>
    </section>
  );
}
