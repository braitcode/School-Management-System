import React from "react";
import { Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Toaster } from "react-hot-toast";
import { SmoothScroll } from "./ui/helpers/SmoothScrollBehavior";
// Dynamic imports
const SignupPage = React.lazy(() => import("./pages/auth/Signup"));
const LoginPage = React.lazy(() => import("./pages/auth/LoginPage"));
const ForgotPassword = React.lazy(() => import("./pages/auth/ForgotPassword"));
const UpdatePassword = React.lazy(() => import("./pages/auth/UpdatePassword"));
const PasswordConfirmation = React.lazy(() => import("./pages/auth/PasswordConfirmation"));
const Page404 = React.lazy(() => import("./pages/Page404"));
const AdminLayout = React.lazy(() => import("./ui/layouts/AdminLayout"));
const ChangePassword = React.lazy(() => import("./pages/auth/ChangePassword"));
const StoreManagement = React.lazy(() => import("./features/manager/stores/StoreManagement"));
const OrderManagement = React.lazy(() => import("./features/manager/orders/OrderManagement"));
const ClassManagement = React.lazy(() => import("./features/manager/class/ClassManagement"));
const EmployeeManagement = React.lazy(() => import("./features/manager/employees/EmployeeManagement"));
const MemberManagement = React.lazy(() => import("./features/manager/members/MemManagement"));
const MemberRegister = React.lazy(() => import("./features/manager/members/MembersMain"));
const SettingsForm = React.lazy(() => import("./features/settings/SettingsManagement"));
const Home = React.lazy(() => import("./pages/Home"));

// import { ROLES } from "./types/roles";
// import ProtectedRoute from "./ui/layouts/PrivateRoute";

// QueryClient Configuration
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0,
    },
  },
});

function App() {
  // Set up token handling
  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false} />
      <SmoothScroll/>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/update-password" element={<UpdatePassword />} />
        <Route
          path="/password-confirmation"
          element={<PasswordConfirmation />}
        />
        <Route path="/change-password" element={<ChangePassword />} />

        {/* Private Routes */}
        <Route
          path="/admin"
          element={
            // <ProtectedRoute userRole={ROLES.ADMIN}>
            <AdminLayout />
            // </ProtectedRoute>
          }
        >
          <Route path="members" element={<MemberManagement/>} />
          <Route path="members/register" element={<MemberRegister/>} />
          <Route path="classes" element={<ClassManagement/>} />
          <Route path="stores" element={<StoreManagement />} />
          <Route path="orders" element={<OrderManagement/>} />
          <Route path="employees" element={<EmployeeManagement />} />
          <Route path="settings" element={<SettingsForm />} />
        </Route>

        {/* Fallback Route */}
        <Route path="*" element={<Page404 />} />
      </Routes>

      <Toaster
        position="top-center"
        gutter={12}
        containerStyle={{ margin: "8px" }}
        toastOptions={{
          success: {
            duration: 3000,
          },
          error: {
            duration: 5000,
          },
          style: {
            fontSize: "16px",
            maxWidth: "500px",
            padding: "16px 24px",
            backgroundColor: "#FAFAFA",
            color: "#313131",
          },
        }}
      />
    </QueryClientProvider>
  );
}

export default App;
