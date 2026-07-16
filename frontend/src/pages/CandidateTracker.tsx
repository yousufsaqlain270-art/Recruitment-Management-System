import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";

import AddCandidateModal from "../components/modals/AddCandidateModal";
import ScreenCandidateModal from "../components/modals/ScreenCandidateModal";
import ViewNotesModal from "../components/modals/ViewNotesModal";
import ResumeViewerModal from "../components/modals/ResumeViewerModal";

import candidatesData from "../data/candidates";
import type { Candidate } from "../data/candidates";

function CandidateTracker() {

  const { roleId } = useParams();

  const [candidates, setCandidates] =
    useState<Candidate[]>(candidatesData);

  const [showAddModal, setShowAddModal] =
    useState(false);

  const [screenCandidate, setScreenCandidate] =
    useState<Candidate | null>(null);

  const [showNotesModal, setShowNotesModal] =
    useState(false);

  const [selectedRemarks, setSelectedRemarks] =
    useState("");

  const [selectedCandidateName, setSelectedCandidateName] =
    useState("");

  const [showResumeModal, setShowResumeModal] =
    useState(false);

  const [selectedResumeCandidate, setSelectedResumeCandidate] =
    useState<Candidate | null>(null);

  const [activeTab, setActiveTab] =
    useState("Unscreened Candidates");

  const [search, setSearch] =
    useState("");

  const filteredCandidates = useMemo(() => {

    return candidates.filter((candidate) => {

      const matchesTab =
        candidate.stage === activeTab;

      const matchesSearch =

        candidate.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||

        candidate.company
          .toLowerCase()
          .includes(search.toLowerCase()) ||

        candidate.designation
          .toLowerCase()
          .includes(search.toLowerCase()) ||

        candidate.phone.includes(search) ||

        candidate.email
          .toLowerCase()
          .includes(search.toLowerCase()) ||

        candidate.location
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchesTab && matchesSearch;

    });

  }, [candidates, activeTab, search]);

  const addCandidate = (
    candidate: Omit<Candidate, "id">
  ) => {

    const newCandidate: Candidate = {

      ...candidate,

      id: Date.now(),

      stage: "Unscreened Candidates",

      pipelineStage: "",

    };

    setCandidates([
      newCandidate,
      ...candidates,
    ]);

  };

  const shortlistCandidate = (
    updatedCandidate: Candidate
  ) => {

    setCandidates((prev) =>
      prev.map((candidate) =>
        candidate.id === updatedCandidate.id
          ? updatedCandidate
          : candidate
      )
    );

    setScreenCandidate(null);

  };

  const rejectCandidate = (
    updatedCandidate: Candidate
  ) => {

    setCandidates((prev) =>
      prev.map((candidate) =>
        candidate.id === updatedCandidate.id
          ? updatedCandidate
          : candidate
      )
    );

    setScreenCandidate(null);

  };

    const deleteCandidate = (id: number) => {

    if (window.confirm("Delete Candidate?")) {

      setCandidates(
        candidates.filter(
          (candidate) => candidate.id !== id
        )
      );

    }

  };

  const openNotes = (candidate: Candidate) => {

    setSelectedCandidateName(candidate.name);

    setSelectedRemarks(candidate.remarks);

    setShowNotesModal(true);

  };

  const restoreCandidate = (candidate: Candidate) => {

    if (
      window.confirm(
        `Move ${candidate.name} back to Unscreened Candidates?`
      )
    ) {

      setCandidates((prev) =>
        prev.map((item) =>

          item.id === candidate.id
            ? {
                ...item,
                stage: "Unscreened Candidates",
                pipelineStage: "",
                currentCTC: "",
                expectedCTC: "",
                noticePeriod: "",
                reasonForChange: "",
                remarks: "",
              }
            : item

        )
      );

    }

  };

  const openResume = (candidate: Candidate) => {

    setSelectedResumeCandidate(candidate);

    setShowResumeModal(true);

  };

  return (

    <MainLayout>

      <div className="p-6">

        {/* Header */}

        <div className="flex justify-between items-center mb-6">

          <div>

            <h1 className="text-3xl font-bold">
              Candidate Tracker
            </h1>

            <p className="text-gray-500 mt-1">
              Role ID : {roleId}
            </p>

          </div>

          <div className="flex flex-wrap gap-4">

            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-md"
            >
              👤 Add Candidate
            </button>

            <button
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl shadow-md"
            >
              📥 Import Excel
            </button>

            <button
              className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl shadow-md"
            >
              🤖 AI CV Parsing
            </button>

            <button
              className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl shadow-md"
            >
              📤 Export Data
            </button>

          </div>

        </div>

        {/* Tabs */}

        <div className="flex gap-3 mb-6">

          {[
            "Unscreened Candidates",
            "Active Pipeline",
            "Rejected / NI",
          ].map((tab) => (

            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-lg font-medium transition ${
                activeTab === tab
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {tab}
            </button>

          ))}

        </div>

        {/* Search */}

        <div className="mb-5">

          <input
            type="text"
            placeholder="🔍 Search Candidate by Name, Email, Phone Number"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full md:w-96 border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />

        </div>

        <div className="bg-white rounded-xl shadow overflow-x-auto">

          <table className="min-w-full text-sm">

            <thead className="bg-slate-100">

              <tr>

                <th className="px-4 py-3 text-left">S.No</th>

                <th className="px-4 py-3 text-left">Source</th>

                <th className="px-4 py-3 text-left">Candidate Name</th>

                <th className="px-4 py-3 text-left">Designation</th>

                <th className="px-4 py-3 text-left">Company</th>

                <th className="px-4 py-3 text-left">Experience</th>

                <th className="px-4 py-3 text-left">Phone</th>

                <th className="px-4 py-3 text-left">Email</th>

                <th className="px-4 py-3 text-left">Location</th>

                                {activeTab !== "Unscreened Candidates" && (
                  <>
                    <th className="px-4 py-3 text-left">
                      Current CTC
                    </th>

                    <th className="px-4 py-3 text-left">
                      Expected CTC
                    </th>

                    <th className="px-4 py-3 text-left">
                      Notice
                    </th>
                  </>
                )}

                {activeTab === "Active Pipeline" && (
                  <>
                    <th className="px-4 py-3 text-left">
                      Stage
                    </th>

                    <th className="px-4 py-3 text-left">
                      Remarks
                    </th>
                  </>
                )}

                {activeTab === "Rejected / NI" && (
                  <th className="px-4 py-3 text-left">
                    Remarks
                  </th>
                )}

                <th className="px-4 py-3 text-left">
                  Resume
                </th>

                <th className="px-4 py-3 text-left">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {filteredCandidates.map((candidate, index) => (

                <tr
                  key={candidate.id}
                  className="border-b hover:bg-slate-50"
                >

                  <td className="px-4 py-3">
                    {index + 1}
                  </td>

                  <td className="px-4 py-3">
                    {candidate.source}
                  </td>

                  <td className="px-4 py-3 font-medium">
                    {candidate.name}
                  </td>

                  <td className="px-4 py-3">
                    {candidate.designation}
                  </td>

                  <td className="px-4 py-3">
                    {candidate.company}
                  </td>

                  <td className="px-4 py-3">
                    {candidate.experience}
                  </td>

                  <td className="px-4 py-3">
                    {candidate.phone}
                  </td>

                  <td className="px-4 py-3">
                    {candidate.email}
                  </td>

                  <td className="px-4 py-3">
                    {candidate.location}
                  </td>

                  {activeTab !== "Unscreened Candidates" && (
                    <>
                      <td className="px-4 py-3">
                        {candidate.currentCTC}
                      </td>

                      <td className="px-4 py-3">
                        {candidate.expectedCTC}
                      </td>

                      <td className="px-4 py-3">
                        {candidate.noticePeriod}
                      </td>
                    </>
                  )}

                  {activeTab === "Active Pipeline" && (
                    <>
                      <td className="px-4 py-3">
                        {candidate.pipelineStage}
                      </td>

                      <td className="px-4 py-3">

                        <button
                          onClick={() => openNotes(candidate)}
                          className="text-blue-600 hover:text-blue-800 hover:underline"
                        >
                          👁 View Notes
                        </button>

                      </td>
                    </>
                  )}

                  {activeTab === "Rejected / NI" && (

                    <td className="px-4 py-3">

                      <button
                        onClick={() => openNotes(candidate)}
                        className="text-blue-600 hover:text-blue-800 hover:underline"
                      >
                        👁 View Notes
                      </button>

                    </td>

                  )}

                  <td className="px-4 py-3">

                    {candidate.resumeUploaded ? (

                      <button
                        onClick={() => openResume(candidate)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded"
                      >
                        📄 Resume
                      </button>

                    ) : (

                      <button
                        onClick={() => openResume(candidate)}
                        className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded"
                      >
                        Upload Resume
                      </button>

                    )}

                  </td>

                  <td className="px-4 py-3">

                    <div className="flex gap-2 flex-wrap">

                      {activeTab === "Unscreened Candidates" && (

                        <button
                          onClick={() => setScreenCandidate(candidate)}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded"
                        >
                          Screen
                        </button>

                      )}
                                            {(activeTab === "Active Pipeline" ||
                        activeTab === "Rejected / NI") && (

                        <button
                          onClick={() => restoreCandidate(candidate)}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded"
                        >
                          ↩ Restore
                        </button>

                      )}

                      <button
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteCandidate(candidate.id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* Add Candidate */}

        {showAddModal && (

          <AddCandidateModal
            onClose={() => setShowAddModal(false)}
            onSave={addCandidate}
          />

        )}

        {/* Screening */}

        {screenCandidate && (

          <ScreenCandidateModal
            candidate={screenCandidate}
            onClose={() => setScreenCandidate(null)}
            onShortlist={shortlistCandidate}
            onReject={rejectCandidate}
          />

        )}

        {/* Resume Viewer */}

        {selectedResumeCandidate && (

          <ResumeViewerModal

            open={showResumeModal}

            candidate={selectedResumeCandidate}

            onClose={() => {

              setShowResumeModal(false);

              setSelectedResumeCandidate(null);

            }}

            onReplaceResume={(updatedCandidate) => {

              setCandidates((prev) =>
                prev.map((candidate) =>
                  candidate.id === updatedCandidate.id
                    ? updatedCandidate
                    : candidate
                )
              );

              setSelectedResumeCandidate(updatedCandidate);

            }}

          />

        )}

        {/* Notes */}

        <ViewNotesModal

          open={showNotesModal}

          onClose={() => setShowNotesModal(false)}

          candidateName={selectedCandidateName}

          remarks={selectedRemarks}

        />

      </div>

    </MainLayout>

  );

}

export default CandidateTracker;