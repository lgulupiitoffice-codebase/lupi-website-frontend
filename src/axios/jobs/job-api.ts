import axiosInstance from "../axios-instance";

export interface Jobs {
  _id: string;
  grade: string;
  jobPosition: string;
  department: string;
  postedDate: Date;
  untilDate: Date;
  monthlySalary: number;
  platillaItem: string;
  slots: number;
  education: string;
  training: string;
  experience: string;
  eligibility: string;
  competency: string;
  placeAssignment: string;
  contactPerson: string;
  contactNumber: string;
  email: string;
}

export interface JobResponse {
  success: boolean;
  message?: string;
  data: Jobs;
}

export interface JobsResponse {
  success: boolean;
  message?: string;
  data: Jobs[];
}

/* =========================================================
   CACHE CONFIG
========================================================= */

const JOB_CACHE_KEY = "lupi_job_cache";

const JOB_CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface JobsCache {
  data: Jobs[];
  timestamp: number;
}
/* =========================================================
   CACHE HELPERS
========================================================= */

const getJobsCache = (): JobsCache | null => {
  try {
    const cached = localStorage.getItem(JOB_CACHE_KEY);

    if (!cached) {
      return null;
    }

    const parsedCache: JobsCache = JSON.parse(cached);

    if (
      !parsedCache ||
      !Array.isArray(parsedCache.data) ||
      typeof parsedCache.timestamp !== "number"
    ) {
      localStorage.removeItem(JOB_CACHE_KEY);
      return null;
    }

    return parsedCache;
  } catch (error) {
    console.error("Failed to read job cache:", error);
    localStorage.removeItem(JOB_CACHE_KEY);
    return null;
  }
};

const setJobsCache = (data: Jobs[]) => {
  try {
    const cache: JobsCache = {
      data,
      timestamp: Date.now(),
    };

    localStorage.setItem(JOB_CACHE_KEY, JSON.stringify(cache));
  } catch (error) {
    console.error("Failed to save job cache:", error);
  }
};

/* =========================================================
   CACHE API
========================================================= */

export const getCachedJobs = (): Jobs[] | null => {
  const cache = getJobsCache();

  if (!cache) {
    return null;
  }

  return cache.data;
};

export const isJobCacheStale = (): boolean => {
  const cache = getJobsCache();

  if (!cache) {
    return true;
  }

  return Date.now() - cache.timestamp > JOB_CACHE_DURATION;
};

export const clearJobCache = () => {
  try {
    localStorage.removeItem(JOB_CACHE_KEY);
  } catch (error) {
    console.error("Failed to clear jobs cache:", error);
  }
};

/* =========================================================
   JOBS API
========================================================= */

/**
 * Fetch fresh jobs from the backend.
 *
 * This function ALWAYS requests the backend and then
 * updates the local cache.
 */
export const fetchFreshJobs = async (): Promise<JobsResponse> => {
  const response = await axiosInstance.get<JobsResponse>("/jobs");

  if (response.data.success) {
    setJobsCache(response.data.data);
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
export const getJobs = async (): Promise<JobsResponse> => {
  const cachedJobs = getCachedJobs();

  if (cachedJobs) {
    return {
      success: true,
      data: cachedJobs,
    };
  }

  return fetchFreshJobs();
};
/* =========================================================
   CACHE INVALIDATION
========================================================= */

export const refreshJobCache = async (): Promise<Jobs[]> => {
  const response = await fetchFreshJobs();

  return response.data;
};
/* =========================================================
   UPDATE JOB API
========================================================= */

export const updateJob = async (
  id: string,
  jobData: {
    grade: string;
    jobPosition: string;
    department: string;
    
    untilDate: Date;
    monthlySalary: number;
    platillaItem: string;
    slots: number;
    education: string;
    training: string;
    experience: string;
    eligibility: string;
    competency: string;
    placeAssignment: string;
    contactPerson: string;
    contactNumber: string;
    email: string;
  },
): Promise<JobResponse> => {
  const response = await axiosInstance.patch<JobResponse>(
    `/jobs/${id}`,
    jobData,
  );

  return response.data;
};
/* =========================================================
   DELETE JOB API
========================================================= */
export interface DeleteJobResponse {
  success: boolean;
  message?: string;
}

export const deleteJob = async (id: string): Promise<DeleteJobResponse> => {
  const response = await axiosInstance.delete<DeleteJobResponse>(`/jobs/${id}`);

  return response.data;
};

/* =========================================================
   GET SINGLE JOB
========================================================= */

export const getJobById = async (
  id: string,
): Promise<JobResponse> => {
  const response = await axiosInstance.get<JobResponse>(
    `/jobs/${id}`,
  );

  return response.data;
};

/* =========================================================
   CREATE JOB API
========================================================= */
export const createJob = async (jobData: {
    grade: string;
    jobPosition: string;
    department: string;
    postedDate: Date;
    untilDate: Date;
    monthlySalary: number;
    platillaItem: string;
    slots: number;
    education: string;
    training: string;
    experience: string;
    eligibility: string;
    competency: string;
    placeAssignment: string;
    contactPerson: string;
    contactNumber: string;
    email: string;
}): Promise<JobResponse> => {
  const response = await axiosInstance.post<JobResponse>(
    "/jobs",
    jobData,
  );

  return response.data;
};