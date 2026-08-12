import { useEffect, useState } from "react";

import MainLayout from "../components/layout/MainLayout";

import AddRoleModal from "../components/modals/AddRoleModal";
import ViewRoleModal from "../components/modals/ViewRoleModal";
import DeleteRoleModal from "../components/modals/DeleteRoleModal";

import {
  getRoles,
  createRole,
  updateRole,
  deleteRole,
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

  // =====================================================
  // STATE
  // =====================================================

  const [roles, setRoles] =
    useState<Role[]>([]);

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

  const [loading, setLoading] =
    useState(true);


  // =====================================================
  // LOAD ROLES
  // =====================================================

  const loadRoles = async () => {

    try {

      setLoading(true);

      const data = await getRoles();

      console.log(
        "ROLES FROM BACKEND:",
        data
      );


      const formatted: Role[] =
        data.map((role: any) => ({

          // -----------------------------
          // BASIC DETAILS
          // -----------------------------

          id: String(role.id),

          title:
            role.job_title || "",

          client:
            role.client || "",

          recruiter:
            role.recruiter || "",


          // -----------------------------
          // NEW ROLE DETAILS
          // -----------------------------

          hiringManager:
            role.hiring_manager || "",

          experience:
            role.experience || "",

          budget:
            role.budget || "",

          location:
            role.location || "",


          // -----------------------------
          // STATUS
          // -----------------------------

          status:
            role.status || "Open",


          // -----------------------------
          // OTHER DETAILS
          // -----------------------------

          employmentType:
            role.employment_type || "",

          positions:
            role.positions || 1,

          skills:
            role.skills || "",


          // -----------------------------
          // JOB DESCRIPTION
          // -----------------------------

          jobDescription:
            role.job_description || "",


          // -----------------------------
          // JD FILE
          // -----------------------------

          jdFileName:
            role.jd_file_name || "",

          jdFile:
            role.jd_file || "",

        }));


      setRoles(formatted);

    } catch (error: any) {

      console.error(
        "LOAD ROLES ERROR:",
        error
      );

      alert(
        error?.message ||
        "Unable to load roles."
      );

    } finally {

      setLoading(false);

    }

  };


  // =====================================================
  // LOAD ON PAGE OPEN
  // =====================================================

  useEffect(() => {

    loadRoles();

  }, []);


  // =====================================================
  // SAVE / UPDATE ROLE
  // =====================================================

  const handleSaveRole = async (
    role: Omit<Role, "id">
  ) => {

    try {

      // =================================================
      // CURRENT USER
      // =================================================

      const currentUser =
        JSON.parse(
          localStorage.getItem(
            "user"
          ) || "null"
        );


      const userId =
        currentUser?.id || 1;


      // =================================================
      // PAYLOAD
      // =================================================

      const payload = {

        job_title:
          role.title,

        client:
          role.client,

        recruiter:
          role.recruiter,

        hiring_manager:
          role.hiringManager,

        experience:
          role.experience,

        budget:
          role.budget,

        location:
          role.location,

        status:
          role.status,

        job_description:
          role.jobDescription,

        jd_file:
          role.jdFile || "",

        jd_file_name:
          role.jdFileName || "",

        employment_type:
          role.employmentType || "",

        positions:
          role.positions || 1,

        skills:
          role.skills || "",

        user_id:
          userId,

      };


      console.log(
        "ROLE PAYLOAD:",
        payload
      );


      // =================================================
      // UPDATE EXISTING ROLE
      // =================================================

      if (selectedRole) {

        await updateRole(
          Number(selectedRole.id),
          payload
        );

        alert(
          "Role updated successfully."
        );

      }

      // =================================================
      // CREATE NEW ROLE
      // =================================================

      else {

        await createRole(
          payload
        );

        alert(
          "Role created successfully."
        );

      }


      // =================================================
      // REFRESH
      // =================================================

      await loadRoles();

      setSelectedRole(null);

      setShowAddModal(false);

    } catch (error: any) {

      console.error(
        "SAVE ROLE ERROR:",
        error
      );

      alert(
        error?.message ||
        "Unable to save role."
      );

    }

  };


  // =====================================================
  // DELETE ROLE
  // =====================================================

  const handleDeleteRole = async () => {

    if (!selectedRole) {

      return;

    }


    try {

      console.log(
        "Deleting role:",
        selectedRole.id
      );


      await deleteRole(
        Number(selectedRole.id)
      );


      alert(
        "Role deleted successfully."
      );


      // Refresh roles

      await loadRoles();


      // Close modal

      setShowDeleteModal(false);

      setSelectedRole(null);

    } catch (error: any) {

      console.error(
        "DELETE ROLE ERROR:",
        error
      );

      alert(
        error?.message ||
        "Unable to delete role."
      );

    }

  };


  // =====================================================
  // SEARCH
  // =====================================================

  const filteredRoles =
    roles.filter(
      (role) => {

        const searchValue =
          search.toLowerCase();


        return (

          String(role.id)
            .toLowerCase()
            .includes(searchValue)

          ||

          role.title
            .toLowerCase()
            .includes(searchValue)

          ||

          role.client
            .toLowerCase()
            .includes(searchValue)

          ||

          role.recruiter
            .toLowerCase()
            .includes(searchValue)

          ||

          role.status
            .toLowerCase()
            .includes(searchValue)

        );

      }
    );


  // =====================================================
  // RENDER
  // =====================================================

  return (

    <MainLayout>

      <div className="p-6">


        {/* ================================================= */}
        {/* HEADER */}
        {/* ================================================= */}

        <div
          className="flex justify-between items-center mb-6"
        >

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


        {/* ================================================= */}
        {/* SEARCH */}
        {/* ================================================= */}

        <div
          className="relative w-96 mb-6"
        >

          <Search
            size={18}
            className="absolute left-3 top-3 text-gray-400"
          />


          <input

            type="text"

            value={search}

            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }

            placeholder="Search by Role ID, Job Title, Client..."

            className="w-full border rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"

          />

        </div>


        {/* ================================================= */}
        {/* TABLE */}
        {/* ================================================= */}

        <div
          className="bg-white rounded-xl shadow overflow-x-auto"
        >

          {loading ? (

            <div className="text-center py-12 text-gray-500">

              Loading roles...

            </div>

          ) : (

            <table
              className="min-w-full"
            >

              <thead
                className="bg-slate-100"
              >

                <tr>

                  <th
                    className="text-left px-6 py-4"
                  >
                    Role ID
                  </th>


                  <th
                    className="text-left px-6 py-4"
                  >
                    Job Title
                  </th>


                  <th
                    className="text-left px-6 py-4"
                  >
                    Client
                  </th>


                  <th
                    className="text-left px-6 py-4"
                  >
                    Recruiter
                  </th>


                  <th
                    className="text-left px-6 py-4"
                  >
                    Status
                  </th>


                  <th
                    className="text-center px-6 py-4"
                  >
                    Actions
                  </th>

                </tr>

              </thead>


              <tbody>

                {filteredRoles.length === 0 ? (

                  <tr>

                    <td
                      colSpan={6}
                      className="text-center py-12 text-gray-500"
                    >

                      No roles found.

                    </td>

                  </tr>

                ) : (

                  filteredRoles.map(
                    (role) => (

                      <tr

                        key={role.id}

                        className="border-b hover:bg-slate-50 transition"

                      >

                        {/* ROLE ID */}

                        <td
                          className="px-6 py-4"
                        >

                          {role.id}

                        </td>


                        {/* TITLE */}

                        <td
                          className="px-6 py-4 font-medium"
                        >

                          {role.title}

                        </td>


                        {/* CLIENT */}

                        <td
                          className="px-6 py-4"
                        >

                          {role.client}

                        </td>


                        {/* RECRUITER */}

                        <td
                          className="px-6 py-4"
                        >

                          {role.recruiter}

                        </td>


                        {/* STATUS */}

                        <td
                          className="px-6 py-4"
                        >

                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              role.status ===
                              "Open"

                                ? "bg-green-100 text-green-700"

                                : role.status ===
                                  "Hold"

                                ? "bg-yellow-100 text-yellow-700"

                                : "bg-red-100 text-red-700"
                            }`}
                          >

                            {role.status}

                          </span>

                        </td>


                        {/* ACTIONS */}

                        <td
                          className="px-6 py-4"
                        >

                          <div
                            className="flex justify-center gap-2"
                          >


                            {/* VIEW */}

                            <button

                              onClick={() => {

                                setSelectedRole(
                                  role
                                );

                                setShowViewModal(
                                  true
                                );

                              }}

                              className="bg-sky-600 hover:bg-sky-700 text-white p-2 rounded-lg"

                              title="View"

                            >

                              <Eye size={17} />

                            </button>


                            {/* EDIT */}

                            <button

                              onClick={() => {

                                setSelectedRole(
                                  role
                                );

                                setShowAddModal(
                                  true
                                );

                              }}

                              className="bg-yellow-500 hover:bg-yellow-600 text-white p-2 rounded-lg"

                              title="Edit"

                            >

                              <Pencil size={17} />

                            </button>


                            {/* DELETE */}

                            <button

                              onClick={() => {

                                setSelectedRole(
                                  role
                                );

                                setShowDeleteModal(
                                  true
                                );

                              }}

                              className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg"

                              title="Delete"

                            >

                              <Trash2 size={17} />

                            </button>


                          </div>

                        </td>

                      </tr>

                    )

                  )

                )}

              </tbody>

            </table>

          )}

        </div>


        {/* ================================================= */}
        {/* ADD / EDIT ROLE MODAL */}
        {/* ================================================= */}

        {showAddModal && (

          <AddRoleModal

            initialData={

              selectedRole

                ? {

                    title:
                      selectedRole.title,

                    client:
                      selectedRole.client,

                    recruiter:
                      selectedRole.recruiter,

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

                    jdFile:
                      selectedRole.jdFile,

                    jdFileName:
                      selectedRole.jdFileName,

                  }

                : undefined

            }


            isEdit={
              selectedRole !== null
            }


            onClose={() => {

              setShowAddModal(false);

              setSelectedRole(null);

            }}


            onSave={
              handleSaveRole
            }

          />

        )}


        {/* ================================================= */}
        {/* VIEW ROLE MODAL */}
        {/* ================================================= */}

        {showViewModal &&
          selectedRole && (

            <ViewRoleModal

              role={
                selectedRole
              }

              onClose={() => {

                setShowViewModal(
                  false
                );

                setSelectedRole(
                  null
                );

              }}

            />

          )}


        {/* ================================================= */}
        {/* DELETE ROLE MODAL */}
        {/* ================================================= */}

        {showDeleteModal && (

          <DeleteRoleModal

            role={
              selectedRole
            }

            onClose={() => {

              setShowDeleteModal(
                false
              );

              setSelectedRole(
                null
              );

            }}

            onDelete={
              handleDeleteRole
            }

          />

        )}

      </div>

    </MainLayout>

  );

}


export default ActiveRoles;