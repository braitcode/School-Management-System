import { ReactNode } from "react";

export {};

declare global {

  interface StatProp {
    icon: ReactNode;
    title: string;
    value: string | number;
    color: "red" | "green" | "blue" | "yellow";
  }
  
  interface StatData {
    icon: ReactNode;
    title: string;
    caseValue: string | number;
    color: string;
    isGain: boolean;
    text: string;
    percent: number;
  }
  interface CaseMgtOperationsProps {
    assignedTo: string;
    selectedStatus: string;
    onAssignedToChange: (value: string) => void;
    onStatusChange: (value: string) => void;
    onDateChange: (newDateRange: { startDate: Date; endDate: Date }) => void;
  }

  interface priorityDataProps {
    id: number;
    alertType: "Login" | "Logout" | "Edit" | "Update" | "Create" | "Delete";
    timeStamp: string;
    status: "Active" | "Unassigned" | "Deactivated";
  }

  interface RecentProp {
    id: number;
    cases: string;
    user: {
      image: string;
      name: string;
    };
    date: string;
  }
  interface CasesTableRowProps {
    id: string;
    priority: "Low" | "High" | "Medium";
    status: "Open" | "Closed" | "All";
    assignee: { id: string; name: string };
    updatedAt: string;
    index: number;
  }
  interface CaseDetails {
    id: string;
    code: number;
    priority: "Low" | "Medium" | "High";
    status: "Open" | "Closed";
    description: string;
    assignedTo: string;
    createdAt: string;
    updatedAt: string;
    assignee?: {
      id: string;
      name: string;
    };
  }

  interface CaseDetailsAll {
    id: string;
    code: number;
    priority: "Low" | "Medium" | "High";
    status: "Open" | "Closed";
    description: string;
    assignedTo: string;
    createdAt: string;
    updatedAt: string;
    assignee?: {
      id: string;
      name: string;
    };
    comments: Array<{
      id: string;
      caseId: string;
      userId: string;
      comment: string;
      createdAt: string;
      updatedAt: string;
      author: {
        id: string;
        name: string;
      };
    }>;
    alerts: Array<{
      id: string;
      caseId: string;
      description: string;
      createdAt: string;
      updatedAt: string;
      author: {
        id: string;
        name: string;
      };
    }>;
    actions: Array<{
      id: string;
      caseId: string;
      userId: string;
      description: string;
      createdAt: string;
      updatedAt: string;
      author: {
        id: string;
        name: string;
      };
    }>;
  }

  export interface Alert {
    id: string;
    type: "Virtual" | "Real"; // Assuming these are the only two possible values
    location: string;
    trainer: string;
    cost: string; // Keeping it as string since it's formatted with `$`
    img: string; // URL or imported image file
    title: string;
    timestamp: string; // ISO format date string (e.g., "2020-01-28T10:00:00Z")
    actions: string; // Could be an enum if multiple actions exist
  }
  

  // Rule Table
  interface Rule {
    id: string;
    rule_name: string;
    updatedAt: string;
    createdAt: string;
    status: "Active" | "Pending" | "Deactivated";
  }
  interface Rule1 {
    id: string;
    name: string;
    status: "Active" | "Inactive";
    assignedTo?: {
      image: string;
      name: string;
    };
    createdAt: string;
    updatedAt: string;
  }

  interface PaginatedResponse<T> {
    data: T[];
    pagination: {
      totalItems: number;
      pageSize: number;
      currentPage: number;
      totalPages: number;
    };
  }
  interface RuleCreationRequest { 
    name: string;
    description: string;
    conditions: Array<{
      field: string;
      operator: string;
      value: string;
    }>;
    actions: Array<{
      target: string;
      property: string;
      value: string;
    }>;
    properties: {
      [key: string]: string | number;
    };
  }
  
  interface RuleData {
  rule_name: string;
  description: string;
  conditions: Array<{
    field: string;
    operator: string;
    value: string;
  }>;
  actions: Array<{
    target: string;
    property: string;
    value: string;
  }>;
  flow_operators: {
    salience: number;
  };
}
interface EditRuleProp {
  name: string;
  description: string;
  conditions: {
    condition: "And" | "Or";
    rules: Array<
      | {
          field: string;
          operator: string;
          value: string;
        }
      | EditRuleProp["conditions"]
    >;
  };
  actions: Array<{
    target: string;
    property: string;
    value: string;
  }>;
  properties: {
    [key: string]: string | number;
  };
}

  interface RuleUpdateData {
    rule_name: string;
    description: string;
    conditions: Array<{ field: string; operator: string; value: string }>;
    actions: Array<{ target: string; property: string; value: string }>;
    flow_operators: { salience: number };
  }

  interface RuleTableRowProps {
    ruleId: string; // R001, R002, R003, etc.
    ruleName: string; // login Check, Payment Cap, Ip Block, etc.
    status: "Active" | "Inactive";
    assignedTo?: {
      image: string;
      name: string;
    };
    lastModified: string; // 2024-06-07T11:30:00Z
    index: number;
  }
  interface Rule3 {
    name: string;
    description: string;
    conditions: Array<{ field: string; operator: string; value: string }>;
    actions: Array<{ target: string; property: string; value: string }>;
  }
  
  interface Condition {
    field: string;
    operator: string;
    value: string;
  }

  interface Action {
    target: string;
    property: string;
    value: string;
  }

  interface FlowOperators {
    salience: string | number;
  }

  interface CreatedBy {
    id: string;
    name: string;
  }

  interface Rule2 {
    id: string;
    rule_name: string;
    last_modified_date?: string;
    status: string;
    description: string;
    conditions: Condition[];
    actions: Action[];
    flow_operators: FlowOperators;
    createdAt: string;
    updatedAt: string;
    historyLogs: any[];
    createdBy: CreatedBy;
  }

  type UpdateProfileData = {
    [key: string]: string;
  };
  
  // ********** GLOBAL TYPES DEFINITION *************
  interface ClassData {
    id: string;
    title: string;
    location: string;
    trainer: string;
    startDate: string;
    cost: string;
    type: "Virtual" | "Real";
    status: "Active" | "Inactive";
    image: string;
  }

  // *****
  interface Employee {
    name?: any;
    id: string
    fullName: string
    email: string
    phoneNumber: string
    role: "Staff" | "Instructor"
    address: string
    status: "Active" | "Inactive"
    avatar: string
  }

  // ***
  interface FormInputs {
    // Account Information
    profilePhoto: FileList
    email: string
    countryCode: string
    phoneNumber: string
    password: string
    confirmPassword: string
  
    // Contact Information
    preferredPronouns: string
    firstName: string
    lastName: string
    gender: string
    shortBio: string
  
    // Further Information
    employmentStatus: string
    emergencyContactPerson: string
    emergencyContactNumber: string
    classContent: number
    classDifficulty: number
    instructorRating: number
    comments: string
  }

  interface PaginationProps {
    currentPage: number
    totalPages: number
    totalItems: number
    itemsPerPage: number
    onPageChange: (page: number) => void
    onItemsPerPageChange: (itemsPerPage: number) => void
  }
// ****
  interface EmployeeFormValues {
    fullName: string;
    email: string;
    role: string;
    status: string;
  }

  interface ClassTableProps {
    stores: ClassData[];
    onEdit: (id: string) => void;
    onDelete: (id: string) => void;
  }

  interface AcctInfoData {
    email: string;
    password: string;
    confirmPassword: string;
    phone: string;
    countryCode: string;
  }

  interface ContactInfoData {
    pronouns: string;
    gender: string;
    dob: string;
    city: string;
    country: string;
    location: string;
    medicalCondition: string;
    firstName: string;
    beltRank: string;
    address: string;
    state: string;
    postalCode: string;
    programInterest: string;
    emergencyContact: string;
  }

  interface FamilyMemData {
    name: string;
    dob: string;
    gender: string;
    relationship: string;
    email: string;
    phone: string;
  }

  interface Member {
    id: string;
    details: {
      image: string;
      name: string;
    };
    email: string;
    phone: string;
    start: string;
    balance: string;
    spend: string;
    notes: string;
    status: "Active" | "Inactive";
    action: "Edit" | "Delete";
  }

  interface Membership {
    id: string
    title: "Gold Membership" | "Silver Membership" | "Platinum Membership"
    cost: number | string
    duration: "Monthly" | "Quarterly" | "Half-Yearly" | "Yearly"
    members: number
    status: "Active" | "Inactive"
  }
  
  interface SettingsFormData {
    // Design tab
    logo: FileList
    companyName: string
    country: string
    backgroundColor: string
    language: string
  
    // Membership tab
    membershipType: string
    billingCycle: string
    paymentMethod: string
  
    // Location tab
    addressLine1: string
    addressLine2: string
    city: string
    state: string
    postalCode: string
    timezone: string
  
    // Spaces tab
    spaces: Array<{
      id: number
      name: string
      capacity: number
    }>
  }

  interface MembershipFormValues {
    user: string;
    startTime: string;
    endTime: string;
    membershipType: string;
    statusId: string;
    loggedInUserId: string;
    status: string;
  }

  interface VariantType {
    name: string;
    inPersonClass: string;
    recordedCourse: string;
    virtualPrivate: string;
    fees: string;
    duration: string;
  }
  type ModeType = "inPerson" | "virtual";
  interface MembershipFormData {
    title: string;
    modeType: ModeType;
    variants: VariantType[];
    status: string;
  }

  interface Order {
    id: string
    title: string
    variants: number
    quantity: number
    cost: string
    type: "Real" | "Virtual"
    status: "Active" | "Inactive"
    image: string
  }

  interface Store {
    id: string
    title: string
    variants: number
    quantity: number
    cost: string
    type: "Real" | "Virtual"
    status: "Active" | "Inactive"
    image: string
  }

  interface Member {
    id: string;
    details: {
      name: string;
      image: string;
    };
    email: string;
    phone: string;
    start: string;
    balance: string;
    spend: string;
    notes: string;
    status: "Active" | "Inactive";
    action: "Edit" | "Delete";
  }

  }


  