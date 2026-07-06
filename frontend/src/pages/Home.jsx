import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8000/api/products"
      );

      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <Navbar />

      <section className="bg-black text-white py-28 text-center">
        <h1 className="text-6xl font-bold">
          CloudCart X
        </h1>

        <p className="mt-5 text-xl">
          Enterprise E-Commerce Platform
        </p>
      </section>

      <section className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 py-20 px-5">
        {products.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
          />
        ))}
      </section>
    </div>
  );
};

export default Home;