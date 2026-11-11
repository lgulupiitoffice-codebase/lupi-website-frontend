import axiosInstance from "../axios-instance";

export interface Department {
  _id: string;
  department: string;
}
export interface DepartmentResponse {
  success: boolean;
  message?: string;
  data: Department;
}

export interface DepartmentsResponse {
  success: boolean;
  message?: string;
  data: Department[];
}
/* =========================================================
   CACHE CONFIG
========================================================= */

const DEPARTMENT_CACHE_KEY = "lupi_department_cache";

const DEPARTMENT_CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface DepartmentCache {
  data: Department[];
  timestamp: number;
}

/* =========================================================
   CACHE HELPERS
========================================================= */

const getDepartmentCache = (): DepartmentCache | null => {
  try {
    const cached = localStorage.getItem(DEPARTMENT_CACHE_KEY);

    if (!cached) {
      return null;
    }

    const parsedCache: DepartmentCache = JSON.parse(cached);

    if (
      !parsedCache ||
      !Array.isArray(parsedCache.data) ||
      typeof parsedCache.timestamp !== "number"
    ) {
      localStorage.removeItem(DEPARTMENT_CACHE_KEY);
      return null;
    }

    return parsedCache;
  } catch (error) {
    console.error("Failed to read job cache:", error);
    localStorage.removeItem(DEPARTMENT_CACHE_KEY);
    return null;
  }
};

const setDepartmentCache = (data: Department[]) => {
  try {
    const cache: DepartmentCache = {
      data,
      timestamp: Date.now(),
    };

    localStorage.setItem(DEPARTMENT_CACHE_KEY, JSON.stringify(cache));
  } catch (error) {
    console.error("Failed to save department cache:", error);
  }
};

/* =========================================================
   CACHE API
========================================================= */

export const getCachedDepartment = (): Department[] | null => {
  const cache = getDepartmentCache();

  if (!cache) {
    return null;
  }

  return cache.data;
};

export const isDepartmentCacheStale = (): boolean => {
  const cache = getDepartmentCache();

  if (!cache) {
    return true;
  }

  return Date.now() - cache.timestamp > DEPARTMENT_CACHE_DURATION;
};

export const clearJobCache = () => {
  try {
    localStorage.removeItem(DEPARTMENT_CACHE_KEY);
  } catch (error) {
    console.error("Failed to clear department cache:", error);
  }
};
/* =========================================================
   DEPARTMENT API
========================================================= */

/**
 * Fetch fresh jobs from the backend.
 *
 * This function ALWAYS requests the backend and then
 * updates the local cache.
 */
export const fetchFreshDepartment = async (): Promise<DepartmentsResponse> => {
  const response = await axiosInstance.get<DepartmentsResponse>("/department");

  if (response.data.success) {
    setDepartmentCache(response.data.data);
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
export const getDepartment = async (): Promise<DepartmentsResponse> => {
  const cachedDepartment = getCachedDepartment();

  if (cachedDepartment) {
    return {
      success: true,
      data: cachedDepartment,
    };
  }

  return fetchFreshDepartment();
};
/* =========================================================
   CACHE INVALIDATION
========================================================= */

export const refreshDepartmentCache = async (): Promise<Department[]> => {
  const response = await fetchFreshDepartment();

  return response.data;
};
export const getEmployeeByDepartment = async (
  departmentId: string,
): Promise<DepartmentResponse> => {
  const response = await axiosInstance.get<DepartmentResponse>("/employees/", {
    params: { departmentId },
  });

  return response.data;
};

export const getDepartmentById = async (
  id: string,
): Promise<DepartmentResponse> => {
  const response = await axiosInstance.get<DepartmentResponse>(
    `/department/${id}`,
  );

  return response.data;
};

/* =========================================================
   DELETE DEPARTMENT API
========================================================= */
export interface DeleteDepartmentResponse {
  success: boolean;
  message?: string;
}

export const deleteDepartment = async (id: string): Promise<DeleteDepartmentResponse> => {
  const response = await axiosInstance.delete<DeleteDepartmentResponse>(`/department/${id}`);

  return response.data;
};

/* =========================================================
   UPDATE DEPARTMENT API
========================================================= */

export const updateDepartment = async (
  id: string,
  departmentData: {
    department: string;
   
  },
): Promise<DepartmentResponse> => {
  const response = await axiosInstance.patch<DepartmentResponse>(
    `/department/${id}`,
    departmentData,
  );

  return response.data;
};

/* =========================================================
   CREATE JOB API
========================================================= */
export const createDepartment = async (departmentData: {
    department: string;
    
}): Promise<DepartmentResponse> => {
  const response = await axiosInstance.post<DepartmentResponse>(
    "/department",
    departmentData,
  );

  return response.data;
};