import React from "react";

function Table({ columns = [], data = [] }) {
  return (
    <table className="min-w-full border-collapse">
      <thead className="bg-gray-100 sticky top-0 z-10">
        <tr className="border-b border-gray-300">
          {columns.map((col, idx) => (
            <th
              key={idx}
              className={`px-4 py-2 text-left text-sm font-medium text-gray-700 ${
                col.className || ""
              }`}
            >
              {col.header}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.length === 0 ? (
          <tr>
            <td
              colSpan={columns.length}
              className="text-center text-sm py-4 text-gray-500"
            >
              No data available
            </td>
          </tr>
        ) : (
          data.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="hover:bg-gray-50 border-b border-gray-200"
            >
              {columns.map((col, colIndex) => (
                <td
                  key={colIndex}
                  className={`px-4 py-2 text-sm text-gray-700 ${
                    col.className || ""
                  }`}
                >
                  {col.render ? col.render(row, rowIndex) : row[col.accessor]}
                </td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default Table;