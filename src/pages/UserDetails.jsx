import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getUserById } from "../api/userApi";

import Loader from "../components/common/Loader";
import DashboardLayout from "../components/layout/DashboardLayout";

const UserDetails = () => {
  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUser = async () => {
    try {
      setLoading(true);

      const data = await getUserById(id);

      setUser(data);
    } catch (error) {
      console.log(error);

      setError("Failed to fetch user details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, [id]);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-screen">
          <Loader />
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="bg-red-100 text-red-600 px-6 py-4 rounded-xl">
            {error}
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-100 p-4 md:p-6">
        <div className="max-w-6xl mx-auto">
          {/* PROFILE CARD */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <img
                src={user.image}
                alt="user"
                className="w-32 h-32 rounded-full object-cover border-4 border-gray-200"
              />

              <div>
                <h1 className="text-3xl font-bold text-gray-800">
                  {user.firstName} {user.lastName}
                </h1>

                <p className="text-gray-500 mt-1">{user.company?.title}</p>

                <div className="flex flex-wrap gap-3 mt-4">
                  <span className="px-4 py-1 rounded-full bg-blue-100 text-blue-600 text-sm">
                    {user.gender}
                  </span>

                  <span className="px-4 py-1 rounded-full bg-green-100 text-green-600 text-sm">
                    Age: {user.age}
                  </span>

                  <span className="px-4 py-1 rounded-full bg-purple-100 text-purple-600 text-sm">
                    {user.role}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Basic Information
              </h2>

              <div className="space-y-3 text-gray-600">
                <p>
                  <span className="font-semibold">Email:</span> {user.email}
                </p>
                <p>
                  <span className="font-semibold">Phone:</span> {user.phone}
                </p>
                <p>
                  <span className="font-semibold">Age:</span> {user.age}
                </p>
                <p>
                  <span className="font-semibold">Gender:</span> {user.gender}
                </p>
                <p>
                  <span className="font-semibold">Role:</span> {user.role}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Address Information
              </h2>

              <div className="space-y-3 text-gray-600">
                <p>
                  <span className="font-semibold">Address:</span>{" "}
                  {user.address?.address}
                </p>

                <p>
                  <span className="font-semibold">City:</span>{" "}
                  {user.address?.city}
                </p>

                <p>
                  <span className="font-semibold">State:</span>{" "}
                  {user.address?.state}
                </p>

                <p>
                  <span className="font-semibold">Country:</span>{" "}
                  {user.address?.country}
                </p>
              </div>
            </div>

            {/* COMPANY */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Company Information
              </h2>

              <div className="space-y-3 text-gray-600">
                <p>
                  <span className="font-semibold">Company:</span>{" "}
                  {user.company?.name}
                </p>

                <p>
                  <span className="font-semibold">Department:</span>{" "}
                  {user.company?.department}
                </p>

                <p>
                  <span className="font-semibold">Title:</span>{" "}
                  {user.company?.title}
                </p>
              </div>
            </div>

            {/* ADDITIONAL */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Additional Information
              </h2>

              <div className="space-y-3 text-gray-600">
                <p>
                  <span className="font-semibold">Birth Date:</span>{" "}
                  {user.birthDate}
                </p>

                <p>
                  <span className="font-semibold">University:</span>{" "}
                  {user.university}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default UserDetails;
