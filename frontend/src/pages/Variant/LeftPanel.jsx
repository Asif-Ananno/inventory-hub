import React, { useState, useEffect } from "react";
import { Search } from "lucide-react";
import Dropdown from "../../components/common/Dropdown";
import Loader from "../../components/common/loader";
import Modal from "../../components/common/Modal";

function LeftPanel({
  isCollapsed,
  products,
  selectedProductId,
  selectedProduct,
  onSelectProduct,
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

  const [searchInput, setSearchInput] = useState("");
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
      onChange: (value) =>
        setFormData({ ...formData, category_id: value }),
      options: [
        { label: "Select Category", value: "" },
        ...categories
          .filter((cat) => cat.parent_id !== null)
          .map((cat) => {
            const parent = categories.find(
              (p) => p.id === cat.parent_id
            );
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
    <div className="h-full p-4 flex flex-col text-sm transition-all duration-300">

      {/* COLLAPSED VIEW */}
      {isCollapsed ? (
        <div className="flex flex-col items-center justify-center h-full text-xs text-gray-500 space-y-4">

          <div className="rotate-180 [writing-mode:vertical-rl] font-semibold tracking-wide">
            {selectedProduct ? selectedProduct.name : "Products"}
          </div>

        </div>
      ) : (
        <>
          {/* HEADER */}
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-bold">Product Library</h3>

            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-[#136dec] text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              + Add
            </button>
          </div>

          {/* SEARCH */}
          <div className="relative mt-2 mb-2">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Search products..."
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-400"
            />
            <button
              onClick={handleApplyFilter}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <Search size={18} />
            </button>
          </div>

          {/* CATEGORY FILTER */}
          <Dropdown
            value={selectedCategory}
            onChange={setSelectedCategory}
            options={[
              { label: "Select Category", value: "" },
              ...categories
                .filter((cat) => cat.parent_id !== null)
                .map((cat) => {
                  const parent = categories.find(
                    (p) => p.id === cat.parent_id
                  );
                  return {
                    label: `${parent?.name || "Unknown"} > ${cat.name}`,
                    value: cat.id,
                  };
                }),
            ]}
          />

          {/* FILTER BUTTONS */}
          <div className="flex gap-2 mt-2 mb-3">
            <button
              onClick={handleApplyFilter}
              className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Apply
            </button>
            <button
              onClick={handleClearFilter}
              className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
            >
              Clear
            </button>
          </div>

          {/* PRODUCT LIST */}
          <div className="flex-1 overflow-y-auto mt-2 pr-1">
            {loading ? (
              <Loader />
            ) : products.length === 0 ? (
              <p className="text-gray-400">No products found</p>
            ) : (
              products.map((product) => (
                <div
                  key={product.id}
                  onClick={() => {
                        if (selectedProductId === product.id) {
                          onSelectProduct(null); // deselect
                        } else {
                          onSelectProduct(product);
                        }
                      }}
                  onContextMenu={(e) =>
                    handleRightClick(e, product)
                  }
                  className={`p-3 mb-2 rounded-lg border shadow-sm cursor-pointer transition-all duration-200 group
                    ${
                      selectedProductId === product.id
                        ? "bg-blue-100 border-blue-500 ring-1 ring-blue-300"
                        : "border-gray-200 hover:bg-gray-50 hover:shadow-md"
                    }
                  `}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium text-sm">
                        {product.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {product.category?.name ||
                          "Uncategorized"}
                      </p>
                    </div>

                    <span
                      className={`px-2 py-1 text-xs rounded-full
                        ${
                          product.totalStock > 10
                            ? "bg-green-200 text-green-800"
                            : product.totalStock > 0
                            ? "bg-yellow-200 text-yellow-800"
                            : "bg-red-200 text-red-800"
                        }
                      `}
                    >
                      {product.totalStock}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* MODAL */}
          <Modal
            isOpen={isModalOpen}
            title={
              editingProduct
                ? "Edit Product"
                : "Add New Product"
            }
            fields={productFields}
            onClose={() => {
              setIsModalOpen(false);
              resetForm();
            }}
            onSubmit={handleSubmit}
          />

          {/* CONTEXT MENU */}
          {contextMenu && (
            <div
              className="fixed bg-white border shadow-lg rounded-md z-50 w-40"
              style={{
                top: contextMenu.y,
                left: contextMenu.x,
              }}
            >
              <button
                onClick={() =>
                  handleEdit(contextMenu.product)
                }
                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Edit
              </button>

              <button
                className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
              >
                Delete
              </button>

              <button
                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                View Details
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default LeftPanel;