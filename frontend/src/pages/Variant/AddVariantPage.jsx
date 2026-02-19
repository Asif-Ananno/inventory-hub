import React, { useState, useEffect } from 'react';
import LeftPanel from './LeftPanel';
import RightPanel from './RightPanel';
import useCategories from '../../hooks/useCategories';
import { create_products, fetch_products, edit_products } from '../../../api/rest';
import { Group, Panel, Separator } from 'react-resizable-panels';

function AddVariantPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCreating, setIsCreating] = useState(false);

  const { data } = useCategories({
    page: 1,
    perPage: 1000, // fetch all categories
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
    loadProducts(1, 1000);
  }, []);

  const handleCreateProduct = async (formData) => {
    setIsCreating(true);
    try {
      await create_products(formData);
      await loadProducts();
      setSelectedProduct(null);
    } catch (err) {
      console.error(err);
    } finally {
      setIsCreating(false);
    }
  };

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
  };

  const handleEditProduct = async ({ id, ...formData }) => {
    setIsCreating(true);
    try {
      await edit_products(id, formData);
      await loadProducts();
      setSelectedProduct(null);
    } catch (err) {
      console.error(err);
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <Group orientation="horizontal" className="h-screen">
      {/* LEFT PANEL - Resizable */}
      <Panel defaultSize={400} minSize={20} maxSize={400}>
        <div className="h-screen">
          <LeftPanel
          products={products}
          categories={categories}
          selectedProductId={selectedProduct?.id}
          onSelectProduct={handleSelectProduct}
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
        
      </Panel>

      {/* DRAG HANDLE */}
      <Separator className="w-1 bg-gray-200 hover:bg-blue-500 cursor-col-resize transition-colors duration-200" />

      {/* RIGHT PANEL - Auto expands */}
      <Panel>
        <div className="h-full px-2">
          <RightPanel selectedProduct={selectedProduct} />
        </div>
      </Panel>
    </Group>
  );
}

export default AddVariantPage;
