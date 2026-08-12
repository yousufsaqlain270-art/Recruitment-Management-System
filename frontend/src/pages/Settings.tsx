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


// =====================================================
// SETTINGS
// =====================================================

function Settings() {

  // =====================================================
  // CURRENT USER
  // =====================================================

  const currentUser = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const isSuperuser =
    currentUser?.role === "Superuser";


  // =====================================================
  // STATES
  // =====================================================

  const [users, setUsers] = useState<User[]>([]);

  const [showAddUser, setShowAddUser] =
    useState(false);

  const [editingUser, setEditingUser] =
    useState<User | null>(null);

  const [resettingUser, setResettingUser] =
    useState<User | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState("");


  // =====================================================
  // ADD USER FORM
  // =====================================================

  const [form, setForm] =
    useState<CreateUserData>({
      full_name: "",
      username: "",
      email: "",
      password: "",
      role: "Recruiter",
    });


  // =====================================================
  // EDIT USER FORM
  // =====================================================

  const [editForm, setEditForm] =
    useState<UpdateUserData>({
      full_name: "",
      username: "",
      email: "",
      role: "Recruiter",
    });


  // =====================================================
  // RESET PASSWORD
  // =====================================================

  const [newPassword, setNewPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");


  // =====================================================
  // LOAD USERS
  // =====================================================

  const loadUsers = async () => {

    // Recruiters should never load user data
    if (!isSuperuser) {

      setLoading(false);

      return;
    }

    try {

      setLoading(true);

      setError("");

      const data = await getUsers();

      setUsers(data);

    } catch (err: any) {

      console.error(err);

      setError(
        err?.message ||
        "Unable to load users."
      );

    } finally {

      setLoading(false);

    }
  };


  useEffect(() => {

    if (isSuperuser) {
      loadUsers();
    } else {
      setLoading(false);
    }

  }, [isSuperuser]);


  // =====================================================
  // FORM CHANGE
  // =====================================================

  const handleChange = (
    field: keyof CreateUserData,
    value: string
  ) => {

    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

  };


  // =====================================================
  // ADD USER
  // =====================================================

  const handleAddUser = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    if (!isSuperuser) {
      return;
    }

    setError("");

    if (
      !form.full_name.trim() ||
      !form.username.trim() ||
      !form.email.trim() ||
      !form.password.trim()
    ) {

      setError(
        "Please fill all required fields."
      );

      return;
    }

    try {

      setSaving(true);

      await createUser({
        ...form,

        // V1: Only create Recruiter accounts
        role: "Recruiter",
      });

      setForm({
        full_name: "",
        username: "",
        email: "",
        password: "",
        role: "Recruiter",
      });

      setShowAddUser(false);

      await loadUsers();

    } catch (err: any) {

      console.error(err);

      setError(
        err?.message ||
        "Unable to create user."
      );

    } finally {

      setSaving(false);

    }
  };


  // =====================================================
  // OPEN EDIT
  // =====================================================

  const openEditUser = (user: User) => {

    if (user.role === "Superuser") {

      alert(
        "Superuser accounts cannot be edited."
      );

      return;
    }

    setError("");

    setEditForm({
      full_name: user.full_name,
      username: user.username,
      email: user.email,
      role: "Recruiter",
    });

    setEditingUser(user);
  };


  // =====================================================
  // EDIT USER
  // =====================================================

  const handleEditUser = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    if (!editingUser) return;

    try {

      setSaving(true);

      await updateUser(
        editingUser.id,
        {
          ...editForm,
          role: "Recruiter",
        }
      );

      setEditingUser(null);

      await loadUsers();

      alert(
        "Recruiter details updated successfully."
      );

    } catch (err: any) {

      console.error(err);

      alert(
        err?.message ||
        "Unable to update user."
      );

    } finally {

      setSaving(false);

    }
  };


  // =====================================================
  // OPEN RESET PASSWORD
  // =====================================================

  const openResetPassword = (
    user: User
  ) => {

    if (user.role === "Superuser") {

      alert(
        "Superuser passwords cannot be reset from this screen."
      );

      return;
    }

    setNewPassword("");

    setConfirmPassword("");

    setResettingUser(user);
  };


  // =====================================================
  // RESET PASSWORD
  // =====================================================

  const handleResetPassword = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    if (!resettingUser) return;

    if (newPassword.length < 6) {

      alert(
        "Password must be at least 6 characters."
      );

      return;
    }

    if (
      newPassword !== confirmPassword
    ) {

      alert(
        "Passwords do not match."
      );

      return;
    }

    try {

      setSaving(true);

      await resetUserPassword(
        resettingUser.id,
        newPassword
      );

      setResettingUser(null);

      setNewPassword("");

      setConfirmPassword("");

      alert(
        `Password reset successfully for ${resettingUser.full_name}.`
      );

    } catch (err: any) {

      console.error(err);

      alert(
        err?.message ||
        "Unable to reset password."
      );

    } finally {

      setSaving(false);

    }
  };


  // =====================================================
  // DELETE USER
  // =====================================================

  const handleDeleteUser = async (
    user: User
  ) => {

    if (!isSuperuser) {
      return;
    }

    if (user.role === "Superuser") {

      alert(
        "Superuser accounts cannot be deleted."
      );

      return;
    }

    if (
      currentUser &&
      currentUser.id === user.id
    ) {

      alert(
        "You cannot delete the currently logged-in user."
      );

      return;
    }

    const confirmed =
      window.confirm(
        `Delete recruiter "${user.full_name}"?`
      );

    if (!confirmed) return;

    try {

      await deleteUser(user.id);

      await loadUsers();

    } catch (err: any) {

      console.error(err);

      alert(
        err?.message ||
        "Unable to delete user."
      );

    }
  };


  // =====================================================
  // RECRUITER VIEW
  // =====================================================

  if (!isSuperuser) {

    return (

      <MainLayout>

        <div className="p-6">

          <h1 className="text-3xl font-bold">
            Settings
          </h1>

          <p className="text-gray-500 mt-1">
            Manage your RMS settings
          </p>

          <div className="mt-8 bg-white rounded-xl shadow p-8">

            <h2 className="text-xl font-semibold">
              Settings
            </h2>

            <p className="text-gray-500 mt-2">
              User management is available only to administrators.
            </p>

          </div>

        </div>

      </MainLayout>

    );
  }


  // =====================================================
  // SUPERUSER VIEW
  // =====================================================

  return (

    <MainLayout>

      <div className="p-6">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="flex items-center justify-between mb-8">

          <div>

            <h1 className="text-3xl font-bold">
              Settings
            </h1>

            <p className="text-gray-500 mt-1">
              Manage RMS users and recruiters
            </p>

          </div>

          <button
            onClick={() => {

              setError("");

              setForm({
                full_name: "",
                username: "",
                email: "",
                password: "",
                role: "Recruiter",
              });

              setShowAddUser(true);

            }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-lg"
          >
            + Add User
          </button>

        </div>


        {/* =================================================
            ERROR
        ================================================= */}

        {error && (

          <div className="mb-6 bg-red-50 border border-red-200 text-red-600 rounded-lg px-4 py-3">

            {error}

          </div>

        )}


        {/* =================================================
            USER MANAGEMENT
        ================================================= */}

        <div className="bg-white rounded-xl shadow">

          <div className="px-6 py-5 border-b">

            <h2 className="text-xl font-semibold">
              User Management
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Manage recruiter accounts and login access.
            </p>

          </div>


          {/* =================================================
              TABLE
          ================================================= */}

          <div className="overflow-x-auto">

            {loading ? (

              <div className="text-center py-10 text-gray-500">
                Loading users...
              </div>

            ) : users.length === 0 ? (

              <div className="text-center py-10 text-gray-500">
                No users found.
              </div>

            ) : (

              <table className="min-w-full text-sm">

                <thead className="bg-slate-100">

                  <tr>

                    <th className="px-6 py-3 text-left">
                      Full Name
                    </th>

                    <th className="px-6 py-3 text-left">
                      Username
                    </th>

                    <th className="px-6 py-3 text-left">
                      Email
                    </th>

                    <th className="px-6 py-3 text-left">
                      Role
                    </th>

                    <th className="px-6 py-3 text-center">
                      Actions
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {users.map((user) => (

                    <tr
                      key={user.id}
                      className="border-b hover:bg-slate-50"
                    >

                      <td className="px-6 py-4 font-medium">
                        {user.full_name}
                      </td>

                      <td className="px-6 py-4">
                        {user.username}
                      </td>

                      <td className="px-6 py-4">
                        {user.email}
                      </td>

                      <td className="px-6 py-4">

                        <span
                          className={
                            user.role === "Superuser"
                              ? "bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold"
                              : "bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold"
                          }
                        >
                          {user.role}
                        </span>

                      </td>

                      <td className="px-6 py-4">

                        {user.role === "Superuser" ? (

                          <div className="text-center text-gray-400 text-xs">
                            Protected
                          </div>

                        ) : (

                          <div className="flex justify-center gap-2">

                            <button
                              onClick={() =>
                                openEditUser(user)
                              }
                              className="bg-yellow-100 hover:bg-yellow-200 text-yellow-700 px-3 py-1.5 rounded-lg font-medium"
                            >
                              Edit
                            </button>

                            <button
                              onClick={() =>
                                openResetPassword(user)
                              }
                              className="bg-blue-100 hover:bg-blue-200 text-blue-700 px-3 py-1.5 rounded-lg font-medium"
                            >
                              Reset Password
                            </button>

                            <button
                              onClick={() =>
                                handleDeleteUser(user)
                              }
                              className="bg-red-100 hover:bg-red-200 text-red-700 px-3 py-1.5 rounded-lg font-medium"
                            >
                              Delete
                            </button>

                          </div>

                        )}

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            )}

          </div>

        </div>


        {/* =================================================
            ADD USER MODAL
        ================================================= */}

        {showAddUser && (

          <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-6 z-50">

            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">

              <div className="px-6 py-5 border-b flex items-center justify-between">

                <div>

                  <h2 className="text-xl font-bold">
                    Add Recruiter
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Create a new RMS recruiter account
                  </p>

                </div>

                <button
                  onClick={() =>
                    setShowAddUser(false)
                  }
                  className="text-gray-400 hover:text-gray-700 text-xl"
                >
                  ✕
                </button>

              </div>


              <form
                onSubmit={handleAddUser}
                className="p-6"
              >

                {/* Full Name */}

                <div className="mb-4">

                  <label className="block font-medium mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    value={form.full_name}
                    onChange={(e) =>
                      handleChange(
                        "full_name",
                        e.target.value
                      )
                    }
                    placeholder="Enter full name"
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />

                </div>


                {/* Username */}

                <div className="mb-4">

                  <label className="block font-medium mb-2">
                    Username
                  </label>

                  <input
                    type="text"
                    value={form.username}
                    onChange={(e) =>
                      handleChange(
                        "username",
                        e.target.value
                      )
                    }
                    placeholder="Enter username"
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />

                </div>


                {/* Email */}

                <div className="mb-4">

                  <label className="block font-medium mb-2">
                    Email
                  </label>

                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      handleChange(
                        "email",
                        e.target.value
                      )
                    }
                    placeholder="Enter email"
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />

                </div>


                {/* Password */}

                <div className="mb-6">

                  <label className="block font-medium mb-2">
                    Initial Password
                  </label>

                  <input
                    type="password"
                    value={form.password}
                    onChange={(e) =>
                      handleChange(
                        "password",
                        e.target.value
                      )
                    }
                    placeholder="Minimum 6 characters"
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />

                </div>


                <div className="flex justify-end gap-3">

                  <button
                    type="button"
                    onClick={() =>
                      setShowAddUser(false)
                    }
                    className="px-5 py-3 border rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="px-5 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-lg"
                  >
                    {saving
                      ? "Creating..."
                      : "Create Recruiter"}
                  </button>

                </div>

              </form>

            </div>

          </div>

        )}


        {/* =================================================
            EDIT USER MODAL
        ================================================= */}

        {editingUser && (

          <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-6 z-50">

            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">

              <div className="px-6 py-5 border-b flex items-center justify-between">

                <div>

                  <h2 className="text-xl font-bold">
                    Edit Recruiter
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Update recruiter account details
                  </p>

                </div>

                <button
                  onClick={() =>
                    setEditingUser(null)
                  }
                  className="text-gray-400 hover:text-gray-700 text-xl"
                >
                  ✕
                </button>

              </div>


              <form
                onSubmit={handleEditUser}
                className="p-6"
              >

                <div className="mb-4">

                  <label className="block font-medium mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    value={editForm.full_name}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        full_name: e.target.value,
                      })
                    }
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />

                </div>


                <div className="mb-4">

                  <label className="block font-medium mb-2">
                    Username
                  </label>

                  <input
                    type="text"
                    value={editForm.username}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        username: e.target.value,
                      })
                    }
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />

                </div>


                <div className="mb-6">

                  <label className="block font-medium mb-2">
                    Email
                  </label>

                  <input
                    type="email"
                    value={editForm.email}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        email: e.target.value,
                      })
                    }
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />

                </div>


                <div className="flex justify-end gap-3">

                  <button
                    type="button"
                    onClick={() =>
                      setEditingUser(null)
                    }
                    className="px-5 py-3 border rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="px-5 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-lg"
                  >
                    {saving
                      ? "Saving..."
                      : "Save Changes"}
                  </button>

                </div>

              </form>

            </div>

          </div>

        )}


        {/* =================================================
            RESET PASSWORD MODAL
        ================================================= */}

        {resettingUser && (

          <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-6 z-50">

            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">

              <div className="px-6 py-5 border-b flex items-center justify-between">

                <div>

                  <h2 className="text-xl font-bold">
                    Reset Password
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    {resettingUser.full_name}
                  </p>

                </div>

                <button
                  onClick={() =>
                    setResettingUser(null)
                  }
                  className="text-gray-400 hover:text-gray-700 text-xl"
                >
                  ✕
                </button>

              </div>


              <form
                onSubmit={handleResetPassword}
                className="p-6"
              >

                <div className="mb-4">

                  <label className="block font-medium mb-2">
                    New Password
                  </label>

                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) =>
                      setNewPassword(e.target.value)
                    }
                    placeholder="Minimum 6 characters"
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />

                </div>


                <div className="mb-6">

                  <label className="block font-medium mb-2">
                    Confirm New Password
                  </label>

                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(e.target.value)
                    }
                    placeholder="Enter password again"
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />

                </div>


                <div className="flex justify-end gap-3">

                  <button
                    type="button"
                    onClick={() =>
                      setResettingUser(null)
                    }
                    className="px-5 py-3 border rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="px-5 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-lg"
                  >
                    {saving
                      ? "Resetting..."
                      : "Reset Password"}
                  </button>

                </div>

              </form>

            </div>

          </div>

        )}

      </div>

    </MainLayout>

  );
}

export default Settings;