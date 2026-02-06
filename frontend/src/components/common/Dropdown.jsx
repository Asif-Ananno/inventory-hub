import React, { useState, useRef, useEffect } from "react";

function Dropdown({
  options = [],
  value,
  onChange,
  placeholder = "Select",
  buttonClassName = "",
  className = "",
  disabled = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(value || "");
  const [openUpward, setOpenUpward] = useState(false);
  const ref = useRef();
  const buttonRef = useRef();

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Toggle dropdown and decide direction BEFORE opening
  const handleToggleDropdown = () => {
    if (disabled) return;

    if (!isOpen) {
      if (buttonRef.current) {
        const rect = buttonRef.current.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const dropdownHeight = Math.min(options.length * 40, 240); // approximate dropdown height
        setOpenUpward(viewportHeight - rect.bottom < dropdownHeight);
      }
    }

    setIsOpen(!isOpen);
  };

  const handleSelect = (option) => {
    setSelected(option.value);
    setIsOpen(false);
    if (onChange) onChange(option.value);
  };

  const selectedLabel = options.find((opt) => opt.value === selected)?.label;

  return (
    <div ref={ref} className={`relative inline-block ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        onClick={handleToggleDropdown}
        className={`w-full text-left px-4 py-2 border border-gray-300 rounded-lg bg-white hover:bg-gray-100 flex justify-between items-center ${
          disabled ? "opacity-50 cursor-not-allowed" : ""
        } ${buttonClassName}`}
      >
        <span className={`${selectedLabel ? "text-gray-800" : "text-gray-400"}`}>
          {selectedLabel || placeholder}
        </span>
        <span className="ml-2 text-gray-500">▾</span>
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <ul
          className={`absolute z-20 w-full bg-white border rounded shadow-lg max-h-60 overflow-auto transform transition-all duration-150 ease-out`}
          style={{
            [openUpward ? "bottom" : "top"]: "100%",
            marginTop: openUpward ? 0 : "0.25rem",
            marginBottom: openUpward ? "0.25rem" : 0,
          }}
        >
          {options.map((opt) => (
            <li
              key={opt.value}
              onClick={() => handleSelect(opt)}
              className={`px-4 py-2 hover:bg-gray-200 cursor-pointer ${
                opt.value === selected ? "bg-gray-100 font-medium" : ""
              }`}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dropdown;
