import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";

import AddCandidateModal from "../components/modals/AddCandidateModal";
import ScreenCandidateModal from "../components/modals/ScreenCandidateModal";
import ViewNotesModal from "../components/modals/ViewNotesModal";
import ResumeViewerModal from "../components/modals/ResumeViewerModal";
import ImportExcelModal from "../components/modals/ImportExcelModal";
import EditCandidateModal from "../components/modals/EditCandidateModal";
import AICVParsingModal from "../components/modals/AICVParsingModal";
import { getRoles } from "../services/roleService";

import { readExcelFile } from "../utils/excelImport";

import {
  getCandidates,
  createCandidate,
  updateCandidate,
  deleteCandidate,
} from "../services/candidateService";

import type { Candidate } from "../data/candidates";

function CandidateTracker() {

  const { roleId } = useParams();
  const [actualRoleId, setActualRoleId] = useState<number | null>(null);

  console.log("Role ID:", roleId);

  const [candidates, setCandidates] = useState<Candidate[]>([]);

  const [showAddModal, setShowAddModal] = useState(false);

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

  const [editCandidate, setEditCandidate] =
    useState<Candidate | null>(null);

  const [showImportModal, setShowImportModal] =
    useState(false);

  const [selectedCandidates, setSelectedCandidates] =
    useState<number[]>([]);

  const [showAIModal, setShowAIModal] =
    useState(false);

  // ==========================================
  // LOAD CANDIDATES
  // ==========================================

const fetchCandidates = async (roleFilterId: number | null = actualRoleId) => {
  try {
    const data = await getCandidates(roleFilterId ?? undefined);

    const formatted: Candidate[] = data.map((candidate: any) => ({
      id: candidate.id,
      source: candidate.source,
      recruiter: candidate.recruiter || "",
      name: candidate.name,
      linkedin: candidate.linkedin || "",
      designation: candidate.designation || "",
      company: candidate.company,
      experience: String(candidate.experience ?? ""),
      phone: candidate.phone,
      email: candidate.email,
      location: candidate.location,
      resumeUploaded: !!candidate.resume_file_name,
      resumeName: candidate.resume_file_name || "",
      resumePath: candidate.resume_file_path || "",
      currentCTC: String(candidate.current_ctc ?? ""),
      expectedCTC: String(candidate.expected_ctc ?? ""),
      noticePeriod: candidate.notice_period || "",
      reasonForChange: candidate.reason_for_change || "",
      remarks: candidate.remarks || "",
      stage: candidate.stage || "Unscreened Candidates",
      pipelineStage: candidate.pipeline_stage || "",
    }));

    setCandidates(formatted);
  } catch (err) {
    console.error(err);
    alert("Unable to load candidates.");
  }
};

  useEffect(() => {
  async function loadRoleId() {

    try {

      const roles = await getRoles();

      const role = roles.find(
        (r: any) => r.role_code === roleId
      );

      if (!role) {

        alert("Role not found.");

        return;

      }

      console.log("URL Role Code:", roleId);
      console.log("All Roles:", roles);
console.log("Matched Role:", role);

      setActualRoleId(role.id);

    } catch (err) {

      console.error(err);

    } finally {


    }

  }

  if (roleId) {

    loadRoleId();

  }

}, [roleId]);

useEffect(() => {
  if (actualRoleId !== null) {
    fetchCandidates(actualRoleId);
  }
}, [actualRoleId]);

  const resolveRoleId = async () => {
  if (actualRoleId) return actualRoleId;

  const roles = await getRoles();
  const role = roles.find((r: any) => r.role_code === roleId);

  if (!role) {
    throw new Error("Role not found");
  }

  setActualRoleId(role.id);
  return role.id;
};

  // ==========================================
  // ADD CANDIDATE
  // ==========================================

  const addCandidate = async (candidate: Omit<Candidate, "id">) => {
  try {
    const resolvedRoleId = await resolveRoleId();

    console.log("Sending Role ID:", resolvedRoleId);

    await createCandidate({
      role_id: resolvedRoleId,
      source: candidate.source,
      recruiter: candidate.recruiter,
      name: candidate.name,
      linkedin: candidate.linkedin,
      designation: candidate.designation,
      company: candidate.company,
      experience: Number(candidate.experience) || 0,
      phone: candidate.phone,
      email: candidate.email,
      location: candidate.location,
      resume_file_name: candidate.resumeName,
      resume_file_path: candidate.resumePath,
      current_ctc: Number(candidate.currentCTC) || 0,
      expected_ctc: Number(candidate.expectedCTC) || 0,
      notice_period: candidate.noticePeriod,
      reason_for_change: candidate.reasonForChange,
      remarks: candidate.remarks,
      stage: "Unscreened Candidates",
      pipeline_stage: "",
    });

    await fetchCandidates();
    setShowAddModal(false);
  } catch (err) {
    console.error(err);
    alert("Unable to save candidate.");
  }
};
  // ==========================================
// SCREEN / SHORTLIST
// ==========================================

const shortlistCandidate = async (
  updatedCandidate: Candidate
) => {

  try {

    await updateCandidate(updatedCandidate.id, {

      stage: "Active Pipeline",

      pipeline_stage:
        updatedCandidate.pipelineStage,

      current_ctc:
        Number(updatedCandidate.currentCTC) || 0,

      expected_ctc:
        Number(updatedCandidate.expectedCTC) || 0,

      notice_period:
        updatedCandidate.noticePeriod,

      reason_for_change:
        updatedCandidate.reasonForChange,

      remarks:
        updatedCandidate.remarks,

    });

    await fetchCandidates();

    setScreenCandidate(null);

  } catch (err) {

    console.error(err);

    alert("Unable to shortlist candidate.");

  }

};

// ==========================================
// REJECT
// ==========================================

const rejectCandidate = async (
  updatedCandidate: Candidate
) => {

  try {

    await updateCandidate(updatedCandidate.id, {

      stage: "Rejected / NI",

      pipeline_stage: "",

      remarks:
        updatedCandidate.remarks,

    });

    await fetchCandidates();

    setScreenCandidate(null);

  } catch (err) {

    console.error(err);

    alert("Unable to reject candidate.");

  }

};

// ==========================================
// DELETE SINGLE
// ==========================================

const handleDeleteCandidate = async (
  id: number
) => {

  const confirmDelete = window.confirm(
    "Delete Candidate?"
  );

  if (!confirmDelete) return;

  try {

    await deleteCandidate(id);

    await fetchCandidates();

    setSelectedCandidates((prev) =>
      prev.filter(
        (candidateId) => candidateId !== id
      )
    );

  } catch (err) {

    console.error(err);

    alert("Unable to delete candidate.");

  }

};

// ==========================================
// EDIT
// ==========================================

const handleUpdateCandidate = async (
  updatedCandidate: Candidate
) => {

  try {

    await updateCandidate(updatedCandidate.id, {

      source:
        updatedCandidate.source,

      recruiter:
        updatedCandidate.recruiter,

      name:
        updatedCandidate.name,

      linkedin:
        updatedCandidate.linkedin,

      designation:
        updatedCandidate.designation,

      company:
        updatedCandidate.company,

      experience:
        Number(updatedCandidate.experience) || 0,

      phone:
        updatedCandidate.phone,

      email:
        updatedCandidate.email,

      location:
        updatedCandidate.location,

      current_ctc:
        Number(updatedCandidate.currentCTC) || 0,

      expected_ctc:
        Number(updatedCandidate.expectedCTC) || 0,

      notice_period:
        updatedCandidate.noticePeriod,

      reason_for_change:
        updatedCandidate.reasonForChange,

      remarks:
        updatedCandidate.remarks,

      stage:
        updatedCandidate.stage,

      pipeline_stage:
        updatedCandidate.pipelineStage,

      resume_file_name:
        updatedCandidate.resumeName,

      resume_file_path:
        updatedCandidate.resumePath,

    });

    await fetchCandidates();

    setEditCandidate(null);

  } catch (err) {

    console.error(err);

    alert("Unable to update candidate.");

  }

};

// ==========================================
// RESTORE
// ==========================================

const restoreCandidate = async (
  candidate: Candidate
) => {

  const confirmRestore = window.confirm(

    `Move ${candidate.name} back to Unscreened Candidates?`

  );

  if (!confirmRestore) return;

  try {

    await updateCandidate(candidate.id, {

      stage:
        "Unscreened Candidates",

      pipeline_stage: "",

      current_ctc: 0,

      expected_ctc: 0,

      notice_period: "",

      reason_for_change: "",

      remarks: "",

    });

    await fetchCandidates();

  } catch (err) {

    console.error(err);

    alert("Unable to restore candidate.");

  }

};

// ==========================================
// BULK DELETE
// ==========================================

const deleteSelectedCandidates = async () => {

  if (selectedCandidates.length === 0)
    return;

  const confirmDelete = window.confirm(

    `Delete ${selectedCandidates.length} selected candidate(s)?`

  );

  if (!confirmDelete) return;

  try {

    for (const id of selectedCandidates) {

      await deleteCandidate(id);

    }

    await fetchCandidates();

    setSelectedCandidates([]);

  } catch (err) {

    console.error(err);

    alert("Unable to delete candidates.");

  }

};

// ==========================================
// FILTER
// ==========================================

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

// ==========================================
// SELECT
// ==========================================

const toggleCandidateSelection = (
  id: number
) => {

  setSelectedCandidates((prev) =>

    prev.includes(id)

      ? prev.filter(
          (candidateId) =>
            candidateId !== id
        )

      : [...prev, id]

  );

};

const toggleSelectAll = () => {

  if (

    selectedCandidates.length ===
    filteredCandidates.length

  ) {

    setSelectedCandidates([]);

  } else {

    setSelectedCandidates(

      filteredCandidates.map(
        (candidate) => candidate.id
      )

    );

  }

};

// ==========================================
// EXPORT
// ==========================================

const exportCandidates = async () => {

  const XLSX = await import("xlsx");

  const exportData = candidates.map(
    (candidate) => ({

      Source: candidate.source,

      Recruiter:
        candidate.recruiter,

      "Candidate Name":
        candidate.name,

      LinkedIn:
        candidate.linkedin || "",

      Designation:
        candidate.designation,

      Company:
        candidate.company,

      Experience:
        candidate.experience,

      Phone:
        candidate.phone,

      Email:
        candidate.email,

      Location:
        candidate.location,

      "Current CTC":
        candidate.currentCTC,

      "Expected CTC":
        candidate.expectedCTC,

      "Notice Period":
        candidate.noticePeriod,

      "Reason For Change":
        candidate.reasonForChange,

      Remarks:
        candidate.remarks,

      Stage:
        candidate.stage,

      "Pipeline Stage":
        candidate.pipelineStage,

    })

  );

  const worksheet =
    XLSX.utils.json_to_sheet(
      exportData
    );

  const workbook =
    XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(

    workbook,

    worksheet,

    "Candidates"

  );

  XLSX.writeFile(

    workbook,

    "Candidate_Tracker.xlsx"

  );

};

// ==========================================
// NOTES
// ==========================================

const openNotes = (
  candidate: Candidate
) => {

  setSelectedCandidateName(
    candidate.name
  );

  setSelectedRemarks(
    candidate.remarks
  );

  setShowNotesModal(true);

};

// ==========================================
// RESUME
// ==========================================

const openResume = (
  candidate: Candidate
) => {

  setSelectedResumeCandidate(
    candidate
  );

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

            onClick={() => setShowImportModal(true)}

            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl shadow-md"

          >

            📥 Import Excel

          </button>

          <button

            onClick={() => setShowAIModal(true)}

            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl shadow-md"

          >

            🤖 AI CV Parsing

          </button>

          <button

            onClick={exportCandidates}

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

        {selectedCandidates.length > 0 && (

          <div className="mb-5 flex items-center justify-between bg-blue-50 border border-blue-200 rounded-xl px-5 py-4">

            <div className="font-medium text-blue-700">

              ✓ {selectedCandidates.length} Candidate(s) Selected

            </div>

            <div className="flex gap-3">

              <button

                onClick={() => setSelectedCandidates([])}

                className="px-5 py-2 border rounded-lg hover:bg-gray-100"

              >

                Clear Selection

              </button>

              <button

                onClick={deleteSelectedCandidates}

                className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg"

              >

                🗑 Delete Selected

              </button>

            </div>

          </div>

        )}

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

      {/* Table */}

      <div className="bg-white rounded-xl shadow overflow-x-auto">

        <table className="min-w-full text-sm">

          <thead className="bg-slate-100">

            <tr>

              <th className="px-4 py-3 text-center">

                <input

                  type="checkbox"

                  checked={

                    filteredCandidates.length > 0 &&

                    selectedCandidates.length ===

                      filteredCandidates.length

                  }

                  onChange={toggleSelectAll}

                  className="w-4 h-4 cursor-pointer"

                />

              </th>

              <th className="px-4 py-3">

                S.No

              </th>

              <th className="px-4 py-3">

                Source

              </th>

              <th className="px-4 py-3">

                Candidate Name

              </th>

              <th className="px-4 py-3">

                Designation

              </th>

              <th className="px-4 py-3">

                Company

              </th>

              <th className="px-4 py-3">

                Experience

              </th>

              <th className="px-4 py-3">

                Phone

              </th>

              <th className="px-4 py-3">

                Email

              </th>

              <th className="px-4 py-3">

                Location

              </th>

              <th className="px-4 py-3">

                LinkedIn

              </th>

              {activeTab !== "Unscreened Candidates" && (

                <>

                  <th className="px-4 py-3">

                    Current CTC

                  </th>

                  <th className="px-4 py-3">

                    Expected CTC

                  </th>

                  <th className="px-4 py-3">

                    Notice

                  </th>

                </>

              )}

              {activeTab === "Active Pipeline" && (

                <>

                  <th className="px-4 py-3">

                    Stage

                  </th>

                  <th className="px-4 py-3">

                    Remarks

                  </th>

                </>

              )}

              {activeTab === "Rejected / NI" && (

                <th className="px-4 py-3">

                  Remarks

                </th>

              )}

              <th className="px-4 py-3">

                Resume

              </th>

              <th className="px-4 py-3">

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

    <td className="px-4 py-3 text-center">

      <input

        type="checkbox"

        checked={selectedCandidates.includes(candidate.id)}

        onChange={() =>

          toggleCandidateSelection(candidate.id)

        }

        className="w-4 h-4 cursor-pointer"

      />

    </td>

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

    <td className="px-4 py-3">

      {candidate.linkedin ? (

        <a

          href={candidate.linkedin}

          target="_blank"

          rel="noopener noreferrer"

          className="text-blue-600 hover:text-blue-800 hover:underline font-medium"

        >

          🔗 Open Profile

        </a>

      ) : (

        <span className="text-gray-400">

          —

        </span>

      )}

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

            onClick={() =>

              openNotes(candidate)

            }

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

          onClick={() =>

            openNotes(candidate)

          }

          className="text-blue-600 hover:text-blue-800 hover:underline"

        >

          👁 View Notes

        </button>

      </td>

    )}

    <td className="px-4 py-3">

      {candidate.resumeUploaded ? (

        <button

          onClick={() =>

            openResume(candidate)

          }

          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded"

        >

          📄 Resume

        </button>

      ) : (

        <button

          onClick={() =>

            openResume(candidate)

          }

          className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded"

        >

          Upload Resume

        </button>

      )}

    </td>

    <td className="px-4 py-3">

      <div className="flex gap-2 flex-wrap">

        {activeTab ===

          "Unscreened Candidates" && (

          <button

            onClick={() =>

              setScreenCandidate(candidate)

            }

            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded"

          >

            Screen

          </button>

        )}

        {(activeTab ===

          "Active Pipeline" ||

          activeTab ===

            "Rejected / NI") && (

          <button

            onClick={() =>

              restoreCandidate(candidate)

            }

            className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded"

          >

            ↩ Restore

          </button>

        )}

        <button

          onClick={() =>

            setEditCandidate(candidate)

          }

          className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"

        >

          Edit

        </button>

        <button

          onClick={() =>

            handleDeleteCandidate(candidate.id)

          }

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

      {/* ---------------- ADD CANDIDATE ---------------- */}

      {showAddModal && (

        <AddCandidateModal

          onClose={() =>

            setShowAddModal(false)

          }

          onSave={addCandidate}

        />

      )}

      {/* ---------------- AI CV PARSING ---------------- */}

      {showAIModal && (

        <AICVParsingModal

          onClose={() =>

            setShowAIModal(false)

          }

        />

      )}

      {/* ---------------- SCREEN CANDIDATE ---------------- */}
{screenCandidate && (
  <ScreenCandidateModal
    candidate={screenCandidate}
    onClose={() => setScreenCandidate(null)}

    onShortlist={async (data) => {

      await updateCandidate(screenCandidate.id, {

        role_id: actualRoleId,

        source: screenCandidate.source,
        recruiter: screenCandidate.recruiter,
        name: screenCandidate.name,
        linkedin: screenCandidate.linkedin,
        designation: screenCandidate.designation,
        company: screenCandidate.company,
        experience: screenCandidate.experience,
        phone: screenCandidate.phone,
        email: screenCandidate.email,
        location: screenCandidate.location,

        current_ctc: data.current_ctc,
        expected_ctc: data.expected_ctc,
        notice_period: data.notice_period,
        reason_for_change: data.reason_for_change,
        remarks: data.remarks,

        stage: "Shortlisted",
        pipeline_stage: "",

        resume_file_name: screenCandidate.resumeName,
        resume_file_path: screenCandidate.resumePath,
      });

      await fetchCandidates(actualRoleId);

      setScreenCandidate(null);
    }}

    onReject={async (data) => {

      await updateCandidate(screenCandidate.id, {

        role_id: actualRoleId,

        source: screenCandidate.source,
        recruiter: screenCandidate.recruiter,
        name: screenCandidate.name,
        linkedin: screenCandidate.linkedin,
        designation: screenCandidate.designation,
        company: screenCandidate.company,
        experience: screenCandidate.experience,
        phone: screenCandidate.phone,
        email: screenCandidate.email,
        location: screenCandidate.location,

        current_ctc: data.current_ctc,
        expected_ctc: data.expected_ctc,
        notice_period: data.notice_period,
        reason_for_change: data.reason_for_change,
        remarks: data.remarks,

        stage: "Rejected / NI",
        pipeline_stage: "",

        resume_file_name: screenCandidate.resumeName,
        resume_file_path: screenCandidate.resumePath,
      });

      await fetchCandidates(actualRoleId);

      setScreenCandidate(null);
    }}
  />
)}      
      {/* ---------------- RESUME VIEWER ---------------- */}

      {selectedResumeCandidate && (

        <ResumeViewerModal

          open={showResumeModal}

          candidate={selectedResumeCandidate}

          onClose={() => {

            setShowResumeModal(false);

            setSelectedResumeCandidate(null);

          }}

          onReplaceResume={async () => {

            await fetchCandidates();

          }}

        />

      )}

      {/* ---------------- EDIT CANDIDATE ---------------- */}

      {editCandidate && (

        <EditCandidateModal

          candidate={editCandidate}

          onClose={() =>

            setEditCandidate(null)

          }

          onSave={handleUpdateCandidate}

        />

      )}

      {/* ---------------- IMPORT EXCEL ---------------- */}

      {showImportModal && (

        <ImportExcelModal

          onClose={() =>

            setShowImportModal(false)

          }

          onImport={async (file) => {

            const importedCandidates =

              await readExcelFile(file);

            for (const candidate of importedCandidates) {

if (actualRoleId === null) {
    alert("Role is still loading.");
    return;
}
              try {

                await createCandidate({

                  role_id: actualRoleId,

                  source: candidate.source,

                  recruiter: candidate.recruiter,

                  name: candidate.name,

                  linkedin: candidate.linkedin,

                  designation: candidate.designation,

                  company: candidate.company,

                  experience:

                    Number(candidate.experience) || 0,

                  phone: candidate.phone,

                  email: candidate.email,

                  location: candidate.location,

                  resume_file_name:

                    candidate.resumeName,

                  resume_file_path:

                    candidate.resumePath,

                  current_ctc:

                    Number(candidate.currentCTC) || 0,

                  expected_ctc:

                    Number(candidate.expectedCTC) || 0,

                  notice_period:

                    candidate.noticePeriod,

                  reason_for_change:

                    candidate.reasonForChange,

                  remarks:

                    candidate.remarks,

                  stage:

                    "Unscreened Candidates",

                  pipeline_stage: "",

                });

              } catch {

                console.log(

                  `Skipped duplicate: ${candidate.name}`

                );

              }

            }

            await fetchCandidates();

            setShowImportModal(false);

          }}

        />

      )}

      {/* ---------------- VIEW NOTES ---------------- */}

      <ViewNotesModal

        open={showNotesModal}

        onClose={() =>

          setShowNotesModal(false)

        }

        candidateName={selectedCandidateName}

        remarks={selectedRemarks}

      />

    </div>

  </MainLayout>

);

}

export default CandidateTracker;