import React from "react";
import Modal from "../../components/common/Modal";

const SupplierModal = ({
  isOpen,
  onClose,
  mode,
  formData,
  setFormData,
  onSubmit,
  errors = {}, // <--- receive errors from SupplierPage
}) => {
  const supplierFields = [
    {
      label: "Supplier Name",
      name: "name",
      value: formData.name,
      placeholder: "Enter supplier name",
      required: true,
      onChange: (e) => setFormData({ ...formData, name: e.target.value }),
      error: errors.name, // pass error
    },
    {
      label: "Email",
      name: "email",
      type: "email",
      value: formData.email,
      placeholder: "Enter email",
      onChange: (e) => setFormData({ ...formData, email: e.target.value }),
      error: errors.email,
    },
    {
      label: "Contact Number",
      name: "phone",
      value: formData.phone,
      placeholder: "Enter contact number",
      onChange: (e) => setFormData({ ...formData, phone: e.target.value }),
      error: errors.phone,
    },
    {
      label: "Address",
      name: "address",
      value: formData.address,
      placeholder: "Enter address",
      onChange: (e) => setFormData({ ...formData, address: e.target.value }),
      error: errors.address,
    },
  ];

  return (
    <Modal
      isOpen={isOpen}
      title={mode === "add" ? "Add Supplier" : "Edit Supplier"}
      onClose={onClose}
      onSubmit={onSubmit}
    >
      <form onSubmit={onSubmit}>
        {supplierFields.map((field) => (
          <div key={field.name} className="mb-4">
            <label className="block font-medium mb-1">{field.label}</label>
            <input
              type={field.type || "text"}
              name={field.name}
              value={field.value}
              placeholder={field.placeholder}
              onChange={field.onChange}
              required={field.required}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {field.error && (
              <p className="text-red-600 text-sm mt-1">{field.error[0]}</p>
            )}
          </div>
        ))}

        <div className="flex justify-end gap-3 mt-4">
          <button
            type="button"
            className="px-4 py-2 rounded-md border hover:bg-gray-100"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
          >
            {mode === "add" ? "Add Supplier" : "Update Supplier"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default SupplierModal;
