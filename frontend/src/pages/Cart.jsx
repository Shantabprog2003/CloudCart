import { useEffect, useState } from "react";

import axios from "axios";

const Cart = () => {
  const [cart, setCart] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8000/api/cart/${user._id}`
      );

      setCart(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const increaseQuantity = async (id) => {
    await axios.put(
      `http://localhost:8000/api/cart/increase/${id}`
    );

    fetchCart();
  };

  const decreaseQuantity = async (id) => {
    await axios.put(
      `http://localhost:8000/api/cart/decrease/${id}`
    );

    fetchCart();
  };

  const removeItem = async (id) => {
    await axios.delete(
      `http://localhost:8000/api/cart/${id}`
    );

    fetchCart();
  };

  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-5xl font-bold mb-10">
        My Cart
      </h1>

      <div className="grid gap-5">
        {cart.map((item) => (
          <div
            key={item._id}
            className="bg-white p-5 rounded-2xl shadow-lg flex justify-between items-center"
          >
            <div className="flex gap-5 items-center">
              <img
                src={item.image}
                alt=""
                className="w-28 h-28 object-cover rounded-xl"
              />

              <div>
                <h1 className="text-2xl font-bold">
                  {item.title}
                </h1>

                <p className="text-gray-500">
                  ₹{item.price}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  decreaseQuantity(item._id)
                }
                className="bg-black text-white px-4 py-2 rounded-lg"
              >
                -
              </button>

              <span className="text-xl">
                {item.quantity}
              </span>

              <button
                onClick={() =>
                  increaseQuantity(item._id)
                }
                className="bg-black text-white px-4 py-2 rounded-lg"
              >
                +
              </button>
            </div>

            <button
              onClick={() =>
                removeItem(item._id)
              }
              className="bg-red-500 text-white px-5 py-2 rounded-xl"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-xl mt-10">
        <h1 className="text-3xl font-bold">
          Total: ₹{totalPrice}
        </h1>

        <button className="bg-green-500 text-white px-8 py-4 rounded-xl mt-5">
          Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;