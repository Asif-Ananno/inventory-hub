import React from 'react'
import {Menu, ChevronDown} from "lucide-react";

function Navbar({onToggleSidebar}) {
  return (
    <nav className="bg-white border-b border-gray-300 px-4 py-3 flex items-center justify between">
        <button 
            onClick={ onToggleSidebar }
            className="text-gray-700 hover:text-blue-600 transition"
        >
            <Menu size={28} />

        </button>

    </nav>
  )
}

export default Navbar
