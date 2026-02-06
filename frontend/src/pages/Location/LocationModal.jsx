import React from "react";
import Modal from "../../components/common/Modal";

const LocationModal = ({
  isOpen,
  onClose,
  mode,
  formData,
  setFormData,
  onSubmit,
  errors = {}, // validation errors
}) => {
  const typeOptions = [
    { label: "Select Type", value: "" },
    { label: "Shop", value: "shop" },
    { label: "Warehouse", value: "warehouse" },
  ];
  

  const locationFields = [
    {
      label: "Enter name of the Shop or Warehouse",
      name: "name",
      value: formData.name,
      placeholder: "Enter name of the Shop or Warehouse",
      required: true,
      onChange: (e) => setFormData({ ...formData, name: e.target.value }),
      error: errors.name,
    },
    {
      label: "Type",
      name: "type",
      type: "select",
      options: typeOptions,
      value: formData.type,
      required: true,
      onChange: (value) => setFormData({ ...formData, type: value }),
      error: errors.type,
    },
    {
      label: "Address",
      name: "address",
      value: formData.address,
      placeholder: "Enter address",
      onChange: (e) => setFormData({ ...formData, address: e.target.value }),
      error: errors.address,
    },
    {
      label: "Contact Number",
      name: "contact_number",
      value: formData.contact_number,
      placeholder: "Enter contact number",
      onChange: (e) =>
        setFormData({ ...formData, contact_number: e.target.value }),
      error: errors.contact_number,
    },
  ];

  return (
    <Modal
      isOpen={isOpen}
      title={mode === "add" ? "Add Warehouse or Shop" : "Update Warehouse or Shop"}
      onClose={onClose}
      onSubmit={onSubmit}
    >
      <form onSubmit={onSubmit}>
  {locationFields.map((field) => (
    <div key={field.name} className="mb-4">
      <label className="block font-medium mb-1">{field.label}</label>

      {field.type === "select" ? (
        <select
          name={field.name}
          value={field.value || ""}
          onChange={(e) => field.onChange(e.target.value)}
          required={field.required}
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          {field.options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={field.type || "text"}
          name={field.name}
          value={field.value || ""}
          placeholder={field.placeholder}
          onChange={field.onChange}
          required={field.required}
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      )}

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
      {mode === "add" ? "Add Warehouse or Shop" : "Update Warehouse or Shop"}
    </button>
  </div>
</form>

    </Modal>
  );
};

export default LocationModal;
