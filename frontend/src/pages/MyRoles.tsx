import { useEffect, useMemo, useState } from "react";
import { Search, Users, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";
import SummaryCard from "../components/common/SummaryCard";
import ViewRoleModal from "../components/modals/ViewRoleModal";

import { getRoles } from "../services/roleService";

function MyRoles() {
  const navigate = useNavigate();

  const [roles, setRoles] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState<any>(null);

  useEffect(() => {
    loadRoles();
  }, []);

  async function loadRoles() {
    try {
      const data = await getRoles();
      setRoles(data);
    } catch (err) {
      console.error(err);
    }
  }

  const filteredRoles = roles.filter((role) => {
    return (
      String(role.role_code)
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      String(role.job_title)
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      String(role.client)
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  });

  const summary = useMemo(() => {
    return {
      assignedRoles: roles.length,
      targetProfiles: roles.reduce(
        (sum: number, role: any) => sum + (role.target_profiles ?? 0),
        0
      ),
      candidatesAdded: roles.reduce(
        (sum: number, role: any) => sum + (role.candidates_added ?? 0),
        0
      ),
      submitted: roles.reduce(
        (sum: number, role: any) => sum + (role.submitted ?? 0),
        0
      ),
    };
  }, [roles]);

  return (
    <MainLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold">My Roles</h1>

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
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg pl-10 pr-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="bg-white rounded-xl shadow overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="text-left px-6 py-4">Role ID</th>
                <th className="text-left px-6 py-4">Job Title</th>
                <th className="text-left px-6 py-4">Client</th>
                <th className="text-center px-6 py-4">Status</th>
                <th className="text-center px-6 py-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredRoles.map((role: any) => (
                <tr
                  key={role.id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="px-6 py-4">
                    {role.role_code}
                  </td>

                  <td className="px-6 py-4 font-medium">
                    {role.job_title}
                  </td>

                  <td className="px-6 py-4">
                    {role.client}
                  </td>

                  <td className="text-center px-6 py-4">
                    {role.status}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">

                      <button
                        onClick={() => {
                          setSelectedRole(role);
                          setShowViewModal(true);
                        }}
                        className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-3 py-2 rounded-lg"
                      >
                        <Eye size={16} />
                        Details
                      </button>

                      <button
                        onClick={() =>
                          navigate(
                            `/candidate-tracker/${role.role_code}`
                          )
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