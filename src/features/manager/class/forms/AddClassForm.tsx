import { useForm, SubmitHandler } from "react-hook-form";
import { FC } from "react";
import axios from "axios";
import toast from "react-hot-toast";

interface AddCompanyFormProps {
  onClose?: () => void;
}

interface CompanyFormValues {
  CompanyID: number;
  Name: string;
  Description: string;
  TrainerID: number;
  LocationID: number;
  StartTime: string;
  EndTime: string;
  Capacity: number;
}

const formatDate = (input: string) => {
  const date = new Date(input);
  return date.toISOString();
};

const ClassForm: FC<AddCompanyFormProps> = ({ onClose }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CompanyFormValues>();

  const onSubmit: SubmitHandler<CompanyFormValues> = async (data) => {
    const payload = {
      companyId: Number(data.CompanyID),
      name: data.Name,
      description: data.Description,
      trainerId: Number(data.TrainerID),
      locationId: Number(data.LocationID),
      startTime: formatDate(data.StartTime),
      endTime: formatDate(data.EndTime),
      capacity: Number(data.Capacity),
      classTypeId: 1,
      loggedInUserId: 1,
      imageUrl: "myimgurl",
    };

    const endpoint = "/classes/create";

    try {
      const response = await axios.post(endpoint, payload);
      if(response){
        toast.success("Class created successfully.");
      }
      onClose?.();
    } catch (error: any) {
      toast.error("Class creation failed.");
      console.error("API error:", error?.response?.data || error.message);
    }
  };

  return (
    <div className="mx-auto">
      <div className="py-4 border-b w-full border-gray-300">
        <h2 className="text-[20px] font-bold text-block text-center">
          Add New Class
        </h2>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 py-6 px-[20px]">
        <div>
          <label className="block text-[16px] text-gray-500 font-medium">Company ID</label>
          <input {...register("CompanyID", { required: "Company ID is required" })} type="number" className="w-full border border-gray-500 p-3 rounded-lg" />
          {errors.CompanyID && <p className="text-red-500 text-[12px]">{errors.CompanyID.message}</p>}
        </div>

        <div>
          <label className="block text-[16px] text-gray-500 font-medium">Name</label>
          <input {...register("Name", { required: "Name is required" })} className="w-full border border-gray-500 p-3 rounded-lg" />
          {errors.Name && <p className="text-red-500 text-[12px]">{errors.Name.message}</p>}
        </div>

        <div>
          <label className="block text-[16px] text-gray-500 font-medium">Description</label>
          <input {...register("Description", { required: "Description is required" })} className="w-full border border-gray-500 p-3 rounded-lg" />
          {errors.Description && <p className="text-red-500 text-[12px]">{errors.Description.message}</p>}
        </div>

        <div>
          <label className="block text-[16px] text-gray-500 font-medium">Trainer ID</label>
          <input {...register("TrainerID", { required: "Trainer ID is required" })} type="number" className="w-full border border-gray-500 p-3 rounded-lg" />
          {errors.TrainerID && <p className="text-red-500 text-[12px]">{errors.TrainerID.message}</p>}
        </div>

        <div>
          <label className="block text-[16px] text-gray-500 font-medium">Location ID</label>
          <input {...register("LocationID", { required: "Location ID is required" })} type="number" className="w-full border border-gray-500 p-3 rounded-lg" />
          {errors.LocationID && <p className="text-red-500 text-[12px]">{errors.LocationID.message}</p>}
        </div>

        <div>
          <label className="block text-[16px] text-gray-500 font-medium">Start Time</label>
          <input {...register("StartTime", { required: "Start time is required" })} type="datetime-local" className="w-full border border-gray-500 p-3 rounded-lg" />
          {errors.StartTime && <p className="text-red-500 text-[12px]">{errors.StartTime.message}</p>}
        </div>

        <div>
          <label className="block text-[16px] text-gray-500 font-medium">End Time</label>
          <input {...register("EndTime", { required: "End time is required" })} type="datetime-local" className="w-full border border-gray-500 p-3 rounded-lg" />
          {errors.EndTime && <p className="text-red-500 text-[12px]">{errors.EndTime.message}</p>}
        </div>

        <div>
          <label className="block text-[16px] text-gray-500 font-medium">Capacity</label>
          <input {...register("Capacity", { required: "Capacity is required" })} type="number" className="w-full border border-gray-500 p-3 rounded-lg" />
          {errors.Capacity && <p className="text-red-500 text-[12px]">{errors.Capacity.message}</p>}
        </div>

        <div className="text-center">
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
            Create Class
          </button>
        </div>
      </form>
    </div>
  );
};

export default ClassForm;
