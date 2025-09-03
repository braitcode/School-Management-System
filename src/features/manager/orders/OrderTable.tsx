import { useState } from "react"
import { BsThreeDots } from "react-icons/bs";

interface OrderTableProps {
  stores: Order[]
  onEdit: (id: string) => void
  onDelete: (id: string) => void
}
 function OrderTable({ stores, onEdit, onDelete }: OrderTableProps) {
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
          <tr className="border-b border-gray-200">
            <th className="px-4 py-3 text-left  text-gray-500 font-bold  uppercase ">
              Title
            </th>
            <th className="px-4 py-3 text-left text-gray-500 font-bold  uppercase ">Variants</th>
            <th className="px-4 py-3 text-left text-gray-500 font-bold  uppercase ">
            Quantity
            </th>
            <th className="px-4 py-3 text-left text-gray-500 font-bold  uppercase ">Cost</th>
            <th className="px-4 py-3 text-left text-gray-500 font-bold  uppercase ">Type</th>
            <th className="px-4 py-3 text-left text-gray-500 font-bold  uppercase ">Status</th>
            <th className="px-4 py-3 text-left text-gray-500 font-bold  uppercase ">Actions</th>
          </tr>
        </thead>
        <tbody>
          {stores.map((store) => (
            <tr key={store.id} className="border-b border-gray-200 hover:bg-gray-50">
              <td className="px-4 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10">
                    <img
                      className="h-10 w-10 rounded"
                      src={store.image || "/placeholder.svg"}
                      alt={store.title}
                    />
                  </div>
                  <div className="ml-4">
                    <div className=" text-[14px]">{store.title}</div>
                  </div>
                </div>
              </td>
              <td className="px-4 py-4 whitespace-nowrap text-[14px] ">{store.variants}</td>
              <td className="px-4 py-4 whitespace-nowrap text-[14px] ">{store.quantity}</td>
              <td className="px-4 py-4 whitespace-nowrap  md:text-[16px] ">{store.cost}</td>
              <td className="px-4 py-4 whitespace-nowrap text-[14px]  ">{store.type}</td>
              <td className="px-4 py-4 whitespace-nowrap">
                <span
                  className={`px-3 py-2 inline-flex text-[14px] leading-5 font-semibold rounded-sm 
                    ${store.status === "Active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-500"}`}
                >
                  {store.status}
                </span>
              </td>
              <td className="px-4 py-4 whitespace-nowrap text-sm  relative">
                  <div className="relative">
                    <button
                      onClick={() => toggleActionMenu(store.id)}
                      className="p-1 rounded-full hover:bg-gray-200"
                    >
                      <BsThreeDots size={16} />
                    </button>
                    {activeActionId === store.id && (
                      <div className="absolute right-0 z-10 mt-1 w-32 bg-white rounded-md shadow-lg border border-gray-200">
                        <div className="py-1">
                          <button
                            className="block w-full text-left px-4 py-2 text-[14px] text-black hover:bg-gray-100"
                            onClick={() => handleEdit(store.id)}
                          >
                            Edit
                          </button>
                          <button
                            className="block w-full text-left px-4 py-2 text-[14px] text-red-600 hover:bg-gray-100"
                            onClick={() => handleDelete(store.id)}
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

export default OrderTable