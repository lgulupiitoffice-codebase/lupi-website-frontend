import axiosInstance from "../axios-instance";

export interface Event {
  _id: string;
  title: string;
  date: string[];
  desc: string;
  contact: {
    _id: string;
    person: string;
    number: string;
  }[];
  time: string;
  location: string;
  pinnedNote: string;
  content: {
    info: string;
  };
  links: {
    title: string;
    link: string;
  };
  imageUrl: string | null;
  imagePublicId: string | null;
  optimizedImageUrl: string | null;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}
export interface EventResponse {
  success: boolean;
  message?: string;
  data: Event;
}

export interface EventsResponse {
  success: boolean;
  data: Event[];
}

export const getEvents = async (): Promise<EventsResponse> => {
  const response = await axiosInstance.get<EventsResponse>("/event");

  return response.data;
};
export const getEventById = async (id: string): Promise<EventResponse> => {
  const response = await axiosInstance.get<EventResponse>(`/event/${id}`);

  return response.data;
};
