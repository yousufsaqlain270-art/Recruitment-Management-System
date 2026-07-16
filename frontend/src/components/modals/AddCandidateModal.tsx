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

    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white rounded-xl shadow-xl w-full max-w-5xl p-8">

        <div className="flex justify-between items-center mb-8">

          <h2 className="text-2xl font-bold">
            Add Candidate
          </h2>

          <button
            onClick={onClose}
            className="text-3xl"
          >
            ×
          </button>

        </div>

        <div className="grid grid-cols-2 gap-4">

          <select
            name="source"
            value={candidate.source}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2"
          >

            <option value="">
              Select Source
            </option>

            <option>LinkedIn</option>

            <option>Naukri</option>

            <option>Job Portal</option>

            <option>Referral</option>

            <option>Database</option>

            <option>Consultancy</option>

            <option>Other</option>

          </select>

          <select
            name="recruiter"
            value={candidate.recruiter}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2"
          >

            <option value="">
              Recruiter
            </option>

            <option>SY</option>

            <option>AK</option>

            <option>AA</option>

            <option>SW</option>

          </select>
                    <input
            name="name"
            placeholder="Candidate Name"
            value={candidate.name}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2"
          />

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
            placeholder="Experience (e.g. 4 Years)"
            value={candidate.experience}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2"
          />

          <input
            name="phone"
            placeholder="Phone Number"
            value={candidate.phone}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2"
          />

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

          <select
            value={candidate.resumeUploaded ? "Yes" : "No"}
            onChange={(e) =>
              setCandidate({
                ...candidate,
                resumeUploaded: e.target.value === "Yes",
              })
            }
            className="border rounded-lg px-4 py-2"
          >
            <option>No Resume</option>
            <option>Yes</option>
          </select>

        </div>

        <div className="flex justify-end gap-4 mt-8">

          <button
            onClick={onClose}
            className="border rounded-lg px-5 py-2"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-5 py-2"
          >
            Save Candidate
          </button>

        </div>

      </div>

    </div>

  );

}

export default AddCandidateModal;