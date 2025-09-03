import { FC } from "react";
import Modal from "../../../../ui/utils/Modal";
import { AiOutlinePlusCircle } from "react-icons/ai";
import ClassForm from "../forms/AddClassForm";
const AddOrder: FC = () => {
  return (
    <Modal>
      <Modal.Open opens="Add-Class">
      <button className="flex items-center gap-2 bg-primaryBlue  text-white rounded-lg hover:bg-[#28A8DD] px-4 py-4 transition-colors">
      <AiOutlinePlusCircle size={20} />
          <span>Add Class</span>
        </button>
      </Modal.Open>
      <Modal.Window name="Add-Class">
      {({ onClose }) => <ClassForm onClose={onClose || (() => {})} />}
      </Modal.Window>
    </Modal>
  );
};

export default AddOrder;
