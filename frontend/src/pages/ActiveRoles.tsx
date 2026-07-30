import { useState } from "react";
import MainLayout from "../components/layout/MainLayout";

import AddRoleModal from "../components/modals/AddRoleModal";
import ViewRoleModal from "../components/modals/ViewRoleModal";
import DeleteRoleModal from "../components/modals/DeleteRoleModal";
import { useEffect } from "react";


import {
  getRoles,
  createRole,
  updateRole,
} from "../services/roleService";

import {
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

type Role = {
  id: string;
  title: string;
  client: string;
  recruiter: string;
  hiringManager: string;
  experience: string;
  budget: string;
  location: string;
  status: string;
  jobDescription: string;

  employmentType?: string;
  positions?: number;
  skills?: string;
  jdFileName?: string;
  jdFile?: string;
};

function ActiveRoles() {

  const [roles, setRoles] = useState<Role[]>([]);

  const [search, setSearch] =
    useState("");

  const [showAddModal, setShowAddModal] =
    useState(false);

  const [showViewModal, setShowViewModal] =
    useState(false);

  const [showDeleteModal, setShowDeleteModal] =
    useState(false);

  const [selectedRole, setSelectedRole] =
    useState<Role | null>(null);

const loadRoles = async () => {

  try {

    const data = await getRoles();

    const formatted = data.map((role: any) => ({

      id: role.id,

      title: role.job_title,

      client: role.client,

      recruiter: role.recruiter,

      hiringManager: "",

      experience: "",

      budget: "",

      location: "",

      status: role.status,

      employmentType: "",

      positions: 1,

      skills: "",

      jobDescription: role.job_description || "",

      jdFileName: role.jd_file_name || "",

      jdFile: role.jd_file_path || "",

    }));

    setRoles(formatted);

  } catch (err: any) {

  console.error("Save Role Error:", err);

  if (err instanceof Error) {
    alert(err.message);
  } else {
    alert("Unknown error");
  }

}

};

useEffect(() => {

  loadRoles();

}, []);
  

  // ---------------- SAVE ROLE ----------------

  const handleSaveRole = async (
  role: Omit<Role, "id">
) => {

  try {

    if (selectedRole) {

      await updateRole(selectedRole.id as any, {

  job_title: role.title,

  client: role.client,

  recruiter: role.recruiter,

  status: role.status,

  job_description: role.jobDescription,

  jd_file: role.jdFile,

  jd_file_name: role.jdFileName,

});

    } else {

      await createRole({

  job_title: role.title,

  client: role.client,

  recruiter: role.recruiter,

  status: role.status,

  job_description: role.jobDescription,

  jd_file: role.jdFile,

  jd_file_name: role.jdFileName,

  user_id: 1

});
    }

    await loadRoles();

    setSelectedRole(null);

    setShowAddModal(false);

  } catch (err: any) {

  console.error("SAVE ERROR", err);

  if (err instanceof Error) {
    alert(err.message);
  } else {
    alert("Unknown error");
  }

}
};

    // ---------------- DELETE ROLE ----------------

  const handleDeleteRole = async () => {

  if (!selectedRole) return;

  try {

    await fetch(
      `http://127.0.0.1:5000/api/roles/${selectedRole.id}`,
      {
        method: "DELETE",
      }
    );

    await loadRoles();

    setShowDeleteModal(false);

    setSelectedRole(null);

  } catch (error) {

    console.error(error);

    alert("Unable to delete role.");

  }

};

  // ---------------- SEARCH ----------------

  const filteredRoles = roles.filter((role) =>

  String(role.id)
    .toLowerCase()
    .includes(search.toLowerCase()) ||

  role.title
    .toLowerCase()
    .includes(search.toLowerCase()) ||

  role.client
    .toLowerCase()
    .includes(search.toLowerCase()) ||

  role.recruiter
    .toLowerCase()
    .includes(search.toLowerCase()) ||

  role.status
    .toLowerCase()
    .includes(search.toLowerCase())

);

  return (

    <MainLayout>

      <div className="p-6">

        {/* Header */}

        <div className="flex justify-between items-center mb-6">

          <div>

            <h1 className="text-3xl font-bold">
              Active Roles
            </h1>

            <p className="text-gray-500 mt-1">
              Manage all hiring requirements
            </p>

          </div>

          <button

            onClick={() => {

              setSelectedRole(null);

              setShowAddModal(true);

            }}

            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl flex items-center gap-2"

          >

            <Plus size={18} />

            Add Role

          </button>

        </div>

        {/* Search */}

        <div className="relative w-96 mb-6">

          <Search

            size={18}

            className="absolute left-3 top-3 text-gray-400"

          />

          <input

            type="text"

            value={search}

            onChange={(e) =>
              setSearch(e.target.value)
            }

            placeholder="Search by Role ID, Job Title, Client..."

            className="w-full border rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"

          />

        </div>

        {/* Table */}

        <div className="bg-white rounded-xl shadow overflow-x-auto">

          <table className="min-w-full">

            <thead className="bg-slate-100">

              <tr>

                <th className="text-left px-6 py-4">
                  Role ID
                </th>

                <th className="text-left px-6 py-4">
                  Job Title
                </th>

                <th className="text-left px-6 py-4">
                  Client
                </th>

                <th className="text-left px-6 py-4">
                  Recruiter
                </th>

                <th className="text-left px-6 py-4">
                  Status
                </th>

                <th className="text-center px-6 py-4">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>
            {filteredRoles.map((role) => (

  <tr
    key={role.id}
    className="border-b hover:bg-slate-50 transition"
  >

    <td className="px-6 py-4">
      {role.id}
    </td>

    <td className="px-6 py-4 font-medium">
      {role.title}
    </td>

    <td className="px-6 py-4">
      {role.client}
    </td>

    <td className="px-6 py-4">
      {role.recruiter}
    </td>

    <td className="px-6 py-4">

      <span
        className={`px-3 py-1 rounded-full text-xs font-semibold
        ${
          role.status === "Open"
            ? "bg-green-100 text-green-700"
            : role.status === "Hold"
            ? "bg-yellow-100 text-yellow-700"
            : "bg-red-100 text-red-700"
        }`}
      >

        {role.status}

      </span>

    </td>

    <td className="px-6 py-4">

      <div className="flex justify-center gap-2">

        {/* VIEW */}

        <button

          onClick={() => {

            setSelectedRole(role);

            setShowViewModal(true);

          }}

          className="bg-sky-600 hover:bg-sky-700 text-white p-2 rounded-lg"

          title="View"

        >

          <Eye size={17} />

        </button>

        {/* EDIT */}

        <button

          onClick={() => {

            setSelectedRole(role);

            setShowAddModal(true);

          }}

          className="bg-yellow-500 hover:bg-yellow-600 text-white p-2 rounded-lg"

          title="Edit"

        >

          <Pencil size={17} />

        </button>

        {/* DELETE */}

        <button

          onClick={() => {

            setSelectedRole(role);

            setShowDeleteModal(true);

          }}

          className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg"

          title="Delete"

        >

          <Trash2 size={17} />

        </button>

      </div>

    </td>

  </tr>

))}

</tbody>

</table>

</div>
      {/* ---------------- ADD ROLE MODAL ---------------- */}

      {showAddModal && (

        <AddRoleModal

          initialData={

            selectedRole
              ? {
                  title: selectedRole.title,
                  client: selectedRole.client,
                  recruiter: selectedRole.recruiter,
                  hiringManager:
                    selectedRole.hiringManager,
                  experience:
                    selectedRole.experience,
                  budget:
                    selectedRole.budget,
                  location:
                    selectedRole.location,
                  status:
                    selectedRole.status,
                  jobDescription:
                    selectedRole.jobDescription,
                }
              : undefined

          }

          isEdit={selectedRole !== null}

          onClose={() => {

            setShowAddModal(false);

            setSelectedRole(null);

          }}

          onSave={handleSaveRole}

        />

      )}

      {/* ---------------- VIEW ROLE ---------------- */}

      {showViewModal && selectedRole && (

        <ViewRoleModal

          role={selectedRole}

          onClose={() => {

            setShowViewModal(false);

            setSelectedRole(null);

          }}

        />

      )}

      {/* ---------------- DELETE ROLE ---------------- */}

      {showDeleteModal && (

        <DeleteRoleModal

          role={selectedRole}

          onClose={() => {

            setShowDeleteModal(false);

            setSelectedRole(null);

          }}

          onDelete={handleDeleteRole}

        />

      )}

      </div>

    </MainLayout>

  );

}

export default ActiveRoles;
            

