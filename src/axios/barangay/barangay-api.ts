import axiosInstance from "../axios-instance";
interface Service  {
    _id: string;
    title: string;
    serviceDesc: string;
}
export interface Barangay {
  _id: string;
  barangayName: string;
  desc: string;
  history: string;
  imageUrl: string | null;
  imagePublicId: string | null;
  population: number;
  household: number;
  areaKm2: number;
  captain: string;
  officials: string[];
  address: string;
  phone: string;
  email: string;
  officeHours: string;
  services: Service[];
  
  dataLastUpdated: Date;
}

export interface BarangayResponse {
  success: boolean;
  message?: string;
  data: Barangay;
}

export interface BarangaysResponse {
  success: boolean;
  message?: string;
  data: Barangay[];
}
/* =========================================================
   CACHE CONFIG
========================================================= */

const BARANGAY_CACHE_KEY = "lupi_barangay_cache";

const BARANGAY_CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface barangayCache {
  data: Barangay[];
  timestamp: number;
}

/* =========================================================
   CACHE HELPERS
========================================================= */

const getBarangayCache = (): barangayCache | null => {
  try {
    const cached = localStorage.getItem(BARANGAY_CACHE_KEY);

    if (!cached) {
      return null;
    }

    const parsedCache: barangayCache = JSON.parse(cached);

    if (
      !parsedCache ||
      !Array.isArray(parsedCache.data) ||
      typeof parsedCache.timestamp !== "number"
    ) {
      localStorage.removeItem(BARANGAY_CACHE_KEY);
      return null;
    }

    return parsedCache;
  } catch (error) {
    console.error("Failed to read legislative cache:", error);
    localStorage.removeItem(BARANGAY_CACHE_KEY);
    return null;
  }
};

const setBarangayCache = (data: Barangay[]) => {
  try {
    const cache: barangayCache = {
      data,
      timestamp: Date.now(),
    };

    localStorage.setItem(BARANGAY_CACHE_KEY, JSON.stringify(cache));
  } catch (error) {
    console.error("Failed to save legislative cache:", error);
  }
};

/* =========================================================
   CACHE API
========================================================= */

export const getCachedBarangay = (): Barangay[] | null => {
  const cache = getBarangayCache();

  if (!cache) {
    return null;
  }

  return cache.data;
};

export const isBarangayCacheStale = (): boolean => {
  const cache = getBarangayCache();

  if (!cache) {
    return true;
  }

  return Date.now() - cache.timestamp > BARANGAY_CACHE_DURATION;
};

export const clearBarangayCache = () => {
  try {
    localStorage.removeItem(BARANGAY_CACHE_KEY);
  } catch (error) {
    console.error("Failed to clear barangay cache:", error);
  }
};

/* =========================================================
   BARANGAY API
========================================================= */

/**
 * Fetch fresh legislatives from the backend.
 *
 * This function ALWAYS requests the backend and then
 * updates the local cache.
 */
export const fetchFreshBarangay = async (): Promise<BarangaysResponse> => {
  const response = await axiosInstance.get<BarangaysResponse>("/barangay");

  if (response.data.success) {
    setBarangayCache(response.data.data);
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
export const getBarangay = async (): Promise<BarangaysResponse> => {
  const cachedBarangay = getCachedBarangay();

  if (cachedBarangay) {
    return {
      success: true,
      data: cachedBarangay,
    };
  }

  return fetchFreshBarangay();
};
/* =========================================================
   CACHE INVALIDATION
========================================================= */

export const refreshBarangayCache = async (): Promise<Barangay[]> => {
  const response = await fetchFreshBarangay();

  return response.data;
};
/* =========================================================
   CREATE BARANGAY API
========================================================= */
export const createBarangay = async (
  formData: FormData,
): Promise<BarangayResponse> => {
  const response = await axiosInstance.post<BarangayResponse>(
    "/barangay",
    formData,
  );

  return response.data;
};
/* =========================================================
   GET SINGLE BARANGAY API
========================================================= */

export const getBarangayById = async (
  id: string,
): Promise<BarangayResponse> => {
  const response = await axiosInstance.get<BarangayResponse>(
    `/barangay/${id}`,
  );

  return response.data;
};

/* =========================================================
   UPDATE BARANGAY
========================================================= */

export const updateBarangay = async (
  id: string,
  formData: FormData,
): Promise<BarangayResponse> => {
  const response = await axiosInstance.patch<BarangayResponse>(
    `/barangay/${id}`,
    formData,
  );

  return response.data;
};
/* =========================================================
   DELETE BARANGAY
========================================================= */

export interface DeleteBarangayResponse {
  success: boolean;
  message?: string;
}

export const deleteBarangay = async (
  id: string,
): Promise<DeleteBarangayResponse> => {
  const response = await axiosInstance.delete<DeleteBarangayResponse>(
    `/barangay/${id}`,
  );

  return response.data;
};