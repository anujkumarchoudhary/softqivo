
"use client";

import { useId, useState } from "react";

type Period = "7D" | "30D" | "90D" | "1Y";

type DataPoint = {
  label: string;
  value: number;
};

const chartData: Record<Period, DataPoint[]> = {
  "7D": [
    { label: "Dec 7", value: 1.2 },
    { label: "Dec 8", value: 1.8 },
    { label: "Dec 9", value: 1.5 },
    { label: "Dec 10", value: 2.5 },
    { label: "Dec 11", value: 2.1 },
    { label: "Dec 12", value: 3.2 },
    { label: "Dec 13", value: 3.5 },
  ],
  "30D": [
    { label: "Nov 1", value: 0.7 },
    { label: "Nov 4", value: 1.15 },
    { label: "Nov 7", value: 2.0 },
    { label: "Nov 10", value: 1.25 },
    { label: "Nov 13", value: 1.7 },
    { label: "Nov 16", value: 2.1 },
    { label: "Nov 19", value: 1.75 },
    { label: "Nov 22", value: 2.5 },
    { label: "Nov 25", value: 3.0 },
    { label: "Nov 27", value: 2.5 },
    { label: "Nov 30", value: 3.35 },
  ],
  "90D": [
    { label: "Sep 1", value: 0.8 },
    { label: "Sep 10", value: 1.3 },
    { label: "Sep 20", value: 1.1 },
    { label: "Oct 1", value: 2.1 },
    { label: "Oct 10", value: 1.8 },
    { label: "Oct 20", value: 2.7 },
    { label: "Nov 1", value: 2.3 },
    { label: "Nov 10", value: 3.0 },
    { label: "Nov 20", value: 2.6 },
    { label: "Nov 30", value: 3.5 },
  ],
  "1Y": [
    { label: "Jan", value: 0.8 },
    { label: "Feb", value: 1.1 },
    { label: "Mar", value: 1.5 },
    { label: "Apr", value: 1.2 },
    { label: "May", value: 2.0 },
    { label: "Jun", value: 1.8 },
    { label: "Jul", value: 2.5 },
    { label: "Aug", value: 2.2 },
    { label: "Sep", value: 2.9 },
    { label: "Oct", value: 2.6 },
    { label: "Nov", value: 3.5 },
    { label: "Dec", value: 3.8 },
  ],
};

