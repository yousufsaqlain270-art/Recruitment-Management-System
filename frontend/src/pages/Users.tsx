import { useEffect, useState } from "react";
import MainLayout from "../components/layout/MainLayout";

import {
  getUsers,
  createUser,
  updateUser,
  resetUserPassword,
  deleteUser,
} from "../services/userService";

import type {
  User,
  CreateUserData,
  UpdateUserData,
} from "../services/userService";

function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [resettingUser, setResettingUser] = useState<User | null>(null);

  const [error, setError] = useState("");

  // =====================================================
  // LOAD USERS
  // =====================================================

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getUsers();

      setUsers(data);
    } catch (err: any) {
      console.error(err);

      setError(
        err?.message || "Unable to load users."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // =====================================================
  // ADD USER
  // =====================================================

  const handleCreateUser = async (
    data: CreateUserData
  ) => {
    try {
      await createUser(data);

      setShowAddModal(false);

      await loadUsers();

      alert("Recruiter created successfully.");
    } catch (err: any) {
      console.error(err);

      alert(
        err?.message ||
        "Unable to create recruiter."
      );
    }
  };

  // =====================================================
  // EDIT USER
  // =====================================================

  const handleUpdateUser = async (
    data: UpdateUserData
  ) => {
    if (!editingUser) return;

    try {
      await updateUser(
        editingUser.id,
        data
      );

      setEditingUser(null);

      await loadUsers();

      alert("User updated successfully.");
    } catch (err: any) {
      console.error(err);

      alert(
        err?.message ||
        "Unable to update user."
      );
    }
  };

  // =====================================================
  // RESET PASSWORD
  // =====================================================

  const handleResetPassword = async (
    password: string
  ) => {
    if (!resettingUser) return;

    try {
      await resetUserPassword(
        resettingUser.id,
        password
      );

      setResettingUser(null);

      alert(
        `Password reset successfully for ${resettingUser.username}.`
      );
    } catch (err: any) {
      console.error(err);

      alert(
        err?.message ||
        "Unable to reset password."
      );
    }
  };

  // =====================================================
  // DELETE USER
  // =====================================================

  const handleDeleteUser = async (
    user: User
  ) => {
    if (user.role === "Superuser") {
      alert(
        "Superuser accounts cannot be deleted."
      );

      return;
    }

    const confirmed = window.confirm(
      `Delete recruiter "${user.full_name}"?`
    );

    if (!confirmed) return;

    try {
      await deleteUser(user.id);

      await loadUsers();

      alert("Recruiter deleted successfully.");
    } catch (err: any) {
      console.error(err);

      alert(
        err?.message ||
        "Unable to delete recruiter."
      );
    }
  };

  return (
    <MainLayout>
      <div className="p-6">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="flex items-center justify-between mb-8">

          <div>
            <h1 className="text-3xl font-bold">
              User Management
            </h1>

            <p className="text-gray-500 mt-1">
              Manage recruiters and user access
            </p>
          </div>

          <button
            onClick={() =>
              setShowAddModal(true)
            }
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold"
          >
            + Add Recruiter
          </button>

        </div>

        {/* =====================================================
            ERROR
        ===================================================== */}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 mb-6">
            {error}
          </div>
        )}

        {/* =====================================================
            USERS TABLE
        ===================================================== */}

        <div className="bg-white rounded-xl shadow overflow-hidden">

          <div className="overflow-x-auto">

            <table className="min-w-full text-sm">

              <thead className="bg-slate-100">

                <tr>

                  <th className="px-5 py-4 text-left">
                    Username
                  </th>

                  <th className="px-5 py-4 text-left">
                    Full Name
                  </th>

                  <th className="px-5 py-4 text-left">
                    Email
                  </th>

                  <th className="px-5 py-4 text-center">
                    Role
                  </th>

                  <th className="px-5 py-4 text-center">
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody>

                {loading ? (

                  <tr>

                    <td
                      colSpan={5}
                      className="text-center py-10 text-gray-500"
                    >
                      Loading users...
                    </td>

                  </tr>

                ) : users.length === 0 ? (

                  <tr>

                    <td
                      colSpan={5}
                      className="text-center py-10 text-gray-500"
                    >
                      No users found.
                    </td>

                  </tr>

                ) : (

                  users.map((user) => (

                    <tr
                      key={user.id}
                      className="border-b hover:bg-slate-50"
                    >

                      <td className="px-5 py-4 font-medium">
                        {user.username}
                      </td>

                      <td className="px-5 py-4">
                        {user.full_name}
                      </td>

                      <td className="px-5 py-4">
                        {user.email}
                      </td>

                      <td className="px-5 py-4 text-center">

                        <span
                          className={
                            user.role === "Superuser"
                              ? "inline-block px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-700"
                              : "inline-block px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700"
                          }
                        >
                          {user.role}
                        </span>

                      </td>

                      <td className="px-5 py-4">

                        <div className="flex justify-center gap-2">

                          {user.role !== "Superuser" && (
                            <>
                              <button
                                onClick={() =>
                                  setEditingUser(user)
                                }
                                className="px-3 py-1.5 rounded bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                              >
                                Edit
                              </button>

                              <button
                                onClick={() =>
                                  setResettingUser(user)
                                }
                                className="px-3 py-1.5 rounded bg-blue-100 text-blue-700 hover:bg-blue-200"
                              >
                                Reset Password
                              </button>

                              <button
                                onClick={() =>
                                  handleDeleteUser(user)
                                }
                                className="px-3 py-1.5 rounded bg-red-100 text-red-700 hover:bg-red-200"
                              >
                                Delete
                              </button>
                            </>
                          )}

                          {user.role === "Superuser" && (
                            <span className="text-gray-400 text-xs">
                              Protected
                            </span>
                          )}

                        </div>

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </div>

        {/* =====================================================
            ADD USER MODAL
        ===================================================== */}

        {showAddModal && (
          <AddUserModal
            onClose={() =>
              setShowAddModal(false)
            }
            onSave={handleCreateUser}
          />
        )}

        {/* =====================================================
            EDIT USER MODAL
        ===================================================== */}

        {editingUser && (
          <EditUserModal
            user={editingUser}
            onClose={() =>
              setEditingUser(null)
            }
            onSave={handleUpdateUser}
          />
        )}

        {/* =====================================================
            RESET PASSWORD MODAL
        ===================================================== */}

        {resettingUser && (
          <ResetPasswordModal
            user={resettingUser}
            onClose={() =>
              setResettingUser(null)
            }
            onSave={handleResetPassword}
          />
        )}

      </div>
    </MainLayout>
  );
}

export default Users;


// =====================================================
// ADD USER MODAL
// =====================================================

type AddUserModalProps = {
  onClose: () => void;
  onSave: (
    data: CreateUserData
  ) => void;
};

function AddUserModal({
  onClose,
  onSave,
}: AddUserModalProps) {

  const [form, setForm] =
    useState<CreateUserData>({
      full_name: "",
      username: "",
      email: "",
      password: "",
      role: "Recruiter",
    });

  const handleSubmit = (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    if (
      !form.full_name.trim() ||
      !form.username.trim() ||
      !form.email.trim() ||
      !form.password
    ) {
      alert(
        "Please fill all required fields."
      );

      return;
    }

    onSave(form);
  };

  return (
    <Modal title="Add Recruiter" onClose={onClose}>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        <Input
          label="Full Name"
          value={form.full_name}
          onChange={(value) =>
            setForm({
              ...form,
              full_name: value,
            })
          }
        />

        <Input
          label="Username"
          value={form.username}
          onChange={(value) =>
            setForm({
              ...form,
              username: value,
            })
          }
        />

        <Input
          label="Email"
          type="email"
          value={form.email}
          onChange={(value) =>
            setForm({
              ...form,
              email: value,
            })
          }
        />

        <Input
          label="Temporary Password"
          type="password"
          value={form.password}
          onChange={(value) =>
            setForm({
              ...form,
              password: value,
            })
          }
        />

        <div className="flex justify-end gap-3 pt-4">

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border rounded-lg"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Create Recruiter
          </button>

        </div>

      </form>

    </Modal>
  );
}


// =====================================================
// EDIT USER MODAL
// =====================================================

type EditUserModalProps = {
  user: User;
  onClose: () => void;
  onSave: (
    data: UpdateUserData
  ) => void;
};

function EditUserModal({
  user,
  onClose,
  onSave,
}: EditUserModalProps) {

  const [form, setForm] =
    useState<UpdateUserData>({
      full_name: user.full_name,
      username: user.username,
      email: user.email,
      role: user.role,
    });

  const handleSubmit = (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    if (
      !form.full_name.trim() ||
      !form.username.trim() ||
      !form.email.trim()
    ) {
      alert(
        "Please fill all required fields."
      );

      return;
    }

    onSave(form);
  };

  return (
    <Modal title="Edit Recruiter" onClose={onClose}>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        <Input
          label="Full Name"
          value={form.full_name}
          onChange={(value) =>
            setForm({
              ...form,
              full_name: value,
            })
          }
        />

        <Input
          label="Username"
          value={form.username}
          onChange={(value) =>
            setForm({
              ...form,
              username: value,
            })
          }
        />

        <Input
          label="Email"
          type="email"
          value={form.email}
          onChange={(value) =>
            setForm({
              ...form,
              email: value,
            })
          }
        />

        <div className="flex justify-end gap-3 pt-4">

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border rounded-lg"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Save Changes
          </button>

        </div>

      </form>

    </Modal>
  );
}


// =====================================================
// RESET PASSWORD MODAL
// =====================================================

type ResetPasswordModalProps = {
  user: User;
  onClose: () => void;
  onSave: (
    password: string
  ) => void;
};

function ResetPasswordModal({
  user,
  onClose,
  onSave,
}: ResetPasswordModalProps) {

  const [password, setPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const handleSubmit = (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    if (password.length < 6) {

      alert(
        "Password must be at least 6 characters."
      );

      return;
    }

    if (password !== confirmPassword) {

      alert(
        "Passwords do not match."
      );

      return;
    }

    onSave(password);
  };

  return (
    <Modal
      title={`Reset Password — ${user.full_name}`}
      onClose={onClose}
    >

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        <Input
          label="New Password"
          type="password"
          value={password}
          onChange={setPassword}
        />

        <Input
          label="Confirm Password"
          type="password"
          value={confirmPassword}
          onChange={setConfirmPassword}
        />

        <div className="flex justify-end gap-3 pt-4">

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border rounded-lg"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Reset Password
          </button>

        </div>

      </form>

    </Modal>
  );
}


// =====================================================
// SHARED MODAL
// =====================================================

type ModalProps = {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
};

function Modal({
  title,
  onClose,
  children,
}: ModalProps) {

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg">

        <div className="flex items-center justify-between px-6 py-4 border-b">

          <h2 className="text-xl font-semibold">
            {title}
          </h2>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 text-xl"
          >
            ×
          </button>

        </div>

        <div className="p-6">
          {children}
        </div>

      </div>

    </div>
  );
}


// =====================================================
// SHARED INPUT
// =====================================================

type InputProps = {
  label: string;
  value: string;
  type?: string;
  onChange: (
    value: string
  ) => void;
};

function Input({
  label,
  value,
  type = "text",
  onChange,
}: InputProps) {

  return (
    <div>

      <label className="block text-sm font-medium mb-1">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        className="w-full border rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
      />

    </div>
  );
}