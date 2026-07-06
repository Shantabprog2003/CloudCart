import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <nav className="bg-black text-white px-10 py-5 flex justify-between items-center shadow-xl">
      <div className="flex items-center gap-10">
        <Link to="/">
          <h1 className="text-4xl font-bold">
            CloudCart X
          </h1>
        </Link>

        <div className="hidden md:flex gap-6 text-lg">
          <Link to="/">Home</Link>

          <Link to="/cart">Cart</Link>

          <Link to="/wishlist">
            Wishlist
          </Link>

          <Link to="/orders">Orders</Link>

          {user?.role === "admin" && (
            <>
              <Link to="/admin">
                Dashboard
              </Link>

              <Link to="/add-product">
                Add Product
              </Link>
            </>
          )}
        </div>
      </div>

      <div className="flex items-center gap-5">
        {!user ? (
          <>
            <Link
              to="/login"
              className="bg-white text-black px-5 py-2 rounded-xl"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="bg-green-500 px-5 py-2 rounded-xl"
            >
              Register
            </Link>
          </>
        ) : (
          <>
            <div className="text-right">
              <h1 className="font-bold">
                {user.name}
              </h1>

              <p className="text-sm text-gray-300">
                {user.role}
              </p>
            </div>

            <button
              onClick={logout}
              className="bg-red-500 px-5 py-2 rounded-xl"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;