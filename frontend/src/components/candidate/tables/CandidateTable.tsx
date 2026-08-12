import type { Candidate } from "../../../types/candidate";
import CandidateTableRow from "./CandidateTableRow";

type Props = {
  candidates: Candidate[];
  activeTab: string;

  selectedCandidates: number[];
  toggleCandidateSelection: (id: number) => void;
  toggleSelectAll: () => void;

  openNotes: (candidate: Candidate) => void;
  openResume: (candidate: Candidate) => void;

  setScreenCandidate: (candidate: Candidate) => void;
  restoreCandidate: (candidate: Candidate) => void;
  setEditCandidate: (candidate: Candidate) => void;
  handleDeleteCandidate: (id: number) => void;

  handleStageChange: (
    candidate: Candidate,
    newStage: string
  ) => void;
};

function CandidateTable({
  candidates,
  activeTab,
  selectedCandidates,
  toggleCandidateSelection,
  toggleSelectAll,
  openNotes,
  openResume,
  setScreenCandidate,
  restoreCandidate,
  setEditCandidate,
  handleDeleteCandidate,
  handleStageChange,
}: Props) {
  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow">
      <table className="min-w-full text-sm">

        <thead className="bg-slate-100">
          <tr>

            <th className="px-4 py-3 text-center">
              <input
                type="checkbox"
                checked={
                  candidates.length > 0 &&
                  selectedCandidates.length === candidates.length
                }
                onChange={toggleSelectAll}
                className="w-4 h-4 cursor-pointer"
              />
            </th>

            <th className="px-4 py-3">S.No</th>
            <th className="px-4 py-3">Source</th>
            <th className="px-4 py-3">Candidate Name</th>
            <th className="px-4 py-3">Designation</th>
            <th className="px-4 py-3">Company</th>
            <th className="px-4 py-3">Experience</th>
            <th className="px-4 py-3">Phone</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Location</th>
            <th className="px-4 py-3">LinkedIn</th>

            {activeTab !== "Unscreened Candidates" && (
              <>
                <th className="px-4 py-3">Current CTC</th>
                <th className="px-4 py-3">Expected CTC</th>
                <th className="px-4 py-3">Notice</th>
              </>
            )}

            {activeTab === "Active Pipeline" && (
              <>
                <th className="px-4 py-3">Stage</th>
                <th className="px-4 py-3">Notes</th>
              </>
            )}

            {activeTab === "Rejected / NI" && (
              <th className="px-4 py-3">Notes</th>
            )}

            <th className="px-4 py-3">Resume</th>
            <th className="px-4 py-3">Actions</th>

          </tr>
        </thead>

        <tbody>

          {candidates.map((candidate, index) => (
            <CandidateTableRow
              key={candidate.id}
              index={index}
              candidate={candidate}
              activeTab={activeTab}

              selectedCandidates={selectedCandidates}
              toggleCandidateSelection={
                toggleCandidateSelection
              }

              openNotes={openNotes}
              openResume={openResume}

              setScreenCandidate={
                setScreenCandidate
              }

              restoreCandidate={restoreCandidate}
              setEditCandidate={setEditCandidate}
              handleDeleteCandidate={
                handleDeleteCandidate
              }

              handleStageChange={handleStageChange}
            />
          ))}

        </tbody>

      </table>
    </div>
  );
}

export default CandidateTable;