import axiosInstance from "../axios-instance";

export interface Legislative {
  _id: string;
  no: string;
  title: string;
  author: string;
  description: string;
  year: string;
  type: string;
  category: string;
  dateEnacted: Date;
  documentUrl: string;
  documentPublicId: string;
  published: boolean;
}

export interface LegislativeResponse {
  success: boolean;
  message?: string;
  data: Legislative;
}

export interface LegislativesResponse {
  success: boolean;
  message?: string;
  data: Legislative[];
}
/* =========================================================
   CACHE CONFIG
========================================================= */

const LEGISLATIVE_CACHE_KEY = "lupi_legislative_cache";

const LEGISLATIVE_CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface LegislativesCache {
  data: Legislative[];
  timestamp: number;
}
/* =========================================================
   CACHE HELPERS
========================================================= */

const getLegislativesCache = (): LegislativesCache | null => {
  try {
    const cached = localStorage.getItem(LEGISLATIVE_CACHE_KEY);

    if (!cached) {
      return null;
    }

    const parsedCache: LegislativesCache = JSON.parse(cached);

    if (
      !parsedCache ||
      !Array.isArray(parsedCache.data) ||
      typeof parsedCache.timestamp !== "number"
    ) {
      localStorage.removeItem(LEGISLATIVE_CACHE_KEY);
      return null;
    }

    return parsedCache;
  } catch (error) {
    console.error("Failed to read legislative cache:", error);
    localStorage.removeItem(LEGISLATIVE_CACHE_KEY);
    return null;
  }
};

const setLegislativesCache = (data: Legislative[]) => {
  try {
    const cache: LegislativesCache = {
      data,
      timestamp: Date.now(),
    };

    localStorage.setItem(LEGISLATIVE_CACHE_KEY, JSON.stringify(cache));
  } catch (error) {
    console.error("Failed to save legislative cache:", error);
  }
};

/* =========================================================
   CACHE API
========================================================= */

export const getCachedLegislatives = (): Legislative[] | null => {
  const cache = getLegislativesCache();

  if (!cache) {
    return null;
  }

  return cache.data;
};

export const isLegislativeCacheStale = (): boolean => {
  const cache = getLegislativesCache();

  if (!cache) {
    return true;
  }

  return Date.now() - cache.timestamp > LEGISLATIVE_CACHE_DURATION;
};

export const clearLegislativeCache = () => {
  try {
    localStorage.removeItem(LEGISLATIVE_CACHE_KEY);
  } catch (error) {
    console.error("Failed to clear legislative cache:", error);
  }
};

/* =========================================================
   LEGISLATIVES API
========================================================= */

/**
 * Fetch fresh legislatives from the backend.
 *
 * This function ALWAYS requests the backend and then
 * updates the local cache.
 */
export const fetchFreshLegislative = async (): Promise<LegislativesResponse> => {
  const response = await axiosInstance.get<LegislativesResponse>("/legislative");

  if (response.data.success) {
    setLegislativesCache(response.data.data);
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
export const getLegislatives = async (): Promise<LegislativesResponse> => {
  const cachedLegislatives = getCachedLegislatives();

  if (cachedLegislatives) {
    return {
      success: true,
      data: cachedLegislatives,
    };
  }

  return fetchFreshLegislative();
};
/* =========================================================
   CACHE INVALIDATION
========================================================= */

export const refreshLegislativeCache = async (): Promise<Legislative[]> => {
  const response = await fetchFreshLegislative();

  return response.data;
};

/* =========================================================
   CREATE LEGISLATIVE API
========================================================= */
export const createLegislative = async (
  formData: FormData,
): Promise<LegislativeResponse> => {
  const response = await axiosInstance.post<LegislativeResponse>(
    "/legislative",
    formData,
  );

  return response.data;
};

/* =========================================================
   GET SINGLE LEGISLATIVE API
========================================================= */

export const getLegislativeById = async (
  id: string,
): Promise<LegislativeResponse> => {
  const response = await axiosInstance.get<LegislativeResponse>(
    `/legislative/${id}`,
  );

  return response.data;
};

/* =========================================================
   UPDATE LEGISLATIVE
========================================================= */

export const updateLegislative = async (
  id: string,
  formData: FormData,
): Promise<LegislativeResponse> => {
  const response = await axiosInstance.patch<LegislativeResponse>(
    `/legislative/${id}`,
    formData,
  );

  return response.data;
};
/* =========================================================
   DELETE LEGISLATIVE
========================================================= */

export interface DeleteLegislativeResponse {
  success: boolean;
  message?: string;
}

export const deleteLegislative = async (
  id: string,
): Promise<DeleteLegislativeResponse> => {
  const response = await axiosInstance.delete<DeleteLegislativeResponse>(
    `/legislative/${id}`,
  );

  return response.data;
};
