type TabNavigationProps = {
  activeTab: string
  onTabChange: (tab: string) => void
}

export default function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  const tabs = [
    { id: "design", label: "Design" },
    { id: "membership", label: "Membership" },
    { id: "location", label: "Location" },
    { id: "spaces", label: "Spaces" },
  ]

  return (
    <div className="border-b">
      <nav className="flex">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`px-4 md:px-6 py-6 text-[14px] md:text-[16px] font-medium border-b-2 -mb-px ${
              activeTab === tab.id
                ? "border-[#2392C0] border-b-[3px]  text-black"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  )
}

