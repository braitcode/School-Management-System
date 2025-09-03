import { useFormContext } from "react-hook-form"
import StarRating from "../Forms/StarRating"

export default function ContactInfoForm() {
  const {
    register,
    formState: { errors },
  } = useFormContext<FormInputs>()

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block mb-2">Preferred Pronouns</label>
          <select
            {...register("preferredPronouns")}
            className="w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-1 border-gray-500 focus:ring-blue-500"
          >
            <option value="">Select Pronouns</option>
            <option value="he/him">He/Him</option>
            <option value="she/her">She/Her</option>
            <option value="they/them">They/Them</option>
          </select>
        </div>

        <div>
          <label className="block mb-2">First Name*</label>
          <input
            type="text"
            {...register("firstName", { required: true })}
            className="w-full px-4 py-4 border-2 border-gray-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 text-[14px]"
            placeholder="Enter First Name"
          />
          {errors.firstName && <span className="text-red-500 text-[14px]">First name is required</span>}
        </div>

        <div>
          <label className="block mb-2">Last Name*</label>
          <input
            type="text"
            {...register("lastName", { required: true })}
            className="w-full px-4 py-4 border-2 border-gray-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 text-[14px]"
            placeholder="Enter Last Name"
          />
          {errors.lastName && <span className="text-red-500 text-[14px]">Last name is required</span>}
        </div>

        <div>
          <label className="block mb-2">Gender*</label>
          <select
            {...register("gender", { required: true })}
            className="w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-1 border-gray-500 focus:ring-blue-500"
          >
            <option value="">Select your gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            {/* <option value="non-binary">Non-binary</option>
            <option value="prefer-not-to-say">Prefer not to say</option> */}
          </select>
          {errors.gender && <span className="text-red-500 text-[14px]">Gender is required</span>}
        </div>
      </div>

      <div>
        <label className="block mb-2">Short Bio*</label>
        <textarea
          {...register("shortBio", { required: true })}
          className="w-full px-4 py-2 border-2 border-gray-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 min-h-[50px] max-h-[50px] ma"
          placeholder="Enter the short bio in few words"
        />
        {errors.shortBio && <span className="text-red-500 text-[14px]">Bio is required</span>}
      </div>

      <div>
        <label className="block mb-2">Ratings:</label>
        <StarRating rating={4} readOnly />
      </div>
    </div>
  )
}

