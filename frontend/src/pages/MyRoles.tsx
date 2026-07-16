import { useMemo, useState } from "react";
import { Search, Users, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";
import SummaryCard from "../components/common/SummaryCard";
import ViewRoleModal from "../components/modals/ViewRoleModal";

import myRoles from "../data/myRoles";

function MyRoles() {

  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const [showViewModal, setShowViewModal] =
    useState(false);

  const [selectedRole, setSelectedRole] =
    useState<any>(null);

  const filteredRoles = myRoles.filter(
    (role) =>
      role.id
        .toLowerCase()
        .includes(search.toLowerCase()) ||

      role.title
        .toLowerCase()
        .includes(search.toLowerCase()) ||

      role.client
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  const summary = useMemo(() => {

    return {

      assignedRoles: myRoles.length,

      targetProfiles: myRoles.reduce(
        (sum, role) =>
          sum + role.targetProfiles,
        0
      ),

      candidatesAdded: myRoles.reduce(
        (sum, role) =>
          sum + role.candidatesAdded,
        0
      ),

      submitted: myRoles.reduce(
        (sum, role) =>
          sum + role.submitted,
        0
      ),

    };

  }, []);

  return (

    <MainLayout>

      <div className="p-6">

        <h1 className="text-3xl font-bold">
          My Roles
        </h1>

        <p className="text-gray-500 mb-8">
          View and track your assigned hiring requirements.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

          <SummaryCard
            title="Assigned Roles"
            value={summary.assignedRoles}
          />

          <SummaryCard
            title="Target Profiles"
            value={summary.targetProfiles}
          />

          <SummaryCard
            title="Candidates Added"
            value={summary.candidatesAdded}
          />

          <SummaryCard
            title="Profiles Submitted"
            value={summary.submitted}
          />

        </div>

        <div className="relative w-full md:w-96 mb-6">

          <Search
            size={18}
            className="absolute left-3 top-3 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search Roles..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full border rounded-lg pl-10 pr-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

        <div className="bg-white rounded-xl shadow overflow-x-auto">

          <table className="w-full">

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

                <th className="text-center px-6 py-4">
                  Target
                </th>

                <th className="text-center px-6 py-4">
                  Added
                </th>

                <th className="text-center px-6 py-4">
                  Submitted
                </th>

                <th className="text-center px-6 py-4">
                  Interviews
                </th>

                <th className="text-center px-6 py-4">
                  Offers
                </th>

                <th className="text-center px-6 py-4">
                  Joined
                </th>

                <th className="text-center px-6 py-4">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>               {filteredRoles.map((role) => (

                <tr
                  key={role.id}
                  className="border-t hover:bg-gray-50"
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

                  <td className="text-center px-6 py-4">
                    {role.targetProfiles}
                  </td>

                  <td className="text-center px-6 py-4">
                    {role.candidatesAdded}
                  </td>

                  <td className="text-center px-6 py-4">
                    {role.submitted}
                  </td>

                  <td className="text-center px-6 py-4">
                    {role.interviews}
                  </td>

                  <td className="text-center px-6 py-4">
                    {role.offers}
                  </td>

                  <td className="text-center px-6 py-4">
                    {role.joined}
                  </td>

                  <td className="px-6 py-4">

                    <div className="flex justify-center gap-2">

                      {/* DETAILS */}

                      <button

                        onClick={() => {

                          setSelectedRole({

                            id: role.id,

                            title: role.title,

                            client: role.client,

                            recruiter: "Assigned Recruiter",

                            hiringManager: "Hiring Manager",

                            experience: "Not Available",

                            budget: "Not Available",

                            location: "Not Available",

                            status: "Open",

                            jobDescription:
                              "Job Description not available.",

                          });

                          setShowViewModal(true);

                        }}

                        className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-3 py-2 rounded-lg"

                      >

                        <Eye size={16} />

                        Details

                      </button>

                      {/* CANDIDATES */}

                      <button

                        onClick={() =>
                          navigate(`/candidate-tracker/${role.id}`)
                        }

                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg"

                      >

                        <Users size={16} />

                        Candidates

                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        <div className="mt-4 text-sm text-gray-500">

          Showing {filteredRoles.length} Assigned Roles

        </div>
                {showViewModal && selectedRole && (

          <ViewRoleModal

            role={selectedRole}

            onClose={() => {

              setShowViewModal(false);

              setSelectedRole(null);

            }}

          />

        )}

      </div>

    </MainLayout>

  );

}

export default MyRoles;