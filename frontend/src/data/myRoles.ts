export type MyRole = {
  id: string;
  title: string;
  client: string;
  targetProfiles: number;
  candidatesAdded: number;
  submitted: number;
  interviews: number;
  offers: number;
  joined: number;
};

const myRoles: MyRole[] = [
  {
    id: "RMS-001",
    title: "Python Developer",
    client: "ABC Technologies",
    targetProfiles: 20,
    candidatesAdded: 15,
    submitted: 12,
    interviews: 5,
    offers: 2,
    joined: 1,
  },
  {
    id: "RMS-002",
    title: "Business Analyst",
    client: "XYZ Pvt Ltd",
    targetProfiles: 15,
    candidatesAdded: 10,
    submitted: 8,
    interviews: 3,
    offers: 1,
    joined: 1,
  },
  {
    id: "RMS-003",
    title: "React Developer",
    client: "Tech Solutions",
    targetProfiles: 10,
    candidatesAdded: 7,
    submitted: 5,
    interviews: 2,
    offers: 1,
    joined: 0,
  },
];

export default myRoles;