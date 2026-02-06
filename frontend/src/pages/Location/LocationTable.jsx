import React from 'react'
import Table from '../../components/common/Table'
import Loader from '../../components/common/loader'
import { Pencil, Trash2 } from "lucide-react";

function LocationTable({ locations, loading, onEdit, onDelete }) {
   const columns = [
    { header: "Name", accessor: "name" },
    { header: "Type", accessor: "type" },
    { header: "Address", accessor: "address" },
    { header: "Contact Number", accessor: "contact_number" },
    {
      header: "Actions",
      render: (row) => (
        <div className="flex items-center gap-3">
          <button
            className="p-2 rounded-md text-blue-600 hover:bg-blue-100"
            onClick={() => onEdit(row)}
          >
            <Pencil size={18} />
          </button>

          <button
            className="p-2 rounded-md text-red-600 hover:bg-red-100"
            onClick={() => onDelete(row)}
          >
            <Trash2 size={18} />
          </button>
        </div>
      ),
    },
  ];

  if (loading) return <Loader />;

  if (!locations.length) {
    return (
      <p className="text-center text-gray-500 py-10">
        No location found
      </p>
    );
  }
  return <Table columns={columns} data={locations} />;
    
}

export default LocationTable
