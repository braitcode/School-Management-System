import {
  HiOutlineClipboardDocumentCheck,
  HiOutlineUsers,
  HiOutlineDocumentText,
  HiOutlineCog,
} from "react-icons/hi2";
import { MdOutlineDashboard } from "react-icons/md";
import { RiShieldUserLine } from "react-icons/ri";
import {
  PiBuildings,
} from "react-icons/pi";
import { FaPeopleGroup } from "react-icons/fa6";
import { IoStatsChart } from "react-icons/io5";
import martialArts from "../assets/images/martial.png"
import pilates from "../assets/images/pilates.png"

export const superUserNavdata = [
  { path: "/dashboard", label: "Dashboard", icon: MdOutlineDashboard },
  { path: "/contact", label: "Contact", icon: RiShieldUserLine },
  { path: "/organizations", label: "Organizations", icon: PiBuildings },
  {
    path: "/reports",
    label: "Reports",
    icon: HiOutlineDocumentText,
  },
  {
    path: "/analytics",
    label: "Analytics",
    icon: IoStatsChart,
  },
  {
    path: "/audit",
    label: "Audit Trail",
    icon: HiOutlineClipboardDocumentCheck,
  },
];
import { SiGoogleclassroom } from "react-icons/si";
import { BsCartCheck } from "react-icons/bs";
import { FaRegWindowRestore } from "react-icons/fa6";
export const adminNavData = [
  { path: "/admin/members", label: "Students", icon: FaPeopleGroup },
  { path: "/admin/classes", label: "Classes", icon: SiGoogleclassroom },
  { path: "/admin/orders", label: "Orders", icon: BsCartCheck },
  { path: "/admin/stores", label: "Items", icon: FaRegWindowRestore },
  { path: "/admin/settings", label: "Settings",icon:  HiOutlineCog,},
  { path: "/admin/employees", label: "Staff", icon: HiOutlineUsers },
];





export const general = [
  {
    path: "/settings",
    label: "Settings",
    icon: HiOutlineCog,
  },
];

// statData
import { FaChartLine, FaUsers } from "react-icons/fa";
import { IoTimerOutline } from "react-icons/io5";
import { LuBox } from "react-icons/lu";

export const statsData: StatData[] = [
  {
    icon: <FaChartLine />,
    title: "Total Active Cases",
    caseValue: 89000,
    color: "green",
    isGain: false,
    text: "Down this year",
    percent: 4.3,
  },
  {
    icon: <FaUsers />,
    title: "Unasigned Cases",
    caseValue: 45,
    color: "blue",
    isGain: true,
    text: "Up this month",
    percent: 8.5,
  },
  {
    icon: <IoTimerOutline />,
    title: "Alert Awaiting Review",
    caseValue: 500,
    color: "red",
    isGain: true,
    text: "Up from yesterday",
    percent: 1.8,
  },
  {
    icon: <LuBox />,
    title: "Cases Closed This Month",
    caseValue: 33,
    color: "yellow",
    isGain: true,
    text: "Up from past month",
    percent: 1.3,
  },
];

export const statsData2: StatData[] = [
  {
    icon: <FaChartLine />,
    title: "Total Users Created",
    caseValue: 89000,
    color: "green",
    isGain: false,
    text: "Down this year",
    percent: 4.3,
  },
  {
    icon: <FaUsers />,
    title: "New Users",
    caseValue: 45,
    color: "blue",
    isGain: true,
    text: "Up this month",
    percent: 8.5,
  },
  {
    icon: <IoTimerOutline />,
    title: "Active Sessions",
    caseValue: 500,
    color: "red",
    isGain: true,
    text: "Up from yesterday",
    percent: 1.8,
  },
  {
    icon: <LuBox />,
    title: "Total Integrations",
    caseValue: 33,
    color: "yellow",
    isGain: true,
    text: "Up from past month",
    percent: 1.3,
  },
];

//

