import { useFormContext } from "react-hook-form"
import StarRating from "../Forms/StarRating"

export default function FurtherInfoForm() {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<FormInputs>()

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block mb-2">Employment Status*</label>
          <select
            {...register("employmentStatus", { required: true })}
            className="w-full px-4 py-3 border-2 border-gray-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
            <option value="">Select status</option>
            <option value="full-time">Full Time</option>
            <option value="part-time">Part Time</option>
            <option value="contract">Contract</option>
          </select>
          {errors.employmentStatus && <span className="text-red-500 text-[14px]">Employment status is required</span>}
        </div>

        <div>
          <label className="block mb-2">Emergency Contact Person*</label>
          <input
            type="text"
            {...register("emergencyContactPerson", { required: true })}
            className="w-full px-4 py-4 border-2 border-gray-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 text-[14px]"
            placeholder="Enter The Details"
          />
          {errors.emergencyContactPerson && <span className="text-red-500 text-[14px]">Emergency contact is required</span>}
        </div>

        <div>
          <label className="block mb-2">Emergency Contact Number*</label>
          <input
            type="tel"
            {...register("emergencyContactNumber", { required: true })}
            className="w-full px-4 py-4 border-2 border-gray-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 text-[14px]"
            placeholder="Enter contact number"
          />
          {errors.emergencyContactNumber && (
            <span className="text-red-500 text-[14px]">Emergency contact number is required</span>
          )}
        </div>
      </div>

      <div className="p-6 bg-gray-50 rounded-lg flex flex-col md:flex-row justify-center md:justify-between gap-[32px]">
        <div className="flex flex-col items-center md:w-1/2 justify-center gap-5 border-b pb-8 md:pb-0 md:border-r md:border-b-0">
          <div className="text-[56px] font-bold">4.0</div>
          <StarRating rating={4} readOnly />
        </div>

        <div className="flex flex-col justify-center md:w-1/2 items-center gap-4 ">
          <div className="flex items-center justify-between gap-4 ">
            <span>Class Content:</span>
            <StarRating
              rating={watch("classContent") || 0}
              onRatingChange={(rating) => setValue("classContent", rating)}
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <span>Class Difficulty:</span>
            <StarRating
              rating={watch("classDifficulty") || 0}
              onRatingChange={(rating) => setValue("classDifficulty", rating)}
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <span>Instructor Rating:</span>
            <StarRating
              rating={watch("instructorRating") || 0}
              onRatingChange={(rating) => setValue("instructorRating", rating)}
            />
          </div>
        </div>
      </div>

      <div>
        <label className="block mb-2">Comments to improve the class</label>
        <textarea
          {...register("comments")}
          className="w-full px-4 py-2 border-2 border-gray-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 min-h-[100px]"
        />
      </div>
    </div>
  )
}

