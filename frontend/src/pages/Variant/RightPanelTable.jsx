import React from "react";
import Table from "../../components/common/Table";

const RightPanelTable = ({
  variants = [],
  onChange,
  onRemove,
  suppliers,
  locations,
}) => {
  const supplierList = Array.isArray(suppliers) ? suppliers : suppliers?.data || [];
  const locationList = Array.isArray(locations) ? locations : locations?.data || [];

  const inputStyle =
    "w-20 px-2 py-1 text-center border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition";

  const selectStyle =
    "px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition w-full";

  const columns = [
    { header: "Quality", accessor: "quality" },
    { header: "Size", accessor: "size" },
    {
      header: "Qty",
      accessor: "quantity",
      render: (row, index) => (
        <input
          type="number"
          value={row.quantity ?? ""}
          onChange={(e) => onChange(index, "quantity", e.target.value)}
          className={inputStyle}
          min={0}
        />
      ),
    },
    {
      header: "Supplier",
      accessor: "supplierId",
      render: (row, index) => (
        <select
          value={row.supplierId ?? ""}
          onChange={(e) => onChange(index, "supplierId", e.target.value)}
          className={selectStyle}
        >
          <option value="">Select</option>
          {supplierList.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      ),
    },
    {
      header: "Location",
      accessor: "locationId",
      render: (row, index) => (
        <select
          value={row.locationId ?? ""}
          onChange={(e) => onChange(index, "locationId", e.target.value)}
          className={selectStyle}
        >
          <option value="">Select</option>
          {locationList.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </select>
      ),
    },
    {
      header: "Purchase",
      accessor: "purchaseRate",
      render: (row, index) => (
        <input
          type="number"
          value={row.purchaseRate ?? ""}
          onChange={(e) => onChange(index, "purchaseRate", e.target.value)}
          className={inputStyle}
          min={0}
        />
      ),
    },
    {
      header: "Sale",
      accessor: "saleRate",
      render: (row, index) => (
        <input
          type="number"
          value={row.saleRate ?? ""}
          onChange={(e) => onChange(index, "saleRate", e.target.value)}
          className={inputStyle}
          min={0}
        />
      ),
    },
    {
      header: "Purchase Date",
      accessor: "purchase_date",
      render: (row, index) => (
        <input
          type="date"
          value={row.purchase_date ?? ""}
          onChange={(e) => onChange(index, "purchase_date", e.target.value)}
          className={inputStyle}
        />
      ),
    },
    {
      header: "",
      accessor: "actions",
      className: "text-center",
      render: (_, index) => (
        <button
          type="button"
          onClick={() => onRemove(index)}
          className="text-red-500 hover:text-red-700 hover:bg-red-50 px-2 py-1 rounded transition"
        >
          ✕
        </button>
      ),
    },
  ];

  return (
    <div className="border border-gray-200 rounded-xl shadow-sm mt-1 overflow-auto">
      <Table columns={columns} data={variants} />
    </div>
  );
};

export default RightPanelTable;