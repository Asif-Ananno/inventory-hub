import React, { useState } from "react";
import Modal from "../../components/common/Modal";

function BulkAssignment({ variants = [], suppliers = [], locations = [], onBulkApply }) {
  const [groupBy, setGroupBy] = useState("quality");
  const [selectedGroup, setSelectedGroup] = useState(null);

  const [supplierOpen, setSupplierOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);

  const supplierList = Array.isArray(suppliers) ? suppliers : suppliers?.data || [];
  const locationList = Array.isArray(locations) ? locations : locations?.data || [];

  const [bulkData, setBulkData] = useState({
    supplier: null,
    location: null,
    quantity: "",
    purchaseRate: "",
    saleRate: "",
  });

  const grouped =
    groupBy === "all"
      ? { All: variants.length }
      : variants.reduce((acc, variant) => {
          const key = variant?.[groupBy];
          if (!key) return acc;
          acc[key] = (acc[key] || 0) + 1;
          return acc;
        }, {});

 const handleApply = () => {
  if (onBulkApply) {
    const updatedVariants = variants.map((variant) => {
      const match =
        groupBy === "all" || (groupBy !== "all" && variant[groupBy] === selectedGroup);
      if (!match) return variant;

      return {
        ...variant,
        supplierId: bulkData.supplier?.id ?? variant.supplierId ?? "",
        locationId: bulkData.location?.id ?? variant.locationId ?? "",
        quantity: bulkData.quantity || variant.quantity,
        purchaseRate: bulkData.purchaseRate || variant.purchaseRate,
        saleRate: bulkData.saleRate || variant.saleRate,
        // optionally keep full object for display
        supplier: bulkData.supplier ?? variant.supplier,
        location: bulkData.location ?? variant.location,
      };
    });

    onBulkApply(updatedVariants);

    // reset bulk fields
    setBulkData({
      supplier: null,
      location: null,
      quantity: "",
      purchaseRate: "",
      saleRate: "",
    });
    setSelectedGroup(null);
  }
};

  return (
    <>
      <div className="bg-white border border-gray-200 rounded-lg px-4 py-3 mb-4">
        {/* Top Row */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-gray-700">Bulk Assignment</h2>
          <div className="flex bg-gray-100 rounded-md p-1 text-sm">
            {["quality", "size", "all"].map((type) => (
              <button
                key={type}
                onClick={() => {
                  setGroupBy(type);
                  setSelectedGroup(null);
                }}
                className={`px-3 py-1 rounded-md capitalize transition ${
                  groupBy === type ? "bg-white shadow text-blue-600" : "text-gray-600 hover:text-black"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Group Chips */}
        {groupBy !== "all" && (
          <div className="flex flex-wrap gap-2 mb-3">
            {Object.entries(grouped).map(([key, count]) => (
              <button
                key={key}
                onClick={() => setSelectedGroup(key)}
                className={`px-3 py-1 text-xs rounded-md border transition ${
                  selectedGroup === key
                    ? "bg-blue-600 text-white border-blue-500"
                    : "bg-gray-50 text-gray-600 border-gray-300 hover:bg-gray-100"
                }`}
              >
                {key} ({count})
              </button>
            ))}
          </div>
        )}

        {/* Inputs Row */}
        {(groupBy === "all" || selectedGroup) && (
          <div className="flex items-end gap-3 flex-wrap">
            <input
              type="text"
              readOnly
              placeholder="Select Supplier"
              value={bulkData.supplier?.name || ""}
              onClick={() => setSupplierOpen(true)}
              className="border px-3 py-1.5 rounded-md text-sm w-40 cursor-pointer bg-gray-50"
            />
            <input
              type="text"
              readOnly
              placeholder="Select Location"
              value={bulkData.location?.name || ""}
              onClick={() => setLocationOpen(true)}
              className="border px-3 py-1.5 rounded-md text-sm w-32 cursor-pointer bg-gray-50"
            />
             <input
              type="number"
              placeholder="Quantity"
              value={bulkData.quantity}
              onChange={(e) => setBulkData({ ...bulkData, quantity: e.target.value })}
              className="border px-3 py-1.5 rounded-md text-sm w-28"
            />
            <input
              type="number"
              placeholder="Purchase"
              value={bulkData.purchaseRate}
              onChange={(e) => setBulkData({ ...bulkData, purchaseRate: e.target.value })}
              className="border px-3 py-1.5 rounded-md text-sm w-28"
            />
            <input
              type="number"
              placeholder="Sale"
              value={bulkData.saleRate}
              onChange={(e) => setBulkData({ ...bulkData, saleRate: e.target.value })}
              className="border px-3 py-1.5 rounded-md text-sm w-28"
            />
            <button
              onClick={handleApply}
              className="bg-blue-600 hover:bg-blue-500 text-white text-sm px-4 py-1.5 rounded-md transition"
            >
              Apply
            </button>

            <span className="text-xs text-gray-500">
              {groupBy === "all"
                ? `${variants.length} variants`
                : `${grouped[selectedGroup] || 0} variants`}
            </span>
          </div>
        )}
      </div>

      {/* Supplier Modal */}
      <Modal
        isOpen={supplierOpen}
        title="Select Supplier"
        onClose={() => setSupplierOpen(false)}
      >
        <div className="max-h-64 overflow-y-auto">
          {supplierList.length === 0 ? (
            <div className="px-4 py-3 text-sm text-gray-400">No suppliers available</div>
          ) : (
            supplierList.map((supplier) => (
              <div
                key={supplier.id}
                onClick={() => {
                  setBulkData({ ...bulkData, supplier });
                  setSupplierOpen(false);
                }}
                className="px-4 py-2 text-sm cursor-pointer hover:bg-gray-100"
              >
                {supplier.name}
              </div>
            ))
          )}
        </div>
      </Modal>

      {/* Location Modal */}
      <Modal
        isOpen={locationOpen}
        title="Select Location"
        onClose={() => setLocationOpen(false)}
      >
        <div className="max-h-64 overflow-y-auto">
          {locationList.length === 0 ? (
            <div className="px-4 py-3 text-sm text-gray-400">No locations available</div>
          ) : (
            locationList.map((location) => (
              <div
                key={location.id}
                onClick={() => {
                  setBulkData({ ...bulkData, location });
                  setLocationOpen(false);
                }}
                className="px-4 py-2 text-sm cursor-pointer hover:bg-gray-100"
              >
                {location.name}
              </div>
            ))
          )}
        </div>
      </Modal>
    </>
  );
}

export default BulkAssignment;