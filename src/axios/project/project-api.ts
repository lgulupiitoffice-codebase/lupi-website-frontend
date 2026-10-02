import axiosInstance from "../axios-instance";
import type { DeleteEventResponse } from "../events/event-api";

export interface Projects {
  _id: string;
  projectName: string;
  category: string;
  description: string;
  contractor: string;
  cost: number;
  status: string;
  completionDate: Date;
}

export interface ProjectResponse {
  success: boolean;
  message?: string;
  data: Projects;
}

export interface ProjectsResponse {
  success: boolean;
  message?: string;
  data: Projects[];
}

/* =========================================================
   CACHE CONFIG
========================================================= */

const PROJECT_CACHE_KEY = "lupi_project_cache";

const PROJECT_CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface ProjectsCache {
  data: Projects[];
  timestamp: number;
}

/* =========================================================
   CACHE HELPERS
========================================================= */

const getProjectsCache = (): ProjectsCache | null => {
  try {
    const cached = localStorage.getItem(PROJECT_CACHE_KEY);

    if (!cached) {
      return null;
    }

    const parsedCache: ProjectsCache = JSON.parse(cached);

    if (
      !parsedCache ||
      !Array.isArray(parsedCache.data) ||
      typeof parsedCache.timestamp !== "number"
    ) {
      localStorage.removeItem(PROJECT_CACHE_KEY);
      return null;
    }

    return parsedCache;
  } catch (error) {
    console.error("Failed to read projects cache:", error);
    localStorage.removeItem(PROJECT_CACHE_KEY);
    return null;
  }
};

const setProjectsCache = (data: Projects[]) => {
  try {
    const cache: ProjectsCache = {
      data,
      timestamp: Date.now(),
    };

    localStorage.setItem(PROJECT_CACHE_KEY, JSON.stringify(cache));
  } catch (error) {
    console.error("Failed to save project cache:", error);
  }
};

/* =========================================================
   CACHE API
========================================================= */

export const getCachedProjects = (): Projects[] | null => {
  const cache = getProjectsCache();

  if (!cache) {
    return null;
  }

  return cache.data;
};

export const isProjectCacheStale = (): boolean => {
  const cache = getProjectsCache();

  if (!cache) {
    return true;
  }

  return Date.now() - cache.timestamp > PROJECT_CACHE_DURATION;
};

export const clearProjectCache = () => {
  try {
    localStorage.removeItem(PROJECT_CACHE_KEY);
  } catch (error) {
    console.error("Failed to clear events cache:", error);
  }
};

/* =========================================================
   EVENTS API
========================================================= */

/**
 * Fetch fresh events from the backend.
 *
 * This function ALWAYS requests the backend and then
 * updates the local cache.
 */
export const fetchFreshProjects = async (): Promise<ProjectsResponse> => {
  const response = await axiosInstance.get<ProjectsResponse>("/projects");

  if (response.data.success) {
    setProjectsCache(response.data.data);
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
export const getEvents = async (): Promise<ProjectsResponse> => {
  const cachedProjects = getCachedProjects();

  if (cachedProjects) {
    return {
      success: true,
      data: cachedProjects,
    };
  }

  return fetchFreshProjects();
};

/* =========================================================
   CACHE INVALIDATION
========================================================= */

export const refreshProjectCache = async (): Promise<Projects[]> => {
  const response = await fetchFreshProjects();

  return response.data;
};

/* =========================================================
   CREATE PROJECT API
========================================================= */
export const createProject = async (projectData: {
  projectName: string;
  category: string;
  description: string;
  contractor: string;
  status: string;
  completionDate: Date;
  cost: number;
  published: boolean;
}): Promise<ProjectResponse> => {
  const response = await axiosInstance.post<ProjectResponse>(
    "/projects",
    projectData,
  );

  return response.data;
};

export const updateProject = async (
  id: string,
  projectData: {
    projectName: string;
    category: string;
    description: string;
    contractor: string;
    status: string;
    completionDate: Date;
    cost: number;
    published: boolean;
  },
): Promise<ProjectResponse> => {
  const response = await axiosInstance.patch<ProjectResponse>(
    `/projects/${id}`,
    projectData,
  );

  return response.data;
};

/* =========================================================
   SINGLE PROJECT
========================================================= */

export const getProjectById = async (
  id: string,
): Promise<ProjectResponse> => {
  const response = await axiosInstance.get<ProjectResponse>(
    `/projects/${id}`,
  );

  return response.data;
};

/* =========================================================
   DELETE PROJECT
========================================================= */

export interface DeleteProjectResponse {
  success: boolean;
  message?: string;
}

export const deleteProject = async (
  id: string,
): Promise<DeleteProjectResponse> => {
  const response = await axiosInstance.delete<DeleteProjectResponse>(
    `/projects/${id}`,
  );

  return response.data;
};