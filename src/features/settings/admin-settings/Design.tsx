import type React from "react"

import { useFormContext } from "react-hook-form"
import { ImageIcon } from "lucide-react"
import ColorPicker from "./ColorPicker"
import { countries } from "../../../db/settings"
import { languages } from "../../../db/settings"

interface DesignTabProps {
  logoPreview: string
  selectedColor: string
  onLogoChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onRemoveLogo: () => void
  onColorChange: (color: string) => void
}

export default function DesignTab({
  logoPreview,
  selectedColor,
  onLogoChange,
  onRemoveLogo,
  onColorChange,
}: DesignTabProps) {
  const { register } = useFormContext<SettingsFormData>()

  return (
    <div className="space-y-6">
      {/* Logo Upload Section */}
      <div className="flex items-center gap-[24px] flex-col md:flex-row">
        <div className="w-[300px] h-[150px] bg-gray-50 border rounded-lg flex items-center justify-center">
          {logoPreview ? (
            <img
              src={logoPreview || "/placeholder.svg"}
              alt="Company logo"
              className="max-w-full max-h-full object-contain"
            />
          ) : (
            <ImageIcon className="w-8 h-8 text-gray-400" />
          )}
        </div>
        <div className="space-y-2">
          <div className="flex gap-2">
            <label className="px-4 py-2 bg-white border rounded-lg cursor-pointer hover:bg-gray-50">
            { logoPreview ? "Change Logo" :"Upload Logo"}
              <input
                type="file"
                {...register("logo")}
                onChange={onLogoChange}
                className="hidden"
                accept=".jpg,.jpeg,.png,.gif"
              />
            </label>
            {logoPreview && (
              <button
                type="button"
                onClick={onRemoveLogo}
                className="px-4 py-2 text-gray-600 border rounded-lg hover:bg-gray-50"
              >
                Remove
              </button>
            )}
          </div>
          <p className="text-[14px] text-gray-500 max-w-[400px]">
            Upload a logo, allowed extension are .jpeg, .png and .gif that is no larger than 500 x 500px & no larger
            than 1024kb
          </p>
        </div>
      </div>

      {/* Form Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block mb-2  font-medium">Company Name</label>
          <input
            type="text"
            {...register("companyName")}
            className="w-full px-4 py-3 text-[14px] border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your company name"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Background Color</label>
          <ColorPicker color={selectedColor} onChange={onColorChange} />
        </div>

        <div>
          <label className="block mb-2 font-medium">Country</label>
          <select
            {...register("country")}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            {countries.map((country) => (
              <option key={country.code} value={country.name}>
                {country.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-2 font-medium">Language</label>
          <select
            {...register("language")}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            {languages.map((language) => (
              <option key={language.code} value={language.name}>
                {language.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}

