import { useEffect, useState } from "react";

import axios from "axios";

import Navbar from "../components/Navbar";

const AdminDashboard = () => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [products, setProducts] = useState([]);

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchProducts();

    fetchOrders();
  }, []);

  if (user?.role !== "admin") {
    return (
      <h1 className="text-5xl text-center mt-20">
        Access Denied
      </h1>
    );
  }

  const fetchProducts = async () => {
    const res = await axios.get(
      "http://localhost:8000/api/products"
    );

    setProducts(res.data);
  };

  const fetchOrders = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8000/api/orders/all"
      );

      setOrders(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteProduct = async (id) => {
    const token =
      localStorage.getItem("token");

    await axios.delete(
      `http://localhost:8000/api/products/${id}`,
      {
        headers: {
          Authorization: token,
        },
      }
    );

    alert("Product Deleted");

    fetchProducts();
  };

  const totalRevenue = orders.reduce(
    (total, order) =>
      total + order.totalAmount,
    0
  );

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <div className="p-10">
        <h1 className="text-5xl font-bold mb-10">
          Admin Dashboard
        </h1>

        <div className="grid md:grid-cols-4 gap-8 mb-10">
          <div className="bg-white p-8 rounded-3xl shadow-xl">
            <h1 className="text-4xl font-bold">
              {products.length}
            </h1>

            <p className="text-gray-500 mt-3">
              Products
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl">
            <h1 className="text-4xl font-bold">
              {orders.length}
            </h1>

            <p className="text-gray-500 mt-3">
              Orders
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl">
            <h1 className="text-4xl font-bold">
              ₹{totalRevenue}
            </h1>

            <p className="text-gray-500 mt-3">
              Revenue
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl">
            <h1 className="text-4xl font-bold">
              Admin
            </h1>

            <p className="text-gray-500 mt-3">
              Access Level
            </p>
          </div>
        </div>

        <div className="bg-white p-10 rounded-3xl shadow-xl">
          <h1 className="text-3xl font-bold mb-10">
            Product Management
          </h1>

          <div className="grid md:grid-cols-3 gap-10">
            {products.map((product) => (
              <div
                key={product._id}
                className="border rounded-3xl overflow-hidden"
              >
                <img
                  src={product.image}
                  alt=""
                  className="w-full h-60 object-cover"
                />

                <div className="p-5">
                  <h1 className="text-2xl font-bold">
                    {product.title}
                  </h1>

                  <p className="text-gray-500 mt-2">
                    ₹{product.price}
                  </p>

                  <p className="mt-2">
                    Stock:
                    {product.stock}
                  </p>

                  <button
                    onClick={() =>
                      deleteProduct(
                        product._id
                      )
                    }
                    className="bg-red-500 text-white w-full py-3 rounded-xl mt-5"
                  >
                    Delete Product
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-10 rounded-3xl shadow-xl mt-10">
          <h1 className="text-3xl font-bold mb-10">
            Order Management
          </h1>

          <div className="grid gap-5">
            {orders.map((order) => (
              <div
                key={order._id}
                className="border p-5 rounded-2xl"
              >
                <h1 className="font-bold">
                  Order ID:
                  {order._id}
                </h1>

                <p className="mt-2">
                  Total:
                  ₹{order.totalAmount}
                </p>

                <p className="mt-2">
                  Status:
                  {order.orderStatus}
                </p>

                <p className="mt-2">
                  Payment:
                  {order.paymentStatus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;