import { useState } from "react"
import { useForm, FormProvider } from "react-hook-form"
import AccountInfoForm from "./Forms/AccountInfo"
import ContactInfoForm from "./Forms/ContactInfo"
import FurtherInfoForm from "./Forms/FurtherInfo"


type TabType = "account" | "contact" | "further"


export default function EmployeeProfileForm() {
  const [activeTab, setActiveTab] = useState<TabType>("account")
  const [profilePhotoPreview, setProfilePhotoPreview] = useState<string>("")

  const methods = useForm<FormInputs>({
    defaultValues: {
      countryCode: "+1",
      classContent: 0,
      classDifficulty: 0,
      instructorRating: 0,
    },
  })

  const onSubmit = (data: FormInputs) => {
    console.log(data)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setProfilePhotoPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const tabs = [
    { id: "account", label: "Account Information" },
    { id: "contact", label: "Contact Information" },
    { id: "further", label: "Further Information" },
  ]

  return (
    <div className=" mx-auto bg-white rounded-lg shadow p-6">

      <div className="border-b mb-6">
        <nav className="flex gap-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`pb-4 px-2 ${
                activeTab === tab.id ? "border-b-[3px] border-[#2392C0] " : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-6">
          {activeTab === "account" && (
            <AccountInfoForm profilePhotoPreview={profilePhotoPreview} onFileChange={handleFileChange} />
          )}

          {activeTab === "contact" && <ContactInfoForm />}

          {activeTab === "further" && <FurtherInfoForm />}

          <div className="flex items-center justify-center gap-[32px] pt-4">
            <button type="button" className="px-10 py-4 flex justify-center lg:min-w-[200px]  border rounded-lg hover:bg-gray-600 bg-gray-500 text-white font-bold">
              Cancel
            </button>
            <button type="submit" className="px-10 py-4 flex justify-center lg:min-w-[200px] bg-[#2392C0]  text-white rounded-lg hover:bg-[#28A8DD] font-bold">
              Save
            </button>
          </div>
        </form>
      </FormProvider>
    </div>
  )
}

