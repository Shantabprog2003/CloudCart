import Navbar from "../components/Navbar";

const Profile = () => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-3xl mx-auto bg-white p-10 rounded-3xl shadow-xl mt-20">
        <h1 className="text-5xl font-bold mb-10">
          Profile
        </h1>

        <div className="space-y-5 text-2xl">
          <p>
            <strong>Name:</strong>
            {user.name}
          </p>

          <p>
            <strong>Email:</strong>
            {user.email}
          </p>

          <p>
            <strong>Role:</strong>
            {user.role}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Profile;