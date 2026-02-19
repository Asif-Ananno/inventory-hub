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
  const [openUpward, setOpenUpward] = useState(false);
  const ref = useRef();
  const buttonRef = useRef();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleToggleDropdown = () => {
    if (disabled) return;

    if (!isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const dropdownHeight = Math.min(options.length * 40, 240);
      setOpenUpward(viewportHeight - rect.bottom < dropdownHeight);
    }

    setIsOpen(!isOpen);
  };

  const handleSelect = (option) => {
    setIsOpen(false);
    if (onChange) onChange(option.value);
  };

  const selectedLabel = options.find((opt) => opt.value === value)?.label;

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
        <span className={`${selectedLabel ? " text-sm text-gray-800" : "text-sm text-gray-400"}`}>
          {selectedLabel || placeholder}
        </span>
        <span className="ml-2 text-sm text-gray-500">▾</span>
      </button>

      {isOpen && (
        <ul
          className="absolute z-20 w-full bg-white border rounded shadow-lg max-h-60 overflow-auto"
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
                opt.value === value ? "bg-gray-100 font-medium" : ""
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
