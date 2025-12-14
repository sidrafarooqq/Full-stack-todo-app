const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface RequestOptions {
  method?: string;
  headers?: Record<string, string>;
  body?: any;
}

const apiClient = async (endpoint: string, options: RequestOptions = {}) => {
  const { method = "GET", headers = {}, body } = options;

  const token = localStorage.getItem("token");
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const config: RequestInit = {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${BASE_URL}/api${endpoint}`, config);
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Something went wrong");
    }
    return response.json();
  } catch (error) {
    console.error("API call failed:", error);
    throw error;
  }
};

export const getTasks = async () => {
  return apiClient("/tasks/");
};

export const createTask = async (task: { title: string; description?: string }) => {
  return apiClient("/tasks/", {
    method: "POST",
    body: task,
  });
};

export const updateTask = async (id: number, task: { title?: string; description?: string; completed?: boolean }) => {
  return apiClient(`/tasks/${id}`, {
    method: "PATCH",
    body: task,
  });
};

export const deleteTask = async (id: number) => {
  return apiClient(`/tasks/${id}`, {
    method: "DELETE",
  });
};

export default apiClient;