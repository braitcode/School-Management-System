import { FC, useState } from "react";
import { CgProfile } from "react-icons/cg";
import { useFormik } from "formik";
import * as Yup from "yup";

interface StepProps {
  onNext?: () => void;
  onClose?: () => void;
}

const ViewAlertForm: FC<StepProps> = () => {
  return (
    <>
      <div className="flex justify-center mb-8">
        <h2 className="text-3xl font-semibold">Add New Class</h2>
      </div>
      <VirtualForm />
    </>
  );
};

const VirtualForm: FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target) setSelectedImage(e.target.result as string);
      };
      reader.readAsDataURL(event.target.files[0]);
    }
  };

  const validationSchema = Yup.object({
    companyId: Yup.string().required("Company ID is required"),
    name: Yup.string().required("Name is required"),
    description: Yup.string().required("Description is required"),
    trainerId: Yup.string().required("Trainer ID is required"),
    startTime: Yup.string().required("Start Time is required"),
    endTime: Yup.string().required("End Time is required"),
    locationId: Yup.string().required("Location ID is required"),
    capacity: Yup.string().required("Capacity is required"),
  });

  const formik = useFormik({
    initialValues: {
      companyId: "",
      name: "",
      description: "",
      trainerId: "",
      startTime: "",
      endTime: "",
      locationId: "",
      capacity: "",
    },
    validationSchema,
    onSubmit: (values) => {
      console.log("Form Submitted", values);
    },
  });

  return (
    <form className="p-4 flex flex-col gap-3" onSubmit={formik.handleSubmit}>
      <div>
        <p className="text-gray-400 text-[14px]">Upload Banner</p>
        <label htmlFor="imageUpload" className="cursor-pointer">
          <div className="bg-gray-200 h-[100px] w-[100px] flex items-center justify-center border border-dashed border-slate-500 rounded-xl mb-4 overflow-hidden">
            {selectedImage ? (
              <img src={selectedImage} alt="Uploaded" className="h-full w-full object-cover" />
            ) : (
              <CgProfile className="w-[40px] h-[40px]" />
            )}
          </div>
        </label>
        <input
          type="file"
          id="imageUpload"
          accept="image/*"
          className="hidden"
          onChange={handleImageUpload}
        />
      </div>
      <InputField label="companyId" placeholder="companyId" formik={formik} />
      <InputField label="name" placeholder="name" formik={formik} />
      <InputField label="description" placeholder="description" formik={formik} />
      <InputField label="trainerId" placeholder="Select Trainer" formik={formik} />
      <div className="mb-4 flex gap-4 justify-between">
        <InputField label="startTime" placeholder="HH:MM" formik={formik} />
        <InputField label="endTime" placeholder="HH:MM" formik={formik} />
      </div>
      <div className="mb-4 flex gap-4 justify-between">
        <InputField label="locationId" placeholder="locationId" formik={formik} />
        <InputField label="capacity" placeholder="capacity" formik={formik} />
      </div>
      <div className="flex justify-around mt-6">
        <button type="submit" className="w-full text-xl px-4 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700">
          Add Class
        </button>
      </div>
    </form>
  );
};

const InputField: FC<{ label: string; placeholder: string; formik: any }> = ({ label, placeholder, formik }) => (
  <div className="mb-4">
    <label className="block text-gray-700 text-xl font-medium mb-1">{label}</label>
    <input
      type="text"
      name={label}
      placeholder={placeholder}
      value={formik.values[label]}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      className="w-full text-2xl border border-gray-300 bg-gray-50 rounded-md px-4 py-3 placeholder:text-lg focus:outline-none focus:border-blue-500"
    />
    {formik.touched[label] && formik.errors[label] && (
      <span className="text-red-500 text-sm">{formik.errors[label]}</span>
    )}
  </div>
);

export default ViewAlertForm;