export interface Candidate {
  id: number;
  source: string;
  recruiter: string;
  name: string;
  linkedin: string;
  designation: string;
  company: string;
  experience: string;
  phone: string;
  email: string;
  location: string;
  resumeUploaded: boolean;
  resumeName: string;
  resumePath: string;
  currentCTC: string;
  expectedCTC: string;
  noticePeriod: string;
  reasonForChange: string;
  remarks: string;
  stage: string;
  pipelineStage: string;
}

const candidates: Candidate[] = [];

export default candidates;