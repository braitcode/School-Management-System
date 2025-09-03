"use client"

import { useState } from "react"
import { useForm, useFieldArray } from "react-hook-form"
import {  Edit, PlusCircle } from 'lucide-react'

type FamilyMember = {
  name: string
  relationship: string
  dateOfBirth: string
  email: string
  gender: string
  mobilePhone: string
}

type FamilyFormData = {
  members: FamilyMember[]
}

export default function FamilyMember() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FamilyFormData>({
    defaultValues: {
      members: [
        {
          name: "",
          relationship: "",
          dateOfBirth: "",
          email: "",
          gender: "",
          mobilePhone: "",
        },
      ],
    },
  })

  const { fields, append } = useFieldArray({
    control,
    name: "members",
  })

  const [expandedMembers, setExpandedMembers] = useState<number[]>([0])

  const toggleMember = (index: number) => {
    setExpandedMembers((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    )
  }

  const onSubmit = (data: FamilyFormData) => {
    console.log(data)
    alert("Family members saved successfully!")
  }

  return (
    <div className="mx-auto p-4 space-y-4">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {fields.map((field, index) => (
          <div
            key={field.id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
          >
            {/* Member Header */}
            <div
              className="p-4 flex items-center justify-between cursor-pointer bg-gray-50"
              onClick={() => toggleMember(index)}
            >
              <h2 className="text-[18px] text-gray-600">
                {index === 0 ? "1st" : index === 1 ? "2nd" : `${index + 1}th`} Member
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="p-1.5 hover:bg-gray-100 rounded-md"
                  onClick={(e) => {
                    e.stopPropagation()
                    // Handle edit functionality
                  }}
                >
                  <Edit className="w-6 h-6 text-gray-500" />
                </button>
              </div>
            </div>

            {/* Member Form Fields */}
            {expandedMembers.includes(index) && (
              <div className="p-4 space-y-4 md:space-y-0 md:grid md:grid-cols-2 gap-5 md:gap-x-[32px]">
                {/* Name */}
                <div className="space-y-1">
                  <label className="text-[16px] text-gray-600">
                    Name<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    {...register(`members.${index}.name`, {
                      required: "Name is required",
                    })}
                    className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-[14px] py-4"
                    placeholder="Name"
                  />
                  {errors.members?.[index]?.name && (
                    <p className="text-red-500 text-[12px]">
                      {errors.members[index]?.name?.message}
                    </p>
                  )}
                </div>

                {/* Relationship */}
                <div className="space-y-1">
                  <label className="text-[16px] text-gray-600">
                    Relationship<span className="text-red-500">*</span>
                  </label>
                  <select
                    {...register(`members.${index}.relationship`, {
                      required: "Relationship is required",
                    })}
                    className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Sibling of the new client</option>
                    <option value="parent">Parent</option>
                    <option value="sibling">Sibling</option>
                    <option value="spouse">Spouse</option>
                    <option value="child">Child</option>
                  </select>
                  {errors.members?.[index]?.relationship && (
                    <p className="text-red-500 text-[12px]">
                      {errors.members[index]?.relationship?.message}
                    </p>
                  )}
                </div>

                {/* Date of Birth */}
                <div className="space-y-1">
                  <label className="text-[16px] text-gray-600">
                    Date Of Birth<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    {...register(`members.${index}.dateOfBirth`, {
                      required: "Date of birth is required",
                      pattern: {
                        value: /^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/\d{4}$/,
                        message: "Please enter date in MM/DD/YYYY format",
                      },
                    })}
                    placeholder="MM/DD/YYYY"
                    className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-[14px] py-4"
                  />
                  {errors.members?.[index]?.dateOfBirth && (
                    <p className="text-red-500 text-[12px]">
                      {errors.members[index]?.dateOfBirth?.message}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div className="space-y-1">
                  <label className="text-[16px] text-gray-600">
                    Email Address<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    {...register(`members.${index}.email`, {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address",
                      },
                    })}
                    placeholder="email@example.com"
                    className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-[14px] py-4"
                  />
                  {errors.members?.[index]?.email && (
                    <p className="text-red-500 text-[12px]">
                      {errors.members[index]?.email?.message}
                    </p>
                  )}
                </div>

                {/* Gender */}
                <div className="space-y-1">
                  <label className="text-[16px] text-gray-600">
                    Gender<span className="text-red-500">*</span>
                  </label>
                  <select
                    {...register(`members.${index}.gender`, {
                      required: "Gender is required",
                    })}
                    className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select your gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                    <option value="prefer-not-to-say">Prefer not to say</option>
                  </select>
                  {errors.members?.[index]?.gender && (
                    <p className="text-red-500 text-[12px]">
                      {errors.members[index]?.gender?.message}
                    </p>
                  )}
                </div>

                {/* Mobile Phone */}
                <div className="space-y-1">
                  <label className="text-[16px] text-gray-600">Mobile Phone</label>
                  <input
                    type="tel"
                    {...register(`members.${index}.mobilePhone`, {
                      pattern: {
                        value: /^[0-9-+()]*$/,
                        message: "Invalid phone number",
                      },
                    })}
                    placeholder="Enter your number"
                    className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-[14px] py-4"
                  />
                  {errors.members?.[index]?.mobilePhone && (
                    <p className="text-red-500 text-[12px]">
                      {errors.members[index]?.mobilePhone?.message}
                    </p>
                  )}

                </div>
                {/* Save Button */}
                <div className="col-span-2">
                  <button
                    type="submit"
                    className="w-full bg-primaryBlue text-white p-2 rounded-md hover:bg-[#1a91da] transition-colors"
                  >
                    Save
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Add Family Member Button */}
        <button
          type="button"
          onClick={() =>
            append({
              name: "",
              relationship: "",
              dateOfBirth: "",
              email: "",
              gender: "",
              mobilePhone: "",
            })
          }
          className="w-full bg-primaryBlue text-white p-3 rounded-md hover:bg-[#1a91da] transition-colors flex items-center justify-center gap-2"
        >
          <PlusCircle className="w-5 h-5" />
          Add Family Member
        </button>
      </form>
    </div>
  )
}