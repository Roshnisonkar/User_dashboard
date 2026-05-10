import { useNavigate } from "react-router-dom";
import Button from "../common/Button";

import { FaEye, FaEdit, FaTrash, FaUsersSlash } from "react-icons/fa";

const UserTable = ({ users, onEdit, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div className="w-full overflow-x-auto bg-white rounded-2xl shadow-sm border border-gray-100">
      <table className="w-full min-w-[850px]">
        {/* TABLE HEADER */}
        <thead className="bg-gray-100">
          <tr>
            <th className="text-left px-4 py-4 text-sm font-semibold whitespace-nowrap">
              Avatar
            </th>

            <th className="text-left px-4 py-4 text-sm font-semibold whitespace-nowrap">
              Full Name
            </th>

            <th className="text-left px-4 py-4 text-sm font-semibold whitespace-nowrap">
              Email
            </th>

            <th className="text-left px-4 py-4 text-sm font-semibold whitespace-nowrap">
              Phone
            </th>

            <th className="text-left px-4 py-4 text-sm font-semibold whitespace-nowrap">
              Company
            </th>

            <th className="text-left px-4 py-4 text-sm font-semibold whitespace-nowrap">
              Role
            </th>

            <th className="text-left px-4 py-4 text-sm font-semibold whitespace-nowrap">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {users.length > 0 ? (
            users.map((user) => (
              <tr
                key={user.id}
                className="border-t border-gray-100 hover:bg-gray-50 transition"
              >
                <td className="px-4 py-4 whitespace-nowrap">
                  <img
                    src={user.image}
                    alt="user"
                    className="w-12 h-12 rounded-full object-cover border"
                  />
                </td>

                <td className="px-4 py-4 font-medium text-sm whitespace-nowrap">
                  {user.firstName} {user.lastName}
                </td>

                <td className="px-4 py-4 text-sm whitespace-nowrap">
                  {user.email}
                </td>

                <td className="px-4 py-4 text-sm whitespace-nowrap">
                  {user.phone}
                </td>

                <td className="px-4 py-4 text-sm whitespace-nowrap">
                  {user.company?.name}
                </td>

                <td className="px-4 py-4 text-sm capitalize whitespace-nowrap">
                  {user.role || "user"}
                </td>

                <td className="whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <Button
                      className="rounded-full cursor-pointer"
                      onClick={() => navigate(`/user/${user.id}`)}
                    >
                      <FaEye size={18} />
                    </Button>

                    <Button
                      className="rounded-full cursor-pointer"
                      onClick={() => onEdit(user)}
                    >
                      <FaEdit size={18} />
                    </Button>

                    <Button
                      className="rounded-full cursor-pointer"
                      onClick={() => onDelete(user.id)}
                    >
                      <FaTrash size={18} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
            <td colSpan="7" className="py-14">
              <div className="flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gray-100 mb-4">
                  <FaUsersSlash className="text-3xl text-gray-400" />
                </div>

                <h2 className="text-lg font-semibold text-gray-700">
                  No Users Found
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Try changing filters or add a new user.
                </p>
              </div>
            </td>
          </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
