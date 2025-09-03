import { useState, useRef, useEffect } from "react";
import { BsThreeDots } from "react-icons/bs";


interface MembersTableProps {
  members: Member[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

function MembersTable({ members = [], onEdit, onDelete }: MembersTableProps) {
  // console.log("Members Data:", members);
  const [activeActionId, setActiveActionId] = useState<string | null>(null);
  const actionMenuRef = useRef<HTMLDivElement>(null);

  const toggleActionMenu = (id: string) => {
    setActiveActionId((prev) => (prev === id ? null : id));
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (actionMenuRef.current && !actionMenuRef.current.contains(event.target as Node)) {
      setActiveActionId(null);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 text-sm md:text-lg">
            <th className="px-2 py-2 text-left text-gray-500 font-bold uppercase">Full Name</th>
            <th className="px-2 py-2 text-left text-gray-500 font-bold uppercase">Email</th>
            <th className="px-2 py-2 text-left text-gray-500 font-bold uppercase">Phone Number</th>
            <th className="px-2 py-2 text-left text-gray-500 font-bold uppercase">Start Date</th>
            <th className="px-2 py-2 text-left text-gray-500 font-bold uppercase">Balance</th>
            <th className="px-2 py-2 text-left text-gray-500 font-bold uppercase">Spend</th>
            <th className="px-2 py-2 text-left text-gray-500 font-bold uppercase">Notes</th>
            <th className="px-2 py-2 text-left text-gray-500 font-bold uppercase">Status</th>
            <th className="px-2 py-2 text-left text-gray-500 font-bold uppercase">Action</th>
          </tr>
        </thead>
        <tbody>
          {members.map((members) => (
            <tr key={members.id} className="border-b border-gray-200 hover:bg-gray-50">
              <td className="px-2 py-2 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10">
                    <img className="h-10 w-10 rounded-full" src={members.details?.image} alt={members.details?.name} />
                  </div>
                  <div className="ml-4">
                    <div className="text-[14px]">{members.details?.name}</div>
                  </div>
                </div>
              </td>
              <td className="px-2 py-2 whitespace-nowrap text-[14px]">{members.email}</td>
              <td className="px-2 py-2 whitespace-nowrap text-[14px]">{members.phone}</td>
              <td className="px-2 py-2 whitespace-nowrap text-[14px]">{members.start}</td>
              <td className="px-2 py-2 whitespace-nowrap md:text-[16px]">{members.balance}</td>
              <td className="px-2 py-2 whitespace-nowrap text-[14px]">{members.spend}</td>
              <td className="px-2 py-2 whitespace-nowrap text-[14px]">{members.notes}</td>
              <td className="px-2 py-2 whitespace-nowrap">
                <span
                  className={`px-3 py-2 inline-flex text-[14px] leading-5 font-semibold rounded-sm 
                    ${members.status === "Active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-500"}`}
                >
                  {members.status}
                </span>
              </td>
              
              <td className="px-4 py-4 whitespace-nowrap text-sm relative">
                <div className="relative" ref={actionMenuRef}>
                  <button
                    onClick={() => toggleActionMenu(members.id)}
                    className="p-1 rounded-full hover:bg-gray-200"
                  >
                    <BsThreeDots size={16} />
                  </button>
                  {activeActionId === members.id && (
                    <div className="absolute right-0 z-10 mt-1 w-32 bg-white rounded-md shadow-lg border border-gray-200">
                      <div className="py-1">
                        <button
                          className="block w-full text-left px-4 py-2 text-[14px] text-black hover:bg-gray-100"
                          onClick={() => {
                            onEdit(members.id);
                            setActiveActionId(null);
                          }}
                        >
                          Edit
                        </button>
                        <button
                          className="block w-full text-left px-4 py-2 text-[14px] text-red-600 hover:bg-gray-100"
                          onClick={() => {
                            onDelete(members.id);
                            setActiveActionId(null);
                          }}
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
  );
}

export default MembersTable;
