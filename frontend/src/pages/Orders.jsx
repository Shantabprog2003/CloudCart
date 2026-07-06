import { useEffect, useState } from "react";
import axios from "axios";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const res = await axios.get(
      `http://localhost:8000/api/orders/${user._id}`
    );

    setOrders(res.data);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-5xl font-bold mb-10">
        Orders
      </h1>

      {orders.map((order) => (
        <div
          key={order._id}
          className="bg-white p-5 rounded-2xl shadow-xl mb-5"
        >
          <h1 className="text-2xl font-bold">
            Order ID: {order._id}
          </h1>

          <p className="mt-3">
            ₹{order.totalAmount}
          </p>

          <p className="text-green-500 mt-2">
            {order.orderStatus}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Orders;