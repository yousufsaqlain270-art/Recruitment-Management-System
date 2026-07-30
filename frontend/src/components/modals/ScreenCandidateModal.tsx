import { useState } from "react";

type Props = {
  candidate: any;
  onClose: () => void;
  onShortlist: (data: any) => void;
  onReject: (data: any) => void;
};

function ScreenCandidateModal({
  candidate,
  onClose,
  onShortlist,
  onReject,
}: Props) {

  const [currentCTC, setCurrentCTC] = useState(
    candidate.currentCTC || ""
  );

  const [expectedCTC, setExpectedCTC] = useState(
    candidate.expectedCTC || ""
  );

  const [noticePeriod, setNoticePeriod] = useState(
    candidate.noticePeriod || ""
  );

  const [reasonForChange, setReasonForChange] = useState(
    candidate.reasonForChange || ""
  );

  const [notes, setNotes] = useState(
    candidate.remarks || ""
  );

  const payload = {
    current_ctc: currentCTC,
    expected_ctc: expectedCTC,
    notice_period: noticePeriod,
    reason_for_change: reasonForChange,
    remarks: notes,
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white rounded-xl w-[700px] p-6 shadow-xl">

        <h2 className="text-2xl font-semibold mb-5">
          Screen Candidate
        </h2>

        <div className="grid grid-cols-2 gap-3 mb-6">

          <div>
            <b>Name</b><br />
            {candidate.name}
          </div>

          <div>
            <b>Company</b><br />
            {candidate.company}
          </div>

          <div>
            <b>Designation</b><br />
            {candidate.designation}
          </div>

          <div>
            <b>Experience</b><br />
            {candidate.experience}
          </div>

          <div>
            <b>Phone</b><br />
            {candidate.phone}
          </div>

          <div>
            <b>Email</b><br />
            {candidate.email}
          </div>

          <div>
            <b>LinkedIn</b><br />
            <a
              href={candidate.linkedin}
              target="_blank"
              className="text-blue-600 underline"
            >
              Open Profile
            </a>
          </div>

          <div>
            <b>Resume</b><br />
            {candidate.resumeName}
          </div>

        </div>

        <div className="grid grid-cols-2 gap-4">

          <div>

            <label>Current CTC</label>

            <input
              className="border rounded-lg w-full p-2"
              value={currentCTC}
              onChange={(e)=>setCurrentCTC(e.target.value)}
            />

          </div>

          <div>

            <label>Expected CTC</label>

            <input
              className="border rounded-lg w-full p-2"
              value={expectedCTC}
              onChange={(e)=>setExpectedCTC(e.target.value)}
            />

          </div>

          <div>

            <label>Notice Period</label>

            <input
              className="border rounded-lg w-full p-2"
              value={noticePeriod}
              onChange={(e)=>setNoticePeriod(e.target.value)}
            />

          </div>

          <div>

            <label>Reason for Change</label>

            <input
              className="border rounded-lg w-full p-2"
              value={reasonForChange}
              onChange={(e)=>setReasonForChange(e.target.value)}
            />

          </div>

        </div>

        <div className="mt-5">

          <label>Notes</label>

          <textarea
            rows={5}
            className="border rounded-lg w-full p-3"
            value={notes}
            onChange={(e)=>setNotes(e.target.value)}
          />

        </div>

        <div className="flex justify-end gap-3 mt-6">

          <button
            onClick={onClose}
            className="px-5 py-2 border rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={()=>onReject(payload)}
            className="bg-red-600 text-white px-5 py-2 rounded-lg"
          >
            Reject
          </button>

          <button
            onClick={()=>onShortlist(payload)}
            className="bg-green-600 text-white px-5 py-2 rounded-lg"
          >
            Shortlist
          </button>

        </div>

      </div>

    </div>
  );
}

export default ScreenCandidateModal;