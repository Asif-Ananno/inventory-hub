import React from 'react'
import { useState } from 'react';
import Dropdown from "../../components/common/Dropdown";
import { Search, Funnel, FunnelX } from "lucide-react";

function LocationFilters({
  filters = {},
  onApplyFilter,
  onSearch,
  onClearFilter,}) {
  const [selectedFilters, setSelectedFilters] = useState({
        type: "",
        address: "",     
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
          type: "",
          address: "",
         
        });
        setSearchText("");
        setResetKey((prev) => prev + 1); // 🔥 force dropdown reset
        onClearFilter?.();
      };
    
      const handleSearch = () => {
        onSearch?.(searchText);
    }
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
                placeholder="Search Warehouse or Shops..."
                className="w-full px-4 pr-10 py-2 border border-gray-300 rounded-lg
                           focus:outline-none focus:ring-1 focus:ring-blue-400"
              />
              <button
                onClick={handleSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2
                           text-gray-400 hover:text-gray-600"
              >
                <Search size={18} />
              </button>
            </div>
    
            {/* Dropdowns */}
            {filters.type && (
              <Dropdown
                key={`type-${resetKey}`}
                options={filters.type}
                value={selectedFilters.type}
                onChange={(val) => handleFilterChange("type", val)}
                placeholder="Select Type"
                className="w-40"
              />
            )}
    
            {filters.address && (
              <Dropdown
                key={`address-${resetKey}`}
                options={filters.address}
                value={selectedFilters.address}
                onChange={(val) => handleFilterChange("address", val)}
                placeholder="Address"
                className="w-40"
              />
            )}
    
          </div>
    
          {/* Right side: buttons */}
          <div className="flex gap-2 flex-shrink-0">
            <button
              onClick={handleApplyFilter}
              className="flex items-center gap-2 px-4 py-2
                         bg-[#136dec] text-white rounded-lg
                         hover:bg-blue-700 whitespace-nowrap"
            >
              <Funnel size={16} strokeWidth={2.2} />
              Apply Filter
            </button>
    
            <button
              onClick={handleClearFilters}
              className="flex items-center gap-2 px-4 py-2
                         bg-gray-200 text-black rounded-lg
                         hover:bg-gray-300 whitespace-nowrap"
            >
              <FunnelX size={16} strokeWidth={2.2} />
              Clear Filter
            </button>
          </div>
        </div>
      );
    }

export default LocationFilters
