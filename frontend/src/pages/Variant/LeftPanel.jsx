import React, { useState, useEffect } from "react";
import { Search } from "lucide-react";
import Dropdown from "../../components/common/Dropdown";
import Loader from "../../components/common/loader";
import Modal from "../../components/common/Modal";

function LeftPanel({
  products,
  selectedProductId,
  onSelectProduct,
  searchTerm,
  onApplyFilter,
  categories,
  loading,
  onCreateProduct,
  onEditProduct,
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [contextMenu, setContextMenu] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category_id: "",
    description: "",
  });

  const [searchInput, setSearchInput] = useState(searchTerm || "");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);

  const resetForm = () => {
    setFormData({ name: "", category_id: "", description: "" });
    setEditingProduct(null);
  };

  const productFields = [
    {
      label: "Product Name",
      name: "name",
      value: formData.name,
      onChange: (e) => setFormData({ ...formData, name: e.target.value }),
      required: true,
    },
    {
      label: "Category",
      type: "select",
      name: "category_id",
      value: formData.category_id,
      onChange: (value) => setFormData({ ...formData, category_id: value }),
      options: [
        { label: "Select Category", value: "" },
        ...categories
          .filter((cat) => cat.parent_id !== null)
          .map((cat) => {
            const parent = categories.find((p) => p.id === cat.parent_id);
            return {
              label: `${parent?.name || "Unknown"} > ${cat.name}`,
              value: cat.id,
            };
          }),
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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingProduct) {
      onEditProduct({ ...formData, id: editingProduct.id });
    } else {
      onCreateProduct(formData);
    }
    setIsModalOpen(false);
    resetForm();
  };

  const handleRightClick = (e, product) => {
    e.preventDefault();
    setContextMenu({
      x: e.pageX,
      y: e.pageY,
      product,
    });
  };
  const handleApplyFilter = () => {
    onApplyFilter(searchInput, selectedCategory);
  };

  const handleClearFilter = () => {
    setSearchInput("");
    setSelectedCategory("");
    onApplyFilter("", "");
  };
   const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleApplyFilter();
    }
  };
  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name || "",
      category_id: product.category_id || "",
      description: product.description || "",
    });
    setIsModalOpen(true);
    setContextMenu(null);
  };


  useEffect(() => {
    const handleClick = () => setContextMenu(null);
    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <div className="h-full p-4 flex flex-col bg-white rounded-lg shadow text-sm">
        <div className="flex justify-between items-center mb-1">
        <h3 className="text-lg font-bold antialiased">Product Library</h3>

        {/* Add Product Button */}
        <button
            onClick={() => setIsModalOpen(true)}
            className="bg-[#136dec] text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700"
        >
            + Add New Product
        </button>
        </div>

      

      {/* Search Box */}
      <div className="relative mt-2 mb-2">
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Search products..."
          className="w-full pl-10 text-sm pr-3 py-2 bg-gray-120 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-400"
        />
        <button
          onClick={handleApplyFilter}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          <Search size={18} />
        </button>
      </div>

      {/* Category Dropdown */}
      <Dropdown
        value={selectedCategory}
        onChange={setSelectedCategory}
        options={[
          { label: "Select Category", value: "" },
          ...categories
            .filter((cat) => cat.parent_id !== null)
            .map((cat) => {
              const parent = categories.find((p) => p.id === cat.parent_id);
              return {
                label: `${parent?.name || "Unknown"} > ${cat.name}`,
                value: cat.id,
              };
            }),
        ]}
      />

      {/* Apply Filter Button */}
     <div className="flex gap-2 mt-2 mb-2">
        <button
          onClick={handleApplyFilter}
          className="flex-1 bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Apply Filter
        </button>
        <button
          onClick={handleClearFilter}
          className="flex-1 bg-gray-300 text-sm text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
        >
          Clear Filter
        </button>
      </div>

      {/* Product List */}
      <div className="flex-1 overflow-y-auto mt-">
        {loading ? (
          <Loader />
        ) : products.length === 0 ? (
          <p className="text-gray-400">No products found</p>
        ) : (
          products.map((product) => (
            <div
              key={product.id}
              onClick={() => onSelectProduct(product)}
              onContextMenu={(e) => handleRightClick(e, product)}
              className={`
                p-2 mb-2 rounded-md border
                cursor-pointer flex justify-between items-center
                transition-all duration-200
                ${
                  selectedProductId === product.id
                    ? "bg-blue-100 border-blue-500 ring-1 ring-blue-300"
                    : "border-gray-200 hover:bg-gray-50"
                }
              `}
            >
              <div>
                <p className="font-medium text-sm">{product.name}</p>
                <p className="text-xs text-gray-500">
                  {product.category?.name || "Uncategorized"}
                </p>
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

      {/* Add Product Modal */}
      <Modal
        isOpen={isModalOpen}
        title={editingProduct ? "Edit Product" : "Add New Product"}
        fields={productFields}
        onClose={() => {
          setIsModalOpen(false);
          resetForm();
        }}
        onSubmit={handleSubmit}
      />

      {/* Right Click Context Menu */}
      {contextMenu && (
        <div
          className="fixed bg-white border shadow-lg rounded-md z-50 w-40"
          style={{ top: contextMenu.y, left: contextMenu.x }}
        >
          <button
            onClick={() => {
              console.log("Edit", contextMenu.product);
              handleEdit(contextMenu.product);
              setContextMenu(null);
            }}
            className="block w-full text-left px-4 py-2 hover:bg-gray-100"
          >
            Edit
          </button>

          <button
            onClick={() => {
              console.log("Delete", contextMenu.product);
              setContextMenu(null);
            }}
            className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
          >
            Delete
          </button>

          <button
            onClick={() => {
              console.log("View", contextMenu.product);
              setContextMenu(null);
            }}
            className="block w-full text-left px-4 py-2 hover:bg-gray-100"
          >
            View Details
          </button>
        </div>
      )}
    </div>
  );
}

export default LeftPanel;
