import axiosInstance from "@/axios/axios-instance";

export interface MeUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: "admin" | "staff" | "user";
}

export interface MeResponse {
  success: boolean;
  message: string;
  data: {
    user: MeUser;
  };
}

export const getMeApi = async (): Promise<MeResponse> => {
  const response = await axiosInstance.get<MeResponse>("/auth/me");

  return response.data;
};