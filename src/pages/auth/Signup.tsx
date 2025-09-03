import { FC } from "react";
import usePasswordToggle from "../../hooks/usePasswordToggle";
import { useFormik, FormikHelpers } from "formik";
import * as Yup from "yup";
import URL from "../../db/url";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import SpinnerMini from "../../ui/utils/SpinnerMini";
import { useAppContext } from "../../context/AppContext";
import { Link } from "react-router-dom";
import { FaVrCardboard } from "react-icons/fa6";
import login from "../../assets/design/Auth/login.jpg"

/**
 * LoginPage Component
 *
 * This functional component renders a login page for users to sign in to their accounts.
 * It contains fields for entering an email address and password, a password visibility toggle,
 * and a submission button. It also includes a "Forgot Password?" link for users who need to reset their password.
 *
 * @component
 * @returns {JSX.Element} A JSX element representing the login page.
 *
 * @example
 * <LoginPage />
 *
 * @dependencies
 * - usePasswordToggle: A custom hook used to toggle password visibility.
 *
 */

interface FormValues {
    companyID: string;
    firstName: string;
    lastName: string;
    phone: string;
    dateofbirth: string;
    address: string;
    defaultLocation: string;
    email: string;
    password: string;
    confirmPassword: string;
}

const loginUrl = "/auth/login";
function formatRoute(str: string) {
    return str.toLowerCase().replace(/ /g, "-");
}

