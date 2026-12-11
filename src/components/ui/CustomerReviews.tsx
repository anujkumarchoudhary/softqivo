"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star, Quote, CheckCircle2 } from "lucide-react";

const reviews = [
  {
    name: "Rahul Sharma",
    role: "Business Owner",
    initials: "RS",
    color: "bg-blue-600",
    review:
      "SoftQivo delivered an excellent website with a smooth user experience. Their team understood our requirements perfectly.",
  },
  {
    name: "Priya Verma",
    role: "Startup Founder",
    initials: "PV",
    color: "bg-purple-600",
    review:
      "Great development experience! The communication, design and technical execution were impressive.",
  },
  {
    name: "Amit Kumar",
    role: "Project Manager",
    initials: "AK",
    color: "bg-emerald-600",
    review:
      "Professional team with a strong understanding of modern web technologies and business requirements.",
  },
];

const CustomerReviews = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const review = reviews[activeIndex];

  return (
    <div className="mt-12 lg:mt-16 max-w-[520px]">

      {/* Heading */}
      <div className="flex items-center gap-2 mb-4">
        <div className="flex -space-x-2">
          {reviews.map((item, index) => (
            <div
              key={index}
              className={`${item.color} h-8 w-8 rounded-full border-2 border-white flex items-center justify-center text-white text-[10px] font-semibold`}
            >
              {item.initials}
            </div>
          ))}
        </div>

        <div>
          <p className="text-sm font-semibold text-gray-900">
            Trusted by businesses
          </p>
          <p className="text-[11px] text-gray-500">
            Building digital experiences
          </p>
        </div>
      </div>

      {/* Review Card */}
      <div className="relative min-h-[130px] rounded-2xl border border-gray-200 bg-white/80 p-5 shadow-sm backdrop-blur-sm overflow-hidden">

        <Quote
          size={30}
          className="absolute right-5 top-4 text-gray-100"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.45 }}
          >
            {/* Stars */}
            <div className="flex gap-1 mb-3">
              {[...Array(5)].map((_, index) => (
                <Star
                  key={index}
                  size={13}
                  fill="#FBBF24"
                  stroke="#FBBF24"
                />
              ))}
            </div>

            {/* Review */}
            <p className="text-sm leading-6 text-gray-600">
              "{review.review}"
            </p>

            {/* User */}
            <div className="flex items-center gap-3 mt-4">
              <div
                className={`${review.color} h-9 w-9 rounded-full flex items-center justify-center text-white text-xs font-semibold`}
              >
                {review.initials}
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-900">
                  {review.name}
                </p>
                <p className="text-xs text-gray-500">
                  {review.role}
                </p>
              </div>

              <div className="ml-auto flex items-center gap-1 text-xs text-green-600">
                <CheckCircle2 size={13} />
                <span>Client</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Progress Indicators */}
        <div className="flex gap-1.5 mt-4">
          {reviews.map((_, index) => (
            <div
              key={index}
              className="h-1 rounded-full bg-gray-100 flex-1 overflow-hidden"
            >
              <motion.div
                className="h-full bg-purple-500 rounded-full"
                initial={{ width: "0%" }}
                animate={{
                  width: activeIndex === index ? "100%" : "0%",
                }}
                transition={{
                  duration: activeIndex === index ? 4 : 0,
                  ease: "linear",
                }}
              />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default CustomerReviews;