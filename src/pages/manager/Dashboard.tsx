import { FC } from "react";
// import StatsDashboard from "../../features/manager/members/MembersMain";
// import { RxArrowLeft } from "react-icons/rx";
// import { priorityData, recentData } from "../../db";
// import ManagerTrendGraph from "../../features/manager/Members/ManagerTrendGraph";
// import PriorityTable from "../../features/manager/Members/PriorityTable";
// import RecentTable from "../../features/manager/Members/RecentTable";
import MembersMain from "../../features/manager/members/MembersMain";



/**
 * ManagerDashboard Component
 *
 * This functional component renders the Manager's Dashboard page, which includes statistics, a line chart, and a table.
 * It is designed to provide a high-level overview of the manager's key metrics and data visualization.
 *
 * @component
 * @returns {JSX.Element} A JSX element representing the Manager's Dashboard page.
 *
 * @example
 * <ManagerDashboard />
 *
 * @dependencies
 * - StatsDashboard: A component that displays various statistics related to the manager's dashboard.
 * - ApexLineChart: A component that renders a line chart for visual data representation.
 * - DashboardTable: A component that displays tabular data relevant to the manager's dashboard.
 */


const ManagerDashboard: FC = () => {

  return (
    <div className="hide-scrollbar lg:bg-slate-50 lg:space-y-8 lg:p-8">
      <h1 className="font-bold text-4xl"> Member Profile </h1>
      <div className="">
      <MembersMain />
      </div>
    </div>
  );
};

export default ManagerDashboard;
