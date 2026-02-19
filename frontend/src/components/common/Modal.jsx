import React from 'react'
import { X } from 'lucide-react'

function Modal({ isOpen, title, fields, onClose, onSubmit, footer, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-lg">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-300">
          <h2 className="text-xl font-semibold">{title}</h2>
          <button onClick={onClose}>
            <X className="text-gray-500 hover:text-gray-700" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          {fields ? (
            <form onSubmit={onSubmit} className="space-y-4">
              {fields.map((field, index) => (
                <div key={index}>
                  <label className="block text-sm font-medium mb-1">
                    {field.label}
                  </label>

                  {/* SELECT */}
                  {field.type === "select" ? (
                    <select
                      name={field.name}
                      value={field.value ?? ""}
                      onChange={(e) =>
                        field.onChange(
                          e.target.value === "" ? null : e.target.value
                        )
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required={field.required}
                    >
                      {field.options.map((opt, i) => (
                        <option key={i} value={opt.value ?? ""}>
                          {opt.label}
                        </option>
                      ))}
                    </select>

                  ) : field.type === "textarea" ? (

                    /* TEXTAREA */
                    <textarea
                      name={field.name}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder={field.placeholder}
                      rows={field.rows || 3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required={field.required}
                    />

                  ) : (

                    /* INPUT */
                    <input
                      type={field.type || "text"}
                      name={field.name}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder={field.placeholder}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required={field.required}
                    />

                  )}
                </div>
              ))}

              {/* Default Footer */}
              {!footer && (
                <div className="flex justify-end gap-3 pt-4 border-t border-gray-300">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                  >
                    Save
                  </button>
                </div>
              )}
            </form>
          ) : (
            <>
              {children}
              {footer && <div>{footer}</div>}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Modal;
