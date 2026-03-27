import React, { useState, useEffect } from "react";

// Example size options
const sizeOptions = {
  Letter: ["S", "M", "L", "XL", "XXL"],
  Number: ["28", "29", "30", "31", "32", "33"],
};

// Example quality options
const qualityOptions = ["Standard", "Medium", "Regular", "Export", "+ Add new quality"];

const RightTopSection = ({ onGenerate, selectedProduct }) => {
  const [selectedQualities, setSelectedQualities] = useState([]);
  const [sizeType, setSizeType] = useState("Letter");
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [noSizeVariant, setNoSizeVariant] = useState(false);

  const [globalFields, setGlobalFields] = useState({
    supplierId: "",
    locationId: "",
    purchaseRate: "",
    saleRate: "",
  });

  // Toggle quality selection
  const toggleQuality = (quality) => {
    setSelectedQualities((prev) =>
      prev.includes(quality) ? prev.filter((q) => q !== quality) : [...prev, quality]
    );
  };

  // Toggle size selection
  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  // Reset sizes if size type changes or no-size is selected
  useEffect(() => {
    setSelectedSizes([]);
  }, [sizeType, noSizeVariant]);

  const handleGlobalChange = (e) => {
    const { name, value } = e.target;
    setGlobalFields((prev) => ({ ...prev, [name]: value }));
  };

  const handleGenerate = () => {
    if (!selectedProduct) return alert("No product selected");
    if (!selectedQualities.length) return alert("Select at least one quality");
    if (!noSizeVariant && !selectedSizes.length)
      return alert("Select at least one size or choose No Size");

    const rows = selectedQualities.flatMap((quality) =>
      noSizeVariant
        ? [
            {
              productId: selectedProduct.id,
              product_name: selectedProduct.name,
              quality,
              size: null,
              quantity: 0,
              ...globalFields,
            },
          ]
        : selectedSizes.map((size) => ({
            productId: selectedProduct.id,
            product_name: selectedProduct.name,
            quality,
            size,
            quantity: 0,
            ...globalFields,
          }))
    );

    onGenerate(rows);
  };

  const handleRegenerate = () => {
    onGenerate([]);
    setSelectedQualities([]);
    setSelectedSizes([]);
    setNoSizeVariant(false);
    setSizeType("Letter");
    setGlobalFields({
      supplierId: "",
      locationId: "",
      purchaseRate: "",
      saleRate: "",
    });
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow flex flex-col gap-6">
      {/* ----------------- Row 1: Quality ----------------- */}
      <div>
        <h4 className="font-semibold text-base text-gray-700 mb-2">Product Quality Levels</h4>
        <div className="flex flex-wrap gap-3">
          {qualityOptions.map((q) => {
            const selected = selectedQualities.includes(q);
            return (
              <div
                key={q}
                onClick={() => toggleQuality(q)}
                className={`cursor-pointer px-4 py-2 rounded-2xl border text-sm transition-all
                  ${selected
                    ? "bg-blue-500 text-white border-blue-500"
                    : "bg-white text-gray-900 border-gray-400 hover:bg-gray-100"
                  }`}
              >
                {q}
              </div>
            );
          })}
        </div>
      </div>

      {/* ----------------- Row 2: Size Type + No Size + Sizes ----------------- */}
      <div>
        <div className="flex items-center gap-3 mb-2">
        <h4 className="font-semibold text-base text-gray-700">Sizes</h4>
        <label className="flex items-center gap-2 cursor-pointer text-sm">
          <input
            type="checkbox"
            checked={noSizeVariant}
            onChange={() => setNoSizeVariant((prev) => !prev)}
            className="w-5 h-5 accent-blue-500"
          />
          No Size / Single Variant
        </label>
      </div>
        <div className="flex flex-wrap items-center gap-3">
          {/* Size type dropdown */}
          <select
            value={sizeType}
            onChange={(e) => setSizeType(e.target.value)}
            className={`border px-2 py-2 rounded text-sm transition-all w-40 
              ${noSizeVariant ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-white text-gray-900"}
            `}
            disabled={noSizeVariant}
          >
            {Object.keys(sizeOptions).map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>

          {/* No size checkbox */}
         
          {/* Sizes */}
          <div className="flex flex-wrap gap-2">
            {sizeOptions[sizeType].map((size) => {
              const selected = selectedSizes.includes(size);
              return (
                <div
                  key={size}
                  onClick={() => !noSizeVariant && toggleSize(size)}
                  className={`cursor-pointer px-3 py-2 rounded-lg border text-sm text-center transition-all
                    ${noSizeVariant
                      ? "bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed"
                      : selected
                        ? "bg-blue-500 text-white border-blue-500"
                        : "bg-white text-gray-900 border-gray-400 hover:bg-gray-100"
                    }`}
                >
                  {size}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ----------------- Row 3: Global Info ----------------- */}
      {/* <div>
        <h4 className="font-semibold text-gray-700 mb-2">Batch / Global Info</h4>
        <div className="flex flex-col gap-3">
          <select
            name="supplierId"
            value={globalFields.supplierId}
            onChange={handleGlobalChange}
            className="border px-2 py-1 text-sm rounded w-full"
          >
            <option value="">Select Supplier</option>
            <option value="1">Supplier A</option>
            <option value="2">Supplier B</option>
          </select>

          <select
            name="locationId"
            value={globalFields.locationId}
            onChange={handleGlobalChange}
            className="border px-2 py-1 text-sm rounded w-full"
          >
            <option value="">Select Location</option>
            <option value="1">Shop A</option>
            <option value="2">Shop B</option>
          </select>

          <input
            type="number"
            name="purchaseRate"
            value={globalFields.purchaseRate}
            onChange={handleGlobalChange}
            placeholder="Purchase Rate"
            className="border px-2 py-1 text-sm rounded w-full"
          />

          <input
            type="number"
            name="saleRate"
            value={globalFields.saleRate}
            onChange={handleGlobalChange}
            placeholder="Sale Rate"
            className="border px-2 py-1 text-sm rounded w-full"
          />
        </div>
      </div> */}

      {/* ----------------- Buttons ----------------- */}
      <div className="flex justify-end gap-3">
        <button
          onClick={handleRegenerate}
          className="px-4 py-2 rounded-lg bg-gray-300 text-gray-700 text-sm hover:bg-gray-400 transition"
        >
          Regenerate
        </button>
        <button
          onClick={handleGenerate}
          className={`px-4 py-2 rounded-lg text-white text-sm transition-colors
            ${!selectedProduct ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600"}`}
          disabled={!selectedProduct}
        >
          Generate Variant
        </button>
      </div>
    </div>
  );
};

export default RightTopSection;