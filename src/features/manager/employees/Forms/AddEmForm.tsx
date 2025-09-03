import { useForm, SubmitHandler } from "react-hook-form";
import { FC } from "react";
import axios from "axios";

interface AddEmFormProps {
  onClose?: () => void;
}

interface EmployeeFormValues {
  GymLocationID : string;
  UserID: string;
  Role: string;
  // status : string;
}

const AddEmForm: FC<AddEmFormProps> = ({ onClose }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EmployeeFormValues>();

  const onSubmit: SubmitHandler<EmployeeFormValues> = async (data) => {
    try {
      console.log("Submitting Employee Data:", data);
  
      const response = await axios.post("https://your-api.com/employees", data, {
        headers: { "Content-Type": "application/json" },
      });
  
      console.log("Response:", response.data);
      alert("Employee added successfully!");
      // Close modal
      onClose?.();
    } catch (error: any) {
      console.error("Error submitting employee:", error);
      alert("Failed to add employee. Please try again.");
    }
  };

  return (
    <div className="mx-auto">
      <div className="py-4 border-b w-full border-gray-300">
        <h2 className="text-[20px] font-bold text-block text-center">
          Add New Staff
        </h2>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-8 py-6 pt-10 px-[20px] "
      >
        <div>
          <label className="block text-[16px] text-gray-500 font-medium">Gym Location ID</label>
          <input
            {...register("GymLocationID", {
              required: "Gym location Id is required",
            })}
            className="w-full border border-gray-500 p-3 rounded-lg"
            placeholder="Enter Gym location Id"
          />
          {errors.GymLocationID && (
            <p className="text-red-500 text-[12px] ">{errors.GymLocationID.message}</p>
          )}
        </div>

        <div>
          <label className="block text-[16px] text-gray-500 font-medium">User ID</label>
          <input
            {...register("UserID", {
              required: "UserID is required",
            })}
            className="w-full border border-gray-500 p-3 rounded-lg"
            placeholder="Enter User ID"
          />
          {errors.UserID && (
            <p className="text-red-500 text-[12px] ">{errors.UserID.message}</p>
          )}
        </div>

        <div>
          <label className="block text-[16px] text-gray-500 font-medium">Role</label>
          <select
            {...register("Role", { required: "Role is required" })}
            className="w-full border border-gray-500 p-3 rounded-lg"
          >
            <option value="">Select role</option>
            <option value="instructor">Instructor</option>
            <option value="staff">Staff</option>
          </select>
          {errors.Role && (
            <p className="text-red-500 text-[12px] ">{errors.Role.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-[#2392C0]  text-white rounded-lg hover:bg-[#28A8DD] p-2 "
        >
          Invite Staff
        </button>
      </form>
    </div>
  );
};

export default AddEmForm;
