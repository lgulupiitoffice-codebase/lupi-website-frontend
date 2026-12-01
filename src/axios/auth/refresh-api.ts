import axios from "axios";

const refreshClient = axios.create({
  baseURL: `${import.meta.env.VITE_API_BASE_URL}/api`,
  timeout: 30000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

interface RefreshResponse {
  success: boolean;
  message: string;
  data: {
    accessToken: string;
  };
}

export const refreshAccessToken = async (): Promise<string> => {
  const response = await refreshClient.post<RefreshResponse>(
    "/auth/refresh",
  );

  return response.data.data.accessToken;
  
};