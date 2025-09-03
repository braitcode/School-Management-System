import { useForm, SubmitHandler } from "react-hook-form";
import { FC } from "react";



interface AddMembershipProps {
  onClose?: () => void;
}

const AddMembershipForm: FC<AddMembershipProps> = ({ onClose }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MembershipFormValues>();

  const onSubmit: SubmitHandler<MembershipFormValues> = (data) => {
    console.log("Membership Data:", data);
    onClose?.();
  };

  return (
    <div className="">
      <div className="py-4 border-b w-full border-gray-300">
        <h2 className="text-[20px] font-bold text-block text-center">
          Add New Membership
        </h2>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 py-6 pt-10 px-[20px]"
      >
        <div>
          <label className="block text-[16px] font-medium text-gray-500">
            User ID
          </label>
          <input
            {...register("user", { required: "User is required" })}
            className="w-full border p-2 text-[14px] rounded-lg"
            placeholder=""
          />
          {errors.user && (
            <p className="text-red-500 text-[14px]">{errors.user.message}</p>
          )}
        </div>
        <div>
          <label className="block text-[16px] font-medium text-gray-500">
            Membership Type ID
          </label>
          <input
            {...register("membershipType", { required: "Membership Type ID is required" })}
            className="w-full border p-2 rounded-lg text-[14px]"
            placeholder=""
          />
          {errors.membershipType && (
            <p className="text-red-500 text-[14px]">{errors.membershipType.message}</p>
          )}
        </div>

        <div>
          <label className="block text-[16px] text-gray-500 font-medium">Start Time</label>
          <input {...register("startTime", { required: "Start time is required" })} type="datetime-local" className="w-full border border-gray-500 p-3 text-[14px] rounded-lg" />
          {errors.startTime && <p className="text-red-500 text-[12px]">{errors.startTime.message}</p>}
        </div>

        <div>
          <label className="block text-[16px] text-gray-500 font-medium">End Time</label>
          <input {...register("endTime", { required: "End time is required" })} type="datetime-local" className="w-full border border-gray-500 p-3 text-[14px] rounded-lg" />
          {errors.endTime && <p className="text-red-500 text-[12px]">{errors.endTime.message}</p>}
        </div>

        <div>
          <label className="block text-[16px] font-medium text-gray-500">
            isActive
          </label>
          <select
            {...register("status", { required: "Status is required" })}
            className="w-full border p-2 rounded-lg text-[14px] py-3"
          >
            <option value="">Select status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          {errors.status && (
            <p className="text-red-500 text-[14px]">{errors.status.message}</p>
          )}
        </div>
        <div>
          <label className="block text-[16px] font-medium text-gray-500">
            Status ID
          </label>
          <input
            {...register("statusId")}
            className="w-full border p-2 text-[14px] rounded-lg"
            placeholder=""
          />
        </div>
        <div>
          <label className="block text-[16px] font-medium text-gray-500">
            LoggedIn User ID
          </label>
          <input
            {...register("loggedInUserId", { required: "Logged in user id is required" })}
            className="w-full border p-2 text-[14px] rounded-lg"
            placeholder=""
          />
          {errors.loggedInUserId && (
            <p className="text-red-500 text-[14px]">{errors.loggedInUserId.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-[#2392C0]  text-white rounded-lg hover:bg-[#28A8DD] p-2 "
        >
          Add Membership
        </button>
      </form>
    </div>
  );
};

export default AddMembershipForm;

