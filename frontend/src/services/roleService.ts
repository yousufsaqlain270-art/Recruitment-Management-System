const API = "http://127.0.0.1:5000/api/roles";

export async function getRoles() {
  const response = await fetch(API);

  if (!response.ok) {
    throw new Error("Failed to fetch roles");
  }

  return await response.json();
}

export async function createRole(role: any) {
  const response = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(role),
  });

  if (!response.ok) {
    throw new Error("Failed to create role");
  }

  return await response.json();
}

export async function updateRole(id: number, role: any) {
  const response = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(role),
  });

  if (!response.ok) {
    throw new Error("Failed to update role");
  }

  return await response.json();
}

export async function deleteRole(id: number) {
  const response = await fetch(`${API}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete role");
  }

  return await response.json();
}