import React from "react";


function Pagination({ links, onPageChange }) {
  if (!links || links.length === 0) return null;

  const getPageFromUrl = (url) => {
    if (!url) return null;
    const params = new URL(url).searchParams;
    return parseInt(params.get("page"));
  };

  const getLabel = (label) => {
    if (label.includes("Previous")) return "«";
    if (label.includes("Next")) return "»";
    return label;
  };

  return (
    <div className="flex justify-center items-center gap-2 flex-wrap">
      {links.map((link, index) => {
        const isDisabled = !link.url;
        const isActive = link.active;

        return (
          <button
            key={index}
            onClick={() => {
              const page = getPageFromUrl(link.url);
              if (page) onPageChange(page);
            }}
            disabled={isDisabled}
            className={`px-3 py-1 rounded-md border
              ${isActive ? "bg-blue-600 text-white" : "hover:bg-gray-100"}
              ${isDisabled ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {getLabel(link.label)}
          </button>
        );
      })}
    </div>
  );
}


export default Pagination;
