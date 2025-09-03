import type React from "react"

import { useState } from "react"
import { CiSearch } from "react-icons/ci";
import Pagination from "../../../features/manager/employees/Pagination"
import { MembershipData } from "../../../db/settings"
import MembershipTable from "./MembershipTable";
import AddMembership from "../Modal/AddMembership";

export default function Membership() {
  const [searchQuery, setSearchQuery] = useState("")
  const [currentPage, setCurrentPage] = useState(3)
  const [itemsPerPage, setItemsPerPage] = useState(10)

  const totalItems = 50
  const totalPages = Math.ceil(totalItems / itemsPerPage)

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
  }

  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page)
    }
  }

  const handleItemsPerPageChange = (items: number) => {
    setItemsPerPage(items)
    setCurrentPage(1)
  }

  const handleEditMembership = (id: string) => {
    console.log(`Edit employee with ID: ${id}`)
    // Implement edit functionality
  }

  const handleDeleteMember= (id: string) => {
    console.log(`Delete employee with ID: ${id}`)
    // Implement delete functionality
  }

//   const handleAddEmployee = () => {
//     console.log("Add new employee")
//     // Implement add functionality
//   }

  return (
    <div className="">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div className="relative w-full sm:w-auto">
          <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-gray-400">
            <CiSearch size={18} />
          </div>
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={handleSearchChange}
            className="pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 text-[14px] rounded-md w-full sm:w-[320px]  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <AddMembership/>
      </div>

      <MembershipTable memberships={MembershipData} onEdit={handleEditMembership} onDelete={handleDeleteMember} />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        itemsPerPage={itemsPerPage}
        onPageChange={handlePageChange}
        onItemsPerPageChange={handleItemsPerPageChange}
      />
    </div>
  )
}

