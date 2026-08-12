import axios from "axios";

const API_URL = "http://127.0.0.1:5000";

// ==========================================
// Dashboard Statistics
// ==========================================

export const getDashboardStats = async () => {
  const response = await axios.get(
    `${API_URL}/api/dashboard`
  );

  return response.data;
};

// ==========================================
// Global Candidate Search
// ==========================================

export const searchCandidates = async (
  search: string
) => {

  const response = await axios.get(
    `${API_URL}/api/candidates/search`,
    {
      params: {
        q: search,
      },
    }
  );

  return response.data;
};