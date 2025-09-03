import type React from "react"

import { useForm, type SubmitHandler } from "react-hook-form"
import { type FC, useState, useEffect } from "react"

interface EditMemberFormProps {
  memberId: string
  onClose?: () => void
}

interface EditMemberFormValues {
  fullName: string
  email: string
  phoneNumber: string
  countryCode: string
  dateOfBirth: string
  address1: string
  address2: string
  city: string
  state: string
  postal: string
  additionalNotes: string
  membershipType: string
  status: string
  emailAlerts: boolean
  textMessages: boolean
  profileImage?: FileList
}

const EditMemberForm: FC<EditMemberFormProps> = ({ memberId, onClose }) => {
  const [previewImage, setPreviewImage] = useState<string>("/placeholder.svg?height=100&width=100")
  const [isLoading, setIsLoading] = useState(true)

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<EditMemberFormValues>()

  const watchProfileImage = watch("profileImage")

  console.log(watchProfileImage);
  

  useEffect(() => {
    // Simulating an API call to fetch member data
    const fetchMemberData = async () => {
      setIsLoading(true)
      try {
        // Replace this with your actual API call
        const response = await fetch(`/api/members/${memberId}`)
        const data = await response.json()

        // Set form values with fetched data
        setValue("fullName", data.fullName)
        setValue("email", data.email)
        setValue("phoneNumber", data.phoneNumber)
        setValue("countryCode", data.countryCode)
        setValue("dateOfBirth", data.dateOfBirth)
        setValue("address1", data.address1)
        setValue("address2", data.address2)
        setValue("city", data.city)
        setValue("state", data.state)
        setValue("postal", data.postal)
        setValue("additionalNotes", data.additionalNotes)
        setValue("membershipType", data.membershipType)
        setValue("status", data.status)
        setValue("emailAlerts", data.emailAlerts)
        setValue("textMessages", data.textMessages)

        // Set preview image if available
        if (data.profileImageUrl) {
          setPreviewImage(data.profileImageUrl)
        }
      } catch (error) {
        console.error("Error fetching member data:", error)
        // Handle error (e.g., show error message to user)
      } finally {
        setIsLoading(false)
      }
    }

    fetchMemberData()
  }, [memberId, setValue])

  // Handle image preview
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreviewImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const onSubmit: SubmitHandler<EditMemberFormValues> = async (data) => {
    console.log("Member Data:", data)
    // Here you would typically send the updated data to your API
    try {
      const response = await fetch(`/api/members/${memberId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error("Failed to update member")
      // Handle successful update
      console.log("Member updated successfully")
      onClose?.()
    } catch (error) {
      console.error("Error updating member:", error)
      // Handle error (e.g., show error message to user)
    }
  }

  if (isLoading) {
    return <div className="text-center py-10">Loading...</div>
  }

  return (
    <div className="mx-auto bg-white p-6">
      <div className="py-4 border-b border-gray-300">
        <h2 className="text-[20px] font-bold text-gray-900 text-center">Edit Member (ID: {memberId})</h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 py-6">
        {/* Profile Image */}
        <div className="flex flex-col items-center space-y-4">
          <div className="relative w-24 h-24">
            <img src={previewImage || "/placeholder.svg"} alt="Profile" className="rounded-full object-cover" />
          </div>
          <div className="flex gap-4">
            <label className="cursor-pointer text-blue-500 hover:text-blue-600">
              Change Photo
              <input
                type="file"
                className="hidden"
                accept="image/*"
                {...register("profileImage")}
                onChange={handleImageChange}
              />
            </label>
            <button
              type="button"
              className="text-red-500 hover:text-red-600"
              onClick={() => setPreviewImage("/placeholder.svg?height=100&width=100")}
            >
              Remove
            </button>
          </div>
          <p className="text-sm text-gray-500">At least 800 x 800 px recommended, jpeg or png no larger than 1200kb</p>
        </div>

        {/* Full Name */}
        <div>
          <label className="block text-[16px] text-gray-500 font-medium">Full Name</label>
          <input
            {...register("fullName", { required: "Full name is required" })}
            className="w-full border border-gray-300 p-3 rounded-lg"
          />
          {errors.fullName && <p className="text-red-500 text-[12px]">{errors.fullName.message}</p>}
        </div>

        {/* Email */}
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
            className="w-full border border-gray-300 p-3 rounded-lg"
          />
          {errors.email && <p className="text-red-500 text-[12px]">{errors.email.message}</p>}
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-[16px] text-gray-500 font-medium">Phone Number</label>
          <div className="flex gap-2">
            <select {...register("countryCode")} className="border border-gray-300 p-3 rounded-lg w-24">
              <option value="1">🇺🇸 +1</option>
              <option value="44">🇬🇧 +44</option>
              <option value="91">🇮🇳 +91</option>
            </select>
            <input
              {...register("phoneNumber", {
                pattern: {
                  value: /^[\d\s-()]+$/,
                  message: "Invalid phone number",
                },
              })}
              className="w-full border border-gray-300 p-3 rounded-lg"
            />
          </div>
          {errors.phoneNumber && <p className="text-red-500 text-[12px]">{errors.phoneNumber.message}</p>}
        </div>

        {/* Date of Birth */}
        <div>
          <label className="block text-[16px] text-gray-500 font-medium">Date of Birth</label>
          <input
            type="text"
            {...register("dateOfBirth", {
              required: "Date of birth is required",
              pattern: {
                value: /^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/\d{4}$/,
                message: "Please enter date in MM/DD/YYYY format",
              },
            })}
            className="w-full border border-gray-300 p-3 rounded-lg"
          />
          {errors.dateOfBirth && <p className="text-red-500 text-[12px]">{errors.dateOfBirth.message}</p>}
        </div>

        {/* Address */}
        <div className="space-y-4">
          <div>
            <label className="block text-[16px] text-gray-500 font-medium">Address 1</label>
            <input
              {...register("address1", { required: "Address is required" })}
              className="w-full border border-gray-300 p-3 rounded-lg"
            />
            {errors.address1 && <p className="text-red-500 text-[12px]">{errors.address1.message}</p>}
          </div>

          <div>
            <label className="block text-[16px] text-gray-500 font-medium">Address 2</label>
            <input {...register("address2")} className="w-full border border-gray-300 p-3 rounded-lg" />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-[16px] text-gray-500 font-medium">City</label>
              <input
                {...register("city", { required: "City is required" })}
                className="w-full border border-gray-300 p-3 rounded-lg"
              />
              {errors.city && <p className="text-red-500 text-[12px]">{errors.city.message}</p>}
            </div>

            <div>
              <label className="block text-[16px] text-gray-500 font-medium">State</label>
              <input
                {...register("state", { required: "State is required" })}
                className="w-full border border-gray-300 p-3 rounded-lg"
              />
              {errors.state && <p className="text-red-500 text-[12px]">{errors.state.message}</p>}
            </div>

            <div>
              <label className="block text-[16px] text-gray-500 font-medium">Postal</label>
              <input
                {...register("postal", { required: "Postal code is required" })}
                className="w-full border border-gray-300 p-3 rounded-lg"
              />
              {errors.postal && <p className="text-red-500 text-[12px]">{errors.postal.message}</p>}
            </div>
          </div>
        </div>

        {/* Additional Notes */}
        <div>
          <label className="block text-[16px] text-gray-500 font-medium">Add Alert Note</label>
          <textarea
            {...register("additionalNotes")}
            className="w-full border border-gray-300 p-3 rounded-lg min-h-[100px]"
          />
        </div>

        {/* Membership Type */}
        <div>
          <label className="block text-[16px] text-gray-500 font-medium">Membership Type</label>
          <select
            {...register("membershipType", { required: "Membership type is required" })}
            className="w-full border border-gray-300 p-3 rounded-lg"
          >
            <option value="Gold">Gold</option>
            <option value="Silver">Silver</option>
            <option value="Bronze">Bronze</option>
          </select>
          {errors.membershipType && <p className="text-red-500 text-[12px]">{errors.membershipType.message}</p>}
        </div>

        {/* Status */}
        <div>
          <label className="block text-[16px] text-gray-500 font-medium">Status</label>
          <select
            {...register("status", { required: "Status is required" })}
            className="w-full border border-gray-300 p-3 rounded-lg"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Pending">Pending</option>
          </select>
          {errors.status && <p className="text-red-500 text-[12px]">{errors.status.message}</p>}
        </div>

        {/* Notification Preferences */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <input type="checkbox" {...register("emailAlerts")} className="w-4 h-4 text-blue-600" />
            <label className="text-gray-700">Receive Email Alerts</label>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" {...register("textMessages")} className="w-4 h-4 text-blue-600" />
            <label className="text-gray-700">Receive Text Messages</label>
          </div>
        </div>

        {/* Submit Button */}
        <button type="submit" className="w-full bg-[#2392C0] text-white rounded-lg hover:bg-[#28A8DD] p-3">
          Update Member
        </button>
      </form>
    </div>
  )
}

export default EditMemberForm