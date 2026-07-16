interface Props {
  open: boolean;
  onClose: () => void;
  role: {
    roleId: string;
    jobTitle: string;
    client: string;
    experience: string;
    location: string;
    employmentType: string;
    positions: number;
    description: string;
    skills: string;
    jdFileName: string;
    jdFile?: string;
  };
}

function ViewJDModal({
  open,
  onClose,
  role,
}: Props) {

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-xl w-[700px] max-h-[90vh] overflow-y-auto shadow-xl">

        <div className="flex justify-between items-center border-b px-6 py-4">

          <h2 className="text-2xl font-bold">
            📄 Job Description
          </h2>

          <button
            onClick={onClose}
            className="text-xl font-bold"
          >
            ✕
          </button>

        </div>

        <div className="p-6 space-y-5">

          <div>

            <h3 className="font-semibold text-gray-600">
              JD File
            </h3>

            <div className="flex justify-between items-center mt-2">

              <span>{role.jdFileName}</span>

              {role.jdFile && (

                <a
                  href={role.jdFile}
                  download
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                >
                  📥 Download JD
                </a>

              )}

            </div>

          </div>

          <hr />

          <div className="grid grid-cols-2 gap-5">

            <div>

              <p className="text-gray-500">
                Role ID
              </p>

              <p className="font-semibold">
                {role.roleId}
              </p>

            </div>

            <div>

              <p className="text-gray-500">
                Client
              </p>

              <p className="font-semibold">
                {role.client}
              </p>

            </div>

            <div>

              <p className="text-gray-500">
                Job Title
              </p>

              <p className="font-semibold">
                {role.jobTitle}
              </p>

            </div>

            <div>

              <p className="text-gray-500">
                Experience
              </p>

              <p className="font-semibold">
                {role.experience}
              </p>

            </div>

            <div>

              <p className="text-gray-500">
                Location
              </p>

              <p className="font-semibold">
                {role.location}
              </p>

            </div>

            <div>

              <p className="text-gray-500">
                Employment Type
              </p>

              <p className="font-semibold">
                {role.employmentType}
              </p>

            </div>

            <div>

              <p className="text-gray-500">
                Positions
              </p>

              <p className="font-semibold">
                {role.positions}
              </p>

            </div>

          </div>

          <hr />

          <div>

            <h3 className="font-semibold text-gray-600">
              Job Description
            </h3>

            <p className="mt-2 whitespace-pre-wrap">
              {role.description}
            </p>

          </div>

          <hr />

          <div>

            <h3 className="font-semibold text-gray-600">
              Required Skills
            </h3>

            <p className="mt-2 whitespace-pre-wrap">
              {role.skills}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ViewJDModal;