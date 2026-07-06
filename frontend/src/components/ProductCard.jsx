import axios from "axios";

import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const token =
    localStorage.getItem("token");

  /* ADD TO CART */

  const addToCart = async () => {
    if (!user) {
      alert("Please Login First");

      navigate("/login");

      return;
    }

    try {
      await axios.post(
        "http://localhost:8000/api/cart/add",
        {
          userId: user._id,
          productId: product._id,
          title: product.title,
          image: product.image,
          price: product.price,
          quantity: 1,
        },
        {
          headers: {
            Authorization: token,
          },
        }
      );

      alert("Added To Cart");
    } catch (err) {
      console.log(err);

      alert("Failed To Add Cart");
    }
  };

  /* WISHLIST */

  const addToWishlist = async () => {
    if (!user) {
      alert("Please Login First");

      navigate("/login");

      return;
    }

    try {
      await axios.post(
        "http://localhost:8000/api/wishlist/add",
        {
          userId: user._id,
          productId: product._id,
          title: product.title,
          image: product.image,
          price: product.price,
        }
      );

      alert("Added To Wishlist");
    } catch (err) {
      console.log(err);

      alert("Wishlist Failed");
    }
  };

  /* BUY NOW */

  const buyNow = async () => {
    if (!user) {
      alert("Please Login First");

      navigate("/login");

      return;
    }

    navigate("/checkout");
  };

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-xl hover:scale-105 duration-300">
      <img
        src={product.image}
        alt=""
        className="w-full h-64 object-cover"
      />

      <div className="p-5">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">
            {product.title}
          </h1>

          <span className="bg-black text-white px-3 py-1 rounded-xl text-sm">
            {product.category}
          </span>
        </div>

        <p className="text-gray-500 mt-3 line-clamp-2">
          {product.description}
        </p>

        <div className="flex justify-between items-center mt-5">
          <h1 className="text-3xl font-bold">
            ₹{product.price}
          </h1>

          <span className="text-yellow-500">
            ⭐ {product.ratings}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-6">
          <button
            onClick={addToCart}
            className="bg-black text-white py-3 rounded-xl"
          >
            Add Cart
          </button>

          <button
            onClick={addToWishlist}
            className="bg-pink-500 text-white py-3 rounded-xl"
          >
            Wishlist
          </button>
        </div>

        <button
          onClick={buyNow}
          className="bg-green-500 text-white w-full py-3 rounded-xl mt-4"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default ProductCard;