import React from "react";
import { useState } from "react";
import { Search, Funnel, FunnelX } from "lucide-react";
import Dropdown from "../../components/common/Dropdown";
import Loader from "../../components/common/loader";

function LeftPanel({
  products,
  selectedProductId,
  onSelectProduct,
  searchTerm,
  onSearch,
  loading,
}) {
  const productFields = [
  {
    label: "Product Name",
    name: "name",
    value: formData.name,
    onChange: (e) =>
      setFormData({ ...formData, name: e.target.value }),
    required: true,
  },
  {
    label: "Category",
    type: "select",
    name: "category_id",
    value: formData.category_id,
    onChange: (value) =>
      setFormData({ ...formData, category_id: value }),
    options: [
      { label: "Select Category", value: "" },
      ...categories.map((cat) => ({
        label: cat.name,
        value: cat.id,
      })),
    ],
    required: true,
  },
  {
    label: "Description",
    type: "textarea",
    name: "description",
    value: formData.description,
    onChange: (e) =>
      setFormData({ ...formData, description: e.target.value }),
    placeholder: "Enter product description",
  },
];

  return (
    <div className="w-1/4 h-full p-4 flex flex-col bg-white rounded-lg shadow">
        <h3 className="text-xl font-bold antialiased">Product Library</h3>
      {/* Search Box */}
      <div className="relative mt-2 mb-2">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search products..."
          className="w-full pl-10 pr-3 py-2 bg-gray-120 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-400"
        />
        <button
            // onClick={handleSearch}
            className="absolute right-3 top-1/2 -translate-y-1/2
                           text-gray-400 hover:text-gray-600">
            <Search size={18} />
        </button>
      </div>
      <Dropdown />
      {/* Product List */}
      <div className="flex-1 overflow-y-auto mt-2">
        {loading ? (
          <Loader />
        ) : products.length === 0 ? (
          <p className="text-gray-400">No products found</p>
        ) : (
          products.map((product) => (
            <div
              key={product.id}
              onClick={() => onSelectProduct(product)}
              className={`
                        p-2 mb-2 rounded-md border
                        cursor-pointer flex justify-between items-center
                        transition-colors
                        ${
                          selectedProductId === product.id
                            ? "bg-blue-50 border-blue-300"
                            : "border-gray-200 hover:bg-gray-50"
                        }
                      `}
            >
              <div>
                <p className="font-medium">{product.name}</p>
                <p className="text-xs text-gray-500">{product.category?.name || "Uncategorized"}</p>
              </div>
              <div>
                <span
                  className={`px-2 py-1 text-xs rounded ${
                    product.totalStock > 10
                      ? "bg-green-200 text-green-800"
                      : product.totalStock > 0
                      ? "bg-yellow-200 text-yellow-800"
                      : "bg-red-200 text-red-800"
                  }`}
                >
                  {product.totalStock}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
          <Modal
          isOpen={isModalOpen}
          title="Add New Product"
          fields={productFields}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleSubmit}
        />

    </div>
  );
}

export default LeftPanel