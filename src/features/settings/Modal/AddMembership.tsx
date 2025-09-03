import { FC } from "react";
import Modal from "../../../ui/utils/Modal";
import { AiOutlinePlusCircle } from "react-icons/ai";
import AddMembershipForm from "../Form/AddMembershipForm";

const AddMembership: FC = () => {
    return (
        <Modal>
          <Modal.Open opens="Add-Employee">
            <button className="flex items-center gap-2 bg-[#002b41] text-white px-4 py-4 rounded-md hover:bg-[#003b5c] transition-colors">
              <AiOutlinePlusCircle size={20} />
              <span>Add Membership</span>
            </button>
          </Modal.Open>
          <Modal.Window name="Add-Employee">
          {({ onClose }) => <AddMembershipForm onClose={onClose || (() => {})} />}
          </Modal.Window>
        </Modal>
      );
};

export default AddMembership;
