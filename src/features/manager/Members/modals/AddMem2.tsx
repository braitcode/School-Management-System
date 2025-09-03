import { FC } from "react";
import { AiOutlinePlusCircle } from "react-icons/ai";
import { Link } from "react-router-dom";
const AddMem2: FC = () => {
  return (
    <>
      <Link to="/admin/members/register">
      <button className="flex items-center gap-2 bg-primaryBlue  text-white rounded-lg hover:bg-[#28A8DD] px-4 py-4 transition-colors">
      <AiOutlinePlusCircle size={20} />
          <span>Add Students</span>
        </button>
      </Link>    
    </>
  );
};

export default AddMem2;
