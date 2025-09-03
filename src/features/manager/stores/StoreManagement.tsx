import { FC } from "react";
import EmptyStore from "./EmptyStore";
import Store from "./Store";

const StoreManagement: FC = () => {
  return (
    <div className="flex flex-col gap-8 hide-scrollbar ">
      <h1 className="font-bold text-4xl">Items</h1>
      <div className="space-y-8  rounded-xl bg-white">
      <EmptyStore />
      <Store />
      </div>
    </div>
  );
};

export default StoreManagement;
