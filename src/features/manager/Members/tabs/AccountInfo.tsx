import { FC, useState } from "react";
import { CiImageOff } from "react-icons/ci";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useForm } from "react-hook-form";
import SecondaryButton from "../../../../ui/utils/SecondaryButton";

interface FormData {
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  countryCode: string;
}

export const AccountInfo: FC = () => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>();

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = (data: FormData) => {
    console.log("Form Submitted:", data);
  };

  return (
    <div className="flex flex-col items-start space-y-4 text-gray-500">
      <div>
        <h1 className="text-[16px] font-semibold">Upload Profile Photo</h1>
        <label className="w-40 h-40 border-2 border-dotted border-gray-400 flex flex-col items-center justify-center rounded-lg cursor-pointer overflow-hidden">
          <input
            type="file"
            className="hidden"
            accept="image/*"
            onChange={handleImageUpload}
          />
          {imagePreview ? (
            <img
              src={imagePreview}
              alt="Profile Preview"
              className="w-full h-full object-cover"
            />
          ) : (
            <CiImageOff className="text-gray-500 text-4xl" />
          )}
        </label>
      </div>

      {/* Form with grid layout */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full gap-8 pt-5"
      >
        <div className="w-full grid grid-cols-1 md:grid-cols-2  gap-4 md:gap-x-[32px]">
          <div className="flex flex-col">
            <label htmlFor="email">Email Address</label>
            <input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email format",
                },
              })}
              className="rounded-xl h-16 border p-2 px-3 text-[14px] placeholder:text-[14px]"
              type="text"
              id="email"
              placeholder="aidenm12345@gmail.com"
            />
            {errors.email && (
              <p className="text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div className="flex flex-col">
            <label htmlFor="phone">Phone Number</label>
            <div className="flex items-center gap-2">
              <select
                {...register("countryCode", {
                  required: "Country code is required",
                })}
                className="h-16 w-20 border rounded-xl p-2 text-[14px] bg-white"
                id="country-code"
              >
                <option value="+1">+1</option>
                <option value="+44">+44</option>
                <option value="+91">+91</option>
                <option value="+234">+234</option>
                <option value="+81">+81</option>
              </select>
              <input
                {...register("phone", {
                  required: "Phone number is required",
                  pattern: {
                    value: /^[0-9]{10,15}$/,
                    message: "Invalid phone number",
                  },
                })}
                className="flex-grow rounded-xl h-16 border p-2 text-[14px] placeholder:text-[14px] px-3"
                type="text"
                id="phone"
                placeholder="Enter your number"
              />
            </div>
            {errors.phone && (
              <p className="text-red-500">{errors.phone.message}</p>
            )}
          </div>

        <div className="flex flex-col">
            <label htmlFor="password">Password</label>
            <div className="relative">
              <input
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                className="rounded-xl h-16 border p-2 px-3 text-[14px] placeholder:text-[14px] w-full pr-10"
                type={showPassword ? "text" : "password"}
                id="password"
                placeholder="Enter password"
              />
              <span
                className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
              </span>
            </div>
            {errors.password && (
              <p className="text-red-500">{errors.password.message}</p>
            )}
          </div>

          <div className="flex flex-col">
            <label htmlFor="confirm-password">Confirm Password</label>
            <div className="relative">
              <input
                {...register("confirmPassword", {
                  required: "Confirm Password is required",
                  validate: (value) =>
                    value === watch("password") || "Passwords do not match",
                })}
                className="rounded-xl h-16 border p-2 text-[14px] placeholder:text-[14px] w-full pr-10 px-3"
                type={showConfirmPassword ? "text" : "password"}
                id="confirm-password"
                placeholder="Confirm password"
              />
              <span
                className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <AiOutlineEyeInvisible />
                ) : (
                  <AiOutlineEye />
                )}
              </span>
            </div>
            {errors.confirmPassword && (
              <p className="text-red-500">{errors.confirmPassword.message}</p>
            )}
          </div>


        </div>
        <div className="border hidden md:block w-full mt-8 "></div>
        <div className="col-span-2 flex justify-center gap-10 pt-10">
          <SecondaryButton type="reset">Cancel</SecondaryButton>
          <button
            className="w-full max-w-[300px] text-white bg-offWhite bg-customBlue rounded-lg transition-colors duration-300"
            type="submit"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default AccountInfo;