const LineGraph = () => {
  const [period, setPeriod] = useState<Period>("30D");
  const [hovered, setHovered] = useState<number | null>(8);

  const id = useId().replace(/:/g, "");

  const data = chartData[period];

  const chart = {
    left: 42,
    right: 550,
    top: 25,
    bottom: 160,
  };

  const maxValue = 4;

  const getX = (index: number) =>
    chart.left +
    (index / (data.length - 1)) * (chart.right - chart.left);

  const getY = (value: number) =>
    chart.bottom -
    (value / maxValue) * (chart.bottom - chart.top);

  // Smooth bezier curve
  const createSmoothPath = () => {
    return data.reduce((path, point, index) => {
      const x = getX(index);
      const y = getY(point.value);

      if (index === 0) return `M ${x} ${y}`;

      const prevX = getX(index - 1);
      const prevY = getY(data[index - 1].value);
      const controlX = (prevX + x) / 2;

      return (
        path +
        ` C ${controlX} ${prevY}, ${controlX} ${y}, ${x} ${y}`
      );
    }, "");
  };

  const linePath = createSmoothPath();

  const areaPath = `
    ${linePath}
    L ${getX(data.length - 1)} ${chart.bottom}
    L ${getX(0)} ${chart.bottom}
    Z
  `;

  const activePoint =
    hovered !== null ? data[hovered] : null;

  return (
    <div className="w-full rounded-2xl border border-[#F0EFF7] bg-white p-5 shadow-sm">

      {/* HEADER */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">

        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#EAE7FF] bg-[#F7F5FF]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5 text-[#6143F9]"
            >
              <path
                d="M4 19V5M4 19H21M7 15L11 11L14 14L20 7"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <h3 className="text-[18px] font-semibold text-[#000000]/90">
            Revenue Overview
          </h3>
        </div>

        {/* FILTERS */}
        <div className="flex items-center gap-1 rounded-full bg-[#F8F7FC] p-1">
          {(["7D", "30D", "90D", "1Y"] as Period[]).map(
            (item) => (
              <button
                key={item}
                onClick={() => {
                  setPeriod(item);
                  setHovered(null);
                }}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                  period === item
                    ? "bg-[#6143F9] text-white shadow-sm"
                    : "text-[#77748A] hover:bg-white hover:text-[#6143F9]"
                }`}
              >
                {item}
              </button>
            )
          )}
        </div>
      </div>

      {/* CHART */}
      <div className="w-full">
        <svg
          viewBox="0 0 570 215"
          className="h-auto w-full overflow-visible"
          onMouseLeave={() => setHovered(null)}
        >
          <defs>
            {/* Line Gradient */}
            <linearGradient
              id={`line-${id}`}
              x1="0"
              y1="0"
              x2="1"
              y2="0"
            >
              <stop offset="0%" stopColor="#8B76FF" />
              <stop offset="100%" stopColor="#6143F9" />
            </linearGradient>

            {/* Area Gradient */}
            <linearGradient
              id={`area-${id}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor="#6143F9"
                stopOpacity="0.24"
              />
              <stop
                offset="100%"
                stopColor="#6143F9"
                stopOpacity="0.01"
              />
            </linearGradient>
          </defs>

          {/* Y AXIS + GRID */}
          {[0, 1, 2, 3, 4].map((value) => {
            const y = getY(value);

            return (
              <g key={value}>
                <text
                  x="28"
                  y={y + 4}
                  fontSize="10"
                  fill="#9290A3"
                  textAnchor="end"
                >
                  {value === 0 ? "0" : `${value}L`}
                </text>

                <line
                  x1={chart.left}
                  y1={y}
                  x2={chart.right}
                  y2={y}
                  stroke="#F0EFF5"
                  strokeWidth="1"
                />
              </g>
            );
          })}

          {/* X AXIS GRID */}
          {data.map((point, index) => (
            <line
              key={`grid-${index}`}
              x1={getX(index)}
              y1={chart.top}
              x2={getX(index)}
              y2={chart.bottom}
              stroke="#F6F5F9"
              strokeWidth="1"
            />
          ))}

          {/* AREA */}
          <path
            d={areaPath}
            fill={`url(#area-${id})`}
          />

          {/* ACTIVE VERTICAL LINE */}
          {activePoint && (
            <line
              x1={getX(hovered!)}
              y1={chart.top}
              x2={getX(hovered!)}
              y2={chart.bottom}
              stroke="#B7A9FF"
              strokeWidth="1"
              strokeDasharray="3 4"
            />
          )}

          {/* LINE */}
          <path
            d={linePath}
            fill="none"
            stroke={`url(#line-${id})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* DATA POINTS */}
          {data.map((point, index) => {
            const x = getX(index);
            const y = getY(point.value);
            const isActive = hovered === index;

            return (
              <g key={index}>
                {/* Hover area */}
                <rect
                  x={x - (chart.right - chart.left) / (data.length - 1) / 2}
                  y={chart.top}
                  width={(chart.right - chart.left) / (data.length - 1)}
                  height={chart.bottom - chart.top}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHovered(index)}
                />

                {/* Point */}
                <circle
                  cx={x}
                  cy={y}
                  r={isActive ? 4.5 : 3}
                  fill="#6143F9"
                  stroke="white"
                  strokeWidth={isActive ? 1.5 : 0}
                  pointerEvents="none"
                />

                {/* Tooltip */}
                {isActive && (
                  <g pointerEvents="none">
                    <rect
                      x={Math.max(
                        43,
                        Math.min(x - 48, 445)
                      )}
                      y={Math.max(y - 43, 0)}
                      width="96"
                      height="29"
                      rx="8"
                      fill="white"
                      stroke="#EFEDF7"
                      filter="drop-shadow(0px 3px 6px rgba(0,0,0,0.07))"
                    />

                    <circle
                      cx={Math.max(
                        53,
                        Math.min(x - 38, 455)
                      )}
                      cy={Math.max(y - 28, 15)}
                      r="3.5"
                      fill="#6143F9"
                    />

                    <text
                      x={Math.max(
                        63,
                        Math.min(x - 28, 465)
                      )}
                      y={Math.max(y - 24, 19)}
                      fontSize="10"
                      fontWeight="600"
                      fill="#252237"
                    >
                      ₹{(point.value * 100000).toLocaleString("en-IN")}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* X AXIS LABELS */}
          {data.map((point, index) => {
            const showLabel =
              data.length <= 7 ||
              index === 0 ||
              index === data.length - 1 ||
              index % 3 === 0;

            if (!showLabel) return null;

            return (
              <text
                key={`label-${index}`}
                x={getX(index)}
                y="183"
                textAnchor="middle"
                fontSize="10"
                fill="#77748A"
              >
                {point.label}
              </text>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

export default LineGraph;
