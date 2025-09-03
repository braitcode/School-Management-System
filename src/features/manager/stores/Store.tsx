import type React from "react";

import { useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";
import Pagination from "../employees/Pagination";
import { storeData } from "../../../db/store";
import AddStore2 from "./modals/AddStore2";
import StoreTable from "./StoreTable";
import axios from "axios";

export default function Store() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(3);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  console.log(data, loading, error);
  const totalItems = 50;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleItemsPerPageChange = (items: number) => {
    setItemsPerPage(items);
    setCurrentPage(1);
  };

  const handleEditEmployee = (id: string) => {
    console.log(`Edit employee with ID: ${id}`);
    // Implement edit functionality
  };

  const handleDeleteEmployee = (id: string) => {
    console.log(`Delete employee with ID: ${id}`);
    // Implement delete functionality
  };

  //   const handleAddEmployee = () => {
  //     console.log("Add new employee")
  //     // Implement add functionality
  //   }

  const url = "https://dummyjson.com/products/1";
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(url);
        setData(response.data);
        // console.log(response.data);
      } catch (error: any) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
  
    fetchData();
  }, [url]);
  
  return (
    <div className="bg-white rounded-xl p-8 shadow">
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
        <AddStore2 />
      </div>

      <StoreTable
        stores={storeData}
        onEdit={handleEditEmployee}
        onDelete={handleDeleteEmployee}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        itemsPerPage={itemsPerPage}
        onPageChange={handlePageChange}
        onItemsPerPageChange={handleItemsPerPageChange}
      />
    </div>
  );
}
