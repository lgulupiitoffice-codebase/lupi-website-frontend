
import axiosInstance from "../axios-instance";

export interface Announcement {
  _id: string;
  title: string;
  content: string;
  imageUrl: string | null;
  imagePublicId: string | null;
  optimizedImageUrl: string | null;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AnnouncementResponse {
  success: boolean;
  message?: string;
  data: Announcement;
}

export interface AnnouncementsResponse {
  success: boolean;
  data: Announcement[];
}

export const getAnnouncements = async (): Promise<AnnouncementsResponse> => {
  const response = await axiosInstance.get<AnnouncementsResponse>(
    "/announcement",
  );

  return response.data;
};

export const getAnnouncementById = async (
  id: string,
): Promise<AnnouncementResponse> => {
  const response = await axiosInstance.get<AnnouncementResponse>(
    `/announcement/${id}`,
  );

  return response.data;
};

export const createAnnouncement = async (
  formData: FormData,
): Promise<AnnouncementResponse> => {
  const response = await axiosInstance.post<AnnouncementResponse>(
    "/announcement",
    formData,
  );

  return response.data;
};

export const updateAnnouncement = async (
  id: string,
  formData: FormData,
): Promise<AnnouncementResponse> => {
  const response = await axiosInstance.patch<AnnouncementResponse>(
    `/announcement/${id}`,
    formData,
  );

  return response.data;
};

export const deleteAnnouncement = async (
  id: string,
): Promise<{ success: boolean; message: string }> => {
  const response = await axiosInstance.delete<{
    success: boolean;
    message: string;
  }>(`/announcement/${id}`);

  return response.data;
};

