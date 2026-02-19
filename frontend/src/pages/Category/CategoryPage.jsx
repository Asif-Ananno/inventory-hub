import React, { useState } from "react";
import { useSidebar } from "../../context/SidebarContext";
import PageHeader from "../../components/common/PageHeader";
import Modal from "../../components/common/Modal";
import CategoryTable from "./CategoryTable";
import CategoryModal from "./CategoryModal";
import CategoryFilters from "./CategoryFilters";
import Dropdown from "../../components/common/Dropdown";
import Pagination from "../../components/common/Pagination";
import useCategories from "../../hooks/useCategories";
import { useQueryClient } from "@tanstack/react-query";
import { create_categories, edit_categories, delete_categories } from "../../../api/rest";

function CategoryPage() {
  const { isSidebarOpen } = useSidebar();
  const queryClient = useQueryClient();

  // UI state
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({ parent: "", status: "" });
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const [mode, setMode] = useState("add");
  const [formData, setFormData] = useState({ name: "", description: "", parent_id: null });
  const [errors, setErrors] = useState({});

  // Options
  const perPageOptions = [
    { label: "5", value: 5 },
    { label: "10", value: 10 },
    { label: "25", value: 25 },
    { label: "50", value: 50 },
  ];

  const statusOptions = [
    { label: "All Status", value: "" },
    { label: "Active", value: "active" },
    { label: "Inactive", value: "inactive" },
  ];

  // Fetch categories using custom hook
  const { data, isLoading, isFetching } = useCategories({
    page,
    perPage,
    search: searchQuery,
    parent: filters.parent,
  });

  const categories = data?.data || [];
  const paginationLinks = data?.links || [];

  const parentOptions = [
    { label: "All Categories", value: null },
    ...categories.filter(cat => cat.parent_id === null).map(cat => ({
      label: cat.name,
      value: cat.id,
    })),
  ];

  const handleClearFilter = () => {
    setFilters({ parent: "", status: "" });
    setSearchQuery("");
    setPage(1);
  };

 const handleEdit = (category) => {
    setMode("edit");
    setSelectedCategory(category);
    setFormData({
      name: category.name,
      description: category.description,
      parent_id: category.parent_id,
    });
    setIsOpen(true);
  };
  const handleSubmit = async (e) => {
      e.preventDefault();
      setErrors({});
  
      try {
        if (mode === "add") {
          await create_categories(formData);
        } else {
          await edit_categories(selectedCategory.id, formData);
        }
  
        queryClient.invalidateQueries(["categories"]);
        setIsOpen(false);
        resetForm();
      } catch (err) {
        if (err.response?.status === 422) {
          setErrors(err.response.data.errors);
        }
      }
    };

  const handleDeleteClick = (category) => {
    setCategoryToDelete(category);
    setIsDeleteOpen(true);
  };

 const handleDeleteConfirm = async () => {
     if (!categoryToDelete) return;
 
     await delete_categories(categoryToDelete.id);
     queryClient.invalidateQueries(["categories"]);
 
     setIsDeleteOpen(false);
     setCategoryToDelete(null);
   };
 
  return (
    <div className="p-2">
      <PageHeader
        title="Category Management"
        subtitle="Manage, Add and edit category"
        actions={
          <button
            onClick={() => setIsOpen(true)}
            className="bg-[#136dec] text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            + Add Category
          </button>
        }
      />
      <div className="bg-white rounded-lg shadow p-6">
        <div className="max-w-7xl mx-auto">
          {/* Filters */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-4">
            <CategoryFilters
              filters={{ parent: parentOptions, status: statusOptions }}
              isSidebarOpen={isSidebarOpen}
              onApplyFilter={(f) => { setFilters(f); setPage(1); }}
              onSearch={(text) => { setSearchQuery(text); setPage(1); }}
              onClearFilter={handleClearFilter}
            />
          </div>

          {/* Table */}
          <CategoryTable
            categories={categories}
            loading={isLoading || isFetching}
            onEdit={handleEdit}
            onDelete={handleDeleteClick}
          />

          {/* Pagination */}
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
              onPageChange={(p) => setPage(p)}
            />
          </div>
        </div>
      </div>

      {/* Modals */}
      <CategoryModal
        isOpen={isOpen}
        onClose={() => { setIsOpen(false); resetForm(); }}
        mode={mode}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        parentCategories={categories}
        errors={errors}
      />

      <Modal
        isOpen={isDeleteOpen}
        title="Delete Category"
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
        <p>Are you sure you want to delete <strong>{categoryToDelete?.name}</strong>?</p>
      </Modal>
    </div>
  );
}

export default CategoryPage;