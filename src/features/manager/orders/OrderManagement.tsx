import { FC } from "react";
import Order from "./Order";
import EmptyOrder from "./EmptyOrder";

const OrderManagement: FC = () => {
  return (
    <div className="flex flex-col gap-8 hide-scrollbar ">
      <h1 className="font-bold text-4xl">Orders</h1>
      <div className="space-y-8  rounded-xl bg-white">
      <EmptyOrder />
      <Order />
      </div>
    </div>
  );
};

export default OrderManagement;
