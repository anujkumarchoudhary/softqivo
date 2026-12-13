"use client";

import PieChart from "@/src/components/graph/PieChart";
import DashboardCards from "./Dashboard/DashboardCards";
import DashboardCharts from "./Dashboard/DashboardCharts";
import RecentOrders from "./Dashboard/RecentOrders";
import { PiHandWaving } from "react-icons/pi";
import { FaHand } from "react-icons/fa6";
import { IoHandLeft, IoHandRightSharp } from "react-icons/io5";
import { FaRegCalendarAlt } from "react-icons/fa";
import { MdKeyboardArrowDown } from "react-icons/md";
import DashboardOverview from "@/src/components/graph/DashboardOverview";

export default function DashboardPage() {
  return (
    <div className=" px-4 lg:px-10 pt-5 pb-4 lg:pb-10 space-y-4 lg:bg-white rounded-lg shadow ">
      {/* HEADER */}
      <div className="flex justify-between">
        <div className="pb-2">
          <h1 className="inline-flex items-center gap-2 text-3xl font-semibold">
            Welcome back,
            <span className="text-[#6143F9]">Anuj!</span>
            <IoHandLeft className="text-yellow-500" />
          </h1>
          <p className="text-black pt-2 text-[16px]">
            Here's what's happening with your business today.
          </p>
        </div>
        <div className="mb-auto flex gap-1 bg-slate-50 px-3 py-2">
          <FaRegCalendarAlt size={18} className="my-auto" />
          <p className="text-[16px]  my-auto">Last 30 days</p>
          <MdKeyboardArrowDown className="my-auto" />
        </div>
      </div>

      {/* TOP CARDS */}
      <DashboardCards />

      {/* CHARTS */}
      <DashboardCharts />
      {/* TABLE */}
      <DashboardOverview      />
      <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
        {/* <div className="min-w-0 lg:col-span-2">
          <RecentOrders />
        </div>

        <div className="min-w-0 ">
          <PieChart />
        </div> */}
      </div>
    </div>
  );
}