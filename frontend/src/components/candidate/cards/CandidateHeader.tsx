type Props = {
  roleId?: string;

  onAdd: () => void;
  onImport: () => void;
  onAI: () => void;
  onExport: () => void;
};

function CandidateHeader({
  roleId,
  onAdd,
  onImport,
  onAI,
  onExport,
}: Props) {
  return (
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
          onClick={onAdd}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-md"
        >
          👤 Add Candidate
        </button>

        <button
          onClick={onImport}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl shadow-md"
        >
          📥 Import Excel
        </button>

        <button
          onClick={onAI}
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl shadow-md"
        >
          🤖 AI CV Parsing
        </button>

        <button
          onClick={onExport}
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl shadow-md"
        >
          📤 Export Data
        </button>

      </div>

    </div>
  );
}

export default CandidateHeader;