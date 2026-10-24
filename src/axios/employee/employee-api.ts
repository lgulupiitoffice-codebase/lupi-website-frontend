import axiosInstance from "../axios-instance";
export interface DepartmentId{
  _id: string;
  department: string;
}

export interface Employee {
  _id: string;
  employeeName: string;
  position: string;
  address: string;
  departmentId: DepartmentId;
  imageUrl: string | null;
  imagePublicId: string | null;
  optimizedImageUrl: string | null;
}

export interface EmployeeResponse {
  success: boolean;
  message?: string;
  data: Employee;
}

export interface EmployeesResponse {
  success: boolean;
  message?: string;
  data: Employee[];
}

/* =========================================================
   CACHE CONFIG
========================================================= */

const EMPLOYEE_CACHE_KEY = "lupi_employee_cache";

const EMPLOYEE_CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface EmployeesCache {
  data: Employee[];
  timestamp: number;
}
  /* =========================================================
     CACHE HELPERS
  ========================================================= */
  
  const getEmployeesCache = (): EmployeesCache | null => {
    try {
      const cached = localStorage.getItem(EMPLOYEE_CACHE_KEY);
  
      if (!cached) {
        return null;
      }
  
      const parsedCache: EmployeesCache = JSON.parse(cached);
  
      if (
        !parsedCache ||
        !Array.isArray(parsedCache.data) ||
        typeof parsedCache.timestamp !== "number"
      ) {
        localStorage.removeItem(EMPLOYEE_CACHE_KEY);
        return null;
      }
  
      return parsedCache;
    } catch (error) {
      console.error("Failed to read employee cache:", error);
      localStorage.removeItem(EMPLOYEE_CACHE_KEY);
      return null;
    }
  };
  
  const setEmployeesCache = (data: Employee[]) => {
    try {
      const cache: EmployeesCache = {
        data,
        timestamp: Date.now(),
      };
  
      localStorage.setItem(EMPLOYEE_CACHE_KEY, JSON.stringify(cache));
    } catch (error) {
      console.error("Failed to save employee cache:", error);
    }
  };

  /* =========================================================
     CACHE API
  ========================================================= */
  
  export const getCachedEmployees = (): Employee[] | null => {
    const cache = getEmployeesCache();
  
    if (!cache) {
      return null;
    }
  
    return cache.data;
  };
  
  export const isEmployeeCacheStale = (): boolean => {
    const cache = getEmployeesCache();
  
    if (!cache) {
      return true;
    }
  
    return Date.now() - cache.timestamp > EMPLOYEE_CACHE_DURATION;
  };
  
  export const clearEmployeeCache = () => {
    try {
      localStorage.removeItem(EMPLOYEE_CACHE_KEY);
    } catch (error) {
      console.error("Failed to clear employees cache:", error);
    }
  };
  /* =========================================================
   EMPLOYEE API
========================================================= */

/**
 * Fetch fresh employees from the backend.
 *
 * This function ALWAYS requests the backend and then
 * updates the local cache.
 */
export const fetchFreshEmployees = async (): Promise<EmployeesResponse> => {
  const response = await axiosInstance.get<EmployeesResponse>("/employees");

  if (response.data.success) {
    setEmployeesCache(response.data.data);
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
export const getEmployees = async (): Promise<EmployeesResponse> => {
  const cachedEmployees = getCachedEmployees();

  if (cachedEmployees) {
    return {
      success: true,
      data: cachedEmployees,
    };
  }

  return fetchFreshEmployees();
}
/* =========================================================
   CACHE INVALIDATION
========================================================= */

export const refreshEmployeeCache = async (): Promise<Employee[]> => {
  const response = await fetchFreshEmployees();

  return response.data;
};

/* =========================================================
   CREATE EMPLOYEE API
========================================================= */
export const createEmployee = async (
  formData: FormData,
): Promise<EmployeeResponse> => {
  const response = await axiosInstance.post<EmployeeResponse>(
    "/employees",
    formData,
  );

  return response.data;
};

/* =========================================================
   GET SINGLE EMPLOYEE API
========================================================= */

export const getEmployeeById = async (
  id: string,
): Promise<EmployeeResponse> => {
  const response = await axiosInstance.get<EmployeeResponse>(
    `/employees/${id}`,
  );

  return response.data;
};

/* =========================================================
   UPDATE EMPLOYEE
========================================================= */

export const updateEmployee = async (
  id: string,
  formData: FormData,
): Promise<EmployeeResponse> => {
  const response = await axiosInstance.patch<EmployeeResponse>(
    `/employees/${id}`,
    formData,
  );

  return response.data;
};

/* =========================================================
   DELETE EMPLOYEE
========================================================= */

export interface DeleteEmployeeResponse {
  success: boolean;
  message?: string;
}

export const deleteEmployee = async (
  id: string,
): Promise<DeleteEmployeeResponse> => {
  const response = await axiosInstance.delete<DeleteEmployeeResponse>(
    `/employees/${id}`,
  );

  return response.data;
};