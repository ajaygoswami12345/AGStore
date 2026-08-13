const API_URL = import.meta.env.VITE_API_BASE_URL;

// ======================================
// LOGIN
// ======================================

export const loginUser = async (username, password) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      username,
      password,
      expiresInMins: 30,
    }),
  });

  const data = await response.json();

  console.log("Login response:", data);

  if (!response.ok) {
    throw new Error(
      data.message || "Invalid username or password"
    );
  }

  return data;
};


// ======================================
// REGISTER
// ======================================

export const registerUser = async (userData) => {
  if (!userData) {
    throw new Error("Registration data is required");
  }

  if (!userData.username) {
    throw new Error("Username is required");
  }

  if (!userData.password) {
    throw new Error("Password is required");
  }

  const response = await fetch(
    `${API_URL}/users/add`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        username: userData.username,
        password: userData.password,
        firstName: userData.firstName || "",
        lastName: userData.lastName || "",
        email: userData.email || "",
      }),
    }
  );

  const data = await response.json();

  console.log("Register response:", data);

  if (!response.ok) {
    throw new Error(
      data.message || "Registration failed"
    );
  }

  return data;
};


// ======================================
// CURRENT USER
// ======================================

export const getCurrentUser = async () => {
  const storedUser =
    localStorage.getItem("authUser");

  if (!storedUser) {
    return null;
  }

  try {
    const user = JSON.parse(storedUser);

    if (!user.accessToken) {
      localStorage.removeItem("authUser");
      return null;
    }

    const response = await fetch(
      `${API_URL}/auth/me`,
      {
        method: "GET",

        headers: {
          Authorization: `Bearer ${user.accessToken}`,
        },
      }
    );

    if (!response.ok) {
      localStorage.removeItem("authUser");
      return null;
    }

    return user;

  } catch (error) {

    localStorage.removeItem("authUser");
    console.log(error)

    return null;
  }
};


// ======================================
// LOGOUT
// ======================================

export const logoutUser = async () => {
  localStorage.removeItem("authUser");

  return true;
};