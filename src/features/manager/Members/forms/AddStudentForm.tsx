import { useForm, SubmitHandler } from "react-hook-form";
import { FC } from "react";
import axios from "axios";

interface AddMemFormProps {
  onClose?: () => void;
}


interface EmployeeFormValues {
  GymLocationID : string;
  UserID: string;
  Role: string;
  // status : string;
}
const MemForm: FC<AddMemFormProps> = ({ onClose }) => {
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
          Add New Student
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
            <option value="student">Student</option>
          </select>
          {errors.Role && (
            <p className="text-red-500 text-[12px] ">{errors.Role.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-[#2392C0]  text-white rounded-lg hover:bg-[#28A8DD] p-2 "
        >
          Invite Student
        </button>
      </form>

    </div>
  );
};

export default MemForm;


      {/* <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-8 py-6 pt-10 px-[20px] "
      >
        <div>
          <label className="block text-[16px] text-gray-500 font-medium">Full Name</label>
          <input
            {...register("fullName", {
              required: "Full name is required",
              minLength: {
                value: 2,
                message: "Full name must be at least 2 characters",
              },
            })}
            className="w-full border border-gray-500 p-3 rounded-lg"
            placeholder="Enter your full name"
          />
          {errors.fullName && (
            <p className="text-red-500 text-[12px] ">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label className="block text-[16px] text-gray-500 font-medium">Email Address</label>
          <input
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email address",
              },
            })}
            className="w-full border border-gray-500 p-3 rounded-lg"
            placeholder="Enter your email"
          />
          {errors.email && (
            <p className="text-red-500 text-[12px] ">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block text-[16px] text-gray-500 font-medium">Role</label>
          <select
            {...register("role", { required: "Role is required" })}
            className="w-full border border-gray-500 p-3 rounded-lg"
          >
            <option value="">Select role</option>
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
            <option value="developer">Developer</option>
          </select>
          {errors.role && (
            <p className="text-red-500 text-[12px] ">{errors.role.message}</p>
          )}
        </div>

        <div>
          <label className="block text-[16px] text-gray-500 font-medium">Status</label>
          <select
            {...register("status", { required: "Status is required" })}
            className="w-full border border-gray-500 p-3 rounded-lg"
          >
            <option value="">Select status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          {errors.status && (
            <p className="text-red-500 text-[12px] ">{errors.status.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-[#2392C0]  text-white rounded-lg hover:bg-[#28A8DD] p-2 "
        >
          Add Member
        </button>
      </form> */}