import { X, Download } from "lucide-react";

type Role = {
  id: string;
  title: string;
  client: string;
  recruiter: string;
  hiringManager: string;
  experience: string;
  budget: string;
  location: string;
  status: string;
  jobDescription: string;

  employmentType?: string;
  positions?: number;
  skills?: string;
  jdFileName?: string;
  jdFile?: string;
};

type Props = {
  role: Role;
  onClose: () => void;
};

function ViewRoleModal({
  role,
  onClose,
}: Props) {

  return (

    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-5">

      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">

        {/* Header */}

        <div className="flex justify-between items-center border-b px-6 py-4">

          <h2 className="text-2xl font-bold">

            📄 Role Details

          </h2>

          <button
            onClick={onClose}
            className="hover:bg-gray-100 p-2 rounded-full"
          >
            <X size={22} />
          </button>

        </div>

        {/* Body */}

        <div className="p-6">

          {/* JD */}

          <div className="flex justify-between items-center bg-slate-50 border rounded-xl p-4 mb-6">

            <div>

              <p className="text-sm text-gray-500">

                Job Description File

              </p>

              <p className="font-semibold">

                {role.jdFileName || "JobDescription.pdf"}

              </p>

            </div>

            <a
              href={role.jdFile || "#"}
              download
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
            >

              <Download size={18} />

              Download JD

            </a>

          </div>

          {/* Basic Details */}

          <div className="grid grid-cols-2 gap-5">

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

                Job Title

              </p>

              <p className="font-semibold">

                {role.title}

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

            <div>

              <p className="text-sm text-gray-500">

                Recruiter

              </p>

              <p className="font-semibold">

                {role.recruiter}

              </p>

            </div>

            <div>

              <p className="text-sm text-gray-500">

                Hiring Manager

              </p>

              <p className="font-semibold">

                {role.hiringManager || "-"}

              </p>

            </div>

            <div>

              <p className="text-sm text-gray-500">

                Experience

              </p>

              <p className="font-semibold">

                {role.experience || "-"}

              </p>

            </div>

            <div>

              <p className="text-sm text-gray-500">

                Budget

              </p>

              <p className="font-semibold">

                {role.budget || "-"}

              </p>

            </div>

            <div>

              <p className="text-sm text-gray-500">

                Location

              </p>

              <p className="font-semibold">

                {role.location || "-"}

              </p>

            </div>

            <div>

              <p className="text-sm text-gray-500">

                Employment Type

              </p>

              <p className="font-semibold">

                {role.employmentType || "Full Time"}

              </p>

            </div>

            <div>

              <p className="text-sm text-gray-500">

                Positions

              </p>

              <p className="font-semibold">

                {role.positions || 1}

              </p>

            </div>

            <div>

              <p className="text-sm text-gray-500">

                Status

              </p>

              <span
                className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                  role.status === "Open"
                    ? "bg-green-100 text-green-700"
                    : role.status === "Hold"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
                }`}
              >

                {role.status}

              </span>

            </div>

          </div>

          {/* Skills */}

          <div className="mt-8">

            <h3 className="text-lg font-semibold mb-2">

              Required Skills

            </h3>

            <div className="border rounded-lg bg-slate-50 p-4 whitespace-pre-wrap">

              {role.skills || "Not Available"}

            </div>

          </div>

          {/* JD */}

          <div className="mt-8">

            <h3 className="text-lg font-semibold mb-2">

              Job Description

            </h3>

            <div className="border rounded-lg bg-slate-50 p-4 whitespace-pre-wrap min-h-[180px]">

              {role.jobDescription || "No Job Description"}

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

export default ViewRoleModal;