import { useEffect, useState } from "react";
import Modal from "../common/Modal";
import Button from "../common/Button";
import toast from "react-hot-toast";

const UserModal = ({ isOpen, onClose, onSubmit, editingUser }) => {
  const initialState = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    role: "",
    image: "",

    address: {
      address: "",
      city: "",
      state: "",
      country: "",
    },

    company: {
      name: "",
      department: "",
      title: "",
    },
  };

  const [formData, setFormData] = useState(initialState);

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingUser) {
      setFormData({
        firstName: editingUser.firstName || "",
        lastName: editingUser.lastName || "",
        email: editingUser.email || "",
        phone: editingUser.phone || "",
        age: editingUser.age || "",
        gender: editingUser.gender || "",
        role: editingUser.role || "",
        image: editingUser.image || "",

        address: {
          address: editingUser.address?.address || "",
          city: editingUser.address?.city || "",
          state: editingUser.address?.state || "",
          country: editingUser.address?.country || "",
        },

        company: {
          name: editingUser.company?.name || "",
          department: editingUser.company?.department || "",
          title: editingUser.company?.title || "",
        },
      });
    } else {
      setFormData(initialState);
    }
  }, [editingUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes("address.")) {
      const key = name.split(".")[1];

      setFormData((prev) => ({
        ...prev,
        address: {
          ...prev.address,
          [key]: value,
        },
      }));

      return;
    }

    if (name.includes("company.")) {
      const key = name.split(".")[1];

      setFormData((prev) => ({
        ...prev,
        company: {
          ...prev.company,
          [key]: value,
        },
      }));

      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone is required";
    }

    if (!formData.age) {
      newErrors.age = "Age is required";
    }

    if (!formData.gender) {
      newErrors.gender = "Gender is required";
    }

    if (!formData.role.trim()) {
      newErrors.role = "Role is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

const handleSubmit = async (formData) => {
  try {
    const payload = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      age: Number(formData.age),
      gender: formData.gender,
      role: formData.role,
      image: formData.image,

      address: {
        address: formData.address.address,
        city: formData.address.city,
        state: formData.address.state,
        country: formData.address.country,
      },

      company: {
        name: formData.company.name,
        department: formData.company.department,
        title: formData.company.title,
      },
    };

    if (editingUser) {
      const updatedUser = await updateUser(
        editingUser.id,
        payload
      );

      setUsers((prev) =>
        prev.map((user) =>
          user.id === editingUser.id
            ? {
                ...user,
                ...payload,
              }
            : user
        )
      );
    } else {
      const newUser = await addUser(payload);

      setUsers((prev) => [newUser, ...prev]);
    }

  } catch (error) {
    console.log(error);
    throw error;
  }
};

  if (!isOpen) return null;

  return (
    <Modal title={editingUser ? "Edit User" : "Add New User"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100 shadow-sm">
          <h3 className="text-xl font-bold text-gray-800 mb-6">
            Basic Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Input
              label="First Name"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              error={errors.firstName}
            />

            <Input
              label="Last Name"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              error={errors.lastName}
            />

            <Input
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
            />

            <Input
              label="Phone Number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              error={errors.phone}
            />

            <Input
              label="Age"
              name="age"
              type="number"
              value={formData.age}
              onChange={handleChange}
              error={errors.age}
            />

            {/* GENDER */}
            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">
                Gender
              </label>

              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 focus:ring-2 focus:ring-black outline-none transition"
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>

              {errors.gender && (
                <p className="text-red-500 text-sm mt-1">{errors.gender}</p>
              )}
            </div>

            <Input
              label="Role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              error={errors.role}
            />

            <Input
              label="Profile Image URL"
              name="image"
              value={formData.image}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* ADDRESS */}
        <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100 shadow-sm">
          <h3 className="text-xl font-bold text-gray-800 mb-6">
            Address Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Input
              label="Address Line"
              name="address.address"
              value={formData.address.address}
              onChange={handleChange}
            />

            <Input
              label="City"
              name="address.city"
              value={formData.address.city}
              onChange={handleChange}
            />

            <Input
              label="State"
              name="address.state"
              value={formData.address.state}
              onChange={handleChange}
            />

            <Input
              label="Country"
              name="address.country"
              value={formData.address.country}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* COMPANY */}
        <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100 shadow-sm">
          <h3 className="text-xl font-bold text-gray-800 mb-6">
            Company Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Input
              label="Company Name"
              name="company.name"
              value={formData.company.name}
              onChange={handleChange}
            />

            <Input
              label="Department"
              name="company.department"
              value={formData.company.department}
              onChange={handleChange}
            />

            <Input
              label="Job Title"
              name="company.title"
              value={formData.company.title}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row justify-end gap-4 pt-2">
          <Button
            type="button"
            onClick={onClose}
            className="bg-gray-200 cursor-pointer hover:bg-gray-300 text-black rounded-2xl px-6 py-3"
          >
            Cancel
          </Button>

          <Button
            type="submit"
            className="bg-black cursor-pointer hover:bg-gray-900 text-white rounded-2xl px-8 py-3 shadow-lg"
          >
            {editingUser ? "Update User" : "Create User"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

const Input = ({ label, error, ...props }) => {
  return (
    <div>
      <label className="block mb-2 text-sm font-semibold text-gray-700">
        {label}
      </label>

      <input
        {...props}
        className={`
          w-full
          bg-white
          border
          rounded-2xl
          px-4
          py-3
          outline-none
          transition
          focus:ring-2
          focus:ring-black
          ${error ? "border-red-400" : "border-gray-200"}
        `}
      />

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};
export default UserModal;
