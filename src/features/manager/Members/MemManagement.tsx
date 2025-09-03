import { FC } from "react";
import Member from "./Member";
import EmptyMem from "./EmptyMem";

const MemberManagement: FC = () => {
  return (
    <div className="flex flex-col gap-8 hide-scrollbar ">
      <h1 className="font-bold text-4xl">Students</h1>
      <div className="space-y-8  rounded-xl bg-white">
      <EmptyMem />
      <Member />
      </div>
    </div>
  );
};

export default MemberManagement;
