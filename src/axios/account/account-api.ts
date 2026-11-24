import axiosInstance from "../axios-instance";

export interface Account {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
}

export interface AccountResponse {
  success: boolean;
  message?: string;
  data: Account;
}

export interface AccountsResponse {
  success: boolean;
  message?: string;
  data: Account[];
}
/* =========================================================
   CACHE CONFIG
========================================================= */

const ACCOUNT_CACHE_KEY = "lupi_account_cache";

const ACCOUNT_CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface AccountsCache {
  data: Account[];
  timestamp: number;
}

/* =========================================================
   CACHE HELPERS
========================================================= */

const getAccountsCache = (): AccountsCache | null => {
  try {
    const cached = localStorage.getItem(ACCOUNT_CACHE_KEY);

    if (!cached) {
      return null;
    }

    const parsedCache: AccountsCache = JSON.parse(cached);

    if (
      !parsedCache ||
      !Array.isArray(parsedCache.data) ||
      typeof parsedCache.timestamp !== "number"
    ) {
      localStorage.removeItem(ACCOUNT_CACHE_KEY);
      return null;
    }

    return parsedCache;
  } catch (error) {
    console.error("Failed to read account cache:", error);
    localStorage.removeItem(ACCOUNT_CACHE_KEY);
    return null;
  }
};

const setAccountsCache = (data: Account[]) => {
  try {
    const cache: AccountsCache = {
      data,
      timestamp: Date.now(),
    };

    localStorage.setItem(ACCOUNT_CACHE_KEY, JSON.stringify(cache));
  } catch (error) {
    console.error("Failed to save account cache:", error);
  }
};

/* =========================================================
   CACHE API
========================================================= */

export const getCachedAccount = (): Account[] | null => {
  const cache = getAccountsCache();

  if (!cache) {
    return null;
  }

  return cache.data;
};

export const isAccountCacheStale = (): boolean => {
  const cache = getAccountsCache();

  if (!cache) {
    return true;
  }

  return Date.now() - cache.timestamp > ACCOUNT_CACHE_DURATION;
};

export const clearAccountCache = () => {
  try {
    localStorage.removeItem(ACCOUNT_CACHE_KEY);
  } catch (error) {
    console.error("Failed to clear account cache:", error);
  }
};

/* =========================================================
   ACCOUNT API
========================================================= */

/**
 * Fetch fresh projects from the backend.
 *
 * This function ALWAYS requests the backend and then
 * updates the local cache.
 */
export const fetchFreshAccount = async (): Promise<AccountsResponse> => {
  const response = await axiosInstance.get<AccountsResponse>("/account");

  if (response.data.success) {
    setAccountsCache(response.data.data);
  }

  return response.data;
};

export const getAccount = async (): Promise<AccountsResponse> => {
  const cachedAccount = getCachedAccount();

  if (cachedAccount) {
    return {
      success: true,
      data: cachedAccount,
    };
  }

  return fetchFreshAccount();
};

/* =========================================================
   CACHE INVALIDATION
========================================================= */

export const refreshAccountCache = async (): Promise<Account[]> => {
  const response = await fetchFreshAccount();

  return response.data;
};
/* =========================================================
   SINGLE ACCOUNT
========================================================= */

export const getAccountById = async (id: string): Promise<AccountResponse> => {
  const response = await axiosInstance.get<AccountResponse>(`/account/${id}`);

  return response.data;
};

export const updateAccount = async (
  id: string,
  projectData: {
    firstName: string;
    lastName: string;
    email: string;
  },
): Promise<AccountResponse> => {
  const response = await axiosInstance.patch<AccountResponse>(
    `/account/${id}`,
    projectData,
  );

  return response.data;
};
