import { useState } from "react"
import { BsThreeDots } from "react-icons/bs";



interface EmployeeTableProps {
  employees: Employee[]
  onEdit: (id: string) => void
  onDelete: (id: string) => void
}
 function EmployeeTable({ employees, onEdit, onDelete }: EmployeeTableProps) {
  const [activeActionId, setActiveActionId] = useState<string | null>(null)

  const toggleActionMenu = (id: string) => {
    if (activeActionId === id) {
      setActiveActionId(null)
    } else {
      setActiveActionId(id)
    }
  }

  const handleEdit = (id: string) => {
    onEdit(id)
    setActiveActionId(null)
  }

  const handleDelete = (id: string) => {
    onDelete(id)
    setActiveActionId(null)
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 text-sm md:text-lg">
            <th className="px-2 py-2 text-left  text-gray-500 font-bold  uppercase ">
              Full Name
            </th>
            <th className="px-2 py-2 text-left text-gray-500 font-bold  uppercase ">Email</th>
            <th className="px-4 py-3 text-left text-gray-500 font-bold  uppercase ">
              Phone Number
            </th>
            <th className="px-2 py-2 text-left text-gray-500 font-bold  uppercase ">Role</th>
            <th className="px-2 py-2 text-left text-gray-500 font-bold  uppercase ">Address</th>
            <th className="px-2 py-2 text-left text-gray-500 font-bold  uppercase ">Status</th>
            <th className="px-2 py-2 text-left text-gray-500 font-bold  uppercase ">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id} className="border-b border-gray-200 hover:bg-gray-50">
              <td className="px-2 py-2 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10">
                    <img
                      className="h-10 w-10 rounded-full"
                      src={employee.avatar || "/placeholder.svg"}
                      alt={employee.fullName}
                    />
                  </div>
                  <div className="ml-4">
                    <div className=" text-[14px]">{employee.fullName}</div>
                  </div>
                </div>
              </td>
              <td className="px-2 py-2 whitespace-nowrap text-[14px] ">{employee.email}</td>
              <td className="px-2 py-2 whitespace-nowrap text-[14px] ">{employee.phoneNumber}</td>
              <td className="px-2 py-2 whitespace-nowrap  md:text-[16px] ">{employee.role}</td>
              <td className="px-2 py-2 whitespace-nowrap text-[14px]  ">{employee.address}</td>
              <td className="px-2 py-2 whitespace-nowrap">
                <span
                  className={`px-3 py-2 inline-flex text-[14px] leading-5 font-semibold rounded-sm 
                    ${employee.status === "Active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-500"}`}
                >
                  {employee.status}
                </span>
              </td>
              <td className="px-2 py-2 whitespace-nowrap text-sm  relative">
                  <div className="relative">
                    <button
                      onClick={() => toggleActionMenu(employee.id)}
                      className="p-1 rounded-full hover:bg-gray-200"
                    >
                      <BsThreeDots size={16} />
                    </button>
                    {activeActionId === employee.id && (
                      <div className="absolute right-0 z-10 mt-1 w-32 bg-white rounded-md shadow-lg border border-gray-200">
                        <div className="py-1">
                          <button
                            className="block w-full text-left px-4 py-2 text-[14px] text-black hover:bg-gray-100"
                            onClick={() => handleEdit(employee.id)}
                          >
                            Edit
                          </button>
                          <button
                            className="block w-full text-left px-4 py-2 text-[14px] text-red-600 hover:bg-gray-100"
                            onClick={() => handleDelete(employee.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default EmployeeTable