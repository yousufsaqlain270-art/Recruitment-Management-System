const API = "http://127.0.0.1:5000/api/candidates";

export async function getCandidates(roleId?: number) {
  const url = roleId ? `${API}?role_id=${roleId}` : API;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch candidates");
  }

  return await response.json();
}

export async function createCandidate(candidate: any) {
  const response = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(candidate),
  });

  if (!response.ok) {
    throw new Error("Failed to create candidate");
  }

  return await response.json();
}

export async function updateCandidate(id: number, candidate: any) {
  const response = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(candidate),
  });

  if (!response.ok) {
    throw new Error("Failed to update candidate");
  }

  return await response.json();
}

export async function deleteCandidate(id: number) {
  const response = await fetch(`${API}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete candidate");
  }

  return await response.json();
}