import React from "react";
import { Navigate } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import SupplierPage from "./pages/Supplier/SupplierPage";
import CategoryPage from "./pages/Category/CategoryPage";
import LocationPage from "./pages/Location/LocationPage";
import ProductPage from "./pages/Product/ProductPage";
import AddVariantPage from "./pages/Variant/AddVariantPage";

const routes = [
    {
        path:"/",
        element: <MainLayout />,
        children: [
            { index: true, element: <Navigate to="/suppliers" replace /> }, // default page
            { path: "suppliers", element: <SupplierPage /> },   
            { path: "categories", element: <CategoryPage /> },               // Category Page
            { path: "locations", element: <LocationPage /> }, 
            { path: "products", element: <ProductPage /> }, 
            { path: "addvariants", element: <AddVariantPage /> },               
                   
        ],
    },
];

export default routes;