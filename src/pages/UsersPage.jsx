import { useEffect, useMemo, useState } from "react";
import {
  getUsers,
  deleteUser,
  addUser,
  updateUser,
  searchUsers,
} from "../api/userApi";

import Loader from "../components/common/Loader";
import Button from "../components/common/Button";
import UserFilters from "../components/users/UserFilters";
import UserTable from "../components/users/UserTable";
import UserModal from "../components/users/UserModal";
import ConfirmModal from "../components/common/ConfirmModal";
import Pagination from "../components/users/Pagination";
import DashboardLayout from "../components/layout/DashboardLayout";
import toast from "react-hot-toast";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("");
  const [sortName, setSortName] = useState("");
  const [sortAge, setSortAge] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [deleteId, setDeleteId] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);

  const limit = 10;
  useEffect(() => {
    handleSearch();
  }, [search, gender, sortName, sortAge, currentPage]);

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const skip = (currentPage - 1) * limit;

      const data = await getUsers(limit, skip);

      setUsers(data.users || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  const handleSearch = async () => {
    try {
      setLoading(true);

      let data;

      const skip = (currentPage - 1) * limit;

      // SEARCH API
      if (search.trim()) {
        data = await searchUsers(search);
      } else {
        data = await getUsers(limit, skip);
      }

      let updatedUsers = data.users || [];

      // GENDER FILTER
      if (gender) {
        updatedUsers = updatedUsers.filter(
          (user) => user.gender.toLowerCase() === gender.toLowerCase(),
        );
      }

      // SORT NAME
      if (sortName === "asc") {
        updatedUsers.sort((a, b) => a.firstName.localeCompare(b.firstName));
      }

      if (sortName === "desc") {
        updatedUsers.sort((a, b) => b.firstName.localeCompare(a.firstName));
      }

      // SORT AGE
      if (sortAge === "asc") {
        updatedUsers.sort((a, b) => a.age - b.age);
      }

      if (sortAge === "desc") {
        updatedUsers.sort((a, b) => b.age - a.age);
      }

      setUsers(updatedUsers);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

const handleDelete = async () => {
  try {
    await deleteUser(deleteId);

    setUsers((prev) =>
      prev.filter((user) => user.id !== deleteId)
    );

    setDeleteId(null);

    toast.success("User deleted successfully");
    
  } catch (error) {
    console.log(error);

    toast.error("Failed to delete user");
  }
};

  const handleSubmit = async (formData) => {
    try {
      if (editingUser) {
        const updatedUser = await updateUser(editingUser.id, formData);

        setUsers((prev) =>
          prev.map((user) => (user.id === editingUser.id ? updatedUser : user)),
        );
      } else {
        const newUser = await addUser(formData);

        setUsers((prev) => [newUser, ...prev]);
      }

      setShowModal(false);
      setEditingUser(null);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-100 p-1 md:p-1">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                User Management Dashboard
              </h1>

              <p className="text-gray-500 mt-1">
                Manage users, roles and information
              </p>
            </div>

            <Button
              className="bg-black text-white"
              onClick={() => {
                setEditingUser(null);
                setShowModal(true);
              }}
            >
              Add User
            </Button>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6">
            <UserFilters
              search={search}
              setSearch={setSearch}
              gender={gender}
              setGender={setGender}
              sortName={sortName}
              setSortName={setSortName}
              sortAge={sortAge}
              setSortAge={setSortAge}
            />
          </div>

          <div className="relative">
            {loading && (
              <div className="absolute inset-0 bg-white/70 backdrop-blur-sm z-10 flex items-center justify-center rounded-2xl">
                <Loader />
              </div>
            )}

            <UserTable
              users={users}
              onEdit={(user) => {
                setEditingUser(user);
                setShowModal(true);
              }}
              onDelete={(id) => setDeleteId(id)}
            />
          </div>

          {users.length > 0 && (
            <div className="mt-6 flex justify-center">
              <Pagination
                currentPage={currentPage}
                totalPages={10}
                setCurrentPage={setCurrentPage}
              />
            </div>
          )}

          {showModal && (
            <UserModal
              isOpen={showModal}
              onClose={() => {
                setShowModal(false);
                setEditingUser(null);
              }}
              onSubmit={handleSubmit}
              editingUser={editingUser}
            />
          )}

          {deleteId && (
            <ConfirmModal
              isOpen={!!deleteId}
              title="Delete User"
              message="Are you sure you want to delete this user?"
              onConfirm={handleDelete}
              onClose={() => setDeleteId(null)}
            />
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Users;
