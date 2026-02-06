import React from "react";
import { Navigate } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import SupplierPage from "./pages/Supplier/SupplierPage";
import CategoryPage from "./pages/Category/CategoryPage";
import LocationPage from "./pages/Location/LocationPage";

const routes = [
    {
        path:"/",
        element: <MainLayout />,
        children: [
            { index: true, element: <Navigate to="/suppliers" replace /> }, // default page
            { path: "suppliers", element: <SupplierPage /> },   
            { path: "categories", element: <CategoryPage /> },               // Category Page
            { path: "locations", element: <LocationPage /> },               
                   
        ],
    },
];

export default routes;