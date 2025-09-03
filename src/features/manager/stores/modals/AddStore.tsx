import { FC } from "react";
import Modal from "../../../../ui/utils/Modal";
import { AiOutlinePlusCircle } from "react-icons/ai";
import ProductForm from "../forms/AddStoreForm";

const AddStore: FC = () => {
  return (
    <Modal>
      <Modal.Open opens="Add-Store">
        <button className="flex items-center gap-2 bg-skyBlue  text-white rounded-lg hover:bg-[#28A8DD] bg-[#16a8Dd] bg px-4 py-4 transition-colors">
          <AiOutlinePlusCircle size={20} />
          <span>Add Items</span>
        </button>
      </Modal.Open>
      <Modal.Window name="Add-Store">
      {({ onClose }) => <ProductForm onClose={onClose || (() => {})} />}
      </Modal.Window>
    </Modal>
  );
};

export default AddStore;
