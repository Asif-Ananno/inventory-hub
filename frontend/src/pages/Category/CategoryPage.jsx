import React from 'react'
import { useState, useEffect } from 'react';
import { useSidebar } from "../../context/SidebarContext";
import PageHeader from '../../components/common/PageHeader'
import CategoryTable from './CategoryTable'
import CategoryModal from './CategoryModal';
import CategoryFilters from './CategoryFilters';
import Modal from '../../components/common/Modal';
import Dropdown from '../../components/common/Dropdown';
import Pagination from '../../components/common/Pagination';
import { fetch_categories, create_categories, edit_categories, delete_categories } from '../../../api/rest';


function CategoryPage() {
  const { isSidebarOpen } = useSidebar();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [perPage, setPerPage] = useState(10);
  const [paginationLinks, setPaginationLinks] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = React.useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = React.useState(false);
  const [mode, setMode] = React.useState("add");
  const [errors, setErrors] = useState({});
  const [selectedCategory, setSelectedCategory] = React.useState(null);
  const [formData, setFormData] = React.useState({
      name: "",
      description: "",
      parent_id:null, 
    });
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


   const loadCategories = async (page = 1, limit = perPage, params={}) => {
      setLoading(true);
      try {
        const res = await fetch_categories({
        page,
        per_page: limit,
        ...params,
      });
        setCategories(res.data);
        setPaginationLinks(res.links);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
      loadCategories();
    }, []);

  useEffect(() => {
      loadCategories(1, perPage);
    }, [perPage]);

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      parent_id: "",
    });
    setSelectedCategory(null);
    setMode("add");
  };
  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    // Clear previous errors
    setErrors({});

    if (mode === "add") {
      // Send request to backend
      await create_categories(formData);

      // Reload categories from backend
      loadCategories();

      // Close modal and reset form
      setIsOpen(false);
      resetForm();
    } else {
      // Update existing category
      await edit_categories(selectedCategory.id, formData);

      // Reload categories
      loadCategories();

      // Close modal and reset form
      setIsOpen(false);
      resetForm();
    }
  } catch (err) {
    if (err.response && err.response.status === 422) {
      // Laravel validation errors
      setErrors(err.response.data.errors);
    } else {
      console.error("Error creating/updating category:", err);
      // Optional: show a generic error alert
      alert("Something went wrong. Please try again.");
    }
  }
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
    console.log(category.id);
  };
  const handleDeleteClick = (category) => {
    setCategoryToDelete(category);
    setIsDeleteOpen(true);
  };
  const handleDeleteConfirm = async () => {
      if (!categoryToDelete) return;
  
      try {
        setLoading(true);
        await delete_categories(categoryToDelete.id);
        setCategories((prev) => prev.filter((c) => c.id !== categoryToDelete.id));
      } catch (error) {
        console.error(error);
        alert("Failed to delete Category.");
      } finally {
        setLoading(false);
        setIsDeleteOpen(false); // close modal
        setCategoryToDelete(null); // reset selected supplier
      }
    };
  const handleClearFilter = () => {
  loadCategories(1, perPage, {
    parent: "",
    status: "",
  });
};

const parentOptions = [
    { label: "All Categories", value: null },
    ...categories
      .filter((cat) => cat.parent_id === null) // only top-level categories
      .map((cat) => ({
        label: cat.name,
        value: cat.id,
      })),
  ];



  return (
    <div className='p-2'>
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
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-4">
              <CategoryFilters
              filters={{
                parent: parentOptions,
                status: statusOptions,
              }}
              isSidebarOpen={isSidebarOpen}
              onApplyFilter={(selectedFilters) => {
                console.log("Apply Filters:", selectedFilters);
                loadCategories(1, perPage, selectedFilters);
              }}
              onSearch={(text) => {
                console.log("Search text:", text);
                loadCategories(1, perPage, { search: text });
              }}
              onClearFilter={handleClearFilter}
            />
              
            </div>
            <CategoryTable
                categories={categories}
                loading={loading}
                onEdit={handleEdit}
                onDelete={handleDeleteClick}
            />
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
              onPageChange={(page) => loadCategories(page, perPage)}
            />
          </div>
        </div>
      </div>  
      <CategoryModal
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
          resetForm();
        }}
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
        <p>
          Are you sure you want to delete{" "}
          <strong>{categoryToDelete?.name}</strong>?
        </p>
      </Modal>    
    </div>
    
  )
}

export default CategoryPage
