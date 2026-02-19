import React, { useState, useEffect } from "react";
import Table from "../../components/common/Table";

const RightPanelTable = ({ variants }) => {
  // Define columns for your table
  const columns = [
    { header: "Product Name", accessor: "product_name" },
    { header: "Quality", accessor: "quality" },
    {
      header: "Size",
      accessor: "size",
      render: (row) => row.size || "-" // show '-' if no size
    },
    { header: "Quantity", accessor: "quantity" },
    {
      header: "Supplier",
      accessor: "supplierId",
      render: (row) => row.supplierId || "-"
    },
    {
      header: "Location",
      accessor: "locationId",
      render: (row) => row.locationId || "-"
    },
    {
      header: "Purchase Rate",
      accessor: "purchaseRate",
      render: (row) => row.purchaseRate || "-"
    },
    {
      header: "Sale Rate",
      accessor: "saleRate",
      render: (row) => row.saleRate || "-"
    },
  ];

  return (
    <div className="overflow-auto max-h-[400px] border border-gray-300 rounded-lg mt-2">
      <Table columns={columns} data={variants} />
    </div>
  );
};

export default RightPanelTable;