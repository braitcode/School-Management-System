import Modal from "../../../../ui/utils/Modal";
import EditMemberForm from "../forms/EditMemberForm";


const EditMember = ({id}:{id:string}) => {
    return (
        <Modal>
          <Modal.Open opens="Edit-Member">
            <button    
            className="block w-full text-left px-4 py-2 text-[14px] text-black hover:bg-gray-100"
            >
              <span>Edit</span>
            </button>
          </Modal.Open>
          <Modal.Window name="Edit-Member">
          {({ onClose }) => <EditMemberForm memberId={id}  onClose={onClose || (() => {})} />}
          </Modal.Window>
        </Modal>
      );
};

export default EditMember;