export const priorityData: priorityDataProps[] = [
  {
    id: 1,
    alertType: "Login",
    timeStamp: "2024-11-07T09:23:00Z",
    status: "Active",
  },
  {
    id: 2,
    alertType: "Logout",
    timeStamp: "2024-11-07T10:15:00Z",
    status: "Unassigned",
  },
  {
    id: 3,
    alertType: "Edit",
    timeStamp: "2024-11-07T11:30:00Z",
    status: "Deactivated",
  },
  {
    id: 4,
    alertType: "Update",
    timeStamp: "2024-11-07T12:45:00Z",
    status: "Active",
  },
  {
    id: 5,
    alertType: "Create",
    timeStamp: "2024-11-07T13:50:00Z",
    status: "Unassigned",
  },
  {
    id: 6,
    alertType: "Delete",
    timeStamp: "2024-11-07T15:05:00Z",
    status: "Deactivated",
  },
];

export const recentData: RecentProp[] = [
  {
    id: 1,
    cases: "Case Created",
    user: {
      image: "https://example.com/user1.jpg",
      name: "Alice Johnson",
    },
    date: "2024-11-07T09:23:00Z",
  },
  {
    id: 2,
    cases: "Case Closed",
    user: {
      image: "https://example.com/user2.jpg",
      name: "Bob Smith",
    },
    date: "2024-11-07T11:15:00Z",
  },
  {
    id: 3,
    cases: "Alert Review",
    user: {
      image: "https://example.com/user3.jpg",
      name: "Carol Lee",
    },
    date: "2024-11-07T14:30:00Z",
  },
  {
    id: 4,
    cases: "Case Created",
    user: {
      image: "https://example.com/user4.jpg",
      name: "David Kim",
    },
    date: "2024-11-08T08:00:00Z",
  },
  {
    id: 5,
    cases: "Case Closed",
    user: {
      image: "https://example.com/user5.jpg",
      name: "Eva Green",
    },
    date: "2024-11-08T10:45:00Z",
  },
  {
    id: 6,
    cases: "Alert Review",
    user: {
      image: "https://example.com/user6.jpg",
      name: "Frank White",
    },
    date: "2024-11-08T13:10:00Z",
  },
];

export const alertsData: Alert[] = [
  {
    id: "00213",
    type: "Virtual",
    location: "-",
    // status: "Open",
    trainer: "Trent Boult",
    cost: "$51.24",
    img: martialArts,
    title: "Martial Arts",
    timestamp: "2020-01-28T10:00:00Z",
    actions: "View",
  },
  {
    id: "00212",
    type: "Real",
    location: "2250 NE Butler Market Rd",
    // status: "Closed",
    trainer: "Devon Convay",
    cost: "$24.05",
    img: pilates,
    title: "Pilates",
    timestamp: "2020-01-28T11:15:00Z",
    actions: "View",
  },
  {
    id: "00211",
    type: "Real",
    location: "1007 E Bayview Blvd",
    // status: "Open",
    trainer: "Marcus Stoniest",
    cost: "$26.12",
    img: martialArts,
    title: "Martial Arts",
    timestamp: "2020-01-28T12:30:00Z",
    actions: "View",
  },
  {
    id: "00210",
    type: "Real",
    location: "2338 Hickory",
    // status: "Open",
    trainer: "Temba Bavuma",
    cost: "$51.24",
    img: pilates,
    title: "Pilates",
    timestamp: "2020-01-28T13:45:00Z",
    actions: "View",
  },
  {
    id: "00209",
    type: "Virtual",
    location: "-",
    // status: "Open",
    trainer: "Alzari Joseph",
    cost: "$24.05",
    img: martialArts,
    title: "Martial Arts",
    timestamp: "2020-01-28T15:00:00Z",
    actions: "View",
  },
  {
    id: "00208",
    type: "Real",
    location: "44 Admiral Caliaghan Ln",
    // status: "Open",
    trainer: "Devan Convay",
    cost: "$26.12",
    img: pilates,
    title: "Pilates",
    timestamp: "2020-01-28T16:15:00Z",
    actions: "View",
  },
  {
    id: "00207",
    type: "Virtual",
    location: "-",
    // status: "Closed",
    trainer: "Trent Boult",
    cost: "$51.24",
    img: martialArts,
    title: "Martial Arts",
    timestamp: "2020-01-28T17:30:00Z",
    actions: "View",
  },
  {
    id: "00206",
    type: "Real",
    location: "2510 NE Vivion Rd",
    // status: "Open",
    trainer: "Alzari Joseph",
    cost: "$24.05",
    img: pilates,
    title: "Pilates",
    timestamp: "2020-01-28T18:45:00Z",
    actions: "View",
  },
  {
    id: "00205",
    type: "Virtual",
    location: "-",
    // status: "Open",
    trainer: "Temba Bavuma",
    cost: "$26.12",
    img: martialArts,
    title: "Martial Arts",
    timestamp: "2020-01-28T20:00:00Z",
    actions: "View",
  },
  {
    id: "00206",
    type: "Real",
    location: "44 Admiral Caliaghan Ln",
    // status: "Open",
    trainer: "Marcus Stoniest",
    cost: "$24.05",
    img: pilates,
    title: "Pilates",
    timestamp: "2020-01-28T21:15:00Z",
    actions: "View",
  },
];

