import { useState } from "react";

import axios from "axios";

import Navbar from "../components/Navbar";

const AddProduct = () => {
  const [product, setProduct] = useState({
    title: "",
    description: "",
    price: "",
    image: "",
    category: "",
    stock: "",
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const addProduct = async (e) => {
    e.preventDefault();

    try {
      const token =
        localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:8000/api/products/add",
        product,
        {
          headers: {
            Authorization: token,
          },
        }
      );

      console.log(res.data);

      alert("Product Added");

      setProduct({
        title: "",
        description: "",
        price: "",
        image: "",
        category: "",
        stock: "",
      });
    } catch (err) {
      console.log(err);

      alert("Failed To Add Product");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="flex justify-center items-center py-20">
        <form
          onSubmit={addProduct}
          className="bg-white p-10 rounded-3xl shadow-xl w-[500px]"
        >
          <h1 className="text-4xl font-bold mb-8">
            Add Product
          </h1>

          <input
            type="text"
            name="title"
            placeholder="Title"
            value={product.title}
            onChange={handleChange}
            className="w-full border p-3 rounded-xl mb-4"
          />

          <input
            type="text"
            name="description"
            placeholder="Description"
            value={product.description}
            onChange={handleChange}
            className="w-full border p-3 rounded-xl mb-4"
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={product.price}
            onChange={handleChange}
            className="w-full border p-3 rounded-xl mb-4"
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={product.image}
            onChange={handleChange}
            className="w-full border p-3 rounded-xl mb-4"
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={product.category}
            onChange={handleChange}
            className="w-full border p-3 rounded-xl mb-4"
          />

          <input
            type="number"
            name="stock"
            placeholder="Stock"
            value={product.stock}
            onChange={handleChange}
            className="w-full border p-3 rounded-xl mb-4"
          />

          <button className="bg-black text-white w-full py-4 rounded-xl">
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;