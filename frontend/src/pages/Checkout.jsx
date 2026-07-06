const Checkout = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-10 rounded-3xl shadow-xl w-[500px]">
        <h1 className="text-4xl font-bold mb-8">
          Checkout
        </h1>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full border p-3 rounded-xl mb-4"
        />

        <input
          type="text"
          placeholder="Address"
          className="w-full border p-3 rounded-xl mb-4"
        />

        <input
          type="text"
          placeholder="Phone Number"
          className="w-full border p-3 rounded-xl mb-4"
        />

        <button className="bg-green-500 text-white w-full py-4 rounded-xl">
          Proceed To Payment
        </button>
      </div>
    </div>
  );
};

export default Checkout;