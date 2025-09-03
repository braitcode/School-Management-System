import { useForm, useFieldArray } from "react-hook-form";
import { Plus } from "lucide-react";





export default function MembershipForm() {
  // Initialize react-hook-form
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    watch,
  } = useForm<MembershipFormData>({
    defaultValues: {
      title: "",
      modeType: "inPerson",
      variants: [
        {
          name: "",
          inPersonClass: "",
          recordedCourse: "",
          virtualPrivate: "",
          fees: "",
          duration: "",
        },
      ],
      status: "",
    },
  });

  // Setup field array for variants
  const { fields, append, remove } = useFieldArray({
    control,
    name: "variants",
  });

  // Watch the current mode type
  const currentModeType = watch("modeType");

  // Form submission handler
  const onSubmit = (data: MembershipFormData) => {
    console.log(data);
    // Handle form submission here
    alert("Form submitted successfully!");
  };

  return (
    <div className="mx-auto">
      <div className="py-4 border-b w-full border-gray-300">
        <h2 className="text-[20px] font-bold text-block text-center">
          Add New Employee
        </h2>
      </div>
      <form
          className="space-y-8 py-6 pt-10 px-[20px] "
          onSubmit={handleSubmit(onSubmit)}
        >
          <div>
            {/* Title */}
            <div className="space-y-2">
              <label
                htmlFor="title"
                className="block text-[16px] font-medium text-gray-700"
              >
                Title
              </label>
              <input
                id="title"
                type="text"
                className={`w-full px-3 py-2 border rounded-md ${
                  errors.title ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Up to 7 years!"
                {...register("title", { required: "Title is required" })}
              />
              {errors.title && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.title.message}
                </p>
              )}
            </div>

            {/* Mode Type */}
            <div className="space-y-2">
              <label className="block text-[16px] font-medium text-gray-700">
                Mode Type
              </label>
              <div className="flex gap-4">
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    className="h-4 w-4 text-blue-600"
                    value="inPerson"
                    {...register("modeType")}
                  />
                  <span className="text-[16px] text-gray-700">In Person</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    className="h-4 w-4 text-blue-600"
                    value="virtual"
                    {...register("modeType")}
                  />
                  <span className="text-[16px] text-gray-700">Virtual</span>
                </label>
              </div>
            </div>

            {/* Variants */}
            {fields.map((field, index) => (
              <div key={field.id} className="space-y-4 pt-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-[16px] font-medium text-gray-700">
                    Variant {index + 1}
                  </h3>
                  {fields.length > 1 && (
                    <button
                      type="button"
                      onClick={() => remove(index)}
                      className="text-red-500 hover:text-red-600 text-sm"
                    >
                      Remove
                    </button>
                  )}
                </div>

                {/* Variant Name */}
                <div className="space-y-2">
                  <label className="block text-[16px] font-medium text-gray-700">
                    Variant name
                  </label>
                  <input
                    type="text"
                    className={`w-full px-3 py-2 border rounded-md ${
                      errors.variants?.[index]?.name
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                    placeholder="Enter your variant name"
                    {...register(`variants.${index}.name`, {
                      required: "Variant name is required",
                    })}
                  />
                  {errors.variants?.[index]?.name && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.variants?.[index]?.name?.message}
                    </p>
                  )}
                </div>

                {/* In Person Class */}
                <div className="space-y-2">
                  <label className="block text-[16px] font-medium text-gray-700">
                    In Person Class
                  </label>
                  <input
                    type="text"
                    className={`w-full px-3 py-2 border rounded-md ${
                      errors.variants?.[index]?.inPersonClass
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                    placeholder="Enter your in person class"
                    {...register(`variants.${index}.inPersonClass`, {
                      required:
                        currentModeType === "inPerson"
                          ? "In Person Class is required"
                          : false,
                    })}
                  />
                  {errors.variants?.[index]?.inPersonClass && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.variants?.[index]?.inPersonClass?.message}
                    </p>
                  )}
                </div>

                {/* Recorded Course and Virtual Private */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-[16px] font-medium text-gray-700">
                      Recorded Course
                    </label>
                    <div className="relative">
                      <select
                        className={`w-full px-3 py-2 border rounded-md appearance-none pr-10 ${
                          errors.variants?.[index]?.recordedCourse
                            ? "border-red-500"
                            : "border-gray-300"
                        }`}
                        {...register(`variants.${index}.recordedCourse`)}
                      >
                        <option value="">Select recorded course</option>
                        <option value="course1">Course 1</option>
                        <option value="course2">Course 2</option>
                        <option value="course3">Course 3</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[16px] font-medium text-gray-700">
                      Virtual Private
                    </label>
                    <div className="relative">
                      <select
                        className={`w-full px-3 py-2 border rounded-md appearance-none pr-10 ${
                          errors.variants?.[index]?.virtualPrivate
                            ? "border-red-500"
                            : "border-gray-300"
                        }`}
                        {...register(`variants.${index}.virtualPrivate`, {
                          required:
                            currentModeType === "virtual"
                              ? "Virtual Private is required"
                              : false,
                        })}
                      >
                        <option value="">Select virtual private</option>
                        <option value="private1">Private 1</option>
                        <option value="private2">Private 2</option>
                        <option value="private3">Private 3</option>
                      </select>
                    </div>
                    {errors.variants?.[index]?.virtualPrivate && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.variants?.[index]?.virtualPrivate?.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Fees and Duration */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-[16px] font-medium text-gray-700">
                      Fees
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                        $
                      </span>
                      <input
                        type="text"
                        className={`w-full px-3 py-2 pl-7 border rounded-md ${
                          errors.variants?.[index]?.fees
                            ? "border-red-500"
                            : "border-gray-300"
                        }`}
                        placeholder="Enter a cost"
                        {...register(`variants.${index}.fees`, {
                          required: "Fees are required",
                          pattern: {
                            value: /^[0-9]+(\.[0-9]{1,2})?$/,
                            message: "Please enter a valid amount",
                          },
                        })}
                      />
                    </div>
                    {errors.variants?.[index]?.fees && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.variants?.[index]?.fees?.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[16px] font-medium text-gray-700">
                      Duration
                    </label>
                    <div className="relative">
                      <select
                        className={`w-full px-3 py-2 border rounded-md appearance-none pr-10 ${
                          errors.variants?.[index]?.duration
                            ? "border-red-500"
                            : "border-gray-300"
                        }`}
                        {...register(`variants.${index}.duration`, {
                          required: "Duration is required",
                        })}
                      >
                        <option value="">Select duration</option>
                        <option value="1month">1 Month</option>
                        <option value="3months">3 Months</option>
                        <option value="6months">6 Months</option>
                        <option value="1year">1 Year</option>
                      </select>
                    </div>
                    {errors.variants?.[index]?.duration && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.variants?.[index]?.duration?.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Add More Variant Button */}
            <div className="border border-dashed border-gray-300 rounded-md p-4 flex items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  append({
                    name: "",
                    inPersonClass: "",
                    recordedCourse: "",
                    virtualPrivate: "",
                    fees: "",
                    duration: "",
                  })
                }
                className="text-gray-500 hover:text-gray-700 flex items-center text-[16px]"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add More Variant
              </button>
            </div>

            {/* Status */}
            <div className="space-y-2">
              <label className="block text-[16px] font-medium text-gray-700">
                Status
              </label>
              <div className="relative">
                <select
                  className={`w-full px-3 py-2 border rounded-md appearance-none pr-10 ${
                    errors.status ? "border-red-500" : "border-gray-300"
                  }`}
                  {...register("status", { required: "Status is required" })}
                >
                  <option value="">Select status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
              {errors.status && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.status.message}
                </p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="p-4 border-t">
            <button
              type="submit"
              className="w-full bg-[#1DA1F2] hover:bg-[#1a91da] text-white py-2 px-4 rounded-md transition-colors"
            >
              Add Membership
            </button>
          </div>
        </form>
    </div>
  );
}
