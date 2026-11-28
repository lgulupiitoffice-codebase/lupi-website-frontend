import axiosInstance from "../axios-instance";

export interface Contact {
  _id: string;
  departmentName: string;
  phone: string;
  email: string;
}
export interface ContactResponse {
  success: boolean;
  message?: string;
  data: Contact;
}

export interface ContactsResponse {
  success: boolean;
  message?: string;
  data: Contact[];
}

/* =========================================================
   CACHE CONFIG
========================================================= */

const CONTACT_CACHE_KEY = "lupi_contact_cache";

const CONTACT_CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface ContactCache {
  data: Contact[];
  timestamp: number;
}
/* =========================================================
   CACHE HELPERS
========================================================= */

const getContactCache = (): ContactCache | null => {
  try {
    const cached = localStorage.getItem(CONTACT_CACHE_KEY);

    if (!cached) {
      return null;
    }

    const parsedCache: ContactCache = JSON.parse(cached);

    if (
      !parsedCache ||
      !Array.isArray(parsedCache.data) ||
      typeof parsedCache.timestamp !== "number"
    ) {
      localStorage.removeItem(CONTACT_CACHE_KEY);
      return null;
    }

    return parsedCache;
  } catch (error) {
    console.error("Failed to read contact cache:", error);
    localStorage.removeItem(CONTACT_CACHE_KEY);
    return null;
  }
};

const setContactCache = (data: Contact[]) => {
  try {
    const cache: ContactCache = {
      data,
      timestamp: Date.now(),
    };

    localStorage.setItem(CONTACT_CACHE_KEY, JSON.stringify(cache));
  } catch (error) {
    console.error("Failed to save department cache:", error);
  }
};
/* =========================================================
   CACHE API
========================================================= */

export const getCachedContact = (): Contact[] | null => {
  const cache = getContactCache();

  if (!cache) {
    return null;
  }

  return cache.data;
};

export const isContactCacheStale = (): boolean => {
  const cache = getContactCache();

  if (!cache) {
    return true;
  }

  return Date.now() - cache.timestamp > CONTACT_CACHE_DURATION;
};

export const clearContactCache = () => {
  try {
    localStorage.removeItem(CONTACT_CACHE_KEY);
  } catch (error) {
    console.error("Failed to clear contact cache:", error);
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
export const fetchFreshContact = async (): Promise<ContactsResponse> => {
  const response = await axiosInstance.get<ContactsResponse>("/contact");

  if (response.data.success) {
    setContactCache(response.data.data);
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
export const getContact = async (): Promise<ContactsResponse> => {
  const cachedContact = getCachedContact();

  if (cachedContact) {
    return {
      success: true,
      data: cachedContact,
    };
  }

  return fetchFreshContact();
};
/* =========================================================
   CACHE INVALIDATION
========================================================= */

export const refreshContactCache = async (): Promise<Contact[]> => {
  const response = await fetchFreshContact();

  return response.data;
};


export const getContactById = async (
  id: string,
): Promise<ContactResponse> => {
  const response = await axiosInstance.get<ContactResponse>(
    `/contact/${id}`,
  );

  return response.data;
};

/* =========================================================
   DELETE CONTACT API
========================================================= */
export interface DeleteContactResponse {
  success: boolean;
  message?: string;
}

export const deleteContact = async (id: string): Promise<DeleteContactResponse> => {
  const response = await axiosInstance.delete<DeleteContactResponse>(`/contact/${id}`);

  return response.data;
};
/* =========================================================
   UPDATE CONTACT API
========================================================= */

export const updateContact = async (
  id: string,
  contactData: {
    departmentName: string;
    phone: string;
    email: string;
   
  },
): Promise<ContactResponse> => {
  const response = await axiosInstance.patch<ContactResponse>(
    `/contact/${id}`,
    contactData,
  );

  return response.data;
};
/* =========================================================
   CREATE CONTACT API
========================================================= */
export const createContact = async (contactData: {
    departmentName: string;
    phone: string;
    email: string;
    
}): Promise<ContactResponse> => {
  const response = await axiosInstance.post<ContactResponse>(
    "/contact",
    contactData,
  );

  return response.data;
};