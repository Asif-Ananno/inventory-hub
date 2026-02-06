import React from 'react'
import Navbar from '../../components/layout/Navbar'
import Sidebar from '../../components/layout/Sidebar'
import MainLayout from '../../components/layout/MainLayout'
import Table from '../../components/common/Table'
import SearchBar from '../../components/common/SearchBar'
import Button from '../../components/common/Button'
import {Plus} from "lucide-react";
import { Pencil, Trash2 } from "lucide-react";
import Modal from '../../components/common/Modal';
import Loader from '../../components/common/loader'
import { fetch_suppliers, create_suppliers } from '../../../api/rest'


function Supplier() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [mode, setMode] = React.useState("add")
  const [selectedSupplier, setSelectedSupplier] = React.useState(null);
  const [formData, setFormData] = React.useState({
  name: "",
  email: "",
  phone:"",
  address:"",
  });

  const [suppliers,setSuppliers] = React.useState([]);
  const [loading,setLoading] = React.useState(false);
  const [page,setPage] = React.useState(1);

  const columns = [
  { header: "Name", accessor: "name" },
  { header: "Email", accessor: "email" },
  { header: "Contact", accessor: "phone" },
  { header: "Address", accessor: "address" },
  {
    header:"Actions",
    render:(row) =>(
      <div className="flex items-center gap-3">
      <button
        className='p-2 rounded-md text-blue-600 hover:bg-blue-100 transition'
        title='Edit Supplier'
        onClick={()=>handleEdit(row)}
      ><Pencil size={18}/>
      </button>

      <button
        className='p-2 rounded-md text-blue-600 hover:bg-blue-100 transition'
        title='Delete Supplier'
        onClick={()=>handleDelete(row)}
      ><Trash2 size={18}/>
      </button>

      </div>
      

    ),
  },
];
React.useEffect(()=>{
  const loadSuppliers = async ()=> {
    try{
      setLoading(true);
      const res = await fetch_suppliers(page);
      setSuppliers(res.data);
    }catch(error){
      console.error(error);
    }finally{
      setLoading(false)
    }
  };

  loadSuppliers();
},[page]);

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


const handleSubmit = async (e)=> {
  e.preventDefault();

  try {
    setLoading(true);
    setIsOpen(false);
    await create_suppliers(formData);
    
    resetForm();

    const res = await fetch_suppliers(page);
    setSuppliers(res.data);
    
  } catch (error) {
    console.error(error);
  } finally{
    setLoading(false);
  }

};


const handleEdit = (supplier) => {
  setMode("edit");
  setSelectedSupplier(supplier);
  setFormData({
    name: supplier.name,
    email: supplier.email,
  });
  setIsOpen(true);

}


  return (
    <MainLayout>
  <div className="p-6">
    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
      <div className='flex flex-col gap-2'>
        <h1 className="text-3xl font-extrabold">Suppliers Management</h1>
        <p className='text-l text-gray-400 font-medium'>Manage, Add and edit suppliers</p>
      </div>
      
      <Button size="md" background="#297aed" color="#fff" icon={Plus} onClick={() => setIsOpen(true)}>Add Supplier</Button>
    </div>
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-4">
        <SearchBar
          placeholder="Search suppliers..."
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-64 h-10 bg-gray-100 text-gray-700 border-0"
          style={{ borderRadius: "0.5rem" }}
        />
      </div>

      {loading ? (
        <Loader />
      ) : suppliers.length === 0 ? (
        <p className="text-center text-gray-500 py-10">
          No suppliers found
        </p>
      ) : (
        <Table columns={columns} data={suppliers} />
      )}
    </div>
  </div>
  <Modal
  isOpen={isOpen}
  title={mode === "add" ? "Add Supplier" : "Edit Supplier"}
  fields={supplierFields}
  onClose={()=> {
    setIsOpen(false);
    resetForm();
  }}
  onSubmit={handleSubmit}
  />

</MainLayout>



     
  );
}

export default Supplier

