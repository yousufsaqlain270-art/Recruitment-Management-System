import type { Candidate } from "../../types/candidate";

type Props = {
  candidate: Candidate;
  activeTab: string;

  onScreen: (candidate: Candidate) => void;
  onRestore: (candidate: Candidate) => void;
  onEdit: (candidate: Candidate) => void;
  onDelete: (id: number) => void;
};

function CandidateActions({
  candidate,
  activeTab,
  onScreen,
  onRestore,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="flex gap-2 flex-wrap">

      {activeTab === "Unscreened Candidates" && (
        <button
          onClick={() => onScreen(candidate)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded"
        >
          Screen
        </button>
      )}

      {(activeTab === "Active Pipeline" ||
        activeTab === "Rejected / NI") && (
        <button
          onClick={() => onRestore(candidate)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded"
        >
          ↩ Restore
        </button>
      )}

      <button
        onClick={() => onEdit(candidate)}
        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
      >
        Edit
      </button>

      <button
        onClick={() => onDelete(candidate.id)}
        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
      >
        Delete
      </button>

    </div>
  );
}

export default CandidateActions;