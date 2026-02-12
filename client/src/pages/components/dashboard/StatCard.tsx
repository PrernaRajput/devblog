import React from "react";

export default function StatCard({title, value}) {
  return (
    <div className='border rounded p-4'>
      <p className='text-sm text-gray-500'>{title}</p>
      <p className='text-2xl font-semibold'>{value}</p>
    </div>
  );
}
