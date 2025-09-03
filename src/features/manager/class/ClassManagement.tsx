import { FC } from "react";
import Class from "./Class";
import EmptyClass from "./EmptyClass";

const ClassManagement: FC = () => {
  return (
    <div className="flex flex-col gap-8 hide-scrollbar ">
      <h1 className="font-bold text-4xl">Classes</h1>
      <div className="space-y-8  rounded-xl bg-white">
      <EmptyClass />
      <Class />
      </div>
    </div>
  );
};

export default ClassManagement;
