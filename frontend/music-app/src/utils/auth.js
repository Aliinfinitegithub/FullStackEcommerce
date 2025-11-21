import jwtDecode from "jwt-decode";

// ================== Keys ==================
const TOKEN_KEY = "token";

// ================== Token helpers ==================
export const saveToken = (token) => {
  sessionStorage.setItem(TOKEN_KEY, token);
};

export const getToken = () => {
  return sessionStorage.getItem(TOKEN_KEY);
};

export const removeToken = () => {
  sessionStorage.removeItem(TOKEN_KEY);
};

// ================== Decode & User info ==================
export const getUserFromToken = () => {
  const token = getToken();
  if (!token) return null;

  try {
    const decoded = jwtDecode(token);

    // Extract roles from different possible claim formats
    let roles =
      decoded.role ||
      decoded.roles ||
      decoded.roleName ||
      decoded.userRole ||
      decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];

    // Normalize to array
    if (roles) {
      roles = Array.isArray(roles) ? roles : [roles];
    } else {
      roles = ["Customer"]; // fallback
    }

    return {
      id: decoded.nameid || decoded.sub || null,
      email: decoded.email || decoded.sub || null,
      username: decoded.name || decoded.unique_name || null,
      roles,
    };
  } catch (error) {
    console.error("Invalid token:", error);
    removeToken(); // clear invalid token
    return null;
  }
};

// ================== Get primary user role ==================
export const getUserRole = () => {
  const user = getUserFromToken();
  if (!user) return null;

  const roles = user.roles.map((r) => r.toLowerCase());
  if (roles.includes("admin")) return "Admin";
  if (roles.includes("customer")) return "Customer";

  return user.roles[0] || null;
};

// ================== Role checks ==================
export const isAdmin = () => {
  return getUserRole() === "Admin";
};

export const isCustomer = () => {
  return getUserRole() === "Customer";
};

// ================== Auth state ==================
export const isLoggedIn = () => {
  return !!getUserFromToken();
};

// ================== Logout ==================
export const logout = () => {
  removeToken();
  sessionStorage.removeItem("user"); // ✅ clear user session
  window.location.href = "/login"; // redirect to login
};
