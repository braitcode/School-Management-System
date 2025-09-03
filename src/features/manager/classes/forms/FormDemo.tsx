import { FC, useState } from "react";
import { CgProfile } from "react-icons/cg";

/**
 * CreateTenantForm component for creating a new tenant.
 * Displays a form to collect tenant details including name, address, admin, email, and description.
 * It includes navigation buttons to close the form or proceed to the next step.
 *
 * @component
 * @example
 * <CreateTenantForm onNext={handleNext} onClose={handleClose} />
 *
 * @param {Object} props - Component props
 * @param {Function} props.onNext - Callback function to proceed to the next step (called on clicking the "Next" button)
 * @param {Function} props.onClose - Callback function to close the form (called on clicking the "Close" button)
 *
 * @returns {JSX.Element} The rendered CreateTenantForm component.
 */

interface StepProps {
  onNext?: () => void;
  onClose?: () => void;
}

const ViewAlertForm: FC<StepProps> = () => {
  const [activeTab, setActiveTab] = useState<"virtual" | "real">("virtual")
  return (
    <>
      <div className="flex justify-center mb-8">
        <h2 className="text-3xl font-semibold">Add New Class</h2>
      </div>

      {/* Toggle Buttons */}
      <div className="p-4 mb-6 flex">
        <button
          className={`w-[50%] p-4 rounded-l-xl ${
            activeTab === "virtual"
              ? "bg-blue-700 text-white"
              : "bg-gray-300 text-gray-700"
          }`}
          onClick={() => setActiveTab("virtual")}
        >
          Virtual
        </button>
        <button
          className={`w-[50%] p-4 rounded-r-xl ${
            activeTab === "real"
              ? "bg-blue-700 text-white"
              : "bg-gray-300 text-gray-700"
          }`}
          onClick={() => setActiveTab("real")}
        >
          Real
        </button>
      </div>

      {/* Form Switching Logic */}
      {activeTab === "virtual" ? (
        <VirtualForm />
      ) : (
        <RealForm />
      )}
    </>
  );
};

// Virtual Form Component
const VirtualForm: FC = () => (
  <form className="p-4 flex flex-col gap-3">
      <div className="">
        <p className="text-gray-400 text-[14px]">Upload Banner</p>
        <p className="bg-gray-200 h-[100px] w-[100px] flex items-center justify-center border border-dashed border-slate-500 rounded-xl mb-4">

        <CgProfile className="w-[40px] h-[40px]" />
        </p>
      </div>

      
        <div className="mb-4">
          <label className="block text-gray-700 text-xl font-medium mb-1">
            companyId
          </label>
          <input
            type="text"
            placeholder="Enter your title"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-xl font-medium mb-1">
            name
          </label>
          <input
            type="text"
            placeholder="name"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-xl font-medium mb-1">
            description
          </label>
          <input
            type="text"
            placeholder="description"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-xl font-medium mb-1">
            trainerId
          </label>
          <input
            type="text"
            placeholder="Select Trainer"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="mb-4 flex gap-4">
          <div className="">

          <label className="block text-gray-700 text-xl font-medium mb-1">
            startTime
          </label>
          <input
            type="text"
            placeholder="HH:MM"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
          </div>
          <div className="">
          <label className="block text-gray-700 text-xl font-medium mb-1">
            endTime
          </label>
          <input
            type="text"
            placeholder="HH:MM"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
          </div>
        </div>
        <div className="mb-4 flex gap-4">
          <div className="">

          <label className="block text-gray-700 text-xl font-medium mb-1">
            Start Time
          </label>
          <input
            type="text"
            placeholder="HH:MM"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
          </div>
          <div className="">
          <label className="block text-gray-700 text-xl font-medium mb-1">
            End Time
          </label>
          <input
            type="text"
            placeholder="HH:MM"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
          </div>
        </div>
        <div className="mb-4 flex gap-4">
          <div className="">

          <label className="block text-gray-700 text-xl font-medium mb-1">
            Maximum Participant
          </label>
          <input
            type="text"
            placeholder="Enter your maximum participant"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
          </div>
          <div className="">
          <label className="block text-gray-700 text-xl font-medium mb-1">
            Cost
          </label>
          <input
            type="text"
            placeholder="$ Enter your cost"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
          </div>
        </div>
        <div className="mb-4 flex gap-4">
          <div className="">

          <label className="block text-gray-700 text-xl font-medium mb-1">
            Membership Type
          </label>
          <input
            type="text"
            placeholder="Select Membership Type"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
          </div>
          <div className="">
          <label className="block text-gray-700 text-xl font-medium mb-1">
            Status
          </label>
          <input
            type="text"
            placeholder="Select Status"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 text-xl font-medium mb-1">
            Virtual Link
          </label>
          <input
            type="text"
            placeholder="Enter your Virtual Link"
            className="w-full text-2xl border bg-gray-50 border-gray-300 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex justify-around mt-6">
          <button
            type="submit"
            // onClick={onNext}
            className="w-full text-xl px-4 py-3 bg-blue-600  text-white rounded-md hover:bg-blue-700"
          >
            Add Class
          </button>
        </div>
      </form>
  );

  /** Real Form Component */
