import React, { useState, useEffect } from "react";

// Example size options
const sizeOptions = {
  Letter: ["S", "M", "L", "XL", "XXL"],
  Number: ["28", "29", "30", "31", "32", "33"],
};

// Example quality options
const qualityOptions = ["Standard", "Medium", "Regular"];

const RightTopSection = ({ onGenerate, selectedProduct }) => {
  const [selectedQualities, setSelectedQualities] = useState([]);
  const [sizeType, setSizeType] = useState("Letter");
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [noSizeVariant, setNoSizeVariant] = useState(false);

  // Global info
  const [globalFields, setGlobalFields] = useState({
    supplierId: "",
    locationId: "",
    purchaseRate: "",
    saleRate: ""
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

  // Handle global field changes
  const handleGlobalChange = (e) => {
    const { name, value } = e.target;
    setGlobalFields((prev) => ({ ...prev, [name]: value }));
  };

  // Generate rows
  const handleGenerate = () => {
    if (!selectedProduct) {
      alert("No product selected");
      return;
    }

    if (!selectedQualities.length) {
      alert("Select at least one quality");
      return;
    }

    if (!noSizeVariant && !selectedSizes.length) {
      alert("Select at least one size or choose No Size");
      return;
    }

    const rows = selectedQualities.flatMap((quality) => {
      if (noSizeVariant) {
        return [
          { 
            productId: selectedProduct.id,
            product_name: selectedProduct?.name,
            quality,
            size: null,
            quantity: 0,
            ...globalFields // optional
          }
        ];
      }
      return selectedSizes.map((size) => ({
        productId: selectedProduct.id,
        product_name: selectedProduct?.name,
        quality,
        size,
        quantity: 0,
        ...globalFields // optional
      }));
    });

    onGenerate(rows);
  };

  // Regenerate rows - reset all selections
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
      saleRate: ""
    });
  };

  return (
    <div className="bg-white p-3 rounded-lg shadow">
      {/* Three-column grid */}
      <div className="grid grid-cols-3 gap-6">
        {/* Left Column - Quality */}
        <div>
          <h4 className="font-semibold text-lg mb-2 text-gray-700">Select Quality</h4>
          <div className="flex flex-col gap-3">
            {qualityOptions.map((q) => {
              const selected = selectedQualities.includes(q);
              return (
                <div
                  key={q}
                  onClick={() => toggleQuality(q)}
                  className={`cursor-pointer px-4 py-2 rounded-lg border text-left text-sm transition-all w-40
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

        {/* Middle Column - Size */}
        <div>
          <h4 className="font-semibold text-lg mb-2 text-gray-700">Select Size Type</h4>

          {/* No size checkbox */}
          <div className="mb-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={noSizeVariant}
                onChange={() => setNoSizeVariant((prev) => !prev)}
                className="w-5 h-5 accent-blue-500"
              />
              <span className="text-gray-700 text-sm antialiased">No Size / Single Variant</span>
            </label>
          </div>

          {/* Size type dropdown */}
          <select
            value={sizeType}
            onChange={(e) => setSizeType(e.target.value)}
            className={`border px-2 py-1 rounded mb-3 w-full border-gray-400 transition-all
              ${noSizeVariant ? "bg-gray-100 text-gray-400 text-sm cursor-not-allowed" : "bg-white text-sm text-gray-900"}`}
            disabled={noSizeVariant}
          >
            {Object.keys(sizeOptions).map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>

          {/* Sizes */}
          <div className="flex flex-wrap gap-3">
            {sizeOptions[sizeType].map((size) => {
              const selected = selectedSizes.includes(size);
              return (
                <div
                  key={size}
                  onClick={() => !noSizeVariant && toggleSize(size)}
                  className={`cursor-pointer px-3 py-2 rounded-lg border text-center text-sm transition-all
                    ${
                      noSizeVariant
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

        {/* Right Column - Global Info */}
        <div>
          <h4 className="font-semibold text-lg mb-2 text-gray-700">Batch / Global Info</h4>
          <div className="flex flex-col gap-3">
            {/* Supplier */}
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

            {/* Location */}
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

            {/* Purchase Rate */}
            <input
              type="number"
              name="purchaseRate"
              value={globalFields.purchaseRate}
              onChange={handleGlobalChange}
              placeholder="Purchase Rate"
              className="border px-2 py-1 text-sm rounded w-full"
            />

            {/* Sale Rate */}
            <input
              type="number"
              name="saleRate"
              value={globalFields.saleRate}
              onChange={handleGlobalChange}
              placeholder="Sale Rate"
              className="border px-2 py-1 text-sm rounded w-full"
            />
          </div>
        </div>
      </div>

      {/* Generate & Regenerate Buttons */}
      <div className="mt-3 flex justify-between items-center">
        <h2 className="text-sm font-semibold text-gray-200">
          {selectedProduct?.name || "No Product Selected"}
        </h2>

        <div className="flex gap-2">
          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={!selectedProduct}
            className={`px-4 py-2 rounded-lg text-sm transition-colors 
              ${!selectedProduct ? "bg-gray-200 text-sm text-gray-400 cursor-not-allowed" : "bg-blue-500 text-white text-sm hover:bg-blue-600"}`}
          >
            Generate Variant
          </button>

          {/* Regenerate Button */}
          <button
            onClick={handleRegenerate}
            disabled={!selectedProduct}
            className={`px-4 py-2 rounded-lg text-sm transition-colors
              ${!selectedProduct ? "bg-gray-200 text-sm text-gray-400 cursor-not-allowed" : "bg-gray-300 text-gray-700 text-sm hover:bg-gray-400"}`}
          >
            Regenerate
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightTopSection;
