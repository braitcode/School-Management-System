import { FC } from "react";
import EmployeeDashboard from "./EmployeeList";
import EmptyEmployee from "./EmptyEmployee";

const EmployeeManagement: FC = () => {
  return (
    <div className="flex flex-col gap-8 hide-scrollbar ">
      <h1 className="font-bold text-4xl">Staff</h1>
      <div className="space-y-8  rounded-xl bg-white">
        <EmptyEmployee />
        <EmployeeDashboard />
      </div>
    </div>
  );
};

export default EmployeeManagement;
