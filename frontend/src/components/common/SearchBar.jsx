import React from 'react'

function SearchBar({ placeholder, 
  onChange, 
  className = "",  // extra Tailwind classes from parent
  style = {}
}) {
  return (
   <input
      type='text'
      placeholder={placeholder}
      onChange={onChange}
      className={`border-0 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
      style={style}
   >
   
   </input>
  )
}

export default SearchBar
