import { Download, Upload, X, FileText } from "lucide-react";
import type { Candidate } from "../../types/candidates";

type Props = {
  open: boolean;
  candidate: Candidate;
  onClose: () => void;
  onReplaceResume: (candidate: Candidate) => void;
};

function ResumeViewerModal({
  open,
  candidate,
  onClose,
  onReplaceResume,
}: Props) {

  if (!open) return null;

  const resumeUrl =
    candidate.resumeName
      ? `http://127.0.0.1:5000/uploads/resumes/${candidate.resumeName}`
      : "";

  const isPDF =
    candidate.resumeName
      ?.toLowerCase()
      .endsWith(".pdf");

  const replaceResume = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    const file = e.target.files?.[0];

    if (!file) return;

    const formData = new FormData();

    formData.append("resume", file);

    try {

      const response = await fetch(

        `http://127.0.0.1:5000/api/candidates/${candidate.id}/upload-resume`,

        {

          method: "POST",

          body: formData,

        }

      );

      if (!response.ok) {

        throw new Error("Upload Failed");

      }

      const data = await response.json();

      onReplaceResume({

        ...candidate,

        resumeUploaded: true,

        resumeName: data.resume_file_name,

      });

    } catch (err) {

      console.error(err);

      alert("Unable to upload resume.");

    }

  };

  const downloadResume = () => {

    if (!resumeUrl) return;

    window.open(resumeUrl, "_blank");

  };

    return (

    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-6">

      <div className="bg-white rounded-2xl shadow-2xl w-[90vw] h-[90vh] flex flex-col overflow-hidden">

        {/* Header */}

        <div className="border-b px-8 py-5 flex justify-between items-center">

          <div className="flex items-center gap-4">

            <div className="bg-blue-100 p-3 rounded-xl">

              <FileText
                size={30}
                className="text-blue-600"
              />

            </div>

            <div>

              <h2 className="text-2xl font-bold">
                Resume Viewer
              </h2>

              <p className="font-semibold text-gray-800">
                {candidate.name}
              </p>

              <p className="text-gray-500 text-sm">
                {candidate.designation} • {candidate.company}
              </p>

            </div>

          </div>

          <button
            onClick={onClose}
            className="hover:bg-gray-100 rounded-full p-2"
          >
            <X size={24} />
          </button>

        </div>

        {/* Preview */}

        <div className="flex-1 bg-gray-100 p-6 overflow-auto">

          <div className="bg-white rounded-xl border shadow-inner h-full flex justify-center items-center">

            {candidate.resumeUploaded ? (

              isPDF ? (

                <iframe
                  src={resumeUrl}
                  title="Resume Preview"
                  className="w-full h-full rounded-xl"
                />

              ) : (

                <div className="text-center">

                  <FileText
                    size={70}
                    className="mx-auto text-blue-600 mb-5"
                  />

                  <h3 className="text-2xl font-bold mb-2">
                    Preview Not Available
                  </h3>

                  <p className="text-gray-500">
                    DOC / DOCX files cannot be previewed inside the browser.
                  </p>

                  <p className="text-gray-500">
                    Please download the resume.
                  </p>

                </div>

              )

            ) : (

              <div className="text-center">

                <FileText
                  size={80}
                  className="mx-auto text-gray-400 mb-5"
                />

                <h3 className="text-2xl font-bold">
                  No Resume Uploaded
                </h3>

                <p className="text-gray-500 mt-2">
                  Upload a resume to preview it here.
                </p>

              </div>

            )}

          </div>

        </div>

        {/* Footer */}

        <div className="border-t bg-white px-8 py-5">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-6">

            <div>

              <p className="text-xs text-gray-500 uppercase">
                Resume
              </p>

              <p className="font-semibold break-all">
                {candidate.resumeName || "-"}
              </p>

            </div>

            <div>

              <p className="text-xs text-gray-500 uppercase">
                Source
              </p>

              <p className="font-semibold">
                {candidate.source}
              </p>

            </div>

            <div>

              <p className="text-xs text-gray-500 uppercase">
                Recruiter
              </p>

              <p className="font-semibold">
                {candidate.recruiter}
              </p>

            </div>

            <div>

              <p className="text-xs text-gray-500 uppercase">
                Status
              </p>

              <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 font-semibold text-sm">

                {candidate.resumeUploaded
                  ? "Uploaded"
                  : "Not Uploaded"}

              </span>

            </div>

          </div>

          <div className="flex justify-end gap-4">

            {candidate.resumeUploaded && (

              <button
                onClick={downloadResume}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
              >
                <Download size={18} />
                Download Resume
              </button>

            )}

            <label className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl cursor-pointer">

              <Upload size={18} />

              Replace Resume

              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={replaceResume}
                className="hidden"
              />

            </label>

            <button
              onClick={onClose}
              className="border hover:bg-gray-100 px-6 py-3 rounded-xl"
            >
              Close
            </button>

          </div>

        </div>

      </div>

    </div>

  );

}

export default ResumeViewerModal;