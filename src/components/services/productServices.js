import axios from "axios";

const APP_URL = 'http://localhost:3000/products';
export const productServices = {
  getAllproduct: async () => {
    try {
      const respons = await axios.get(APP_URL);
      return respons.data.data;
      console.log("Get Data Is Successfuly..", respons);
    } catch (err) {
      console.log("Get Data Is Faild", err);
    }
  },
  createProduct: async (formdata) => {
  try {
    const response = await axios.post(APP_URL, formdata, {
      headers: {
        "Content-Type": "multipart/form-data", // fixed typo
      },
    });
    return response.data;
  } catch (err) {
    console.error("Create Data Failed:", err);
    throw err; // important so handleSubmit can catch it
  }
}
 
};
