import React from 'react'

function PageHeader({title,subtitle,actions}) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold antialiased">{title}</h1>
          {subtitle && (
            <p className="text-gray-400 text-sm md:text-base antialiased">{subtitle}</p>
          )}          
        </div>
        {actions && (
        <div className="flex flex-wrap gap-2">
          {actions}
        </div>
      )}  
    </div>
  );
}

export default PageHeader
