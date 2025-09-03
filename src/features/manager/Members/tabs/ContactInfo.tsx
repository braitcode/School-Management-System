import { FC } from "react";
import { useForm } from "react-hook-form";

interface FormData {
  pronouns: string;
  gender: string;
  dob: string;
  city: string;
  country: string;
  location: string;
  medicalCondition: string;
  firstName: string;
  beltRank: string;
  address: string;
  state: string;
  postalCode: string;
  programInterest: string;
  emergencyContact: string;
}

const ContactInfo: FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log("Form Submitted:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full ">
      <div className="w-full flex justify-center items-center flex-col space-y-4">
        <div className="flex flex-col md:flex-row gap-5 lg:gap-[32px]  w-full">
          <div className="flex flex-col w-full">
            <label htmlFor="pronouns">Preferred Pronouns</label>
            <input
              {...register("pronouns", { required: "Pronouns are required" })}
              className="rounded-xl h-16 border p-2 text-[14px] "
              type="text"
              id="pronouns"
              placeholder="Select Pronoun"
            />
            {errors.pronouns && (
              <p className="text-red-500">{errors.pronouns.message}</p>
            )}
          </div>
          <div className="flex flex-col w-full">
            <label htmlFor="firstName">First Name</label>
            <input
              {...register("firstName", { required: "First name is required" })}
              className="rounded-xl h-16 border p-2 text-[14px]"
              type="text"
              id="firstName"
              placeholder="Enter your first name"
            />
            {errors.firstName && (
              <p className="text-red-500">{errors.firstName.message}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-5 lg:gap-[32px] w-full ">
          <div className="flex flex-col w-full">
            <label htmlFor="gender">Gender</label>
            <select
              {...register("gender", { required: "Gender is required" })}
              className="rounded-xl h-16 border p-2 text-[14px]"
              id="gender"
            >
              <option value="">Select your gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="non-binary">Non-binary</option>
              <option value="prefer-not-to-say">Prefer not to say</option>
              <option value="other">Other</option>
            </select>
            {errors.gender && (
              <p className="text-red-500">{errors.gender.message}</p>
            )}
          </div>

          <div className="flex flex-col w-full">
            <label htmlFor="beltRank">Belt Rank</label>
            <input
              {...register("beltRank", { required: "Belt rank is required" })}
              className="rounded-xl h-16 border p-2 text-[14px]"
              type="text"
              id="beltRank"
              placeholder="Select your belt rank"
            />
            {errors.beltRank && (
              <p className="text-red-500">{errors.beltRank.message}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-5 lg:gap-[32px] w-full">
          <div className="flex flex-col w-full">
            <label htmlFor="dob">Date of Birth</label>
            <input
              {...register("dob", { required: "Date of birth is required" })}
              className="rounded-xl h-16 border p-2 text-[14px]"
              type="date"
              id="dob"
            />
            {errors.dob && <p className="text-red-500">{errors.dob.message}</p>}
          </div>
          <div className="flex flex-col w-full">
            <label htmlFor="address">Address</label>
            <input
              {...register("address", { required: "Address is required" })}
              className="rounded-xl h-16 border p-2 text-[14px]"
              type="text"
              id="address"
              placeholder="Enter your address"
            />
            {errors.address && (
              <p className="text-red-500">{errors.address.message}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-5 lg:gap-[32px] w-full">
          <div className="flex flex-col w-full">
            <label htmlFor="city">City</label>
            <input
              {...register("city", { required: "City is required" })}
              className="rounded-xl h-16 border p-2 text-[14px]"
              type="text"
              id="city"
              placeholder="Enter your city"
            />
            {errors.city && (
              <p className="text-red-500">{errors.city.message}</p>
            )}
          </div>

          <div className="flex flex-col w-full">
            <label htmlFor="state">State</label>
            <input
              {...register("state", { required: "State is required" })}
              className="rounded-xl h-16 border p-2 text-[14px]"
              type="text"
              id="state"
              placeholder="Select your state"
            />
            {errors.state && (
              <p className="text-red-500">{errors.state.message}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-5 lg:gap-[32px] w-full">
          <div className="flex flex-col w-full">
            <label htmlFor="country">Country</label>
            <input
              {...register("country", { required: "Country is required" })}
              className="rounded-xl h-16 border p-2 text-[14px]"
              type="text"
              id="country"
              placeholder="Select your country"
            />
            {errors.country && (
              <p className="text-red-500">{errors.country.message}</p>
            )}
          </div>
          <div className="flex flex-col w-full">
            <label htmlFor="postalCode">Postal Code</label>
            <input
              {...register("postalCode", {
                required: "Postal code is required",
                pattern: {
                  value: /^[0-9]{5}$/,
                  message: "Invalid postal code (5 digits required)",
                },
              })}
              className="rounded-xl h-16 border p-2 text-[14px]"
              type="text"
              id="postalCode"
              placeholder="Enter your postal code"
            />
            {errors.postalCode && (
              <p className="text-red-500">{errors.postalCode.message}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-5 lg:gap-[32px] w-full">
          <div className="flex flex-col w-full">
            <label htmlFor="location">Prefered location </label>
            <input
              {...register("location", { required: "Location is required" })}
              className="rounded-xl h-16 border p-2 text-[14px]"
              type="text"
              id="location"
              placeholder="Select your location"
            />
            {errors.location && (
              <p className="text-red-500">{errors.location.message}</p>
            )}
          </div>
          <div className="flex flex-col w-full">
            <label htmlFor="programInterest">
              What program are you interested in?
            </label>
            <input
              {...register("programInterest", {
                required: "Program interest is required",
              })}
              className="rounded-xl h-16 border p-2 text-[14px]"
              type="text"
              id="programInterest"
              placeholder="Select program"
            />
            {errors.programInterest && (
              <p className="text-red-500">{errors.programInterest.message}</p>
            )}
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-5 lg:gap-[32px] w-full">
          <div className="flex flex-col w-full">
            <label htmlFor="medicalCondition">Medical Condition</label>
            <input
              {...register("medicalCondition", {
                required: "Medical condition is required",
              })}
              className="rounded-xl h-16 border p-2 text-[14px]"
              type="text"
              id="medicalCondition"
              placeholder="Enter your medical condition"
            />
            {errors.medicalCondition && (
              <p className="text-red-500">{errors.medicalCondition.message}</p>
            )}
          </div>
          <div className="flex flex-col w-full">
            <label htmlFor="emergencyContact">Emergency Contact</label>
            <input
              {...register("emergencyContact", {
                required: "Emergency contact is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Enter a valid 10-digit phone number",
                },
              })}
              className="rounded-xl h-16 border p-2 text-[14px]"
              type="text"
              id="emergencyContact"
              placeholder="Enter your emergency contact"
            />
            {errors.emergencyContact && (
              <p className="text-red-500">{errors.emergencyContact.message}</p>
            )}
          </div>
        </div>
      </div>

      <div className="border mt-8 mb-8 col-span-2"></div>
      <div className="col-span-2">
        <h1 className="font-bold mb-3">What do you want to hear about?</h1>
        <p className="text-gray-500 mb-10">
          We'll still email reciepts and anything official.
        </p>

        <div className="flex flex-col  md:flex-row justify-between">
          <div>
            <h1 className="font-bold">Account management</h1>
            <div className="flex gap-16 ">
              <div className="flex gap-2 items-center">
                <input type="checkbox" />
                <label htmlFor="">Email</label>
              </div>
              <div className="flex gap-2 items-center">
                <input type="checkbox" />
                <label htmlFor="">Text</label>
              </div>
            </div>
          </div>
          <div>
            <h1 className="font-bold">Reminders and schedule changes</h1>
            <div className="flex gap-16">
              <div className="flex gap-2 items-center">
                <input type="checkbox" />
                <label htmlFor="">Email</label>
              </div>
              <div className="flex gap-2 items-center">
                <input type="checkbox" />
                <label htmlFor="">Text</label>
              </div>
            </div>
          </div>
          <div>
            <h1 className="font-bold">News and promo</h1>
            <div className="flex gap-16">
              <div className="flex gap-2 items-center">
                <input type="checkbox" />
                <label htmlFor="">Email</label>
              </div>
              <div className="flex gap-2 items-center">
                <input type="checkbox" />
                <label htmlFor="">Text</label>
              </div>
            </div>
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="col-span-2 flex justify-center gap-[32px] pt-10 ">
          <button
            className="w-full max-w-[300px] text-white bg-gray-600 hover:bg-gray-500 rounded-lg transition-colors duration-300 py-4"
            type="reset"
          >
            Cancel
          </button>
          <button
           className="w-full max-w-[300px] text-white bg-offWhite bg-customBlue rounded-lg transition-colors duration-300"

           type="submit">Save</button>
        </div>
      </div>
    </form>
  );
};

export default ContactInfo;