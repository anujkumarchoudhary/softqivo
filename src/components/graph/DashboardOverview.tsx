
"use client";

import {
  Clock,
  ArrowRight,
  UserPlus,
  FileText,
  BriefcaseBusiness,
  MessageCircle,
  Trophy,
  Rocket,
  Sparkles,
} from "lucide-react";
import Image from "next/image";

type DashboardOverviewProps = {
  onViewActivities?: () => void;
  onViewClients?: () => void;
  onGetStarted?: () => void;
};

const activities = [
  {
    title: "New customer registered",
    time: "2 minutes ago",
    icon: UserPlus,
    color: "#6143F9",
    bg: "#F1EDFF",
  },
  {
    title: "Invoice #INV-2026-1248 paid",
    time: "5 minutes ago",
    icon: FileText,
    color: "#269C7D",
    bg: "#E9F8F3",
  },
  {
    title: 'New project "Website Redesign" created',
    time: "10 minutes ago",
    icon: BriefcaseBusiness,
    color: "#3985ED",
    bg: "#EDF4FF",
  },
  {
    title: "New support ticket received",
    time: "15 minutes ago",
    icon: MessageCircle,
    color: "#F28B32",
    bg: "#FFF3E8",
  },
];

const clients = [
  {
    name: "TechCorp Ltd.",
    revenue: "₹1,20,000",
    percentage: 100,
    color: "#7253EF",
    bg: "#EAE5FF",
  },
  {
    name: "Digital Solutions",
    revenue: "₹95,000",
    percentage: 79,
    color: "#3985ED",
    bg: "#E6F1FF",
  },
  {
    name: "InnoSoft Pvt. Ltd.",
    revenue: "₹72,000",
    percentage: 60,
    color: "#269C7D",
    bg: "#E4F7EF",
  },
  {
    name: "Global Trade Co.",
    revenue: "₹58,000",
    percentage: 48,
    color: "#F28B32",
    bg: "#FFF0E2",
  },
];

const RecentActivities = ({
  onView,
}: {
  onView?: () => void;
}) => (
  <div className="rounded-2xl border border-[#F0EFF7] bg-white p-4 shadow-sm">

    {/* HEADER */}
    <div className="mb-5 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <Clock size={19} className="text-[#6143F9]" />

        <h3 className="text-[16px] font-semibold text-[#000000]/90">
          Recent Activities
        </h3>
      </div>

      <button
        onClick={onView}
        className="flex items-center gap-1 whitespace-nowrap text-[11px] font-medium text-[#6143F9] hover:underline"
      >
        View All <ArrowRight size={13} />
      </button>
    </div>

    {/* ACTIVITY LIST */}
    <div className="relative space-y-3">
      <div className="absolute bottom-3 left-[5px] top-3 w-px bg-[#EAE8F2]" />

      {activities.map((activity, index) => {
        const Icon = activity.icon;

        return (
          <div
            key={index}
            className="relative flex items-center gap-3"
          >
            {/* TIMELINE DOT */}
            <div
              className="z-10 h-[10px] w-[10px] shrink-0 rounded-full border-2 border-white"
              style={{ backgroundColor: activity.color }}
            />

            {/* ICON */}
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
              style={{ backgroundColor: activity.bg }}
            >
              <Icon
                size={16}
                style={{ color: activity.color }}
              />
            </div>

            {/* CONTENT */}
            <div className="min-w-0">
              <p className="truncate text-[11px] font-medium text-[#29263B]">
                {activity.title}
              </p>

              <p className="mt-0.5 text-[10px] text-[#9290A3]">
                {activity.time}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

const TopClients = ({
  onView,
}: {
  onView?: () => void;
}) => (
  <div className="rounded-2xl border border-[#F0EFF7] bg-white p-4 shadow-sm">

    {/* HEADER */}
    <div className="mb-5 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <Trophy size={19} className="text-[#F29A29]" />

        <h3 className="text-[16px] font-semibold text-[#000000]/90">
          Top Clients
        </h3>
      </div>

      <button
        onClick={onView}
        className="flex items-center gap-1 whitespace-nowrap text-[11px] font-medium text-[#6143F9] hover:underline"
      >
        View All <ArrowRight size={13} />
      </button>
    </div>

    {/* CLIENT LIST */}
    <div className="space-y-[17px]">
      {clients.map((client, index) => (
        <div key={index} className="flex items-center gap-2.5">

          {/* CLIENT ICON */}
          <div
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
            style={{ backgroundColor: client.bg }}
          >
            <BriefcaseBusiness
              size={14}
              style={{ color: client.color }}
            />
          </div>

          {/* CLIENT DETAILS */}
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] font-medium text-[#29263B]">
              {client.name}
            </p>

            <div className="mt-1.5 h-[4px] w-full overflow-hidden rounded-full bg-[#F0EFF6]">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${client.percentage}%`,
                  backgroundColor: client.color,
                }}
              />
            </div>
          </div>

          {/* REVENUE */}
          <span className="shrink-0 text-[10px] font-semibold text-[#29263B]">
            {client.revenue}
          </span>
        </div>
      ))}
    </div>
  </div>
);

const BusinessBanner = ({
  onGetStarted,
}: {
  onGetStarted?: () => void;
}) => (
  <div className="relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#3824C9] via-[#6143F9] to-[#8060F9] p-5 text-white shadow-sm">

    {/* DECORATIVE ELEMENTS */}
    <Sparkles
      size={13}
      className="absolute right-[24%] top-5 text-[#C9BFFF]"
    />

    <Sparkles
      size={9}
      className="absolute bottom-[32%] left-[45%] text-[#C9BFFF]"
    />

    {/* ROCKET */}
    <div className="absolute right-5 top-5 rotate-[-25deg]">
      <div className="relative flex h-40 w-40 items-center justify-center">
        {/* <Rocket
          size={65}
          strokeWidth={1.4}
          className="text-white drop-shadow-lg"
        /> */}
        <Image src="/images/rocket.png" alt="Rocket" width={130} height={130} className="rotate-35" />
      </div>
    </div>

    {/* CONTENT */}
    <div className="relative z-10 max-w-[75%]">
      <h3 className="text-[30px] font-semibold leading-10 text-white tracking-tight">
        Grow Your Business
        <br />
        with SoftQivo
      </h3>

      <p className="mt-2 text-[14px] leading-[18px] text-white/85">
        Automate, manage and
        <br />
        scale your business effortlessly.
      </p>
    </div>

    {/* BUTTON */}
    <button
      onClick={onGetStarted}
      className="relative z-10 mt-4 flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-semibold text-[#4932D5] transition-all hover:-translate-y-0.5 hover:shadow-lg"
    >
      Get Started
      <ArrowRight size={13} />
    </button>

    {/* BOTTOM CLOUD SHAPES */}
    <div className="pointer-events-none absolute -bottom-12 -right-3 h-24 w-40 rounded-full bg-[#A99AFF]/25 blur-xl" />
    <div className="pointer-events-none absolute -bottom-16 left-12 h-24 w-36 rounded-full bg-[#B4A5FF]/20 blur-xl" />
  </div>
);

const DashboardOverview = ({
  onViewActivities,
  onViewClients,
  onGetStarted,
}: DashboardOverviewProps) => {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">

      <RecentActivities onView={onViewActivities} />

      <TopClients onView={onViewClients} />

      <BusinessBanner onGetStarted={onGetStarted} />

    </div>
  );
};

export default DashboardOverview;
