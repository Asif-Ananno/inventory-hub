import React from 'react';
import Modal from '../../components/common/Modal';

function CategoryModal({
  isOpen,
  onClose,
  mode,
  formData,
  setFormData,
  onSubmit,
  parentCategories = [],
  errors = {},
}) {
  // Prepare parent category options
  const parentOptions = [
    { label: "None (Parent Category)", value: null },
    ...parentCategories
      .filter((cat) => cat.parent_id === null) // only top-level categories
      .map((cat) => ({
        label: cat.name,
        value: cat.id,
      })),
  ];

  return (
    <Modal
      isOpen={isOpen}
      title={mode === "add" ? "Add Category" : "Edit Category"}
      onClose={onClose}
      onSubmit={onSubmit}
    >
      <form onSubmit={onSubmit}>
        {/* Category Name */}
        <div className="mb-4">
          <label className="block font-medium mb-1">Category Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            placeholder="Enter Category name"
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            required
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.name && (
            <p className="text-red-600 text-sm mt-1">{errors.name[0]}</p>
          )}
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="block font-medium mb-1">Description</label>
          <textarea
            name="description"
            value={formData.description}
            placeholder="Enter Description"
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.description && (
            <p className="text-red-600 text-sm mt-1">{errors.description[0]}</p>
          )}
        </div>

        {/* Parent Category */}
        <div className="mb-4">
          <label className="block font-medium mb-1">Parent Category</label>
          <select
            name="parent_id"
            value={formData.parent_id ?? ""}
            onChange={(e) =>
              setFormData({
                ...formData,
                parent_id: e.target.value ? parseInt(e.target.value) : null,
              })
            }
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            {parentOptions.map((option) => (
              <option key={option.value ?? "none"} value={option.value ?? ""}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.parent_id && (
            <p className="text-red-600 text-sm mt-1">{errors.parent_id[0]}</p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mt-4">
          <button
            type="button"
            className="px-4 py-2 rounded-md border hover:bg-gray-100"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
          >
            {mode === "add" ? "Add Category" : "Update Category"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default CategoryModal;
