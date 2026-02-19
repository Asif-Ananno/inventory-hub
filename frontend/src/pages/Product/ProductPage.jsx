import React, { useState, useEffect } from 'react';
import LeftPanel from './LeftPanel';
import ProductDetailsSection from './ProductDetailsSection';
import useCategories from '../../hooks/useCategories';
import { create_products, fetch_products } from '../../../api/rest';


function ProductPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [perPage, setPerPage] = useState(10);
  const [paginationLinks, setPaginationLinks] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCreating, setIsCreating] = useState(false);

  // Fetch all categories using your custom hook
  const { data, isLoading, error } = useCategories({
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
        setPaginationLinks(res.links);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
        console.log(products);
      }
    };


  const handleCreateProduct = async (formData) => {
  setIsCreating(true);
  try {
    
    const response = await create_products(formData);
    console.log(response);
    await loadProducts(); // single source of truth
    setSelectedProduct(null);  
  } catch (err) {
    console.error(err);
  }finally{
    setIsCreating(false);
  }
};
  
  
    useEffect(() => {
      loadProducts(1, 1000);
    }, [1000]);

    const handleSelectProduct = (product) => {
    setSelectedProduct(product);
  };

  if (error) return <div>Error loading categories</div>;

  return (
    <div className="flex h-screen">
      <LeftPanel
        products={products}
        selectedProductId={selectedProduct?.id}
        onSelectProduct={handleSelectProduct}
        loading = {loading}
      />

      {/* Right Panel */}
      <div className="flex-1 px-2">
        <ProductDetailsSection
          selectedProduct={selectedProduct}
          categories={categories} // send categories as prop
          onCreate={handleCreateProduct}
          onCancelEdit={() => setSelectedProduct(null)} 
        />
      </div>
    </div>
  );
}

export default ProductPage;
