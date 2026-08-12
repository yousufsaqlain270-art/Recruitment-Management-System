import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { useCandidates } from "../hooks/useCandidates";
import CandidateTable from "../components/candidate/tables/CandidateTable";
import CandidateHeader from "../components/candidate/cards/CandidateHeader";
import CandidateTabs from "../components/candidate/filters/CandidateTabs";
import CandidateSearch from "../components/candidate/filters/CandidateSearch";
import CandidateBulkActions from "../components/candidate/cards/CandidateBulkActions";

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
  createCandidate,
  updateCandidate,
  deleteCandidate,
} from "../services/candidateService";

import type { Candidate } from "../types/candidate";

function CandidateTracker() {

  const { roleId } = useParams();
  const [actualRoleId, setActualRoleId] = useState<number | null>(null);

  console.log("Role ID:", roleId);

  const {
  candidates,
  fetchCandidates,
} = useCandidates();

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

const handleStageChange = async (
  candidate: Candidate,
  newStage: string
) => {
  try {
    await updateCandidate(candidate.id, {
      pipeline_stage: newStage,
      stage: "Active Pipeline",
    });

    await fetchCandidates(actualRoleId ?? undefined);

  } catch (err) {
    console.error(err);
    alert("Unable to update candidate stage.");
  }
};

return (

  <MainLayout>

    <div className="p-6">

            {/* Header */}

      <CandidateHeader
  roleId={roleId}
  onAdd={() => setShowAddModal(true)}
  onImport={() => setShowImportModal(true)}
  onAI={() => setShowAIModal(true)}
  onExport={exportCandidates}
/>

      {/* Tabs */}

      <CandidateTabs
  activeTab={activeTab}
  setActiveTab={setActiveTab}
/>

      {/* Search */}

      <div className="mb-5">

        <CandidateBulkActions
  selectedCount={selectedCandidates.length}
  onClear={() => setSelectedCandidates([])}
  onDelete={deleteSelectedCandidates}
/>

        <CandidateSearch
  search={search}
  setSearch={setSearch}
/>

      </div>

      {/* Table */}

      <CandidateTable
  candidates={filteredCandidates}
  activeTab={activeTab}

  selectedCandidates={selectedCandidates}
  toggleCandidateSelection={toggleCandidateSelection}
  toggleSelectAll={toggleSelectAll}

  openNotes={openNotes}
  openResume={openResume}

  setScreenCandidate={setScreenCandidate}
  restoreCandidate={restoreCandidate}
  setEditCandidate={setEditCandidate}
  handleDeleteCandidate={handleDeleteCandidate}
  handleStageChange={handleStageChange}
/>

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

        stage: "Active Pipeline",
        pipeline_stage: "",

        resume_file_name: screenCandidate.resumeName,
        resume_file_path: screenCandidate.resumePath,
      });

      await fetchCandidates(actualRoleId ?? undefined);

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

      await fetchCandidates(actualRoleId ?? undefined);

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