import React, { useState } from "react";
import { useSidebar } from "../../context/SidebarContext";
import PageHeader from "../../components/common/PageHeader";
import SupplierTable from "./SupplierTable";
import SupplierModal from "./SupplierModal";
import Modal from "../../components/common/Modal";
import Pagination from "../../components/common/Pagination";
import Dropdown from "../../components/common/Dropdown";
import SuppliersFilters from "./SuppliersFilters";
import {
  create_suppliers,
  edit_suppliers,
  delete_suppliers,
} from "../../../api/rest";
import useSuppliers from "../../hooks/useSuppliers";
import { useQueryClient } from "@tanstack/react-query";

const SupplierPage = () => {
  const { isSidebarOpen } = useSidebar();
  const queryClient = useQueryClient();

  // UI state
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("");

  // modal & form state
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState("add");
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [supplierToDelete, setSupplierToDelete] = useState(null);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });


  const {
    data,
    isLoading,
    isFetching,
    error,
} = useSuppliers({
    page,
    perPage,
    search: searchQuery,
    location: locationFilter,
  });

  // ---------------- Handlers ----------------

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

  const resetForm = () => {
    setFormData({ name: "", email: "", phone: "", address: "" });
    setSelectedSupplier(null);
    setMode("add");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    try {
      if (mode === "add") {
        await create_suppliers(formData);
      } else {
        await edit_suppliers(selectedSupplier.id, formData);
      }

      queryClient.invalidateQueries(["suppliers"]);
      setIsOpen(false);
      resetForm();
    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors);
      }
    }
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
  };

  const handleDeleteConfirm = async () => {
    if (!supplierToDelete) return;

    await delete_suppliers(supplierToDelete.id);
    queryClient.invalidateQueries(["suppliers"]);

    setIsDeleteOpen(false);
    setSupplierToDelete(null);
  };

  const handleClearFilter = () => {
    setPage(1);
    setSearchQuery("");
    setLocationFilter("");
  };

  // ---------------- UI ----------------

  // if (isLoading) {
  //   return <p className="p-4">Loading suppliers...</p>;
  // }

  // if (error) {
  //   return <p className="p-4 text-red-500">Failed to load suppliers</p>;
  // }

  return (
    <div className="p-2">
      <PageHeader
        title="Supplier Management"
        subtitle="Manage, Add and edit supplier"
        actions={
          <button
            onClick={() => setIsOpen(true)}
            className="bg-[#136dec] text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            + Add Supplier
          </button>
        }
      />

      <div className="bg-white rounded-lg shadow p-6">
        <div className="max-w-7xl mx-auto">
          
          <SuppliersFilters
            filters={{
              location: locationOptions,
              status: statusOptions,
              category: categoryOptions,
            }}
            isSidebarOpen={isSidebarOpen}
            onApplyFilter={(selectedFilters) => {
              setPage(1);
              setLocationFilter(selectedFilters.location || "");
              setSearchQuery(selectedFilters.search || "");
            }}
            onSearch={(text) => {
              setPage(1);
              setSearchQuery(text);
            }}
            onClearFilter={handleClearFilter}
          />


          <SupplierTable
            suppliers={data?.data ?? []}
            loading={isLoading || isFetching}
            onEdit={handleEdit}
            onDelete={(s) => {
              setSupplierToDelete(s);
              setIsDeleteOpen(true);
            }}
          />

          <div className="flex justify-end items-center gap-4 mt-4">
            <Dropdown
              options={[
                { label: "5", value: 5 },
                { label: "10", value: 10 },
                { label: "25", value: 25 },
                { label: "50", value: 50 },
              ]}
              value={perPage}
              onChange={(v) => {
                setPage(1);
                setPerPage(v);
              }}
              className="w-20"
            />

            <Pagination
              links={data?.links ?? []}
              onPageChange={(p) => setPage(p)}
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
          <button
            className="px-4 py-2 bg-red-600 text-white rounded"
            onClick={handleDeleteConfirm}
          >
            Delete
          </button>
        }
      >
        Are you sure you want to delete{" "}
        <strong>{supplierToDelete?.name}</strong>?
      </Modal>
    </div>
  );
};

export default SupplierPage;
