import { useState } from "react";

import type { Candidate } from "../types/candidate";

import {
  getCandidates,
  createCandidate,
  updateCandidate,
  deleteCandidate,
} from "../services/candidateService";

export function useCandidates() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCandidates = async (roleId?: number) => {
    try {
      setLoading(true);

      const data = await getCandidates(roleId);

      const formatted: Candidate[] = data.map((candidate: any) => ({
        id: candidate.id,
        source: candidate.source,
        recruiter: candidate.recruiter || "",
        name: candidate.name,
        linkedin: candidate.linkedin || "",
        designation: candidate.designation || "",
        company: candidate.company,
        experience: String(candidate.experience ?? ""),
        phone: candidate.phone,
        email: candidate.email,
        location: candidate.location,
        resumeUploaded: !!candidate.resume_file_name,
        resumeName: candidate.resume_file_name || "",
        resumePath: candidate.resume_file_path || "",
        currentCTC: String(candidate.current_ctc ?? ""),
        expectedCTC: String(candidate.expected_ctc ?? ""),
        noticePeriod: candidate.notice_period || "",
        reasonForChange: candidate.reason_for_change || "",
        remarks: candidate.remarks || "",
        stage: candidate.stage || "Unscreened Candidates",
        pipelineStage: candidate.pipeline_stage || "",
      }));

      setCandidates(formatted);
    } finally {
      setLoading(false);
    }
  };

  return {
    candidates,
    setCandidates,
    loading,

    fetchCandidates,

    createCandidate,
    updateCandidate,
    deleteCandidate,
  };
}