const RealForm: FC = () => (
  <form className="p-4 flex flex-col gap-3">
      <div className="">
        <p className="text-gray-400 text-[14px]">Upload Banner</p>
        <p className="bg-gray-200 h-[100px] w-[100px] flex items-center justify-center border border-dashed border-slate-500 rounded-xl mb-4">

        <CgProfile className="w-[40px] h-[40px]" />
        </p>
      </div>

      
        <div className="mb-4">
          <label className="block text-gray-700 text-xl font-medium mb-1">
            Title
          </label>
          <input
            type="text"
            placeholder="Enter your title"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-xl font-medium mb-1">
            Trainer
          </label>
          <input
            type="text"
            placeholder="Select Trainer"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="mb-4 flex gap-4">
          <div className="">

          <label className="block text-gray-700 text-xl font-medium mb-1">
            Start Date
          </label>
          <input
            type="text"
            placeholder="MM/DD/YYYY"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
          </div>
          <div className="">
          <label className="block text-gray-700 text-xl font-medium mb-1">
            End Date
          </label>
          <input
            type="text"
            placeholder="MM/DD/YYYY"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
          </div>
        </div>
        <div className="mb-4 flex gap-4">
          <div className="">

          <label className="block text-gray-700 text-xl font-medium mb-1">
            Start Time
          </label>
          <input
            type="text"
            placeholder="HH:MM"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
          </div>
          <div className="">
          <label className="block text-gray-700 text-xl font-medium mb-1">
            End Time
          </label>
          <input
            type="text"
            placeholder="HH:MM"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
          </div>
        </div>
        <div className="mb-4 flex gap-4">
          <div className="">

          <label className="block text-gray-700 text-xl font-medium mb-1">
            Maximum Participant
          </label>
          <input
            type="text"
            placeholder="Enter your maximum participant"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
          </div>
          <div className="">
          <label className="block text-gray-700 text-xl font-medium mb-1">
            Cost
          </label>
          <input
            type="text"
            placeholder="$ Enter your cost"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
          </div>
        </div>
        <div className="mb-4 flex gap-4">
          <div className="">

          <label className="block text-gray-700 text-xl font-medium mb-1">
            Membership Type
          </label>
          <input
            type="text"
            placeholder="Select Membership Type"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
          </div>
          <div className="">
          <label className="block text-gray-700 text-xl font-medium mb-1">
            Status
          </label>
          <input
            type="text"
            placeholder="Select Status"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
          </div>
        </div>
        <div className="mb-4 flex gap-4">
          <div className="">

          <label className="block text-gray-700 text-xl font-medium mb-1">
            Location
          </label>
          <input
            type="text"
            placeholder="Select Location"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
          </div>
          <div className="">
          <label className="block text-gray-700 text-xl font-medium mb-1">
            Spaces
          </label>
          <input
            type="text"
            placeholder="Select Location"
            className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
          />
          </div>
        </div>

        <div className="flex justify-around mt-6">
          <button
            type="submit"
            // onClick={onNext}
            className="w-full text-xl px-4 py-3 bg-blue-600  text-white rounded-md hover:bg-blue-700"
          >
            Add Class
          </button>
        </div>
      </form>
);


export default ViewAlertForm;