export const rulesData: RuleTableRowProps[] = [
  {
    ruleId: "R001",
    ruleName: "Login Check",
    status: "Active",
    lastModified: "2024-12-07T11:30:00Z",
    index: 0,
  },
  {
    ruleId: "R002",
    ruleName: "Payment Cap",
    status: "Inactive",
    assignedTo: {
      image: "/images/user2.jpg",
      name: "Catherine Lee",
    },
    lastModified: "2024-12-15T08:20:00Z",
    index: 1,
  },
  {
    ruleId: "R003",
    ruleName: "IP Block",
    status: "Active",
    assignedTo: {
      image: "/images/user3.jpg",
      name: "Catherine Lee",
    },
    lastModified: "2024-12-08T14:00:00Z",
    index: 2,
  },
  {
    ruleId: "R004",
    ruleName: "Email Verification",
    status: "Inactive",
    assignedTo: {
      image: "/images/user4.jpg",
      name: "David Brown",
    },
    lastModified: "2024-12-07T09:45:00Z",
    index: 3,
  },
  {
    ruleId: "R005",
    ruleName: "Password Strength",
    status: "Active",
    assignedTo: {
      image: "/images/user5.jpg",
      name: "Eleanor Martinez",
    },
    lastModified: "2024-12-08T16:30:00Z",
    index: 4,
  },
  {
    ruleId: "R006",
    ruleName: "Multi-Factor Auth",
    status: "Inactive",
    assignedTo: {
      image: "/images/user6.jpg",
      name: "Frank Williams",
    },
    lastModified: "2024-01-10T12:10:00Z",
    index: 5,
  },
  {
    ruleId: "R007",
    ruleName: "Transaction Limits",
    status: "Active",
    assignedTo: {
      image: "/images/user7.jpg",
      name: "Grace Kim",
    },
    lastModified: "2024-07-22T10:00:00Z",
    index: 6,
  },
  {
    ruleId: "R008",
    ruleName: "Geolocation Check",
    status: "Inactive",
    assignedTo: {
      image: "/images/user8.jpg",
      name: "Henry Allen",
    },
    lastModified: "2024-08-19T13:15:00Z",
    index: 7,
  },
  {
    ruleId: "R009",
    ruleName: "Device Blacklist",
    status: "Active",
    assignedTo: {
      image: "/images/user9.jpg",
      name: "David Brown",
    },
    lastModified: "2024-09-30T15:40:00Z",
    index: 8,
  },
  {
    ruleId: "R010",
    ruleName: "Suspicious Login Alert",
    status: "Inactive",
    assignedTo: {
      image: "/images/user10.jpg",
      name: "Jack Taylor",
    },
    lastModified: "2024-10-12T11:00:00Z",
    index: 9,
  },
];




