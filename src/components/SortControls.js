import React from "react";

function SortControls({ sortBy, setSortBy }) {
  return (
    <div className="flex gap-4 items-center mt-4">
      <span className="font-semibold text-gray-700">Sort by:</span>
      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="border rounded-lg px-3 py-1"
      >
        <option value="Title">Title</option>
        <option value="Year">Year</option>
      </select>
    </div>
  );
}

export default SortControls;
