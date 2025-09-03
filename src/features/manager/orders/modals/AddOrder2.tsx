import { FC } from "react";
import Modal from "../../../../ui/utils/Modal";
import { AiOutlinePlusCircle } from "react-icons/ai";
import OrderForm from "../forms/AddOrderForm";
const AddOrder: FC = () => {
  return (
    <Modal>
      <Modal.Open opens="Add-Order">
      <button className="flex items-center gap-2 bg-primaryBlue  text-white rounded-lg hover:bg-[#28A8DD] px-4 py-4 transition-colors">
      <AiOutlinePlusCircle size={20} />
          <span>Add Order</span>
        </button>
      </Modal.Open>
      <Modal.Window name="Add-Order">
      {({ onClose }) => <OrderForm onClose={onClose || (() => {})} />}
      </Modal.Window>
    </Modal>
  );
};

export default AddOrder;
