
"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jul", goals: 18 },
  { month: "Aug", goals: 24 },
  { month: "Sep", goals: 21 },
  { month: "Oct", goals: 32 },
  { month: "Nov", goals: 28 },
  { month: "Dec", goals: 36 },
];

export default function GoalsChart() {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="goalsGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9BE33D" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#9BE33D" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid stroke="#29394A" strokeDasharray="3 3" />

          <XAxis
            dataKey="month"
            stroke="#91A0B2"
            tickLine={false}
            axisLine={false}
          />

          <YAxis
            stroke="#91A0B2"
            tickLine={false}
            axisLine={false}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "#0E1722",
              border: "1px solid #29394A",
              borderRadius: "8px",
              color: "#F3F6F9",
            }}
          />

          <Area
            type="monotone"
            dataKey="goals"
            stroke="#9BE33D"
            strokeWidth={3}
            fill="url(#goalsGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
