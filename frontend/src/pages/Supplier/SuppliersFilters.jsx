import React, { useState } from "react";
import Dropdown from "../../components/common/Dropdown";
import { Search, Funnel, FunnelX } from "lucide-react";

function SuppliersFilters({
  filters = {},
  onApplyFilter,
  onSearch,
  onClearFilter,
}) {
  const [selectedFilters, setSelectedFilters] = useState({
    location: "",
    status: "",
    category: "",
  });

  const [searchText, setSearchText] = useState("");
  const [resetKey, setResetKey] = useState(0);

  const handleFilterChange = (key, value) => {
    setSelectedFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleApplyFilter = () => {
    onApplyFilter?.(selectedFilters);
  };

  const handleClearFilters = () => {
    setSelectedFilters({
      location: "",
      status: "",
      category: "",
    });
    setSearchText("");
    setResetKey((prev) => prev + 1); // 🔥 force dropdown reset
    onClearFilter?.();
  };

  const handleSearch = () => {
    onSearch?.(searchText);
  };

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4 w-full">
      
      {/* Left side: search + dropdowns */}
      <div className="flex flex-wrap gap-2 items-center flex-1 min-w-[300px]">
        
        {/* Search */}
        <div className="relative flex-1 min-w-[260px]">
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Search suppliers..."
            className="w-full px-4 pr-10 py-2 border border-gray-300 text-sm rounded-lg
                       focus:outline-none focus:ring-1 focus:ring-blue-400"
          />
          <button
            onClick={handleSearch}
            className="absolute right-3 top-1/2 -translate-y-1/2
                       text-gray-400 text-sm hover:text-gray-600"
          >
            <Search size={18} />
          </button>
        </div>

        {/* Dropdowns */}
        {filters.location && (
          <Dropdown
            key={`location-${resetKey}`}
            options={filters.location}
            value={selectedFilters.location}
            onChange={(val) => handleFilterChange("location", val)}
            placeholder="Location"
            className="w-40"
          />
        )}

        {filters.status && (
          <Dropdown
            key={`status-${resetKey}`}
            options={filters.status}
            value={selectedFilters.status}
            onChange={(val) => handleFilterChange("status", val)}
            placeholder="Status"
            className="w-40"
          />
        )}

        {filters.category && (
          <Dropdown
            key={`category-${resetKey}`}
            options={filters.category}
            value={selectedFilters.category}
            onChange={(val) => handleFilterChange("category", val)}
            placeholder="Category"
            className="w-40"
          />
        )}
      </div>

      {/* Right side: buttons */}
      <div className="flex gap-2 flex-shrink-0">
        <button
          onClick={handleApplyFilter}
          className="flex items-center gap-2 px-4 py-2
                     bg-[#136dec] text-white text-sm rounded-lg
                     hover:bg-blue-700 whitespace-nowrap"
        >
          <Funnel size={16} strokeWidth={2.2} />
          Apply Filter
        </button>

        <button
          onClick={handleClearFilters}
          className="flex items-center gap-2 px-4 py-2
                     bg-gray-200 text-black rounded-lg
                     hover:bg-gray-300 text-sm whitespace-nowrap"
        >
          <FunnelX size={16} strokeWidth={2.2} />
          Clear Filter
        </button>
      </div>
    </div>
  );
}

export default SuppliersFilters;
