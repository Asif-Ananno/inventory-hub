import React from "react";
import { useState, useEffect } from "react";
import PageHeader from "../../components/common/PageHeader";
import Pagination from "../../components/common/Pagination";
import Dropdown from "../../components/common/Dropdown";
import Modal from "../../components/common/Modal";
import LocationTable from "./LocationTable";
import { useSidebar } from "../../context/SidebarContext";
import { create_locations, edit_locations, fetch_locations, delete_locations } from "../../../api/rest";
import LocationModal from "./LocationModal";
import LocationFilters from "./LocationFilters";

function LocationPage() {
  const { isSidebarOpen } = useSidebar();
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [perPage, setPerPage] = useState(10);
  const [paginationLinks, setPaginationLinks] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [locationToDelete, setLocationToDelete] = React.useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = React.useState(false);
  const [mode, setMode] = React.useState("add");
  const [errors, setErrors] = useState({});
  const [selectedLocation, setSelectedLocation] = React.useState(null);
  const [formData, setFormData] = React.useState({
        name: "",
        type: "",
        address:"",
        contact_number:"",
      });

  const loadLocations = async (page = 1, limit = perPage, params = {}) => {
    setLoading(true);
    try {
      const res = await fetch_locations({
        page,
        per_page: limit,
        ...params,
      });
      setLocations(res.data);
      setPaginationLinks(res.links);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLocations();
  }, []);

  useEffect(() => {
    loadLocations(1, perPage);
  }, [perPage]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Clear previous errors
      setErrors({});
      
      if (mode === "add") {
        const response = await create_locations(formData);
        loadLocations();
        setIsOpen(false);
        resetForm();
      } else {
        const response = await edit_locations(selectedLocation.id, formData);
        loadLocations();
        setIsOpen(false);
        resetForm();
      }
    } catch (err) {
      if (err.response && err.response.status === 422) {
        // Laravel validation errors
        setErrors(err.response.data.errors);
        console.log(errors)
      } else {
        console.error("Error creating/updating location:", err);
      }
    }
  };

   const resetForm = () => {
    setFormData({
      name: "",
      type: "",
      address: "",
      contact_number: "",
    });
    setSelectedLocation(null);
    setMode("add");
  };
  const handleEdit = (location) => {
    setMode("edit");
    setSelectedLocation(location);
    setFormData({
      name: location.name,
      type: location.type,
      address: location.address,
      contact_number: location.contact_number,
    });
    setIsOpen(true);
    console.log(location.id);
  };
  const handleDeleteClick = (location) => {
    setLocationToDelete(location);
    setIsDeleteOpen(true);
  };
  const handleDeleteConfirm = async () => {
      if (!locationToDelete) return;
  
      try {
        setLoading(true);
        await delete_locations(locationToDelete.id);
        setLocations((prev) => prev.filter((l) => l.id !== locationToDelete.id));
      } catch (error) {
        console.error(error);
        alert("Failed to delete location.");
      } finally {
        setLoading(false);
        setIsDeleteOpen(false); // close modal
        setLocationToDelete(null); // reset selected supplier
      }
    };

    const typeOptions = [
    { label: "All Types", value: "" },
    { label: "Warehouse", value: "warehouse" },
    { label: "Shop", value: "shop" },
  ];

  const addressOptions = [
    { label: "All Locations", value: "" },
    { label: "Dhaka", value: "Dhaka" },
    { label: "Chittagong", value: "Chittagong" },
    { label: "Mohammadpur", value: "Mohammadpur" },
    { label: "Shyamoli", value: "Shyamoli" },
    { label: "Dinajpur", value: "Dinajpur" },
    { label: "Uttara", value: "Uttara" },
  ];
  const handleClearFilter = () => {
  loadLocations(1, perPage, {
    type: "",
    address: "",
  });
};
const perPageOptions = [
    { label: "5", value: 5 },
    { label: "10", value: 10 },
    { label: "25", value: 25 },
    { label: "50", value: 50 },
  ];
  
  return (
    <div className="p-2">
      <PageHeader
        title="Warehouse & Shops Management"
        subtitle="Manage, Add and edit Warehouses & Shops"
        actions={
          <button
            onClick={() => setIsOpen(true)}
            className="bg-[#136dec] text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            + Add Warehouse or Shop
          </button>
        }
      />
      <div className="bg-white rounded-lg shadow p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-4">
            <LocationFilters
              filters={{
                type: typeOptions,
                address: addressOptions,
              }}
              isSidebarOpen={isSidebarOpen}
              onApplyFilter={(selectedFilters) => {
                console.log("Apply Filters:", selectedFilters);
                loadLocations(1, perPage, selectedFilters);
              }}
              onSearch={(text) => {
                console.log("Search text:", text);
                loadLocations(1, perPage, { search: text });
              }}
              onClearFilter={handleClearFilter}
            />

          </div>
          <LocationTable
            locations={locations}
            loading={loading}
            onEdit={handleEdit}
            onDelete={handleDeleteClick}
          />
        </div>
        <div className="flex justify-end items-center gap-4 mt-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Rows per page:</span>
              <Dropdown
                options={perPageOptions}
                value={perPage}
                onChange={(value) => setPerPage(value)}
                className="w-20"
                placeholder="Rows"
              />
            </div>
            <Pagination
              links={paginationLinks}
              onPageChange={(page) => loadLocations(page, perPage)}
            />
        </div>
      </div>
      <LocationModal
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
          resetForm();
        }}
        mode={mode}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        errors={errors}
      />
      <Modal
        isOpen={isDeleteOpen}
        title="Delete Warehouse or Shop"
        onClose={() => setIsDeleteOpen(false)}
        footer={
          <div className="flex justify-end gap-3">
            <button
              className="px-4 py-2 rounded-md border hover:bg-gray-100"
              onClick={() => setIsDeleteOpen(false)}
            >
              Cancel
            </button>
            <button
              className="px-4 py-2 rounded-md bg-red-600 text-white hover:bg-red-700"
              onClick={handleDeleteConfirm}
            >
              Delete
            </button>
          </div>
        }
      >
        <p>
          Are you sure you want to delete{" "}
          <strong>{locationToDelete?.name}</strong>?
        </p>
      </Modal>
    </div>
  );
}

export default LocationPage;
