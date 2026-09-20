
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
  }[];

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
  message?: string;
  data: Event[];
}

/* =========================================================
   CACHE CONFIG
========================================================= */

const EVENTS_CACHE_KEY = "lupi_events_cache";

const EVENTS_CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface EventsCache {
  data: Event[];
  timestamp: number;
}

/* =========================================================
   CACHE HELPERS
========================================================= */

const getEventsCache = (): EventsCache | null => {
  try {
    const cached = localStorage.getItem(EVENTS_CACHE_KEY);

    if (!cached) {
      return null;
    }

    const parsedCache: EventsCache = JSON.parse(cached);

    if (
      !parsedCache ||
      !Array.isArray(parsedCache.data) ||
      typeof parsedCache.timestamp !== "number"
    ) {
      localStorage.removeItem(EVENTS_CACHE_KEY);
      return null;
    }

    return parsedCache;
  } catch (error) {
    console.error("Failed to read events cache:", error);
    localStorage.removeItem(EVENTS_CACHE_KEY);
    return null;
  }
};

const setEventsCache = (data: Event[]) => {
  try {
    const cache: EventsCache = {
      data,
      timestamp: Date.now(),
    };

    localStorage.setItem(
      EVENTS_CACHE_KEY,
      JSON.stringify(cache),
    );
  } catch (error) {
    console.error("Failed to save events cache:", error);
  }
};
/* =========================================================
   CREATE EVENT API
========================================================= */
export const createEvent = async (
  formData: FormData,
): Promise<EventResponse> => {
  const response = await axiosInstance.post<EventResponse>(
    "/event",
    formData,
  );

  return response.data;
};

/* =========================================================
   CACHE API
========================================================= */

export const getCachedEvents = (): Event[] | null => {
  const cache = getEventsCache();

  if (!cache) {
    return null;
  }

  return cache.data;
};

export const isEventsCacheStale = (): boolean => {
  const cache = getEventsCache();

  if (!cache) {
    return true;
  }

  return Date.now() - cache.timestamp > EVENTS_CACHE_DURATION;
};

export const clearEventsCache = () => {
  try {
    localStorage.removeItem(EVENTS_CACHE_KEY);
  } catch (error) {
    console.error("Failed to clear events cache:", error);
  }
};

/* =========================================================
   EVENTS API
========================================================= */

/**
 * Fetch fresh events from the backend.
 *
 * This function ALWAYS requests the backend and then
 * updates the local cache.
 */
export const fetchFreshEvents = async (): Promise<EventsResponse> => {
  const response = await axiosInstance.get<EventsResponse>("/event");

  if (response.data.success) {
    setEventsCache(response.data.data);
  }

  return response.data;
};

/**
 * Stale-While-Revalidate helper.
 *
 * Returns cached data immediately when available.
 *
 * The actual background revalidation is handled by
 * Announcement.tsx so React can update its state.
 */
export const getEvents = async (): Promise<EventsResponse> => {
  const cachedEvents = getCachedEvents();

  if (cachedEvents) {
    return {
      success: true,
      data: cachedEvents,
    };
  }

  return fetchFreshEvents();
};

/* =========================================================
   SINGLE EVENT
========================================================= */

export const getEventById = async (
  id: string,
): Promise<EventResponse> => {
  const response = await axiosInstance.get<EventResponse>(
    `/event/${id}`,
  );

  return response.data;
};

/* =========================================================
   CACHE INVALIDATION
========================================================= */

export const refreshEventsCache = async (): Promise<Event[]> => {
  const response = await fetchFreshEvents();

  return response.data;
};

/* =========================================================
   UPDATE EVENT
========================================================= */

export const updateEvent = async (
  id: string,
  formData: FormData,
): Promise<EventResponse> => {
  const response = await axiosInstance.patch<EventResponse>(
    `/event/${id}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return response.data;
};

/* =========================================================
   DELETE EVENT
========================================================= */

export interface DeleteEventResponse {
  success: boolean;
  message?: string;
}

export const deleteEvent = async (
  id: string,
): Promise<DeleteEventResponse> => {
  const response = await axiosInstance.delete<DeleteEventResponse>(
    `/event/${id}`,
  );

  return response.data;
};