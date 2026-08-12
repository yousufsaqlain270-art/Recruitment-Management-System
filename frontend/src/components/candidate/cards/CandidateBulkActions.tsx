type Props = {
  selectedCount: number;
  onClear: () => void;
  onDelete: () => void;
};

function CandidateBulkActions({
  selectedCount,
  onClear,
  onDelete,
}: Props) {
  if (selectedCount === 0) return null;

  return (
    <div className="mb-5 flex items-center justify-between bg-blue-50 border border-blue-200 rounded-xl px-5 py-4">

      <div className="font-medium text-blue-700">
        ✓ {selectedCount} Candidate(s) Selected
      </div>

      <div className="flex gap-3">

        <button
          onClick={onClear}
          className="px-5 py-2 border rounded-lg hover:bg-gray-100"
        >
          Clear Selection
        </button>

        <button
          onClick={onDelete}
          className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg"
        >
          🗑 Delete Selected
        </button>

      </div>

    </div>
  );
}

export default CandidateBulkActions;