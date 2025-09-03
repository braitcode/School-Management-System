import { FC } from "react";
import Modal from "../../../../ui/utils/Modal";
import { AiOutlinePlusCircle } from "react-icons/ai";
import MemForm from "../forms/AddStudentForm";

const AddMem: FC = () => {
    return (
        <Modal>
          <Modal.Open opens="Add-students">
            <button className="flex items-center gap-2 bg-[#002b41] text-slate-300 px-4 py-4 rounded-md hover:bg-[#003b5c] transition-colors">
              <AiOutlinePlusCircle size={20} />
              <span>Add Students</span>
            </button>
          </Modal.Open>
          <Modal.Window name="Add-students">
          {({ onClose }) => <MemForm onClose={onClose || (() => {})} />}
          </Modal.Window>
        </Modal>
      );
};

export default AddMem;
