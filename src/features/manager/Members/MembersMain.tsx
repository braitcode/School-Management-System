import { FC, useState } from "react";
import AccountInfo from "./tabs/AccountInfo";
import FamilyMember from "./tabs/FamilyMember";
import ContactInfo from "./tabs/ContactInfo";

const MembersMain: FC = () => {
  const [activeTab, setActiveTab] = useState("Account Information");
  const [hasMembers, setHasMembers] = useState(false); // Tracks if members exist

  const tabs = ["Account Information", "Contact Information", "Family Members"];

  return (
    <div className="flex flex-col gap-8">
      <div className="container">
        {/* Show 'No Members Added' Message When There Are No Members */}
        {!hasMembers ? (
          <div className="flex flex-col items-center justify-center min-h-[300px] bg-gray-100 rounded-lg p-8">
            <p className="font-bold text-3xl">You have not added any members yet.</p>
            <p className="text-gray-600 w-[280px] text-center">
              Expand your circle by adding members to your network today.
            </p>
            <button
              onClick={() => {
                setHasMembers(true);
                setActiveTab("Contact Information"); // Open Contact Info first
              }}
              className="mt-4 px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition"
            >
              Add Members
            </button>
          </div>
        ) : (
          <>
            {/* Tabs Section */}
            <div className="flex  max-gap-10 md:gap-20 border-b">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative px-4 py-2 font-medium text-gray-600 transition 
                    ${activeTab === tab ? "text-primaryBlue" : "hover:text-blue-500"}`}
                >
                  {tab}
                  <span
                    className={`absolute bottom-0 left-0 h-1 w-full bg-primaryBlue transition-all duration-300 
                      ${activeTab === tab ? "scale-x-100" : "scale-x-0"} origin-left`}
                  ></span>
                </button>
              ))}
            </div>

            {/* Content Section */}
            <div className="mt-8">
              {activeTab === "Account Information" && <AccountInfo />}
              {activeTab === "Contact Information" && <ContactInfo />}
              {activeTab === "Family Members" && <FamilyMember />}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MembersMain;