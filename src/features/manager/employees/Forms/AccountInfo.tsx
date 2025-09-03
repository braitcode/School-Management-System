"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { useFormContext } from "react-hook-form"
import { ImagePlus, Search, ChevronDown, X } from "lucide-react"

// Define country data structure
type Country = {
  name: string
  dialCode: string
  code: string
  emoji: string
}

// Sample country data with emojis
const countries: Country[] = [
  { name: "United States", dialCode: "+1", code: "US", emoji: "🇺🇸" },
  { name: "United Kingdom", dialCode: "+44", code: "GB", emoji: "🇬🇧" },
  { name: "Canada", dialCode: "+1", code: "CA", emoji: "🇨🇦" },
  { name: "Australia", dialCode: "+61", code: "AU", emoji: "🇦🇺" },
  { name: "Germany", dialCode: "+49", code: "DE", emoji: "🇩🇪" },
  { name: "France", dialCode: "+33", code: "FR", emoji: "🇫🇷" },
  { name: "Japan", dialCode: "+81", code: "JP", emoji: "🇯🇵" },
  { name: "China", dialCode: "+86", code: "CN", emoji: "🇨🇳" },
  { name: "India", dialCode: "+91", code: "IN", emoji: "🇮🇳" },
  { name: "Brazil", dialCode: "+55", code: "BR", emoji: "🇧🇷" },
  { name: "Mexico", dialCode: "+52", code: "MX", emoji: "🇲🇽" },
  { name: "Spain", dialCode: "+34", code: "ES", emoji: "🇪🇸" },
  { name: "Italy", dialCode: "+39", code: "IT", emoji: "🇮🇹" },
  { name: "Russia", dialCode: "+7", code: "RU", emoji: "🇷🇺" },
  { name: "South Korea", dialCode: "+82", code: "KR", emoji: "🇰🇷" },
]

type AccountInfoFormProps = {
  profilePhotoPreview: string
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export default function AccountInfoForm({ profilePhotoPreview, onFileChange }: AccountInfoFormProps) {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<FormInputs>()

  // Country selector state
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCountry, setSelectedCountry] = useState<Country>(countries[0])
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  // Filter countries based on search term
  const filteredCountries = countries.filter((country) => country.name.toLowerCase().includes(searchTerm.toLowerCase()))

  // Handle country selection
  const handleSelectCountry = (country: Country) => {
    setSelectedCountry(country)
    setValue("countryCode", country.dialCode)
    setIsOpen(false)
  }

  // Clear search term
  const clearSearch = () => {
    setSearchTerm("")
  }

  return (
    <div className="space-y-6">
      <div>
        <label className="block mb-4">Upload Profile Photo</label>
        <label className="flex items-center justify-center w-[100px] h-[100px] border-2 border-dashed border-gray-300 rounded-xl bg-[#F7F8FA] overflow-hidden cursor-pointer">
          {profilePhotoPreview ? (
            <img
              src={profilePhotoPreview || "/placeholder.svg"}
              alt="Profile preview"
              width={200}
              height={200}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center gap-2 text-gray-400">
              <ImagePlus size={32} />
              {/* <span className="text-[12px]">Upload</span> */}
            </div>
          )}
          <input
            type="file"
            {...register("profilePhoto")}
            onChange={onFileChange}
            className="hidden"
            accept="image/*"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[32px] gap-y-6">
        <div>
          <label className="block mb-2">Email Address*</label>
          <input
            type="email"
            {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
            className="w-full px-4 py-4 border-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 text-[14px] border-gray-500 "
            placeholder="aidenm1245@gmail.com"
          />
          {errors.email && <span className="text-red-500 text-[14px]">Email is required</span>}
        </div>

        <div>
          <label className="block mb-2">Phone Number</label>
          <div className="flex gap-2">
            {/* Hidden input for the country code value */}
            <input type="hidden" {...register("countryCode")} value={selectedCountry.dialCode} />

            {/* Custom country selector dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                className="flex items-center gap-2 px-3 py-2 border-2 rounded-lg focus:outline-none focus:ring-1 border-gray-500 focus:ring-blue-500 min-w-[100px]"
                onClick={() => setIsOpen(!isOpen)}
              >
                <span className="text-lg">{selectedCountry.emoji}</span>
                <span>{selectedCountry.dialCode}</span>
                <ChevronDown size={16} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>

              {isOpen && (
                <div className="absolute z-10 mt-1 w-64 bg-white rounded-md shadow-lg border border-gray-200 max-h-60 overflow-y-auto">
                  <div className="p-2 border-b sticky top-0 bg-white">
                    <div className="relative">
                      <Search size={16} className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search countries"
                        className="w-full pl-8 pr-8 py-2 border rounded-md text-[12px] focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                      {searchTerm && (
                        <button
                          type="button"
                          onClick={clearSearch}
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="py-1">
                    {filteredCountries.length > 0 ? (
                      filteredCountries.map((country) => (
                        <button
                          key={country.code}
                          type="button"
                          className="flex items-center gap-3 w-full px-4 py-2 text-[12px] hover:bg-gray-100 text-left"
                          onClick={() => handleSelectCountry(country)}
                        >
                          <span className="text-lg">{country.emoji}</span>
                          <span>{country.name}</span>
                          <span className="text-gray-500 ml-auto">{country.dialCode}</span>
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-2 text-[12px] text-gray-500">No countries found</div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <input
              type="tel"
              {...register("phoneNumber", { pattern: /^[0-9-\s()]+$/ })}
              className="flex-1 px-4 py-2 border-2 border-gray-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 text-[14px]"
              placeholder="(907) 488-6419"
            />
          </div>
          {errors.phoneNumber && <span className="text-red-500 text-[14px]">Invalid phone number format</span>}
        </div>

        <div>
          <label className="block mb-2">Password*</label>
          <input
            type="password"
            {...register("password", { required: true, minLength: 6 })}
            className="w-full px-4 py-4 border-2 border-gray-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 text-[14px]"
            placeholder="Enter Password"
          />
          {errors.password && <span className="text-red-500 text-[14px]">Password must be at least 6 characters</span>}
        </div>

        <div>
          <label className="block mb-2">Confirm Password*</label>
          <input
            type="password"
            {...register("confirmPassword", {
              required: true,
              validate: (value) => value === watch("password"),
            })}
            className="w-full px-4 py-4 border-2 border-gray-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 text-[14px]"
            placeholder="Confirm Password"
          />
          {errors.confirmPassword && <span className="text-red-500 text-[14px]">Passwords must match</span>}
        </div>
      </div>
      <div className="border-b-2 pt-4"></div>
    </div>
  )
}

