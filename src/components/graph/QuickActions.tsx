
"use client";

import {
  Zap,
  UserPlus,
  BriefcaseBusiness,
  FileSpreadsheet,
  MessageCircle,
  ChartNoAxesColumn,
  Settings,
} from "lucide-react";

type QuickActionsProps = {
  onAction?: (action: string) => void;
};

const actions = [
  {
    title: "Add Customer",
    icon: UserPlus,
    color: "#7950E8",
    bg: "#F5F0FF",
  },
  {
    title: "Create Project",
    icon: BriefcaseBusiness,
    color: "#3985ED",
    bg: "#EFF6FF",
  },
  {
    title: "Generate Invoice",
    icon: FileSpreadsheet,
    color: "#269C7D",
    bg: "#EFFAF6",
  },
  {
    title: "Open Chat",
    icon: MessageCircle,
    color: "#F28B32",
    bg: "#FFF7ED",
  },
  {
    title: "View Reports",
    icon: ChartNoAxesColumn,
    color: "#6143F9",
    bg: "#F5F2FF",
  },
  {
    title: "Settings",
    icon: Settings,
    color: "#74748A",
    bg: "#F5F5FA",
  },
];

const QuickActions = ({ onAction }: QuickActionsProps) => {
  return (
    <div className="w-full rounded-2xl border border-[#F0EFF7] bg-white p-5 shadow-sm">

      {/* HEADER */}
      <div className="mb-5 flex items-center gap-2">
        <Zap
          size={21}
          strokeWidth={2.4}
          className="text-[#6143F9]"
        />

        <h3 className="text-[18px] font-semibold text-[#000000]/90">
          Quick Actions
        </h3>
      </div>

      {/* ACTIONS GRID */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              key={action.title}
              type="button"
              onClick={() => onAction?.(action.title)}
              className="group flex min-h-[100px] flex-col items-center justify-center gap-3 rounded-xl p-3 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              style={{
                backgroundColor: action.bg,
              }}
            >
              <Icon
                size={26}
                strokeWidth={2.2}
                style={{ color: action.color }}
                className="transition-transform duration-200 group-hover:scale-110"
              />

              <span className="text-center text-[14px] font-medium leading-4 text-[#000000]/90">
                {action.title}
              </span>
            </button>
          );
        })}

      </div>
    </div>
  );
};

export default QuickActions;
