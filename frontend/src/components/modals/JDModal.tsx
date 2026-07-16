import { FileText, X } from "lucide-react";

type Role = {
  id: string;
  title: string;
  client: string;
  jobDescription: string;
};

type Props = {
  role: Role | null;
  onClose: () => void;
};

function JDModal({ role, onClose }: Props) {
  if (!role) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-5">

      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl">

        {/* Header */}

        <div className="flex justify-between items-center border-b px-6 py-4">

          <div className="flex items-center gap-3">

            <div className="bg-blue-100 p-2 rounded-full">
              <FileText
                className="text-blue-600"
                size={22}
              />
            </div>

            <div>

              <h2 className="text-2xl font-bold">
                Job Description
              </h2>

              <p className="text-sm text-gray-500">
                {role.title}
              </p>

            </div>

          </div>

          <button
            onClick={onClose}
            className="hover:bg-gray-100 p-2 rounded-full"
          >
            <X size={22} />
          </button>

        </div>

        {/* Body */}

        <div className="p-6">

          <div className="grid grid-cols-2 gap-6 mb-6">

            <div>

              <p className="text-sm text-gray-500">
                Role ID
              </p>

              <p className="font-semibold">
                {role.id}
              </p>

            </div>

            <div>

              <p className="text-sm text-gray-500">
                Client
              </p>

              <p className="font-semibold">
                {role.client}
              </p>

            </div>

          </div>

          <div>

            <h3 className="font-semibold text-lg mb-3">
              Job Description
            </h3>

            <div className="border rounded-lg bg-gray-50 p-5 whitespace-pre-wrap min-h-[300px] max-h-[450px] overflow-y-auto">

              {role.jobDescription
                ? role.jobDescription
                : "No Job Description Available."}

            </div>

          </div>

        </div>

        {/* Footer */}

        <div className="border-t px-6 py-4 flex justify-end">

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

export default JDModal;