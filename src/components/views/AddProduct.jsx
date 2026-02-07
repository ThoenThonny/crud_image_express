import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { productServices } from "../services/productServices";

const AddProduct = () => {
  const [preview, setPreview] = useState(
    "https://static.vecteezy.com/system/resources/thumbnails/013/932/680/small/trash-can-isolated-free-vector.jpg",
  );
  const [form, setform] = useState({
    prd_name: "",
    prd_qty: "",
    prd_price: "",
    prd_image: null,
  });
  const [loading, setloading] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    const file = files ? files[0] : null;
    if (name == "prd_image" && file) {
      setPreview(URL.createObjectURL(file));
      setform({ ...form, prd_image: file });
    } else {
      setform({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setloading(true);
    try {
      const formdata = new FormData();
      Object.keys(form).forEach((key) => {
        if(form[key]){
          formdata.append(key,form[key]);
        }
      });
      for (let [key, value] of formdata.entries()) {
  console.log(key, value);
}

      await productServices.createProduct(formdata);
      setform({
        prd_name: "",
        prd_qty: "",
        prd_price: "",
        prd_image: null,
      });
      alert("Add Product Is Sucess....");
    } catch (err) {
      alert("Add Product Is Error...", err);
      console.log("Faild add ...",err);
    } finally {
      setloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-6xl bg-white rounded-xl shadow-lg">
        {/* Header */}
        <div className="bg-blue-600 text-white px-6 py-4 rounded-t-xl">
          <h2 className="text-xl font-semibold">Add New Product</h2>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Product Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Product Name
            </label>
            <input
              name="prd_name"
              onChange={handleChange}
              type="text"
              placeholder="Enter product name"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Quantity
            </label>
            <input
             onChange={handleChange}
              name="prd_qty"
              type="number"
              placeholder="Enter quantity"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Price ($)
            </label>
            <input
            onChange={handleChange}
              name="prd_price"
              type="number"
              step="0.01"
              placeholder="Enter price"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Product Image
            </label>
            <input
              name="prd_image"
              type="file"
              onChange={handleChange}
              className="mt-1 block w-full text-sm text-gray-500
                file:mr-4 file:py-2 file:px-4
                file:rounded-lg file:border-0
                file:bg-blue-600 file:text-white
                hover:file:bg-blue-700"
            />

            {preview && (
              <div>
                <img
                  src={preview}
                  alt="Preview"
                  className="mt-3 h-24 rounded-lg border"
                />

                <button
                  onClick={() => {
                    setPreview(
                      "https://static.vecteezy.com/system/resources/thumbnails/013/932/680/small/trash-can-isolated-free-vector.jpg",
                    );
                  }}
                  className=" text-xl text-red-500 cursor-pointer"
                >
                  remove image
                </button>
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-4">
            <NavLink
              to={"/"}
              className="px-4 py-2 rounded-lg bg-yellow-500  hover:bg-yellow-600"
            >
              Back ProductList
            </NavLink>
            <button
              type="reset"
              className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-700"
            >
              Cancel
            </button>
            <button
            disabled={loading}
              type="submit"
              className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
             {loading ? "Adding.." : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
