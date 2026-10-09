import axiosInstance from "../axios-instance";

export interface News {
  _id: string;
  title: string;
  date: Date;
  desc: string;
  category: string;
  content: string;
  readingTime: string;
  author: string;
  department: string;
  imageUrl: string | null;
  imagePublicId: string | null;
}

export interface NewResponse {
  success: boolean;
  message?: string;
  data: News;
}

export interface NewsResponse {
  success: boolean;
  message?: string;
  data: News[];
}

/* =========================================================
   CACHE CONFIG
========================================================= */

const NEWS_CACHE_KEY = "lupi_news_cache";

const NEWS_CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface NewsCache {
  data: News[];
  timestamp: number;
}
/* =========================================================
   CACHE HELPERS
========================================================= */

const getNewsCache = (): NewsCache | null => {
  try {
    const cached = localStorage.getItem(NEWS_CACHE_KEY);

    if (!cached) {
      return null;
    }

    const parsedCache: NewsCache = JSON.parse(cached);

    if (
      !parsedCache ||
      !Array.isArray(parsedCache.data) ||
      typeof parsedCache.timestamp !== "number"
    ) {
      localStorage.removeItem(NEWS_CACHE_KEY);
      return null;
    }

    return parsedCache;
  } catch (error) {
    console.error("Failed to read news cache:", error);
    localStorage.removeItem(NEWS_CACHE_KEY);
    return null;
  }
};

const setNewsCache = (data: News[]) => {
  try {
    const cache: NewsCache = {
      data,
      timestamp: Date.now(),
    };

    localStorage.setItem(NEWS_CACHE_KEY, JSON.stringify(cache));
  } catch (error) {
    console.error("Failed to save news cache:", error);
  }
};
/* =========================================================
   CACHE API
========================================================= */

export const getCachedNews = (): News[] | null => {
  const cache = getNewsCache();

  if (!cache) {
    return null;
  }

  return cache.data;
};

export const isNewsCacheStale = (): boolean => {
  const cache = getNewsCache();

  if (!cache) {
    return true;
  }

  return Date.now() - cache.timestamp > NEWS_CACHE_DURATION;
};

export const clearReelCache = () => {
  try {
    localStorage.removeItem(NEWS_CACHE_KEY);
  } catch (error) {
    console.error("Failed to clear news cache:", error);
  }
};
/* =========================================================
   NEWS API
========================================================= */

/**
 * Fetch fresh legislatives from the backend.
 *
 * This function ALWAYS requests the backend and then
 * updates the local cache.
 */
export const fetchFreshNews = async (): Promise<NewsResponse> => {
  const response = await axiosInstance.get<NewsResponse>("/news");

  if (response.data.success) {
    setNewsCache(response.data.data);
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
export const getNews = async (): Promise<NewsResponse> => {
  const cachedNews = getCachedNews();

  if (cachedNews) {
    return {
      success: true,
      data: cachedNews,
    };
  }

  return fetchFreshNews();
};
/* =========================================================
   CACHE INVALIDATION
========================================================= */

export const refreshNewsCache = async (): Promise<News[]> => {
  const response = await fetchFreshNews();

  return response.data;
};
/* =========================================================
   CREATE NEWS API
========================================================= */
export const createNews = async (formData: FormData): Promise<NewResponse> => {
  const response = await axiosInstance.post<NewResponse>("/news", formData);

  return response.data;
};
/* =========================================================
   GET SINGLE NEWS API
========================================================= */

export const getNewsById = async (id: string): Promise<NewResponse> => {
  const response = await axiosInstance.get<NewResponse>(`/reel/${id}`);

  return response.data;
};
/* =========================================================
   UPDATE NEWS
========================================================= */

export const updateNews = async (
  id: string,
  formData: FormData,
): Promise<NewResponse> => {
  const response = await axiosInstance.patch<NewResponse>(
    `/news/${id}`,
    formData,
  );

  return response.data;
};

/* =========================================================
   DELETE REEL
========================================================= */

export interface DeleteNewsResponse {
  success: boolean;
  message?: string;
}

export const deleteNews = async (id: string): Promise<DeleteNewsResponse> => {
  const response = await axiosInstance.delete<DeleteNewsResponse>(
    `/news/${id}`,
  );

  return response.data;
};
