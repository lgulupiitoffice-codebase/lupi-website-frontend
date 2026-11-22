import axiosInstance from "../axios-instance";

export interface IDownloadableForm {
  title: string;
  documentUrl: string | null;
  documentPublicId: string | null;
}
export interface DepartmentId{
  _id: string;
  department: string;
}

export interface Services {
  _id: string;
  serviceName: string;
  departmentId: DepartmentId;
  classification: string;
  transaction: string;
  target: string;

  requirements: {
    requirement: string;
    whereToSecure?: string;
  }[];

  clientSteps: {
    step: string;
    agencyAction: string;
    fees?: number;
    processingTime: string;
    personResponsible: string;
  }[];

  downloadableForms: IDownloadableForm[];
}
export interface ServiceResponse {
  success: boolean;
  message?: string;
  data: Services;
}

export interface ServicesResponse {
  success: boolean;
  message?: string;
  data: Services[];
}
/* =========================================================
   CACHE CONFIG
========================================================= */

const SERVICE_CACHE_KEY = "lupi_service_cache";

const SERVICE_CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface ServiceCache {
  data: Services[];
  timestamp: number;
}
/* =========================================================
   CACHE HELPERS
========================================================= */

const getServiceCache = (): ServiceCache | null => {
  try {
    const cached = localStorage.getItem(SERVICE_CACHE_KEY);

    if (!cached) {
      return null;
    }

    const parsedCache: ServiceCache = JSON.parse(cached);

    if (
      !parsedCache ||
      !Array.isArray(parsedCache.data) ||
      typeof parsedCache.timestamp !== "number"
    ) {
      localStorage.removeItem(SERVICE_CACHE_KEY);
      return null;
    }

    return parsedCache;
  } catch (error) {
    console.error("Failed to read service cache:", error);
    localStorage.removeItem(SERVICE_CACHE_KEY);
    return null;
  }
};

const setServiceCache = (data: Services[]) => {
  try {
    const cache: ServiceCache = {
      data,
      timestamp: Date.now(),
    };

    localStorage.setItem(SERVICE_CACHE_KEY, JSON.stringify(cache));
  } catch (error) {
    console.error("Failed to save service cache:", error);
  }
};
/* =========================================================
   CACHE API
========================================================= */

export const getCachedService = (): Services[] | null => {
  const cache = getServiceCache();

  if (!cache) {
    return null;
  }

  return cache.data;
};

export const isServiceCacheStale = (): boolean => {
  const cache = getServiceCache();

  if (!cache) {
    return true;
  }

  return Date.now() - cache.timestamp > SERVICE_CACHE_DURATION;
};

export const clearServiceCache = () => {
  try {
    localStorage.removeItem(SERVICE_CACHE_KEY);
  } catch (error) {
    console.error("Failed to clear service cache:", error);
  }
};

/* =========================================================
   SERVICE API
========================================================= */

/**
 * Fetch fresh jobs from the backend.
 *
 * This function ALWAYS requests the backend and then
 * updates the local cache.
 */
export const fetchFreshService = async (): Promise<ServicesResponse> => {
  const response = await axiosInstance.get<ServicesResponse>("/service");

  if (response.data.success) {
    setServiceCache(response.data.data);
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
export const getService = async (): Promise<ServicesResponse> => {
  const cachedService = getCachedService();

  if (cachedService) {
    return {
      success: true,
      data: cachedService,
    };
  }

  return fetchFreshService();
};



/* =========================================================
   CREATE SERVICE API
========================================================= */
export const createService = async (
  formData: FormData,
): Promise<ServiceResponse> => {
  const response = await axiosInstance.post<ServiceResponse>(
    "/service",
    formData,
  );

  return response.data;
};
/* =========================================================
   CACHE INVALIDATION
========================================================= */

export const refreshServiceCache = async (): Promise<Services[]> => {
  const response = await fetchFreshService();

  return response.data;
};

/* =========================================================
   DELETE SERVICE API
========================================================= */
export interface DeleteServiceResponse {
  success: boolean;
  message?: string;
}

export const deleteService = async (id: string): Promise<DeleteServiceResponse> => {
  const response = await axiosInstance.delete<DeleteServiceResponse>(`/service/${id}`);

  return response.data;
};

/* =========================================================
   GET SINGLE SERVICE API
========================================================= */

export const getServiceById = async (
  id: string,
): Promise<ServiceResponse> => {
  const response = await axiosInstance.get<ServiceResponse>(
    `/service/${id}`,
  );

  return response.data;
};


/* =========================================================
   UPDATE SERVICE API
========================================================= */

export const updateService = async (
  id: string,
  formData: FormData,
): Promise<ServiceResponse> => {
  const response = await axiosInstance.put<ServiceResponse>(
    `/service/${id}`,
    formData,
  );

  // Invalidate cache after successful update
  if (response.data.success) {
    clearServiceCache();
  }

  return response.data;
};
