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

  // =====================================================
  // DOWNLOAD JD
  // =====================================================

  const handleDownloadJD = () => {

    const jobDescription =
      role.jobDescription?.trim() ||
      "No Job Description provided.";

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${role.title || "Job Description"}</title>

  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 40px;
      color: #222;
      line-height: 1.6;
    }

    h1 {
      font-size: 26px;
      margin-bottom: 5px;
    }

    h2 {
      font-size: 18px;
      margin-top: 30px;
      border-bottom: 1px solid #ddd;
      padding-bottom: 5px;
    }

    .details {
      margin-top: 20px;
      margin-bottom: 30px;
    }

    .details p {
      margin: 5px 0;
    }

    .label {
      font-weight: bold;
    }

    .jd {
      white-space: pre-wrap;
      margin-top: 15px;
    }
  </style>
</head>

<body>

  <h1>${escapeHtml(role.title || "Job Description")}</h1>

  <div class="details">

    <p>
      <span class="label">Role ID:</span>
      ${escapeHtml(String(role.id || ""))}
    </p>

    <p>
      <span class="label">Client:</span>
      ${escapeHtml(role.client || "")}
    </p>

    <p>
      <span class="label">Recruiter:</span>
      ${escapeHtml(role.recruiter || "")}
    </p>

    <p>
      <span class="label">Hiring Manager:</span>
      ${escapeHtml(role.hiringManager || "-")}
    </p>

    <p>
      <span class="label">Experience:</span>
      ${escapeHtml(role.experience || "-")}
    </p>

    <p>
      <span class="label">Budget:</span>
      ${escapeHtml(role.budget || "-")}
    </p>

    <p>
      <span class="label">Location:</span>
      ${escapeHtml(role.location || "-")}
    </p>

    <p>
      <span class="label">Status:</span>
      ${escapeHtml(role.status || "")}
    </p>

  </div>

  <h2>Job Description</h2>

  <div class="jd">
    ${escapeHtml(jobDescription)}
  </div>

</body>
</html>
`;

    const blob = new Blob(
      [htmlContent],
      {
        type: "text/html;charset=utf-8",
      }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download =
      `${role.title || "Job_Description"}_JD.html`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };


  // =====================================================
  // ESCAPE HTML
  // =====================================================

  const escapeHtml = (value: string) => {

    return value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  };


  return (

    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-5">

      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">

        {/* ================================================= */}
        {/* HEADER */}
        {/* ================================================= */}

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


        {/* ================================================= */}
        {/* BODY */}
        {/* ================================================= */}

        <div className="p-6">

          {/* ================================================= */}
          {/* JD DOWNLOAD */}
          {/* ================================================= */}

          <div className="flex justify-between items-center bg-slate-50 border rounded-xl p-4 mb-6">

            <div>

              <p className="text-sm text-gray-500">
                Job Description
              </p>

              <p className="font-semibold">
                {role.jdFileName ||
                  `${role.title || "Job Description"}_JD.html`}
              </p>

            </div>


            <button
              onClick={handleDownloadJD}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
            >

              <Download size={18} />

              Download JD

            </button>

          </div>


          {/* ================================================= */}
          {/* BASIC DETAILS */}
          {/* ================================================= */}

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


          {/* ================================================= */}
          {/* SKILLS */}
          {/* ================================================= */}

          <div className="mt-8">

            <h3 className="text-lg font-semibold mb-2">
              Required Skills
            </h3>

            <div className="border rounded-lg bg-slate-50 p-4 whitespace-pre-wrap">

              {role.skills || "Not Available"}

            </div>

          </div>


          {/* ================================================= */}
          {/* JOB DESCRIPTION */}
          {/* ================================================= */}

          <div className="mt-8">

            <h3 className="text-lg font-semibold mb-2">
              Job Description
            </h3>

            <div className="border rounded-lg bg-slate-50 p-4 whitespace-pre-wrap min-h-[180px]">

              {role.jobDescription ||
                "No Job Description"}

            </div>

          </div>

        </div>


        {/* ================================================= */}
        {/* FOOTER */}
        {/* ================================================= */}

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