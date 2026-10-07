import axiosInstance from "../axios-instance";

export type ReelCategory =
  | "Events"
  | "Projects"
  | "Updates"
  | "Culture"
  | "Announcements";

export interface Reel {
  _id: string;
  title: string;
  category: ReelCategory;
  videoUrl: string;
  videoPublicId: string;
  duration: string;
  date: Date;
  location: string;
  description: string;
  views: number;
  published: boolean;
}

export interface ReelResponse {
  success: boolean;
  message?: string;
  data: Reel;
}

export interface ReelsResponse {
  success: boolean;
  message?: string;
  data: Reel[];
}

/* =========================================================
   CACHE CONFIG
========================================================= */

const REEL_CACHE_KEY = "lupi_reel_cache";

const REEL_CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface ReelCache {
  data: Reel[];
  timestamp: number;
}
/* =========================================================
   CACHE HELPERS
========================================================= */

const getReelCache = (): ReelCache | null => {
  try {
    const cached = localStorage.getItem(REEL_CACHE_KEY);

    if (!cached) {
      return null;
    }

    const parsedCache: ReelCache = JSON.parse(cached);

    if (
      !parsedCache ||
      !Array.isArray(parsedCache.data) ||
      typeof parsedCache.timestamp !== "number"
    ) {
      localStorage.removeItem(REEL_CACHE_KEY);
      return null;
    }

    return parsedCache;
  } catch (error) {
    console.error("Failed to read reel cache:", error);
    localStorage.removeItem(REEL_CACHE_KEY);
    return null;
  }
};

const setReelCache = (data: Reel[]) => {
  try {
    const cache: ReelCache = {
      data,
      timestamp: Date.now(),
    };

    localStorage.setItem(REEL_CACHE_KEY, JSON.stringify(cache));
  } catch (error) {
    console.error("Failed to save reel cache:", error);
  }
};

/* =========================================================
   CACHE API
========================================================= */

export const getCachedReel = (): Reel[] | null => {
  const cache = getReelCache();

  if (!cache) {
    return null;
  }

  return cache.data;
};

export const isReelCacheStale = (): boolean => {
  const cache = getReelCache();

  if (!cache) {
    return true;
  }

  return Date.now() - cache.timestamp > REEL_CACHE_DURATION;
};

export const clearReelCache = () => {
  try {
    localStorage.removeItem(REEL_CACHE_KEY);
  } catch (error) {
    console.error("Failed to clear reel cache:", error);
  }
};
/* =========================================================
   REEL API
========================================================= */

/**
 * Fetch fresh legislatives from the backend.
 *
 * This function ALWAYS requests the backend and then
 * updates the local cache.
 */
export const fetchFreshReel = async (): Promise<ReelsResponse> => {
  const response = await axiosInstance.get<ReelsResponse>("/reel");

  if (response.data.success) {
    setReelCache(response.data.data);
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
export const getreel = async (): Promise<ReelsResponse> => {
  const cachedReel = getCachedReel();

  if (cachedReel) {
    return {
      success: true,
      data: cachedReel,
    };
  }

  return fetchFreshReel();
};
/* =========================================================
   CACHE INVALIDATION
========================================================= */

export const refreshReelCache = async (): Promise<Reel[]> => {
  const response = await fetchFreshReel();

  return response.data;
};

/* =========================================================
   CREATE REEL API
========================================================= */
export const createReel = async (formData: FormData): Promise<ReelResponse> => {
  const response = await axiosInstance.post<ReelResponse>("/reel", formData);

  return response.data;
};

/* =========================================================
   GET SINGLE REEL API
========================================================= */

export const getReelById = async (id: string): Promise<ReelResponse> => {
  const response = await axiosInstance.get<ReelResponse>(`/reel/${id}`);

  return response.data;
};
/* =========================================================
   UPDATE REEL
========================================================= */

export const updateReel = async (
  id: string,
  formData: FormData,
): Promise<ReelResponse> => {
  const response = await axiosInstance.patch<ReelResponse>(
    `/reel/${id}`,
    formData,
  );

  return response.data;
};

/* =========================================================
   DELETE REEL
========================================================= */

export interface DeleteReelResponse {
  success: boolean;
  message?: string;
}

export const deleteReel = async (id: string): Promise<DeleteReelResponse> => {
  const response = await axiosInstance.delete<DeleteReelResponse>(
    `/reel/${id}`,
  );

  return response.data;
};
