import { useEffect, useState } from "react";

import MainLayout from "../components/layout/MainLayout";
import StatCard from "../components/common/StatCard";

import {
  getDashboardStats,
  searchCandidates,
} from "../services/dashboardService";

interface SearchCandidate {
  id: number;
  name: string;
  designation: string;
  phone: string;
  company: string;
  role: string;
  status?: string;
  resume_file_name: string;
  resume_file_path: string;
}

interface RecruiterSummary {
  recruiter: string;
  total_roles: number;
  open_roles: number;
  total_candidates: number;
  unscreened: number;
  pipeline: number;
  rejected: number;
  interview: number;
}

function Dashboard() {

  // =====================================================
  // LOGGED-IN USER
  // =====================================================

  const [userName, setUserName] =
    useState("User");


  // =====================================================
  // DASHBOARD STATS
  // =====================================================

  const [stats, setStats] = useState({

    total_roles: 0,

    open_roles: 0,

    total_candidates: 0,

    unscreened: 0,

    pipeline: 0,

    rejected: 0,

    upcoming_interviews: 0,

    recruiter_summary: [] as RecruiterSummary[],

  });


  // =====================================================
  // GLOBAL CANDIDATE SEARCH
  // =====================================================

  const [search, setSearch] =
    useState("");

  const [results, setResults] =
    useState<SearchCandidate[]>([]);

  const [loadingSearch, setLoadingSearch] =
    useState(false);


  // =====================================================
  // LOAD DASHBOARD
  // =====================================================

  useEffect(() => {

    // -----------------------------------------
    // GET LOGGED-IN USER
    // -----------------------------------------

    const storedUser =
      localStorage.getItem("user");

    if (storedUser) {

      try {

        const user =
          JSON.parse(storedUser);

        setUserName(
          user.full_name ||
          user.username ||
          "User"
        );

      } catch (err) {

        console.error(
          "Unable to read logged-in user:",
          err
        );

      }

    }

    // -----------------------------------------
    // LOAD DASHBOARD DATA
    // -----------------------------------------

    loadDashboard();

  }, []);


  // =====================================================
  // LOAD DASHBOARD STATS
  // =====================================================

  const loadDashboard = async () => {

    try {

      const data =
        await getDashboardStats();

      setStats(data);

    } catch (err) {

      console.error(
        "Unable to load dashboard:",
        err
      );

    }

  };


  // =====================================================
  // GLOBAL SEARCH
  // =====================================================

  const handleSearch = async (
    value: string
  ) => {

    setSearch(value);

    if (value.trim() === "") {

      setResults([]);

      setLoadingSearch(false);

      return;

    }

    try {

      setLoadingSearch(true);

      const data =
        await searchCandidates(value);

      setResults(data);

    } catch (err) {

      console.error(
        "Candidate search error:",
        err
      );

      setResults([]);

    } finally {

      setLoadingSearch(false);

    }

  };


  return (

    <MainLayout>

      <div>

        {/* ================================================= */}
        {/* HEADER */}
        {/* ================================================= */}

        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <p className="text-gray-500 mb-8">
          Welcome back, {userName} 👋
        </p>


        {/* ================================================= */}
        {/* STATISTICS */}
        {/* ================================================= */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

          <StatCard
            title="Total Roles"
            value={stats.total_roles}
          />

          <StatCard
            title="Open Roles"
            value={stats.open_roles}
          />

          <StatCard
            title="Total Candidates"
            value={stats.total_candidates}
          />

          <StatCard
            title="Upcoming Interviews"
            value={stats.upcoming_interviews}
          />

        </div>


        {/* ================================================= */}
        {/* RECRUITER-WISE SUMMARY */}
        {/* ================================================= */}

        <div className="bg-white rounded-xl shadow p-6 mt-8">

          <div className="mb-5">

            <h2 className="text-xl font-semibold">
              Recruiter-wise Summary
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Recruitment activity summary by recruiter
            </p>

          </div>


          <div className="overflow-x-auto">

            <table className="min-w-full text-sm">

              <thead className="bg-slate-100">

                <tr>

                  <th className="text-left px-4 py-3">
                    Recruiter
                  </th>

                  <th className="text-center px-4 py-3">
                    Assigned Roles
                  </th>

                  <th className="text-center px-4 py-3">
                    Candidates
                  </th>

                  <th className="text-center px-4 py-3">
                    Unscreened
                  </th>

                  <th className="text-center px-4 py-3">
                    Pipeline
                  </th>

                  <th className="text-center px-4 py-3">
                    Rejected
                  </th>

                  <th className="text-center px-4 py-3">
                    Interview
                  </th>

                </tr>

              </thead>


              <tbody>

                {stats.recruiter_summary.length > 0 ? (

                  stats.recruiter_summary.map(
                    (recruiter) => (

                      <tr
                        key={recruiter.recruiter}
                        className="border-b hover:bg-slate-50"
                      >

                        <td className="px-4 py-3 font-medium">
                          {recruiter.recruiter}
                        </td>


                        <td className="px-4 py-3 text-center">
                          {recruiter.total_roles}
                        </td>


                        <td className="px-4 py-3 text-center font-semibold">
                          {recruiter.total_candidates}
                        </td>


                        <td className="px-4 py-3 text-center">
                          {recruiter.unscreened}
                        </td>


                        <td className="px-4 py-3 text-center">
                          {recruiter.pipeline}
                        </td>


                        <td className="px-4 py-3 text-center">
                          {recruiter.rejected}
                        </td>


                        <td className="px-4 py-3 text-center">
                          {recruiter.interview}
                        </td>

                      </tr>

                    )

                  )

                ) : (

                  <tr>

                    <td
                      colSpan={7}
                      className="text-center py-6 text-gray-500"
                    >
                      No recruiter data available.
                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </div>


        {/* ================================================= */}
        {/* GLOBAL CANDIDATE SEARCH */}
        {/* ================================================= */}

        <div className="bg-white rounded-xl shadow p-6 mt-8">

          <h2 className="text-xl font-semibold mb-4">
            🔍 Candidate Search
          </h2>


          <input
            type="text"
            value={search}
            placeholder="Search candidate by Name, Phone, Email, Company or Designation"
            onChange={(e) =>
              handleSearch(e.target.value)
            }
            className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />


          {/* Loading */}

          {loadingSearch && (

            <div className="mt-4 text-sm text-gray-500">
              Searching...
            </div>

          )}


          {/* Search Results */}

          {results.length > 0 && (

            <div className="overflow-x-auto mt-6">

              <table className="min-w-full text-sm">

                <thead className="bg-slate-100">

                  <tr>

                    <th className="px-4 py-3">
                      Candidate
                    </th>

                    <th className="px-4 py-3">
                      Role
                    </th>

                    <th className="px-4 py-3">
                      Company
                    </th>

                    <th className="px-4 py-3">
                      Status
                    </th>

                    <th className="px-4 py-3">
                      Phone
                    </th>

                    <th className="px-4 py-3">
                      Resume
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {results.map(
                    (candidate) => (

                      <tr
                        key={candidate.id}
                        className="border-b hover:bg-slate-50"
                      >

                        <td className="px-4 py-3 font-medium">
                          {candidate.name}
                        </td>


                        <td className="px-4 py-3">
                          {candidate.role}
                        </td>


                        <td className="px-4 py-3">
                          {candidate.company}
                        </td>


                        <td className="px-4 py-3">
                          {candidate.status || "-"}
                        </td>


                        <td className="px-4 py-3">
                          {candidate.phone || "-"}
                        </td>


                        <td className="px-4 py-3">

                          {candidate.resume_file_name ? (

                            <a
                              href={`http://127.0.0.1:5000/uploads/resumes/${candidate.resume_file_path
                                ?.split("\\")
                                .pop()}`}
                              target="_blank"
                              rel="noreferrer"
                              className="text-blue-600 hover:underline"
                            >
                              📄 View Resume
                            </a>

                          ) : (

                            "-"

                          )}

                        </td>

                      </tr>

                    )

                  )}

                </tbody>

              </table>

            </div>

          )}


          {/* No Results */}

          {search.trim() !== "" &&
            results.length === 0 &&
            !loadingSearch && (

              <div className="mt-6 text-center text-gray-500 py-6">

                No candidates found.

              </div>

            )}

        </div>

      </div>

    </MainLayout>

  );

}

export default Dashboard;