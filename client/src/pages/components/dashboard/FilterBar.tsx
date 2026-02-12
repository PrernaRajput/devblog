import React from "react";

type FilterBarProps = {
  onChange?: (value: string) => void;
};

export default function FilterBar({onChange}: FilterBarProps) {
  return (
    <div className='flex gap-4'>
      <button>7 days</button>
      <button>30 days</button>
      <button>90 days</button>
    </div>
  );
}
