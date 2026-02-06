import React, { useEffect, useState } from "react";
import PageHeader from "../../components/common/PageHeader";
import MainLayout from '../../components/layout/MainLayout'
import SupplierTable from "./SupplierTable";
import SupplierModal from "./SupplierModal";
import Modal from "../../components/common/Modal";
import SearchBar from '../../components/common/SearchBar'
import Pagination from "../../components/common/Pagination";
import { fetch_suppliers, create_suppliers, edit_suppliers, delete_suppliers} from "../../../api/rest";

const SupplierPage = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = React.useState(null);
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone:"",
    address:"",
  });
  const [mode, setMode] = React.useState("add");
  const [page,setPage] = React.useState(1);
  const [perPage, setPerPage] = useState(10); // rows per page
  const [isDeleteOpen, setIsDeleteOpen] = React.useState(false);
  const [supplierToDelete, setSupplierToDelete] = React.useState(null);
  const [paginationLinks, setPaginationLinks] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [searchQuery, setSearchQuery] = useState(""); // if you want to filter

  // fetch suppliers
  const loadSuppliers = async (page = 1, limit = perPage) => {
    setLoading(true);
    try {
      const res = await fetch_suppliers(page, limit);
      setSuppliers(res.data);
      setPaginationLinks(res.links);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // initial load
  useEffect(() => {
    loadSuppliers();
  }, []);

  // reload when perPage changes
  useEffect(() => {
    loadSuppliers(1, perPage); // reset to page 1 when limit changes
  }, [perPage]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newSupplier = { ...formData };
      if (mode === "add") {
        setSuppliers(prev => [...prev, newSupplier]);
        setIsOpen(false);
        resetForm();
        await create_suppliers(formData);
        loadSuppliers();          
      } else {
        setSuppliers(prev => prev.map(s => s.id === selectedSupplier.id ? { ...selectedSupplier, ...formData } : s));
        setIsOpen(false);
        resetForm();
        await edit_suppliers(selectedSupplier.id, formData);
      }
    } catch (err) {
      console.error(err);
      loadSuppliers(); 
    }
  };

  const supplierFields = [
    {
      label: "Supplier Name",
      name: "name",
      value: formData.name,
      placeholder: "Enter supplier name",
      required: true,
      onChange: (e) => setFormData({ ...formData, name: e.target.value }),
    },
    {
      label: "Email",
      name: "email",
      type: "email",
      value: formData.email,
      placeholder: "Enter email",
      onChange: (e) => setFormData({ ...formData, email: e.target.value }),
    },
    {
      label: "Contact Number",
      name: "phone",
      value: formData.phone,
      placeholder: "Enter contact number",
      onChange: (e) => setFormData({ ...formData, phone: e.target.value }),
    },
    {
      label: "Address",
      name: "address",
      value: formData.address,
      placeholder: "Enter address",
      onChange: (e) => setFormData({ ...formData, address: e.target.value }),
    },
  ];

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
    });
    setSelectedSupplier(null);
    setMode("add");
  };

  const handleEdit = (supplier) => {
    setMode("edit");
    setSelectedSupplier(supplier);
    setFormData({
      name: supplier.name,
      email: supplier.email,
      phone: supplier.phone,
      address: supplier.address
    });
    setIsOpen(true);
    console.log(supplier.id)
  }

  const handleDeleteClick = (supplier) => {
    setSupplierToDelete(supplier);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!supplierToDelete) return;

    try {
      setLoading(true);
      await delete_suppliers(supplierToDelete.id); 
      setSuppliers(prev => prev.filter(s => s.id !== supplierToDelete.id)); 
    } catch (error) {
      console.error(error);
      alert("Failed to delete supplier.");
    } finally {
      setLoading(false);
      setIsDeleteOpen(false);      // close modal
      setSupplierToDelete(null);   // reset selected supplier
    }
  };

  return (
    <MainLayout>
      <div className="p-6">
        <PageHeader
          title="Suppliers"
          subtitle="Manage, Add and edit supplier"
          actions={
            <button
              onClick={() => setIsOpen(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              + Add Supplier
            </button>
          }
        />
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-4">
            <SearchBar
              placeholder="Search suppliers..."
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64 h-10 bg-gray-100 text-gray-700 border-0"
              style={{ borderRadius: "0.5rem" }}
            />

            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Rows per page:</span>
              <select
                value={perPage}
                onChange={(e) => setPerPage(Number(e.target.value))}
                className="h-10 px-3 rounded-md border bg-gray-100"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
            </div>
          </div>

          <SupplierTable
            suppliers={suppliers}
            loading={loading}
            onEdit={handleEdit}
            onDelete={handleDeleteClick}
          /> 

          <Pagination
            links={paginationLinks}
            onPageChange={(page) => loadSuppliers(page, perPage)}
          />
        </div>   
      </div>

      <Modal
        isOpen={isOpen}
        title={mode === "add" ? "Add Supplier" : "Edit Supplier"}
        fields={supplierFields}
        onClose={() => {
          setIsOpen(false);
          resetForm();
        }}
        onSubmit={handleSubmit}
      />

      <Modal
        isOpen={isDeleteOpen}
        title="Delete Supplier"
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
        <p>Are you sure you want to delete <strong>{supplierToDelete?.name}</strong>?</p>
      </Modal>

    </MainLayout>
  );
};

export default SupplierPage;
