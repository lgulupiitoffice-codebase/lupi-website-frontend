import axiosInstance from "@/axios/axios-instance";

export interface LogoutResponse {
  success: boolean;
  message: string;
}

export const logoutApi = async (): Promise<LogoutResponse> => {
  const response = await axiosInstance.post<LogoutResponse>(
    "/auth/logout",
  );

  return response.data;
};

export const logoutAllApi = async (): Promise<LogoutResponse> => {
  const response = await axiosInstance.post<LogoutResponse>(
    "/auth/logout-all",
  );

  return response.data;
};