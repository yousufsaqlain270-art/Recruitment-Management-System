import type { Candidate } from "../../../types/candidate";
import CandidateActions from "../CandidateActions";

type Props = {
  index: number;
  candidate: Candidate;
  activeTab: string;

  selectedCandidates: number[];

  toggleCandidateSelection: (id: number) => void;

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

function CandidateTableRow({
  index,
  candidate,
  activeTab,
  selectedCandidates,
  toggleCandidateSelection,
  openNotes,
  openResume,
  setScreenCandidate,
  restoreCandidate,
  setEditCandidate,
  handleDeleteCandidate,
  handleStageChange,
}: Props) {
  return (
    <tr className="border-b hover:bg-slate-50">

      {/* SELECT */}
      <td className="px-4 py-3 text-center">
        <input
          type="checkbox"
          checked={selectedCandidates.includes(
            candidate.id
          )}
          onChange={() =>
            toggleCandidateSelection(candidate.id)
          }
          className="w-4 h-4 cursor-pointer"
        />
      </td>

      {/* S.NO */}
      <td className="px-4 py-3">
        {index + 1}
      </td>

      {/* SOURCE */}
      <td className="px-4 py-3">
        {candidate.source}
      </td>

      {/* NAME */}
      <td className="px-4 py-3 font-medium">
        {candidate.name}
      </td>

      {/* DESIGNATION */}
      <td className="px-4 py-3">
        {candidate.designation}
      </td>

      {/* COMPANY */}
      <td className="px-4 py-3">
        {candidate.company}
      </td>

      {/* EXPERIENCE */}
      <td className="px-4 py-3">
        {candidate.experience}
      </td>

      {/* PHONE */}
      <td className="px-4 py-3">
        {candidate.phone}
      </td>

      {/* EMAIL */}
      <td className="px-4 py-3">
        {candidate.email}
      </td>

      {/* LOCATION */}
      <td className="px-4 py-3">
        {candidate.location}
      </td>

      {/* LINKEDIN */}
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

      {/* CTC / NOTICE */}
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

      {/* ACTIVE PIPELINE */}
      {activeTab === "Active Pipeline" && (
        <>
          {/* STAGE DROPDOWN */}
          <td className="px-4 py-3">

            <select
              value={candidate.pipelineStage || ""}
              onChange={(e) =>
                handleStageChange(
                  candidate,
                  e.target.value
                )
              }
              className="border rounded-lg px-3 py-2 bg-white text-sm min-w-[160px] focus:outline-none focus:ring-2 focus:ring-blue-500"
            >

              <option value="">
                Select Stage
              </option>

              <option value="Shortlisted">
                Shortlisted
              </option>

              <option value="HR Interview">
                HR Interview
              </option>

              <option value="Technical Interview">
                Technical Interview
              </option>

              <option value="Final Interview">
                Final Interview
              </option>

              <option value="Offer">
                Offer
              </option>

              <option value="Hired">
                Hired
              </option>

            </select>

          </td>

          {/* NOTES */}
          <td className="px-4 py-3">
            <button
              onClick={() =>
                openNotes(candidate)
              }
              className="text-blue-600 hover:underline"
            >
              👁 View Notes
            </button>
          </td>
        </>
      )}

      {/* REJECTED NOTES */}
      {activeTab === "Rejected / NI" && (
        <td className="px-4 py-3">
          <button
            onClick={() =>
              openNotes(candidate)
            }
            className="text-blue-600 hover:underline"
          >
            👁 View Notes
          </button>
        </td>
      )}

      {/* RESUME */}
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

      {/* ACTIONS */}
      <td className="px-4 py-3">

        <CandidateActions
          candidate={candidate}
          activeTab={activeTab}
          onScreen={setScreenCandidate}
          onRestore={restoreCandidate}
          onEdit={setEditCandidate}
          onDelete={handleDeleteCandidate}
        />

      </td>

    </tr>
  );
}

export default CandidateTableRow;