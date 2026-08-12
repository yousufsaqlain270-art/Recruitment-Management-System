const API_BASE_URL = "http://127.0.0.1:5000";

// =====================================================
// GET ALL ROLES
// =====================================================

export async function getRoles() {
  const response = await fetch(
    `${API_BASE_URL}/api/roles`,
    {
      method: "GET",
      credentials: "include",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Unable to fetch roles."
    );
  }

  return data;
}

// =====================================================
// GET MY ROLES
// =====================================================

export async function getMyRoles() {
  const response = await fetch(
    `${API_BASE_URL}/api/my-roles`,
    {
      method: "GET",
      credentials: "include",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Unable to fetch my roles."
    );
  }

  return data;
}

// =====================================================
// GET RECRUITERS
// =====================================================

export async function getRecruiters() {
  const response = await fetch(
    `${API_BASE_URL}/api/recruiters`,
    {
      method: "GET",
      credentials: "include",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Unable to fetch recruiters."
    );
  }

  return data;
}

// =====================================================
// GET RECRUITERS ASSIGNED TO ROLE
// =====================================================

export async function getRoleRecruiters(
  roleId: number | string
) {
  const response = await fetch(
    `${API_BASE_URL}/api/roles/${roleId}/recruiters`,
    {
      method: "GET",
      credentials: "include",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message ||
        "Unable to fetch assigned recruiters."
    );
  }

  return data;
}

// =====================================================
// CREATE ROLE
// =====================================================

export async function createRole(
  roleData: Record<string, any>
) {
  const response = await fetch(
    `${API_BASE_URL}/api/roles`,
    {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(roleData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Unable to create role."
    );
  }

  return data;
}

// =====================================================
// UPDATE ROLE
// =====================================================

export async function updateRole(
  roleId: number | string,
  roleData: Record<string, any>
) {
  const response = await fetch(
    `${API_BASE_URL}/api/roles/${roleId}`,
    {
      method: "PUT",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(roleData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Unable to update role."
    );
  }

  return data;
}

// =====================================================
// DELETE ROLE
// =====================================================

export async function deleteRole(
  roleId: number | string
) {
  const response = await fetch(
    `${API_BASE_URL}/api/roles/${roleId}`,
    {
      method: "DELETE",
      credentials: "include",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Unable to delete role."
    );
  }

  return data;
}

// =====================================================
// ASSIGN RECRUITER
// =====================================================

export async function assignRecruiter(
  roleId: number | string,
  userId: number | string
) {
  const response = await fetch(
    `${API_BASE_URL}/api/roles/${roleId}/assign-recruiter`,
    {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_id: userId,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message ||
        "Unable to assign recruiter."
    );
  }

  return data;
}

// =====================================================
// REMOVE RECRUITER
// =====================================================

export async function removeRecruiter(
  roleId: number | string,
  userId: number | string
) {
  const response = await fetch(
    `${API_BASE_URL}/api/roles/${roleId}/assign-recruiter/${userId}`,
    {
      method: "DELETE",
      credentials: "include",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message ||
        "Unable to remove recruiter."
    );
  }

  return data;
}