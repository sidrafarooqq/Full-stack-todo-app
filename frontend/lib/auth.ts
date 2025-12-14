import apiClient from "./api";
import { jwtDecode } from "jwt-decode";

const TOKEN_KEY = "token";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const login = async (username: string, password: string) => {
  const params = new URLSearchParams();
  params.append("username", username);
  params.append("password", password);

  const response = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params.toString(),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.detail || "Failed to login");
  }

  const data = await response.json();
  localStorage.setItem(TOKEN_KEY, data.access_token);
  return data;
};

export const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
  window.location.href = "/signin";
};

export const getToken = (): string | null => {
  if (typeof window === "undefined") {
    return null;
  }
  return localStorage.getItem(TOKEN_KEY);
};

export const getUser = (): any | null => {
  const token = getToken();
  if (!token) {
    return null;
  }
  try {
    return jwtDecode(token);
  } catch (error) {
    console.error("Failed to decode JWT:", error);
    return null;
  }
};
