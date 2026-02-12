import React from "react";
import {useQuery} from "@tanstack/react-query";
import {fetchSummary} from "../services/analyticsApi";
import StatCard from "./components/dashboard/StatCard";
import ViewsChart from "./components/dashboard/ViewsChart";
import FilterBar from "./components/dashboard/FilterBar";

export default function Dashboard() {
  const {data, isLoading} = useQuery({
    queryKey: ["analytics-summary"],
    queryFn: fetchSummary,
  });

  if (isLoading) return <p>Loading dashboard...</p>;

  const {totalBlogs, totalViews, totalLikes, totalComments} = data?.data;

  const engagementRate =
    totalViews === 0 ? 0 : ((totalLikes + totalComments) / totalViews) * 100;

  return (
    <div className='max-w-6xl mx-auto mt-10 space-y-8'>
      <h1 className='text-2xl font-bold'>Dashboard</h1>

      {/* METRICS */}
      <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
        <StatCard title='Blogs' value={totalBlogs} />
        <StatCard title='Views' value={totalViews} />
        <StatCard title='Likes' value={totalLikes} />
        <StatCard title='Engagement' value={`${engagementRate.toFixed(1)}%`} />
      </div>

      {/* FILTERS */}
      <FilterBar />

      {/* CHARTS */}
      <ViewsChart />
    </div>
  );
}
