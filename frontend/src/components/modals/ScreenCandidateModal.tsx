import { useState } from "react";
import type { Candidate } from "../../data/candidates";

type Props = {
  candidate: Candidate;
  onClose: () => void;
  onShortlist: (candidate: Candidate) => void;
  onReject: (candidate: Candidate) => void;
};

function ScreenCandidateModal({
  candidate,
  onClose,
  onShortlist,
  onReject,
}: Props) {

  const [form, setForm] = useState(candidate);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {

    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });

  };

  return (

    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl p-8">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold">
            Candidate Screening
          </h2>

          <button
            onClick={onClose}
            className="text-3xl"
          >
            ×
          </button>

        </div>
                <div className="grid grid-cols-2 gap-5">

          <input
            value={form.name}
            disabled
            className="border rounded-lg px-4 py-2 bg-gray-100"
          />

          <input
            value={form.designation}
            disabled
            className="border rounded-lg px-4 py-2 bg-gray-100"
          />

          <input
            value={form.company}
            disabled
            className="border rounded-lg px-4 py-2 bg-gray-100"
          />

          <input
            value={form.experience}
            disabled
            className="border rounded-lg px-4 py-2 bg-gray-100"
          />

          <input
            value={form.phone}
            disabled
            className="border rounded-lg px-4 py-2 bg-gray-100"
          />

          <input
            value={form.email}
            disabled
            className="border rounded-lg px-4 py-2 bg-gray-100"
          />

          <input
            value={form.location}
            disabled
            className="border rounded-lg px-4 py-2 bg-gray-100"
          />

          <div></div>

          <input
            name="currentCTC"
            placeholder="Current CTC"
            value={form.currentCTC}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2"
          />

          <input
            name="expectedCTC"
            placeholder="Expected CTC"
            value={form.expectedCTC}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2"
          />

          <input
            name="noticePeriod"
            placeholder="Notice Period"
            value={form.noticePeriod}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2"
          />

          <input
            name="reasonForChange"
            placeholder="Reason for Job Change"
            value={form.reasonForChange}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2"
          />

        </div>

        <textarea
          rows={5}
          name="remarks"
          placeholder="Recruiter Notes / Screening Remarks"
          value={form.remarks}
          onChange={handleChange}
          className="border rounded-lg px-4 py-3 w-full mt-6"
        />
                <div className="flex justify-end gap-4 mt-8">

          <button
            onClick={onClose}
            className="border rounded-lg px-5 py-2"
          >
            Cancel
          </button>

          <button
            onClick={() =>
              onReject({
                ...form,
                stage: "Rejected / NI",
              })
            }
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg"
          >
            Reject / NI
          </button>

          <button
            onClick={() =>
              onShortlist({
                ...form,
                stage: "Active Pipeline",
                pipelineStage: "Shortlisted",
              })
            }
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"
          >
            Shortlist
          </button>

        </div>

      </div>

    </div>

  );

}

export default ScreenCandidateModal;