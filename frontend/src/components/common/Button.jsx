import React from 'react'
import {Plus} from "lucide-react";

function Button({
    children,
    size = 'md',
    background = "#3490dc",
    color = "#ffffff",
    icon:Icon = "null",
    iconPosition = "left",
    onClick,
    className = "",
}) {
   const sizeClasses = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",

   }; 
  return (
    <button
      onClick={onClick}
      style={{ backgroundColor: background, color: color }}
      className={`inline-flex items-center gap-2 rounded ${sizeClasses[size]} ${className}`}
    >
      {Icon && iconPosition === "left" && <Icon className="w-4 h-4" />}
      {children}
      {Icon && iconPosition === "right" && <Icon className="w-4 h-4" />}
    </button>
  )
}

export default Button
