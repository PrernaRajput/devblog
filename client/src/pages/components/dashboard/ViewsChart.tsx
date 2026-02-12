import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const mockData = [
  {date: "Mon", views: 120},
  {date: "Tue", views: 210},
  {date: "Wed", views: 90},
  {date: "Thu", views: 300},
  {date: "Fri", views: 250},
];

export default function ViewsChart() {
  return (
    <div className='h-64 border rounded p-4'>
      <p className='mb-2 font-medium'>Views Over Time</p>

      <ResponsiveContainer width='100%' height='100%'>
        <LineChart data={mockData}>
          <XAxis dataKey='date' />
          <YAxis />
          <Tooltip />
          <Line type='monotone' dataKey='views' />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
