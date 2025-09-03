import React from "react"
import {FiChevronLeft,FiChevronRight  } from "react-icons/fi";
import { LuChevronFirst, LuChevronLast  } from "react-icons/lu";

export default function Pagination({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
}: PaginationProps) {
  const startItem = (currentPage - 1) * itemsPerPage + 1
  const endItem = Math.min(currentPage * itemsPerPage, totalItems)

  const handleItemsPerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onItemsPerPageChange(Number.parseInt(e.target.value))
  }

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center mt-6 gap-4">
      <div className="flex items-center gap-2 text-[14px] text-gray-500">
        <span>Item per page</span>
        <div className="relative">
          <select
            value={itemsPerPage}
            onChange={handleItemsPerPageChange}
            className="appearance-none pl-3 py-1 bg-white border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
          {/* <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
            <FiChevronDown size={16} />
          </div> */}
        </div>
        <span>{`${startItem}-${endItem} of ${totalItems} items`}</span>
      </div>

      <div className="flex items-center gap-1">
        <button onClick={() => onPageChange(1)} className="p-1 rounded hover:bg-gray-100" disabled={currentPage === 1}>
          <LuChevronFirst size={20} className={currentPage === 1 ? "text-gray-300" : "text-gray-600"} />
        </button>
        <button
          onClick={() => onPageChange(currentPage - 1)}
          className="p-1 rounded hover:bg-gray-100"
          disabled={currentPage === 1}
        >
          <FiChevronLeft size={20} className={currentPage === 1 ? "text-gray-300" : "text-gray-600"} />
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1)
          .filter((page) => page >= Math.max(1, currentPage - 1) && page <= Math.min(totalPages, currentPage + 1))
          .map((page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`w-8 h-8 flex items-center justify-center rounded ${
                currentPage === page ? "bg-[#002b41] text-white" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {page}
            </button>
          ))}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          className="p-1 rounded hover:bg-gray-100"
          disabled={currentPage === totalPages}
        >
          <FiChevronRight size={20} className={currentPage === totalPages ? "text-gray-300" : "text-gray-600"} />
        </button>
        <button
          onClick={() => onPageChange(totalPages)}
          className="p-1 rounded hover:bg-gray-100"
          disabled={currentPage === totalPages}
        >
          <LuChevronLast size={20} className={currentPage === totalPages ? "text-gray-300" : "text-gray-600"} />
        </button>
      </div>
    </div>
  )
}

