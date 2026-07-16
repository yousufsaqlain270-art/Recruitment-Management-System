type Props = {
  open: boolean;
  onClose: () => void;
  candidateName: string;
  resumeName: string;
};

function ViewResumeModal({
  open,
  onClose,
  candidateName,
  resumeName,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg">

        {/* Header */}

        <div className="flex justify-between items-center border-b px-6 py-4">

          <h2 className="text-2xl font-bold">
            Resume
          </h2>

          <button
            onClick={onClose}
            className="text-3xl hover:text-red-600"
          >
            ×
          </button>

        </div>

        {/* Body */}

        <div className="p-6 space-y-5">

          <div>

            <p className="text-sm text-gray-500">
              Candidate
            </p>

            <p className="font-semibold text-lg">
              {candidateName}
            </p>

          </div>

          <div>

            <p className="text-sm text-gray-500">
              Resume
            </p>

            <p className="font-semibold">
              {resumeName}
            </p>

          </div>

        </div>

        {/* Footer */}

        <div className="border-t px-6 py-4 flex justify-end gap-3">

          <button
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
          >
            👁 Preview
          </button>

          <button
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
          >
            ⬇ Download
          </button>

          <button
            onClick={onClose}
            className="border px-5 py-2 rounded-lg hover:bg-gray-100"
          >
            Close
          </button>

        </div>

      </div>

    </div>
  );
}

export default ViewResumeModal;