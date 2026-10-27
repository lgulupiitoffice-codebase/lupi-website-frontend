
import axiosInstance from "../axios-instance";

/* =========================================================
   TYPES
========================================================= */

export interface IVisitor {
  visitorCount: number;
  dateofVisit: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IVisitorData {
  label: string;
  count: number;
}

export interface IVisitorAnalyticsResponse {
  success: boolean;
  year: number;
  monthlyData: IVisitorData[];
  yearlyData: IVisitorData[];
}

/* =========================================================
   CACHE CONFIG
========================================================= */

const VISITOR_CACHE_KEY = "lupi_visitor_analytics_cache";
const VISITOR_CACHE_DURATION = 5 * 60 * 1000;

interface VisitorCache {
  data: IVisitorAnalyticsResponse;
  timestamp: number;
}

/* =========================================================
   CACHE HELPERS
========================================================= */

const getVisitorCache = (): VisitorCache | null => {
  try {
    const cached = localStorage.getItem(VISITOR_CACHE_KEY);

    if (!cached) return null;

    const parsedCache: VisitorCache = JSON.parse(cached);

    if (
      !parsedCache ||
      typeof parsedCache.timestamp !== "number" ||
      !parsedCache.data ||
      parsedCache.data.success !== true ||
      !Array.isArray(parsedCache.data.monthlyData) ||
      !Array.isArray(parsedCache.data.yearlyData)
    ) {
      localStorage.removeItem(VISITOR_CACHE_KEY);
      return null;
    }

    return parsedCache;
  } catch (error) {
    console.error("Failed to read visitor cache:", error);
    return null;
  }
};

const setVisitorCache = (data: IVisitorAnalyticsResponse): void => {
  try {
    const cache: VisitorCache = {
      data,
      timestamp: Date.now(),
    };

    localStorage.setItem(VISITOR_CACHE_KEY, JSON.stringify(cache));
  } catch (error) {
    console.error("Failed to save visitor cache:", error);
  }
};

/* =========================================================
   CACHE API
========================================================= */

export const getCachedVisitor =
  (): IVisitorAnalyticsResponse | null => {
    return getVisitorCache()?.data ?? null;
  };

export const isVisitorCacheStale = (): boolean => {
  const cache = getVisitorCache();

  if (!cache) return true;

  return Date.now() - cache.timestamp > VISITOR_CACHE_DURATION;
};

export const clearVisitorCache = (): void => {
  try {
    localStorage.removeItem(VISITOR_CACHE_KEY);
  } catch (error) {
    console.error("Failed to clear visitor cache:", error);
  }
};

/* =========================================================
   VISITOR API
========================================================= */

// Fetch fresh visitor analytics from the backend
export const fetchFreshVisitor = async (
  year?: number,
): Promise<IVisitorAnalyticsResponse> => {
  const response = await axiosInstance.get<IVisitorAnalyticsResponse>(
    "/visitor/",
    {
      params: year ? { year } : undefined,
    },
  );

  if (response.data.success) {
    setVisitorCache(response.data);
  }

  return response.data;
};

// Record a website visit
export const trackVisitor = async (): Promise<void> => {
  await axiosInstance.post("/visitor/");
};

