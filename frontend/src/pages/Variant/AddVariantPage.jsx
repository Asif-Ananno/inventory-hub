import React, { useState, useEffect } from "react";
import LeftPanel from "./LeftPanel";
import RightPanel from "./RightPanel";
import useCategories from "../../hooks/useCategories";
import { create_products, fetch_products, edit_products } from "../../../api/rest";
import { ChevronLeft, ChevronRight } from "lucide-react";

function AddVariantPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const { data } = useCategories({
    page: 1,
    perPage: 1000,
  });

  const categories = data?.data || [];

  const loadProducts = async (page = 1, limit = 1000, params = {}) => {
    setLoading(true);
    try {
      const res = await fetch_products({
        page,
        per_page: limit,
        ...params,
      });
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleCreateProduct = async (formData) => {
    setIsCreating(true);
    try {
      await create_products(formData);
      await loadProducts();
    } catch (err) {
      console.error(err);
    } finally {
      setIsCreating(false);
    }
  };

  const handleEditProduct = async ({ id, ...formData }) => {
    setIsCreating(true);
    try {
      await edit_products(id, formData);
      await loadProducts();
    } catch (err) {
      console.error(err);
    } finally {
      setIsCreating(false);
    }
  };

  

  return (
  <div className="flex h-[calc(100vh-20px)] bg-gray-50 transition-all duration-300 ease-in-out">

  {/* LEFT PANEL */}
  <div
    className={`relative bg-white shadow-md transition-all duration-300 ease-in-out flex-shrink-0`}
    style={{
      flexBasis: isCollapsed ? '64px' : '28%',
      minWidth: isCollapsed ? '64px' : '320px',
    }}
  >
    {/* collapse button */}
    <button
      onClick={() => setIsCollapsed(prev => !prev)}
      className="absolute -right-3 top-1/2 -translate-y-1/2 bg-white border rounded-full shadow p-1 z-10 hover:bg-gray-50 transition"
    >
      {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
    </button>

    <LeftPanel
      isCollapsed={isCollapsed}
      products={products}
      categories={categories}
      selectedProductId={selectedProduct?.id}
      selectedProduct={selectedProduct}
      onSelectProduct={setSelectedProduct}
      loading={loading}
      onCreateProduct={handleCreateProduct}
      onEditProduct={handleEditProduct}
      onApplyFilter={(searchInput, selectedCategory) => {
        loadProducts(1, 1000, {
          search: searchInput,
          category_id: selectedCategory,
        });
      }}
    />
  </div>

  {/* RIGHT PANEL */}
  <div className="flex-1 px-3 overflow-auto transition-all duration-300 ease-in-out">
    <RightPanel selectedProduct={selectedProduct} />
  </div>

</div>
  );
}

export default AddVariantPage;