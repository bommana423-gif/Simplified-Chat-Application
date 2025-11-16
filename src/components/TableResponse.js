import React from 'react';

function TableResponse({ columns = [], rows = [] }) {
  if (!columns.length || !rows.length) {
    return <div className="text-gray-500 text-sm">No data available</div>;
  }

  return (
    <div className="overflow-x-auto border rounded-lg shadow-sm">
      <table className="min-w-full border-collapse">
        <thead className="bg-gray-100 dark:bg-gray-800">
          <tr>
            {columns.map((col, index) => (
              <th
                key={index}
                className="border px-4 py-2 text-left font-semibold text-gray-700 dark:text-gray-200"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="odd:bg-white even:bg-gray-50 dark:odd:bg-gray-900 dark:even:bg-gray-800"
            >
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="border px-4 py-2 text-gray-800 dark:text-gray-100">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TableResponse;
