import React, { useState, useEffect } from "react";
import { Save, Trash2, X, Plus } from "lucide-react";

function ProductDetailsSection({
  selectedProduct,
  categories,
  onSave,
  onDelete,
  onCreate,
  onCancelEdit,
}) {
  const [formData, setFormData] = useState({
    name: "",
    category_id: "",
    description: "",
  });

  useEffect(() => {
    if (selectedProduct) {
      setFormData({
        name: selectedProduct.name || "",
        category_id: selectedProduct.category_id || "",
        description: selectedProduct.description || "",
      });
    } else {
      setFormData({ name: "", category_id: "", description: "" });
    }
  }, [selectedProduct]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (selectedProduct) {
      await onSave(formData);
    } else {
      await onCreate(formData);
    }
  };

  return (
    <div className="w-full p-3 bg-white rounded-lg shadow space-y-4">
      {/* Top row: Title + Icon Buttons */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold">
          {selectedProduct ? "Product Details" : "Create Product"}
        </h3>
        <div className="flex space-x-2">
          {selectedProduct ? (
            <>
              <button
                type="button"
                onClick={handleSubmit}
                title="Save"
                className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                <Save size={16} />
              </button>
              <button
                type="button"
                onClick={() => onDelete(selectedProduct.id)}
                title="Delete"
                className="p-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                <Trash2 size={16} />
              </button>
              <button
                type="button"
                onClick={onCancelEdit}
                title="Cancel"
                className="p-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
              >
                <X size={16} />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              title="Create"
              className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              <Plus size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Form: Name + Category */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="Product name"
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-400"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Category</label>
          <select
            value={formData.category_id}
            onChange={(e) => handleChange("category_id", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-400"
            required
          >
            <option value="">Select Category</option>
            {categories
              .filter((cat) => cat.parent_id === null)
              .map((parent) => {
                const subs = categories.filter(
                  (cat) => cat.parent_id === parent.id
                );
                if (!subs.length) return null;
                return (
                  <optgroup key={parent.id} label={parent.name}>
                    {subs.map((sub) => (
                      <option key={sub.id} value={sub.id}>
                        {sub.name}
                      </option>
                    ))}
                  </optgroup>
                );
              })}
          </select>
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea
          value={formData.description}
          onChange={(e) => handleChange("description", e.target.value)}
          placeholder="Optional description"
          rows={3}
          className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-400"
        />
      </div>
    </div>
  );
}

export default ProductDetailsSection;
