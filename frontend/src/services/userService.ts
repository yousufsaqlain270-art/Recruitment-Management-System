const API_URL = "http://localhost:5000";

// =====================================================
// TYPES
// =====================================================

export interface User {
  id: number;
  username: string;
  full_name: string;
  email: string;
  role: string;
}

export interface CreateUserData {
  full_name: string;
  username: string;
  email: string;
  password: string;
  role: string;
}

export interface UpdateUserData {
  full_name: string;
  username: string;
  email: string;
  role: string;
}

// =====================================================
// GET USERS
// =====================================================

export const getUsers = async (): Promise<User[]> => {
  const response = await fetch(
    `${API_URL}/api/users`,
    {
      method: "GET",
      credentials: "include",
      headers: {
        Accept: "application/json",
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Unable to load users."
    );
  }

  return data;
};

// =====================================================
// CREATE USER
// SUPERUSER ONLY
// =====================================================

export const createUser = async (
  userData: CreateUserData
): Promise<User> => {
  const response = await fetch(
    `${API_URL}/api/users`,
    {
      method: "POST",
      credentials: "include",

      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },

      body: JSON.stringify(userData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Unable to create user."
    );
  }

  return data.user;
};

// =====================================================
// UPDATE USER
// SUPERUSER ONLY
// =====================================================

export const updateUser = async (
  userId: number,
  userData: UpdateUserData
): Promise<User> => {
  const response = await fetch(
    `${API_URL}/api/users/${userId}`,
    {
      method: "PUT",
      credentials: "include",

      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },

      body: JSON.stringify(userData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Unable to update user."
    );
  }

  return data.user;
};

// =====================================================
// RESET USER PASSWORD
// SUPERUSER ONLY
// =====================================================

export const resetUserPassword = async (
  userId: number,
  password: string
): Promise<void> => {
  const response = await fetch(
    `${API_URL}/api/users/${userId}/reset-password`,
    {
      method: "PUT",
      credentials: "include",

      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },

      body: JSON.stringify({
        password,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message ||
        "Unable to reset password."
    );
  }
};

// =====================================================
// DELETE USER
// SUPERUSER ONLY
// =====================================================

export const deleteUser = async (
  userId: number
): Promise<void> => {
  const response = await fetch(
    `${API_URL}/api/users/${userId}`,
    {
      method: "DELETE",
      credentials: "include",

      headers: {
        Accept: "application/json",
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message ||
        "Unable to delete user."
    );
  }
};