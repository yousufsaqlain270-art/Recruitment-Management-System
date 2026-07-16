import { useState } from "react";
import type { Candidate } from "../../data/candidates";

type NewCandidate = Omit<Candidate, "id">;

type Props = {
  onClose: () => void;
  onSave: (candidate: NewCandidate) => void;
};

const sourceCodes: Record<string, string> = {
  LinkedIn: "LI",
  Naukri: "NA",
  "Job Portal": "JP",
  Referral: "RF",
  Database: "DB",
  Consultancy: "CS",
  Other: "OT",
};

function AddCandidateModal({
  onClose,
  onSave,
}: Props) {

  const [candidate, setCandidate] =
    useState<NewCandidate>({

      source: "",

      recruiter: "",

      name: "",

      designation: "",

      company: "",

      experience: "",

      phone: "",

      email: "",

      location: "",

      resumeUploaded: false,

      resumeName: "",

      resumeFile: null,

      resumeURL: "",

      currentCTC: "",

      expectedCTC: "",

      noticePeriod: "",

      reasonForChange: "",

      remarks: "",

      stage: "Unscreened Candidates",

      pipelineStage: "",

    });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {

    const { name, value } = e.target;

    setCandidate({
      ...candidate,
      [name]: value,
    });

  };

  const handleResumeUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    const file = e.target.files?.[0];

    if (!file) return;

    setCandidate({

      ...candidate,

      resumeUploaded: true,

      resumeName: file.name,

      resumeFile: file,

      resumeURL: URL.createObjectURL(file),

    });

  };

  const handleSave = () => {

    const prefix =
      sourceCodes[candidate.source] || "OT";

    onSave({

      ...candidate,

      source: `${prefix}-${candidate.recruiter}`,

    });

    onClose();

  };

  return (

    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-5">

      <div className="bg-white rounded-xl shadow-xl w-full max-w-5xl">

        {/* Header */}

        <div className="flex justify-between items-center border-b px-8 py-6">

          <h2 className="text-2xl font-bold">
            Add Candidate
          </h2>

          <button
            onClick={onClose}
            className="text-3xl hover:text-red-600"
          >
            ×
          </button>

        </div>

        <div className="p-8">

          <div className="grid grid-cols-2 gap-5">

          </div>

                    {/* Source */}

            <select
              name="source"
              value={candidate.source}
              onChange={handleChange}
              className="border rounded-lg px-4 py-2"
            >
              <option value="">Select Source</option>
              <option>LinkedIn</option>
              <option>Naukri</option>
              <option>Job Portal</option>
              <option>Referral</option>
              <option>Database</option>
              <option>Consultancy</option>
              <option>Other</option>
            </select>

            {/* Recruiter */}

            <select
              name="recruiter"
              value={candidate.recruiter}
              onChange={handleChange}
              className="border rounded-lg px-4 py-2"
            >
              <option value="">Recruiter</option>
              <option>SY</option>
              <option>AK</option>
              <option>AA</option>
              <option>SW</option>
            </select>

            {/* Candidate Name */}

            <input
              name="name"
              placeholder="Candidate Name"
              value={candidate.name}
              onChange={handleChange}
              className="border rounded-lg px-4 py-2"
            />

            {/* Designation */}

            <input
              name="designation"
              placeholder="Current Designation"
              value={candidate.designation}
              onChange={handleChange}
              className="border rounded-lg px-4 py-2"
            />

            {/* Company */}

            <input
              name="company"
              placeholder="Current Company"
              value={candidate.company}
              onChange={handleChange}
              className="border rounded-lg px-4 py-2"
            />

            {/* Experience */}

            <input
              name="experience"
              placeholder="Experience (Example: 4 Years)"
              value={candidate.experience}
              onChange={handleChange}
              className="border rounded-lg px-4 py-2"
            />

            {/* Phone */}

            <input
              name="phone"
              placeholder="Phone Number"
              value={candidate.phone}
              onChange={handleChange}
              className="border rounded-lg px-4 py-2"
            />

            {/* Email */}

            <input
              name="email"
              placeholder="Email Address"
              value={candidate.email}
              onChange={handleChange}
              className="border rounded-lg px-4 py-2"
            />

            {/* Location */}

            <input
              name="location"
              placeholder="Current Location"
              value={candidate.location}
              onChange={handleChange}
              className="border rounded-lg px-4 py-2"
            />

                        {/* Resume Upload */}

            <div className="col-span-2">

              <label className="block font-medium mb-2">
                Resume
              </label>

              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleResumeUpload}
                className="w-full border rounded-lg px-4 py-2"
              />

              {candidate.resumeUploaded && (

                <div className="mt-3 flex items-center justify-between bg-green-50 border border-green-200 rounded-lg px-4 py-3">

                  <div>

                    <p className="font-medium text-green-700">
                      ✓ Resume Uploaded
                    </p>

                    <p className="text-sm text-gray-600">
                      {candidate.resumeName}
                    </p>

                  </div>

                </div>

              )}

            </div>

          </div>

        </div>

        {/* Footer */}

        <div className="border-t px-8 py-5 flex justify-end gap-4">

          <button
            onClick={onClose}
            className="border rounded-lg px-6 py-2 hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6 py-2"
          >
            Save Candidate
          </button>

        </div>

              </div>



  );

}

export default AddCandidateModal;