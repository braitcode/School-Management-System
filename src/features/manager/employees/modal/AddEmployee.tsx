import { FC } from "react";
import Modal from "../../../../ui/utils/Modal";
import AddEmForm from "../Forms/AddEmForm";
import { AiOutlinePlusCircle } from "react-icons/ai";

const AddEmployee: FC = () => {
    return (
        <Modal>
          <Modal.Open opens="Add-Employee">
            <button className="flex items-center gap-2 bg-[#002b41] text-slate-300 px-4 py-4 rounded-md hover:bg-[#003b5c] transition-colors">
              <AiOutlinePlusCircle size={20} />
              <span>Add Staff</span>
            </button>
          </Modal.Open>
          <Modal.Window name="Add-Employee">
          {({ onClose }) => <AddEmForm onClose={onClose || (() => {})} />}
          </Modal.Window>
        </Modal>
      );
};

export default AddEmployee;
