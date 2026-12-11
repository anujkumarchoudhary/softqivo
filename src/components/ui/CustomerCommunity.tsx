
"use client";

import { Code2, CheckCircle2, Sparkles } from "lucide-react";

const users = [
  { initials: "AK", color: "bg-blue-600" },
  { initials: "RS", color: "bg-purple-600" },
  { initials: "PM", color: "bg-emerald-600" },
  { initials: "JD", color: "bg-orange-500" },
];

const CustomerCommunity = () => {
  return (
    <div className="hidden pt-8 lg:block">
      <div className="flex items-center gap-5">

        {/* Animated Avatars */}
        <div className="flex -space-x-3">
          {users.map((user, index) => (
            <div
              key={index}
              className={`${user.color} relative flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-white text-xs font-bold text-white shadow-md animate-float`}
              style={{
                animationDelay: `${index * 0.25}s`,
              }}
            >
              {user.initials}
            </div>
          ))}
        </div>

        {/* Community Text */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-gray-900">
              Growing Through Technology
            </span>

            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
          </div>

          <p className="text-xs text-gray-500">
            Building meaningful digital experiences.
          </p>
        </div>
      </div>

      {/* Floating Technology Badge */}
      <div className="ml-8 mt-6 inline-flex animate-float-slow items-center gap-3 rounded-full border border-gray-100 bg-white px-4 py-3 shadow-lg">

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-50">
          <Code2 className="h-4 w-4 text-purple-600" />
        </div>

        <div>
          <p className="text-xs font-semibold text-gray-900">
            Ideas into Innovation
          </p>

          <p className="text-[10px] text-gray-500">
            Software • Web • Digital Solutions
          </p>
        </div>

        <CheckCircle2 className="h-4 w-4 text-green-500" />
      </div>
    </div>
  );
};

export default CustomerCommunity;
