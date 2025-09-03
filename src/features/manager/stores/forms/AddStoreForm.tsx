import axios from "axios";
import { ImagePlus, Plus } from "lucide-react";
import type React from "react"

import { FC, useState } from "react"
import { useForm, useFieldArray } from "react-hook-form"

interface AddStoreProps {
  onClose?: () => void;
}

interface Variant {
  name: string
  options: string[]
}

interface ProductFormValues {
  CategoryID: number
  Name: string
  Description: string
  Price: number
  Stock: number
  images: File[]
  variants: Variant[]
}

const ProductForm:FC <AddStoreProps> = ( {onClose}) => {
  const [imagePreviews, setImagePreviews] = useState<string[]>([])
  const [newOptionText, setNewOptionText] = useState<{ [key: number]: string }>({})

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProductFormValues>({
    defaultValues: {
      variants: [
      ],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: "variants",
  })

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    const newFiles = Array.from(files).slice(0, 4) // Limit to 4 images
    const newPreviews = newFiles.map((file) => URL.createObjectURL(file))

    setImagePreviews((prev) => [...prev, ...newPreviews].slice(0, 4))
  }

  const removeImage = (index: number) => {
    setImagePreviews((prev) => prev.filter((_, i) => i !== index))
  }

  const addOption = (index: number) => {
    if (!newOptionText[index] || newOptionText[index].trim() === "") return

    const currentVariants = watch("variants")
    const updatedOptions = [...currentVariants[index].options, newOptionText[index]]

    setValue(`variants.${index}.options`, updatedOptions)
    setNewOptionText((prev) => ({ ...prev, [index]: "" }))
  }

  // const removeOption = (variantIndex: number, optionIndex: number) => {
  //   const currentVariants = watch("variants")
  //   const updatedOptions = currentVariants[variantIndex].options.filter((_, i) => i !== optionIndex)

  //   setValue(`variants.${variantIndex}.options`, updatedOptions)
  // }

  const onSubmit = async (data: ProductFormValues) => {
    try {
      console.log("Data:", data);
  
      const response = await axios.post("https://your-api.com/employees", data, {
        headers: { "Content-Type": "application/json" },
      });
  
      console.log("Response:", response.data);
      alert("Employee added successfully!");
      // Close modal
      onClose?.();
    } catch (error: any) {
      console.error("Error submitting employee:", error);
      alert("Failed to add employee. Please try again.");
    }
  }

  console.log(errors);
  

  return (
    <div className="mx-auto">
      <div className="py-3 border-b w-full border-gray-300">
        <h2 className="text-[20px] font-bold text-block text-center">
          Add Item
        </h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="p-4 space-y-4">
        {/* Image Upload */}
        <div>
          <label className="block text-[14px] text-gray-500 mb-2">Upload Images</label>
          {imagePreviews.length > 0 ? (
            <div className="flex gap-2 mb-2">
              {imagePreviews.map((preview, index) => (
                <div key={index} className="relative w-20 h-20">
                  <img
                    src={preview || "/placeholder.svg"}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-full object-cover rounded-lg border border-gray-200"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute -top-2 -right-2 bg-white rounded-lg-full p-1 shadow-sm border"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
              {imagePreviews.length < 4 && (
                <label className="w-20 h-20 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer hover:border-gray-400 transition-colors">
                  <Plus />
                  <input type="file" accept="image/*" multiple onChange={handleImageUpload} className="hidden" />
                </label>
              )}
            </div>
          ) : (
            <label className="border-2 border-dashed border-gray-300 rounded-lg-md p-6 flex flex-col items-center justify-center w-[80px] h-[80px] cursor-pointer hover:border-gray-400 transition-colors">
              <ImagePlus />
              <input type="file" accept="image/*" multiple onChange={handleImageUpload} className="hidden" />
            </label>
          )}
        </div>

        <div>
          <label className="block text-[14px] text-gray-500 mb-2">Category ID</label>
          <input
            {...register("CategoryID", { required: true })}
            className="w-full border border-gray-200 rounded-lg p-2"
            placeholder="Enter CategoryID"
          />
        </div>
         {/* Title */}

        <div>
          <label className="block text-[14px] text-gray-500 mb-2">Name</label>
          <input
            {...register("Name", { required: true })}
            className="w-full border border-gray-200 rounded-lg p-2"
            placeholder="Enter Name"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-[14px] text-gray-500 mb-2">Description</label>
          <textarea
            {...register("Description")}
            className="w-full border border-gray-200 rounded-lg p-2 min-h-[50px] max-h-[50px]"
            placeholder="Type a description"
          />
        </div>

        {/* Cost */}
        <div>
          <label className="block text-[14px] text-gray-500 mb-2">Price</label>
            <input
              {...register("Price", { required: true })}
              className="w-full border border-gray-200 rounded-lg p-2 text-[14px]"
              placeholder="$ Enter price..."
              type="text"
            />
        </div>

        {/* Quantity & Status */}
        <div className="flex gap-4 w-full">
        <div className="w-full">
          <label className="block text-[14px] text-gray-500 mb-2">Stock</label>
            <select
              {...register("Stock")}
              className="w-full border border-gray-200 rounded-lg p-2 appearance-none bg-white pr-8 text-[14px]"
            >
              <option value="">Select quantity</option>
              {[...Array(20)].map((_, i) => (
                <option key={i} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
        </div>
          {/* Status */}
        {/* <div className="w-full">
          <label className="block text-[14px] text-gray-500 mb-2">Status</label>
            <select
              {...register("status")}
              className="w-full border border-gray-200 rounded-lg p-2 appearance-none bg-white pr-8 text-[14px]"
            >
              <option value="">Select Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
        </div> */}
        </div>


        {/* Product Variants */}
        <div>
          <h3 className="font-medium mb-2 text-[14px]">Product Variants</h3>

          {fields.map((field, index) => (
            <div key={field.id} className="mb-4">
              <div className="flex justify-between items-center mb-1">
                <div className="flex flex-col gap-1 w-full">
                  <div className="flex justify-between w-full">
                  <label className="text-[12px]">Options {index + 1}</label>
                  <button type="button" className="text-red-500 text-sm" onClick={() => remove(index)}>
                  Remove
                </button>
                  </div>
                  <div className="flex gap-2 items-center w-full">
                    
                  <input
                    {...register(`variants.${index}.name` as const)}
                    className="border border-gray-200 rounded-lg px-2 py-1 text-[12px]" placeholder="variant name"
                  />
                <div className="flex flex-wrap gap-2 mb-2 ">
                {watch(`variants.${index}.options`).map((option, optionIndex) => (
                  <div
                    key={optionIndex}
                    className="px-4 py-1 rounded-full border border-gray-200 text-[12px] flex items-center gap-1"
                  >
                    {option}
                  </div>
                ))}
              </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newOptionText[index] || ""}
                  onChange={(e) => setNewOptionText((prev) => ({ ...prev, [index]: e.target.value }))}
                  className="border border-gray-200 rounded-lg px-2 py-1 flex-1 text-[12px]"
                  placeholder="Add Varient type"
                />
                <button
                  type="button"
                  onClick={() => addOption(index)}
                  className="text-[12px] bg-gray-100 px-2 py-1 rounded-lg border border-gray-200 "
                >
                  Add
                </button>
              </div>
            </div>
          ))}

          <button
            type="button"
            className="flex items-center gap-1 text-[14px] text-gray-500 border rounded-lg p-2"
            onClick={() => append({ name: "", options: [] })}
          >
            <Plus size={20} />
            Add Variant
          </button>
        </div>

        <button type="submit" className="w-full bg-[#0891B2] text-white rounded-lg p-3 mt-6">
          Add Item
        </button>
      </form>
    </div>
  )
}



export default ProductForm