const SignupPage: FC = (): JSX.Element => {
    const [PasswordInputType, ToggleIcon] = usePasswordToggle();
    const navigate = useNavigate();
    const {
        setAccessToken,
        setRefreshToken,
        handleRoleChange,
        setTenant,
        handleUserNameChange,
    } = useAppContext();

    // Validation for input data
    const validate = Yup.object({
        companyID: Yup.string()
            .matches(/^[a-zA-Z ]+$/, "Full Name can only contain letters and spaces")
            .min(3, "Full Name must be at least 3 characters")
            .required("Company ID is required"),
        firstName: Yup.string()
            .matches(/^[a-zA-Z ]+$/, "Full Name can only contain letters and spaces")
            .min(3, "First name must be at least 3 characters")
            .required("First name is required"),
        lastName: Yup.string()
            .matches(/^[a-zA-Z ]+$/, "Full Name can only contain letters and spaces")
            .min(3, "Last name must be at least 3 characters")
            .required("Last name is required"),
        phone: Yup.string()
            .matches(/^[a-zA-Z ]+$/, "This field can only contain numbers")
            .min(3, "Phone must be at least 11 characters")
            .required("Phone is required"),
            dateofbirth: Yup.string()
            .matches(
              /^\d{4}-\d{2}-\d{2}$/,
              "Date of birth must be in YYYY-MM-DD format"
            )
            .required("Date of birth is required"),
        address: Yup.string()
            .matches(/^[a-zA-Z ]+$/, "Address can only contain letters and spaces")
            // .min(3, "Full Name must be at least 3 characters")
            .required("Address is required"),
        defaultLocation: Yup.string()
            .matches(/^[a-zA-Z ]+$/, "Full Name can only contain letters and spaces")
            .min(3, "Full Name must be at least 3 characters")
            .required("Full Name is required"),
        email: Yup.string()
            .email("Please enter a valid email")
            .required("Required"),
        password: Yup.string()
            .min(6, "Password must be at least 6 characters")
            .required("Required"),
        confirmPassword: Yup.string()
            .min(6, "Password must be at least 6 characters")
            .required("Required"),
    });

    const handleFormSubmit = async (
        values: FormValues,
        actions: FormikHelpers<FormValues>
    ) => {
        try {
            const res = await URL.post(loginUrl, {
                companyID: values.companyID,
                firstName: values.firstName,
                lastName: values.lastName,
                phone: values.phone,
                dateofbirth: values.dateofbirth,
                address: values.dateofbirth,
                defaultLocation: values.defaultLocation,
                email: values.email,
                password: values.password,
                confirmPassword: values.confirmPassword
            });

            // Extract tokens and set in context/local storage
            const accessToken = res.headers["x-access-token"];
            const refreshToken = res.headers["x-refresh-token"];

            if (accessToken) {
                setAccessToken(accessToken);
                localStorage.setItem("accessToken", accessToken);
            }

            if (refreshToken) {
                setRefreshToken(refreshToken);
                localStorage.setItem("refreshToken", refreshToken);
            }

            // Handle first-time login requiring a password change
            if (res.data.status === 202) {
                const resetToken = res.headers["x-reset-token"];
                localStorage.setItem("resetToken", resetToken);

                navigate(`/update-password?token=${resetToken}`);
                toast.success("Change your password before proceeding");
                return;
            }

            // Extract user details
            const tenantUser = res.data.data?.name || "";
            localStorage.setItem("tenantUser", tenantUser);
            handleUserNameChange(tenantUser);
            const tenant = res.data.data?.tenantUsername || "";
            const userRole = res.data.data?.role;
            const subRole = res.data.data.subRole?.name;
            if (userRole === "User" && subRole) {
                handleRoleChange(subRole);
            } else {
                handleRoleChange(userRole);
            }

            setTenant(tenant);

            let redirectPath = "";
            switch (userRole) {
                case "Super User":
                    redirectPath = "/dashboard";
                    break;
                case "Admin":
                    redirectPath = "/admin/dashboard";
                    break;

                case "User":
                    // If the role is "User" and subRole exists, redirect to subRole dashboard
                    if (subRole) {
                        redirectPath = `/${formatRoute(subRole)}/dashboard`;
                    } else {
                        redirectPath = "/user/dashboard";
                    }
                    break;

                default:
                    redirectPath = `/${formatRoute(subRole)}/dashboard`;
                    break;
            }

            if (userRole) {
                navigate(redirectPath);
                toast.success(`Account created successfully ${tenantUser || "Super User"}`);
            }
        } catch (err) {
            toast.error("SIgnup failed, please try again.");
            console.error(err);
            return;
        } finally {
            actions.resetForm();
        }
    };

    const {
        values,
        errors,
        touched,
        isSubmitting,
        handleBlur,
        handleChange,
        handleSubmit,
    } = useFormik<{ companyID: string; firstName: string; lastName: string; email: string; phone: string; dateofbirth: string; address: string; defaultLocation: string; password: string; confirmPassword: string }>({
        initialValues: {
            companyID: "",
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            dateofbirth: "",
            address: "",
            defaultLocation: "",
            password: "",
            confirmPassword: "",
        },
        validationSchema: validate,
        onSubmit: handleFormSubmit,
    });

    return (
        <div className="relative w-full flex items-center justify-center min-h-screen bg-blue-500">
            {/* <div
        className="absolute inset-0 bg-no-repeat bg-cover bg-center z-0"
        style={{
          backgroundImage: `url(${bg})`,
        }}
      ></div> */}
            <div className="z-10 bg-white p-20 h-full lg:h-[100vh] lg:w-[50%] shadow-lg w-full flex flex-col justify-center gap-4">
                <div className="w-full flex justify-center">
                    <Link to="/">
                        <FaVrCardboard className="text-blue-500 h-16 w-16" />
                    </Link>
                </div>
                <h2 className="text-4xl text-gray-700 font-bold mb-2 text-center">
                    Sign Up
                </h2>
                <p className="text-gray-600 text-center text-xl mb-6">
                    Please enter your details to create an account
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                    {/* Full Name Input */}
                    <div>
                        <label
                            htmlFor="fullname"
                            className="block text-gray-700 font-medium text-2xl mb-1"
                        >
                            CompanyID
                        </label>
                        <input
                            id="companyid"
                            type="text"
                            value={values.companyID}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={`${errors.companyID && touched.companyID ? " border-red-400" : ""
                                } w-full px-4 py-3 text-2xl rounded-lg bg-gray-50 focus:outline-none  placeholder:text-xl`}
                            placeholder="Enter your company id"
                        />
                        {errors.companyID && touched.companyID && (
                            <span className="text-xl text-red-500">{errors.companyID}</span>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="fullname"
                            className="block text-gray-700 font-medium text-2xl mb-1"
                        >
                            FirstName
                        </label>
                        <input
                            id="firstName"
                            type="text"
                            value={values.firstName}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={`${errors.firstName && touched.firstName ? " border-red-400" : ""
                                } w-full px-4 py-3 text-2xl rounded-lg bg-gray-50 focus:outline-none  placeholder:text-xl`}
                            placeholder="Enter your first name"
                        />
                        {errors.firstName && touched.firstName && (
                            <span className="text-xl text-red-500">{errors.firstName}</span>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="lastname"
                            className="block text-gray-700 font-medium text-2xl mb-1"
                        >
                            LastName
                        </label>
                        <input
                            id="lastName"
                            type="text"
                            value={values.lastName}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={`${errors.lastName && touched.lastName ? " border-red-400" : ""
                                } w-full px-4 py-3 text-2xl rounded-lg bg-gray-50 focus:outline-none  placeholder:text-xl`}
                            placeholder="Enter your last name"
                        />
                        {errors.lastName && touched.lastName && (
                            <span className="text-xl text-red-500">{errors.lastName}</span>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-gray-700 font-medium text-2xl mb-1"
                        >
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={values.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={`${errors.email && touched.email ? " border-red-400" : ""
                                } w-full px-4 py-3 text-2xl rounded-lg bg-gray-50 focus:outline-none  placeholder:text-xl`}
                            placeholder="Enter your email"
                        />
                        {errors.email && touched.email && (
                            <span className="text-xl text-red-500">{errors.email}</span>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-gray-700 font-medium text-2xl mb-1"
                        >
                            Phone
                        </label>
                        <input
                            id="phone"
                            type="text"
                            value={values.phone}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={`${errors.phone && touched.phone ? " border-red-400" : ""
                                } w-full px-4 py-3 text-2xl rounded-lg bg-gray-50 focus:outline-none  placeholder:text-xl`}
                            placeholder="Phone"
                        />
                        {errors.phone && touched.phone && (
                            <span className="text-xl text-red-500">{errors.phone}</span>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-gray-700 font-medium text-2xl mb-1"
                        >
                            DateOfBirth
                        </label>
                        <input
                            id="dateofbirth"
                            type="date"
                            value={values.dateofbirth}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={`${errors.dateofbirth && touched.dateofbirth ? " border-red-400" : ""
                                } w-full px-4 py-3 text-2xl rounded-lg bg-gray-50 focus:outline-none  placeholder:text-xl`}
                            placeholder="DateOfBirth"
                        />
                        {errors.dateofbirth && touched.dateofbirth && (
                            <span className="text-xl text-red-500">{errors.dateofbirth}</span>
                        )}
                    </div>

                    {/* address / location */}
                    <div className="">
                        <div className="flex gap-10">
                            <div className="relative w-[50%]">
                                <label
                                    htmlFor="password"
                                    className="block text-gray-700 font-medium text-2xl mb-1"
                                >
                                    Address
                                </label>
                                <input
                                    id="address"
                                    type="text"
                                    value={values.address}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    className={`${errors.address && touched.address
                                        ? "border-red-400 focus:ring-red-400"
                                        : ""
                                        } w-full px-4 py-3 text-2xl  rounded-lg bg-gray-50 focus:outline-none  placeholder:text-xl`}
                                    placeholder="Enter your address"
                                />

                                {errors.address && touched.address && (
                                    <span className="text-xl text-red-500">{errors.address}</span>
                                )}
                            </div>
                            <div className="relative w-[50%]">

                                <label
                                    htmlFor="password"
                                    className="block text-gray-700 font-medium text-2xl mb-1"
                                >
                                    DefaultLocationID
                                </label>
                                <input
                                    id="defaultLocationId"
                                    type="text"
                                    value={values.defaultLocation}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    className={`${errors.defaultLocation && touched.defaultLocation
                                        ? "border-red-400 focus:ring-red-400"
                                        : ""
                                        } w-full px-4 py-3 text-2xl  rounded-lg bg-gray-50 focus:outline-none  placeholder:text-xl`}
                                    placeholder="DefaultLocationID"
                                />

                                {errors.defaultLocation && touched.defaultLocation && (
                                    <span className="text-xl text-red-500">{errors.defaultLocation}</span>
                                )}
                            </div>
                        </div>
                    </div>
                    {/* Password Input */}
                    <div className="">
                        <div className="flex gap-10">
                            <div className="relative w-[50%]">
                                <label
                                    htmlFor="password"
                                    className="block text-gray-700 font-medium text-2xl mb-1"
                                >
                                    Password
                                </label>
                                <input
                                    id="password"
                                    type={PasswordInputType}
                                    value={values.password}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    className={`${errors.password && touched.password
                                        ? "border-red-400 focus:ring-red-400"
                                        : ""
                                        } w-full px-4 py-3 text-2xl  rounded-lg bg-gray-50 focus:outline-none  placeholder:text-xl`}
                                    placeholder="Enter your password"
                                />

                                <span
                                    className={`${errors.password && touched.password ? "bottom-[5.4rem]" : ""
                                        } absolute right-4 bottom-[12px] flex items-center cursor-pointer text-2xl`}
                                >
                                    {ToggleIcon}
                                </span>

                                {errors.password && touched.password && (
                                    <span className="text-xl text-red-500">{errors.password}</span>
                                )}
                            </div>
                            <div className="relative w-[50%]">

                                <label
                                    htmlFor="password"
                                    className="block text-gray-700 font-medium text-2xl mb-1"
                                >
                                    Confirm Password
                                </label>
                                <input
                                    id="password"
                                    type={PasswordInputType}
                                    value={values.confirmPassword}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    className={`${errors.confirmPassword && touched.confirmPassword
                                        ? "border-red-400 focus:ring-red-400"
                                        : ""
                                        } w-full px-4 py-3 text-2xl  rounded-lg bg-gray-50 focus:outline-none  placeholder:text-xl`}
                                    placeholder="Confirm your password"
                                />

                                <span
                                    className={`${errors.confirmPassword && touched.confirmPassword ? "bottom-[5.4rem]" : ""
                                        } absolute right-4 bottom-[12px] flex items-center cursor-pointer text-2xl`}
                                >
                                    {ToggleIcon}
                                </span>

                                {errors.confirmPassword && touched.confirmPassword && (
                                    <span className="text-xl text-red-500">{errors.confirmPassword}</span>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Login Button */}
                    <div className="flex items-center justify-center">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`${isSubmitting ? "opacity-70" : ""
                                } w-full flex items-center justify-center bg-sky-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition duration-300`}
                        >
                            {isSubmitting ? <SpinnerMini /> : "SIGN UP"}
                        </button>
                    </div>
                </form>
                <span className="flex gap-4 justify-center text-[14px]">Already have an account?
                    <Link to="/login">
                        <p className="text-sky-600 ">Login</p>
                    </Link>
                </span>
            </div>
            <div className="lg:h-[100vh] lg:w-[50%] hidden lg:block">
        <img src={login} alt="" className="lg:h-[100%] h-[300px] w-[100%]" />
      </div>
        </div>
    );
};

export default SignupPage;
