"use client";

import Graph_4 from "@/src/components/graph/Graph_4";
import LineGraph from "@/src/components/graph/LineGraph";
import QuickActions from "@/src/components/graph/QuickActions";


export default function DashboardCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-6">
      {/* SALES GRAPH */}
      <div >
        <LineGraph />
      </div>

      {/* KEYWORD GRAPH */}
      <div >
        <QuickActions/>
        {/* <Graph_4 /> */}
      </div>
    </div>
  );
}
