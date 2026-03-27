import React, { useState } from "react";
import RightTopSection from "./RightTopSection";
import RightPanelTable from "./RightPanelTable";
import BulkAssignment from "./BulkAssignment";
import useSuppliers from "../../hooks/useSuppliers";
import useLocations from "../../hooks/useLocations";
import { ChevronDown, ChevronUp } from "lucide-react";
import { purchase_product } from "../../../api/rest";

function RightPanel({ selectedProduct }) {
  const [generatedRows, setGeneratedRows] = useState([]);
  const { data: suppliers = [] } = useSuppliers({ perPage: 100 });
  const { data: locations = [] } = useLocations({ perPage: 100 });

  const [topOpen, setTopOpen] = useState(true);
  const [bulkOpen, setBulkOpen] = useState(true);

  const handleRowChange = (index, field, value) => {
    setGeneratedRows((prev) =>
      prev.map((row, i) =>
        i === index ? { ...row, [field]: value } : row
      )
    );
  };

  const handleRemoveRow = (indexToRemove) => {
    setGeneratedRows((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  // Save button handler
const handleSave = async () => {
  if (!selectedProduct) return alert("Please select a product!");
  if (!generatedRows.length) return alert("No variants to save!");

  // Frontend validation
  for (const [i, row] of generatedRows.entries()) {
    if (
      !row.size ||
      !row.quality ||
      !row.supplierId ||
      !row.locationId ||
      !row.purchase_date ||
      !row.quantity ||
      !row.purchaseRate
    ) {
      return alert(`Row ${i + 1} is missing required fields!`);
    }
  }

  // Prepare payload
  const payload = {
    product_id: selectedProduct.id,
    variants: generatedRows.map((row) => ({
      attributes: { size: row.size, quality: row.quality }, // attributes object
      supplier_id: Number(row.supplierId),
      location_id: Number(row.locationId),
      purchase_date: row.purchase_date,
      quantity: Number(row.quantity),
      purchase_rate: Number(row.purchaseRate),
      sale_rate: row.saleRate ? Number(row.saleRate) : null,
      is_active: row.is_active ?? true,
    })),
  };

  try {
    const result = await purchase_product(payload);
    alert("Batches created successfully!");
    console.log("Payload sent:", payload);
    console.log("Backend result:", result);
    setGeneratedRows([]); // clear table after success
  } catch (error) {
    console.error("Error creating batches/variants:", error);
    alert("Failed to create batches. Check console for details.");
  }
};

  return (
    <div className="w-full h-full p-3 bg-white rounded-lg shadow flex flex-col overflow-y-auto">
      {/* Top Section */}
      <div className="flex flex-col border-b border-gray-200 mb-3">
        <div
          className="flex justify-between items-center px-3 py-2 bg-gray-100 cursor-pointer"
          onClick={() => setTopOpen((prev) => !prev)}
        >
          <h3 className="text-sm font-semibold">Product Options</h3>
          {topOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>

        {topOpen && (
          <div className="p-3">
            <RightTopSection
              selectedProduct={selectedProduct}
              onGenerate={(rows) => setGeneratedRows(rows)}
            />
          </div>
        )}
      </div>

      {/* Bulk Assignment */}
      <div className="flex flex-col border-b border-gray-200 mb-3">
        <div
          className="flex justify-between items-center px-3 py-2 bg-gray-100 cursor-pointer"
          onClick={() => setBulkOpen((prev) => !prev)}
        >
          <h3 className="text-sm font-semibold">Bulk Assignment</h3>
          {bulkOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>

        {bulkOpen && (
          <div className="p-3">
            <BulkAssignment
              variants={generatedRows}
              suppliers={suppliers}
              locations={locations}
              onBulkApply={(updatedVariants) => setGeneratedRows(updatedVariants)}
            />
          </div>
        )}
      </div>

      {/* Table */}
      <div className="flex flex-col">
        <RightPanelTable
          variants={generatedRows}
          onChange={handleRowChange}
          onRemove={handleRemoveRow}
          suppliers={suppliers}
          locations={locations}
        />

        <div className="flex justify-end mt-2 py-2 border-t border-gray-200 bg-white">
          <button
            className="bg-[#136dec] text-white text-sm px-5 py-2 rounded-lg hover:bg-blue-700 transition"
            onClick={handleSave}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default RightPanel;