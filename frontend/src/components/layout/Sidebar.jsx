import React from "react";
import { Home, User, ShoppingCart, Settings, Users, Box, Warehouse } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Sidebar({ isOpen }) {
  return (
    <div
      className={`bg-white border-r border-gray-300 h-screen shadow-sm fixed top-0 left-0
        transition-all duration-300 flex flex-col
        ${isOpen ? "w-64" : "w-20"} overflow-hidden`}
    >
      {/* Sidebar content */}
      <div className="p-4 flex flex-col h-full">
        {/* Logo / Header */}
        <div className="flex items-center justify-between mb-2 px-2">
        {isOpen ? (
          <h2 className="text-xl font-bold transition-opacity duration-300 opacity-100">
            Inventory
          </h2>
        ) : (
          <h2 className="text-xl font-bold transition-opacity duration-300 opacity-100">
            Inv
          </h2>
          
        )}
      </div>
        {/* Divider */}
        <div className={`border-b border-gray-300 mb-6 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}></div>

        {/* Menu items */}
        <ul className="flex-1 space-y-2">
          <li className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg">
            <Home size={20} />
            {isOpen && <span>Dashboard</span>}
          </li>

          <li className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg">
            <User size={20} />
            {isOpen && <span>Customers</span>}
          </li>

          <li className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg">
            <ShoppingCart size={20} />
            {isOpen && <span>Sales</span>}
          </li>

          <li className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg">
            <Settings size={20} />
            {isOpen && <span>Settings</span>}
          </li>

          <li>
        <NavLink
          to="/suppliers" // this is the route path
          className={({ isActive }) =>
            `flex items-center gap-3 cursor-pointer p-2 rounded-lg ${
              isActive ? "bg-blue-100 text-blue-700" : "hover:bg-gray-100"
            }`
          }
        >
          <Users size={20} />
          {isOpen && <span>Suppliers</span>}
        </NavLink>
        </li>
        <li>
          <NavLink
            to="/categories"
            className={({ isActive }) =>
              `flex items-center gap-3 cursor-pointer p-2 rounded-lg ${
                isActive ? "bg-blue-100 text-blue-700" : "hover:bg-gray-100"
              }`
            }
          >
            <Box size={20} />
            {isOpen && <span>Categories</span>}
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/locations"
            className={({ isActive }) =>
              `flex items-center gap-3 cursor-pointer p-2 rounded-lg ${
                isActive ? "bg-blue-100 text-blue-700" : "hover:bg-gray-100"
              }`
            }
          >
            <Warehouse size={20} />
            {isOpen && <span>Warehouses & Shops</span>}
          </NavLink>
        </li>
        {/* <li>
          <NavLink
            to="/products"
            className={({ isActive }) =>
              `flex items-center gap-3 cursor-pointer p-2 rounded-lg ${
                isActive ? "bg-blue-100 text-blue-700" : "hover:bg-gray-100"
              }`
            }
          >
            <Box size={20} />
            {isOpen && <span>Products</span>}
          </NavLink>
        </li> */}
        <li>
          <NavLink
            to="/addvariants"
            className={({ isActive }) =>
              `flex items-center gap-3 cursor-pointer p-2 rounded-lg ${
                isActive ? "bg-blue-100 text-blue-700" : "hover:bg-gray-100"
              }`
            }
          >
            <Box size={20} />
            {isOpen && <span>Add Variants</span>}
          </NavLink>
        </li>
                
        </ul>

        {/* Optional: collapse/expand button at the bottom */}
        {/* <button className="mt-auto p-2 rounded hover:bg-gray-200">
          {isOpen ? "<" : ">"}
        </button> */}
      </div>
    </div>
  );
}
