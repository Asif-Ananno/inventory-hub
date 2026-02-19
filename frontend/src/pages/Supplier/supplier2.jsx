import React, { useEffect, useState } from "react";
import { useSidebar } from "../../context/SidebarContext";
import PageHeader from "../../components/common/PageHeader";
import MainLayout from "../../components/layout/MainLayout";
import SupplierTable from "./SupplierTable";
import SupplierModal from "./SupplierModal";
import Modal from "../../components/common/Modal";
import SearchBar from "../../components/common/SearchBar";
import Pagination from "../../components/common/Pagination";
import Dropdown from "../../components/common/Dropdown";
import SuppliersFilters from "./SuppliersFilters";
import {
  fetch_suppliers,
  create_suppliers,
  edit_suppliers,
  delete_suppliers,
} from "../../../api/rest";

const SupplierPage = () => {
  const { isSidebarOpen } = useSidebar();
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = React.useState(null);
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [mode, setMode] = React.useState("add");
  const [page, setPage] = React.useState(1);
  const [perPage, setPerPage] = useState(10); // rows per page
  const [isDeleteOpen, setIsDeleteOpen] = React.useState(false);
  const [supplierToDelete, setSupplierToDelete] = React.useState(null);
  const [paginationLinks, setPaginationLinks] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [searchQuery, setSearchQuery] = useState(""); // if you want to filter
  const [locationFilter, setLocationFilter] = useState("");
  const [errors, setErrors] = useState({});
  const [loadingTime, setLoadingTime] = useState(null);


  const locationOptions = [
    { label: "All Locations", value: "" },
    { label: "Dhaka", value: "Dhaka" },
    { label: "Chittagong", value: "Chittagong" },
    { label: "Mohammadpur", value: "Mohammadpur" },
    { label: "Shyamoli", value: "Shyamoli" },
    { label: "Dinajpur", value: "Dinajpur" },
    { label: "Uttara", value: "Uttara" },
  ];

  const statusOptions = [
    { label: "All Status", value: "" },
    { label: "Active", value: "active" },
    { label: "Inactive", value: "inactive" },
  ];

  const categoryOptions = [
    { label: "All Categories", value: "" },
    { label: "Electronics", value: "electronics" },
    { label: "Clothing", value: "clothing" },
  ];
  const perPageOptions = [
    { label: "5", value: 5 },
    { label: "10", value: 10 },
    { label: "25", value: 25 },
    { label: "50", value: 50 },
  ];

  // fetch suppliers
  const loadSuppliers = async (page = 1, limit = perPage, params={}) => {
    const start = performance.now();
    setLoading(true);
    try {
      const res = await fetch_suppliers({
      page,
      per_page: limit,
      ...params,
    });
      setSuppliers(res.data);
      setPaginationLinks(res.links);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      const end = performance.now(); // End timer
      setLoadingTime((end - start).toFixed(2));
    }
  };

  // initial load
  useEffect(() => {
    loadSuppliers();
  }, []);

  // reload when perPage changes
  useEffect(() => {
    loadSuppliers(1, perPage);
  }, [perPage]);

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    // Clear previous errors
    setErrors({});
    
    if (mode === "add") {
      const response = await create_suppliers(formData);
      loadSuppliers();
      setIsOpen(false);
      resetForm();
    } else {
      const response = await edit_suppliers(selectedSupplier.id, formData);
      loadSuppliers();
      setIsOpen(false);
      resetForm();
    }
  } catch (err) {
    if (err.response && err.response.status === 422) {
      // Laravel validation errors
      setErrors(err.response.data.errors);
    } else {
      console.error("Error creating/updating supplier:", err);
    }
  }
};


  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
    });
    setSelectedSupplier(null);
    setMode("add");
  };

  const handleEdit = (supplier) => {
    setMode("edit");
    setSelectedSupplier(supplier);
    setFormData({
      name: supplier.name,
      email: supplier.email,
      phone: supplier.phone,
      address: supplier.address,
    });
    setIsOpen(true);
    console.log(supplier.id);
  };

  const handleDeleteClick = (supplier) => {
    setSupplierToDelete(supplier);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!supplierToDelete) return;

    try {
      setLoading(true);
      await delete_suppliers(supplierToDelete.id);
      setSuppliers((prev) => prev.filter((s) => s.id !== supplierToDelete.id));
    } catch (error) {
      console.error(error);
      alert("Failed to delete supplier.");
    } finally {
      setLoading(false);
      setIsDeleteOpen(false); // close modal
      setSupplierToDelete(null); // reset selected supplier
    }
  };

  const handleClearFilter = () => {
  loadSuppliers(1, perPage, {
    search: "",
    location: "",
  });
};


  return (
    <div className="p-2">
      <PageHeader
        title="Supplier Management"
        subtitle="Manage, Add and edit supplier"
        actions={
          <button
            onClick={() => setIsOpen(true)}
            className="bg-[#136dec] text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            + Add Supplier
          </button>
        }
      />
      <div className="bg-white rounded-lg shadow p-6">
        {/* Max-width container */}
        <div className="max-w-7xl mx-auto">
          {/* Filters */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-4">
            <SuppliersFilters
              filters={{
                location: locationOptions,
                status: statusOptions,
                category: categoryOptions,
              }}
              isSidebarOpen={isSidebarOpen}
              onApplyFilter={(selectedFilters) => {
                console.log("Apply Filters:", selectedFilters);
                loadSuppliers(1, perPage, selectedFilters);
              }}
              onSearch={(text) => {
                console.log("Search text:", text);
                loadSuppliers(1, perPage, { search: text });
              }}
              onClearFilter={handleClearFilter}
            />
          </div>
          {loadingTime && (
          <p className="text-sm text-gray-500 mb-2">
            Data loaded in {loadingTime} ms
          </p>
        )}

          {/* Table */}
          <SupplierTable
            suppliers={suppliers}
            loading={loading}
            onEdit={handleEdit}
            onDelete={handleDeleteClick}
          />

          {/* Rows per page + pagination */}
          <div className="flex justify-end items-center gap-4 mt-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Rows per page:</span>
              <Dropdown
                options={perPageOptions}
                value={perPage}
                onChange={(value) => setPerPage(value)}
                className="w-20"
                placeholder="Rows"
              />
            </div>
            <Pagination
              links={paginationLinks}
              onPageChange={(page) => loadSuppliers(page, perPage)}
            />
          </div>
        </div>
      </div>

      <SupplierModal
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
          resetForm();
        }}
        mode={mode}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        errors={errors}
      />

      <Modal
        isOpen={isDeleteOpen}
        title="Delete Supplier"
        onClose={() => setIsDeleteOpen(false)}
        footer={
          <div className="flex justify-end gap-3">
            <button
              className="px-4 py-2 rounded-md border hover:bg-gray-100"
              onClick={() => setIsDeleteOpen(false)}
            >
              Cancel
            </button>
            <button
              className="px-4 py-2 rounded-md bg-red-600 text-white hover:bg-red-700"
              onClick={handleDeleteConfirm}
            >
              Delete
            </button>
          </div>
        }
      >
        <p>
          Are you sure you want to delete{" "}
          <strong>{supplierToDelete?.name}</strong>?
        </p>
      </Modal>
    </div>
  );
};

export default SupplierPage;