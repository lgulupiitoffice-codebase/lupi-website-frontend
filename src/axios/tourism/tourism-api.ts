import axiosInstance from "../axios-instance";

export interface Tourism {
  _id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  distance: string;
  travelTime: string;
  contactPerson: string;
  phone: string;
  routeInstructions: string[];
  cost: string;
  imageUrl: string | null;
  imagePublicId: string | null;
}

export interface TourismResponse {
  success: boolean;
  message?: string;
  data: Tourism;
}

export interface TourismsResponse {
  success: boolean;
  message?: string;
  data: Tourism[];
}

/* =========================================================
   CACHE CONFIG
========================================================= */

const TOURISM_CACHE_KEY = "lupi_tourism_cache";

const TOURISM_CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface TourismCache {
  data: Tourism[];
  timestamp: number;
}
/* =========================================================
   CACHE HELPERS
========================================================= */

const getTourismCache = (): TourismCache | null => {
  try {
    const cached = localStorage.getItem(TOURISM_CACHE_KEY);

    if (!cached) {
      return null;
    }

    const parsedCache: TourismCache = JSON.parse(cached);

    if (
      !parsedCache ||
      !Array.isArray(parsedCache.data) ||
      typeof parsedCache.timestamp !== "number"
    ) {
      localStorage.removeItem(TOURISM_CACHE_KEY);
      return null;
    }

    return parsedCache;
  } catch (error) {
    console.error("Failed to read tourism cache:", error);
    localStorage.removeItem(TOURISM_CACHE_KEY);
    return null;
  }
};

const setTourismCache = (data: Tourism[]) => {
  try {
    const cache: TourismCache = {
      data,
      timestamp: Date.now(),
    };

    localStorage.setItem(TOURISM_CACHE_KEY, JSON.stringify(cache));
  } catch (error) {
    console.error("Failed to save tourism cache:", error);
  }
};

/* =========================================================
   CACHE API
========================================================= */

export const getCachedTourism = (): Tourism[] | null => {
  const cache = getTourismCache();

  if (!cache) {
    return null;
  }

  return cache.data;
};

export const isTourismCacheStale = (): boolean => {
  const cache = getTourismCache();

  if (!cache) {
    return true;
  }

  return Date.now() - cache.timestamp > TOURISM_CACHE_DURATION;
};

export const clearReelCache = () => {
  try {
    localStorage.removeItem(TOURISM_CACHE_KEY);
  } catch (error) {
    console.error("Failed to clear tourism cache:", error);
  }
};

/* =========================================================
   TOURISM API
========================================================= */

/**
 * Fetch fresh legislatives from the backend.
 *
 * This function ALWAYS requests the backend and then
 * updates the local cache.
 */
export const fetchFreshTourism = async (): Promise<TourismsResponse> => {
  const response = await axiosInstance.get<TourismsResponse>("/tourism");

  if (response.data.success) {
    setTourismCache(response.data.data);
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
export const getTourism = async (): Promise<TourismsResponse> => {
  const cachedTourism = getCachedTourism();

  if (cachedTourism) {
    return {
      success: true,
      data: cachedTourism,
    };
  }

  return fetchFreshTourism();
};
/* =========================================================
   CACHE INVALIDATION
========================================================= */

export const refreshTourismCache = async (): Promise<Tourism[]> => {
  const response = await fetchFreshTourism();

  return response.data;
};

export const createTourism = async (formData: FormData): Promise<TourismResponse> => {
  const response = await axiosInstance.post<TourismResponse>("/tourism", formData);

  return response.data;
};
/* =========================================================
   GET SINGLE TOURISM API
========================================================= */

export const getTourismById = async (id: string): Promise<TourismResponse> => {
  const response = await axiosInstance.get<TourismResponse>(`/tourism/${id}`);

  return response.data;
};

/* =========================================================
   UPDATE TOURISM
========================================================= */

export const updateTourism = async (
  id: string,
  formData: FormData,
): Promise<TourismResponse> => {
  const response = await axiosInstance.patch<TourismResponse>(
    `/tourism/${id}`,
    formData,
  );

  return response.data;
};

/* =========================================================
   DELETE TOURISM
========================================================= */

export interface DeleteTourismResponse {
  success: boolean;
  message?: string;
}

export const deleteTourism = async (id: string): Promise<DeleteTourismResponse> => {
  const response = await axiosInstance.delete<DeleteTourismResponse>(
    `/tourism/${id}`,
  );

  return response.data;
};
