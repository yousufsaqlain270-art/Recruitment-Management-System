export interface Candidate {
  id: number;

  // Candidate Information
  source: string;
  recruiter: string;

  name: string;
  designation: string;
  company: string;
  experience: string;

  phone: string;
  email: string;
  location: string;

  // Resume

resumeUploaded: boolean;

resumeName: string;

resumeFile: File | null;

resumeURL: string;

  // Filled after Screening
  currentCTC: string;
  expectedCTC: string;
  noticePeriod: string;

  reasonForChange: string;
  remarks: string;

  // Workflow
  stage:
    | "Unscreened Candidates"
    | "Active Pipeline"
    | "Rejected / NI"
    | "Joined";

  pipelineStage:
    | ""
    | "Shortlisted"
    | "Submitted to Client"
    | "Interview Scheduled"
    | "Interview Completed"
    | "Offer Released"
    | "Joined";
}

const candidates: Candidate[] = [

  {
    id: 1,

    source: "LI-SY",
    recruiter: "SY",

    name: "Ahmed Khan",
    designation: "React Developer",

    company: "TCS",

    experience: "4 Years",

    phone: "9876543210",

    email: "ahmed@gmail.com",

    location: "Bangalore",

    resumeUploaded: true,

resumeName: "Ahmed_Khan_Resume.pdf",

resumeFile: null,

resumeURL: "",

    currentCTC: "",

    expectedCTC: "",

    noticePeriod: "",

    reasonForChange: "",

    remarks: "",

    stage: "Unscreened Candidates",

    pipelineStage: "",
  },

  {
    id: 2,

    source: "NA-SY",
    recruiter: "SY",

    name: "Rahul Sharma",

    designation: "Business Analyst",

    company: "Infosys",

    experience: "5 Years",

    phone: "9123456780",

    email: "rahul@gmail.com",

    location: "Hyderabad",

    resumeUploaded: true,

resumeName: "Rahul_Sharma_Resume.pdf",

resumeFile: null,

resumeURL: "",

    currentCTC: "",

    expectedCTC: "",

    noticePeriod: "",

    reasonForChange: "",

    remarks: "",

    stage: "Unscreened Candidates",

    pipelineStage: "",
  },

  {
    id: 3,

    source: "JP-AA",
    recruiter: "AA",

    name: "Priya Verma",

    designation: "HR Executive",

    company: "Accenture",

    experience: "3 Years",

    phone: "9871112233",

    email: "priya@gmail.com",

    location: "Pune",

    resumeUploaded: true,

resumeName: "Priya_Verma_Resume.pdf",

resumeFile: null,

resumeURL: "",

    currentCTC: "6 LPA",

    expectedCTC: "8 LPA",

    noticePeriod: "Immediate",

    reasonForChange: "Career Growth",

    remarks: "Good communication",

    stage: "Active Pipeline",

    pipelineStage: "Shortlisted",
  },

  {
    id: 4,

    source: "LI-AK",
    recruiter: "AK",

    name: "Rohit Singh",

    designation: "QA Engineer",

    company: "Capgemini",

    experience: "6 Years",

    phone: "9812345678",

    email: "rohit@gmail.com",

    location: "Noida",

    resumeUploaded: true,

resumeName: "Rohit_Singh_Resume.pdf",

resumeFile: null,

resumeURL: "",

    currentCTC: "14 LPA",

    expectedCTC: "16 LPA",

    noticePeriod: "45 Days",

    reasonForChange: "Looking for Product Company",

    remarks: "Interview Scheduled",

    stage: "Active Pipeline",

    pipelineStage: "Interview Scheduled",
  },

  {
    id: 5,

    source: "RF-SW",
    recruiter: "SW",

    name: "Neha Gupta",

    designation: "HR Generalist",

    company: "Cognizant",

    experience: "4 Years",

    phone: "9900112233",

    email: "neha@gmail.com",

    location: "Chennai",

    resumeUploaded: false,

resumeName: "",

resumeFile: null,

resumeURL: "",

    currentCTC: "9 LPA",

    expectedCTC: "11 LPA",

    noticePeriod: "60 Days",

    reasonForChange: "Salary",

    remarks: "Not interested",

    stage: "Rejected / NI",

    pipelineStage: "",
  },

];

export default candidates;