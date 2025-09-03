import type React from "react"

import { useState } from "react"
import { useForm, FormProvider } from "react-hook-form"
import TabNavigation from "./admin-settings/TabNavigate"
import DesignTab from "./admin-settings/Design"
import Membership from "./admin-settings/Membership"
// import MembershipTab from "./tabs/membership-tab"
// import LocationTab from "./tabs/location-tab"
// import SpacesTab from "./tabs/spaces-tab"



export default function SettingsForm() {
  const [activeTab, setActiveTab] = useState("design")
  const [logoPreview, setLogoPreview] = useState<string>("")
  const [selectedColor, setSelectedColor] = useState("#DE7070")

  const methods = useForm<SettingsFormData>({
    defaultValues: {
      country: "United States",
      language: "English",
      backgroundColor: "#DE7070",
      membershipType: "free",
      billingCycle: "monthly",
      paymentMethod: "credit-card",
      timezone: "UTC-5",
      spaces: [
        { id: 1, name: "Main Office", capacity: 50 },
        { id: 2, name: "Conference Room A", capacity: 20 },
      ],
    },
  })

  const onSubmit = (data: SettingsFormData) => {
    console.log(data)
  }

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 1024 * 1024) {
        // 1MB
        alert("File size must be less than 1MB")
        return
      }

      const reader = new FileReader()
      reader.onloadend = () => {
        setLogoPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveLogo = () => {
    setLogoPreview("")
    methods.setValue("logo", undefined as any)
  }

  const handleColorChange = (color: string) => {
    setSelectedColor(color)
    methods.setValue("backgroundColor", color)
  }

  return (
    <div className="flex flex-col gap-8 hide-scrollbar ">
    <h1 className="font-bold text-4xl">Settings</h1>
    <div className=" rounded-xl bg-white shadow">

      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)} className="p-6">
          {activeTab === "design" && (
            <DesignTab
              logoPreview={logoPreview}
              selectedColor={selectedColor}
              onLogoChange={handleLogoChange}
              onRemoveLogo={handleRemoveLogo}
              onColorChange={handleColorChange}
            />
          )}

          {activeTab === "membership" && <Membership />}

          {/* {activeTab === "location" && <LocationTab />}

          {activeTab === "spaces" && <SpacesTab />} */}

          {/* <div className="flex justify-end mt-8">
          <button type="submit" className="px-10 py-4 flex justify-center lg:min-w-[200px] bg-[#2392C0]  text-white rounded-lg hover:bg-[#28A8DD] font-bold">
          Save Changes
            </button>
          </div> */}
        </form>
      </FormProvider>
    </div>
    </div>
  )
}

