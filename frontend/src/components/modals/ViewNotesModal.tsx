interface Props {
  open: boolean;
  onClose: () => void;
  candidateName: string;
  remarks: string;
}

function ViewNotesModal({
  open,
  onClose,
  candidateName,
  remarks,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white rounded-xl shadow-2xl w-[650px] max-w-[95%]">

        {/* Header */}

        <div className="flex justify-between items-center border-b p-5">

          <div>

            <h2 className="text-2xl font-bold">
              Recruiter Notes
            </h2>

            <p className="text-gray-500 text-sm">
              {candidateName}
            </p>

          </div>

          <button
            onClick={onClose}
            className="text-2xl text-gray-500 hover:text-red-600"
          >
            ✕
          </button>

        </div>

        {/* Body */}

        <div className="p-6">

          {remarks ? (

            <div className="bg-gray-50 border rounded-lg p-5 whitespace-pre-wrap break-words break-all overflow-y-auto max-h-80 leading-7">

              {remarks}

            </div>

          ) : (

            <div className="text-center text-gray-400 py-10">

              No recruiter notes available.

            </div>

          )}

        </div>

        {/* Footer */}

        <div className="border-t p-4 flex justify-end">

          <button
            onClick={onClose}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
          >
            Close
          </button>

        </div>

      </div>

    </div>
  );
}

export default ViewNotesModal;