import { useState } from "react";
import type { Candidate } from "../../types/candidates";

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

function AddCandidateModal({ onClose, onSave }: Props) {
  const [candidate, setCandidate] = useState<NewCandidate>({
    source: "",
    recruiter: "",
    name: "",
    designation: "",
    company: "",
    experience: "",
    phone: "",
    email: "",
    location: "",
    linkedin: "",
    resumeUploaded: false,
    resumeName: "",
    resumePath: "",
    currentCTC: "",
    expectedCTC: "",
    noticePeriod: "",
    reasonForChange: "",
    remarks: "",
    stage: "Unscreened Candidates",
    pipelineStage: "",
  });

  const [errors, setErrors] = useState({
    source: "",
    name: "",
    phone: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setCandidate((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleResumeUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setCandidate((prev) => ({
      ...prev,
      resumeUploaded: true,
      resumeName: file.name,
      resumePath: "",
    }));
  };

  const handleSave = () => {
    const newErrors = {
      source: "",
      name: "",
      phone: "",
    };

    let valid = true;

    if (!candidate.source.trim()) {
      newErrors.source = "Source is required";
      valid = false;
    }

    if (!candidate.name.trim()) {
      newErrors.name = "Candidate Name is required";
      valid = false;
    }

    if (!candidate.phone.trim()) {
      newErrors.phone = "Phone Number is required";
      valid = false;
    }

    setErrors(newErrors);

    if (!valid) return;

    const prefix = sourceCodes[candidate.source] || "OT";
    const recruiterPart = candidate.recruiter.trim();
    const sourceValue = recruiterPart ? `${prefix}-${recruiterPart}` : prefix;

    onSave({
      ...candidate,
      source: sourceValue,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-5">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[92vh] flex flex-col">
        <div className="border-b px-8 py-5 flex justify-between items-center flex-shrink-0">
          <h2 className="text-2xl font-bold">Add Candidate</h2>

          <button
            onClick={onClose}
            className="text-3xl hover:text-red-600"
          >
            ×
          </button>
        </div>

        <div className="p-8 overflow-y-auto flex-1">
          <div className="grid grid-cols-2 gap-5">
            <div>
              <select
                name="source"
                value={candidate.source}
                onChange={handleChange}
                className="border rounded-lg px-4 py-2 w-full"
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
              {errors.source && (
                <p className="text-red-500 text-sm mt-1">{errors.source}</p>
              )}
            </div>

            <input
              name="recruiter"
              placeholder="Recruiter"
              value={candidate.recruiter}
              onChange={handleChange}
              className="border rounded-lg px-4 py-2"
            />

            <div>
              <input
                name="name"
                placeholder="Candidate Name"
                value={candidate.name}
                onChange={handleChange}
                className="border rounded-lg px-4 py-2 w-full"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            <input
              name="designation"
              placeholder="Current Designation"
              value={candidate.designation}
              onChange={handleChange}
              className="border rounded-lg px-4 py-2"
            />

            <input
              name="company"
              placeholder="Current Company"
              value={candidate.company}
              onChange={handleChange}
              className="border rounded-lg px-4 py-2"
            />

            <input
              name="experience"
              placeholder="Experience"
              value={candidate.experience}
              onChange={handleChange}
              className="border rounded-lg px-4 py-2"
            />

            <div>
              <input
                name="phone"
                placeholder="Phone Number"
                value={candidate.phone}
                onChange={handleChange}
                className="border rounded-lg px-4 py-2 w-full"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
              )}
            </div>

            <input
              name="email"
              placeholder="Email Address"
              value={candidate.email}
              onChange={handleChange}
              className="border rounded-lg px-4 py-2"
            />

            <input
              name="location"
              placeholder="Current Location"
              value={candidate.location}
              onChange={handleChange}
              className="border rounded-lg px-4 py-2"
            />

            <input
              name="linkedin"
              placeholder="LinkedIn Profile URL"
              value={candidate.linkedin}
              onChange={handleChange}
              className="border rounded-lg px-4 py-2"
            />

            <div className="col-span-2">
              <label className="block font-medium mb-2">Resume</label>

              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleResumeUpload}
                className="w-full border rounded-lg px-4 py-2"
              />

              {candidate.resumeUploaded && (
                <div className="mt-4 flex items-center justify-between bg-green-50 border border-green-200 rounded-lg px-5 py-4">
                  <div>
                    <p className="font-semibold text-green-700">
                      ✓ Resume Uploaded Successfully
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      {candidate.resumeName}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="border-t px-8 py-5 flex justify-end gap-4 flex-shrink-0">
          <button
            onClick={onClose}
            className="border rounded-lg px-6 py-2 hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6 py-2 transition"
          >
            Save Candidate
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddCandidateModal;