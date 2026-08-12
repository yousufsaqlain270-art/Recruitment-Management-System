import { useState } from "react";
import type { Candidate } from "../../types/candidates";

type Props = {
  candidate: Candidate;
  onClose: () => void;
  onSave: (candidate: Candidate) => void;
};

function EditCandidateModal({
  candidate,
  onClose,
  onSave,
}: Props) {

  const [formData, setFormData] =
    useState<Candidate>({ ...candidate });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

  };

  const replaceResume = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    const file = e.target.files?.[0];

    if (!file) return;

    setFormData((prev) => ({
      ...prev,
      resumeUploaded: true,
      resumeName: file.name,
      resumeFile: file,
      resumeURL: URL.createObjectURL(file),
    }));

  };

  const handleSave = () => {

    onSave(formData);

    onClose();

  };

  return (

    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-y-auto">

        {/* Header */}

        <div className="border-b px-8 py-5 flex justify-between items-center">

          <div>

            <h2 className="text-2xl font-bold">
              Edit Candidate
            </h2>

            <p className="text-gray-500 mt-1">
              Update candidate information.
            </p>

          </div>

          <button
            onClick={onClose}
            className="text-3xl leading-none hover:text-red-600"
          >
            ×
          </button>

        </div>

        <div className="p-8">

          <h3 className="text-lg font-semibold mb-5">
            Candidate Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>

              <label className="block text-sm font-medium mb-2">
                Source
              </label>

              <input
                name="source"
                value={formData.source}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2"
              />

            </div>

            <div>

              <label className="block text-sm font-medium mb-2">
                Recruiter
              </label>

              <input
                name="recruiter"
                value={formData.recruiter}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2"
              />

            </div>

            <div>

              <label className="block text-sm font-medium mb-2">
                Candidate Name
              </label>

              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2"
              />

            </div>

            <div>

              <label className="block text-sm font-medium mb-2">
                Current Designation
              </label>

              <input
                name="designation"
                value={formData.designation}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2"
              />

            </div>

            <div>

              <label className="block text-sm font-medium mb-2">
                Current Company
              </label>

              <input
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2"
              />

            </div>

            <div>

              <label className="block text-sm font-medium mb-2">
                Experience
              </label>

              <input
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2"
              />

            </div>

            <div>

              <label className="block text-sm font-medium mb-2">
                Phone Number
              </label>

              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2"
              />

            </div>

            <div>

              <label className="block text-sm font-medium mb-2">
                Email Address
              </label>

              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2"
              />

            </div>

            <div className="md:col-span-2">

              <label className="block text-sm font-medium mb-2">
                Current Location
              </label>

              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2"
              />

            </div>

          </div>

          <h3 className="text-lg font-semibold mt-10 mb-5">
            Recruitment Details
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>

              <label className="block text-sm font-medium mb-2">
                Current CTC
              </label>

              <input
                name="currentCTC"
                value={formData.currentCTC}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2"
              />

            </div>

            <div>

              <label className="block text-sm font-medium mb-2">
                Expected CTC
              </label>

              <input
                name="expectedCTC"
                value={formData.expectedCTC}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2"
              />

            </div>

            <div>

              <label className="block text-sm font-medium mb-2">
                Notice Period
              </label>

              <input
                name="noticePeriod"
                value={formData.noticePeriod}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2"
              />

            </div>

            <div>

              <label className="block text-sm font-medium mb-2">
                Reason for Change
              </label>

              <input
                name="reasonForChange"
                value={formData.reasonForChange}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2"
              />

            </div>

            <div className="md:col-span-2">

              <label className="block text-sm font-medium mb-2">
                Remarks
              </label>

              <textarea
                rows={4}
                name="remarks"
                value={formData.remarks}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-3 resize-none"
              />

            </div>

          </div>

                    {/* Resume Section */}

          <div className="mt-10">

            <h3 className="text-lg font-semibold mb-5">
              Resume
            </h3>

            <div className="border rounded-xl bg-slate-50 p-6">

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                <div>

                  <p className="text-sm text-gray-500">
                    Current Resume
                  </p>

                  <p className="font-medium mt-1 break-all">

                    {formData.resumeUploaded
                      ? formData.resumeName
                      : "No Resume Uploaded"}

                  </p>

                </div>

                <div className="flex flex-wrap gap-3">

                  {formData.resumeUploaded && (

                    <button
                      type="button"
                      onClick={() =>
                        window.open(
                          formData.resumeURL,
                          "_blank"
                        )
                      }
                      className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
                    >
                      👁 Preview Resume
                    </button>

                  )}

                  <label className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg cursor-pointer">

                    🔄 Replace Resume

                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      onChange={replaceResume}
                    />

                  </label>

                </div>

              </div>

            </div>

          </div>

          {/* Footer */}

          <div className="flex justify-end gap-4 mt-10 border-t pt-6">

            <button
              type="button"
              onClick={onClose}
              className="border rounded-lg px-6 py-3 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleSave}
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6 py-3"
            >
              Save Changes
            </button>

          </div>

        </div>

      </div>

    </div>

  );

}

export default EditCandidateModal;