import { FC } from "react";
import Modal from "../../../../ui/utils/Modal";
import AddEmForm from "../Forms/AddEmForm";
import { AiOutlinePlusCircle } from "react-icons/ai";

const AddEmployee2: FC = () => {
    return (
        <Modal>
          <Modal.Open opens="Add-Employee">
            <button className="flex items-center gap-2 bg-primaryBlue  text-white rounded-lg hover:bg-[#28A8DD] px-4 py-4 transition-colors">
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

export default AddEmployee2;
