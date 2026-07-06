import { useEffect, useState } from "react";
import axios from "axios";

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    const res = await axios.get(
      `http://localhost:8000/api/wishlist/${user._id}`
    );

    setWishlist(res.data);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-5xl font-bold mb-10">
        Wishlist
      </h1>

      <div className="grid md:grid-cols-3 gap-10">
        {wishlist.map((item) => (
          <div
            key={item._id}
            className="bg-white p-5 rounded-2xl shadow-xl"
          >
            <img
              src={item.image}
              alt=""
              className="w-full h-60 object-cover rounded-xl"
            />

            <h1 className="text-2xl font-bold mt-4">
              {item.title}
            </h1>

            <p className="text-gray-500 mt-2">
              ₹{item.price}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;