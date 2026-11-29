import axios, { AxiosInstance } from "axios";
import { ApiBaseAddress,ApiPharmacyBaseAddress } from "../../_app_config/acutech_system_config";

import { getCookies, setCookie, deleteCookie, getCookie } from "cookies-next";

export const vGlobalAPIPath = `/global/api`;
export const vFormsAPIPath = `/form/api`;
export const vMasterAPIPath = `/master/api`;
export const vReportAPIPath = `/report/api`; //Change by Vishal on 14 May 2024
export const vTaskAPIPath = `/task/api`;
export const vAuthAPIPath = `auth/api`;
export const vAbdmconAPIPath = `/abdmcon/api`;

export interface iGetCookies {
  userTkey: string;
}

interface RetryPolicy {
  status_code: number;
  max_retry: number;
  wait_duration_in_ms: number;
  is_enable: boolean;
  exclude_path?: string[];
}

export const fetchToken = () => {
  const cookies = getCookies();
  console.log("fetchToken", cookies);
  if (cookies) {
    const typedCookies: iGetCookies = (cookies as unknown) as iGetCookies;
    return typedCookies.userTkey;
  }
};

const retryPolicies: RetryPolicy[] = [
  {
    status_code: 502, max_retry: 2, wait_duration_in_ms: 1000, is_enable: true
  },
  // { status_code: 500, max_retry: 2, wait_duration_in_ms: 5000, is_enable: true },
];

const sleep = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

const setupAxiosInterceptors = (instance: AxiosInstance) => {

  instance.interceptors.request.use((config) => {
    const token = fetchToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  instance.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config as any;

      if (!error.response) {
        return Promise.reject(error);
      }

      const status = error.response.status;
      const requestUrl = originalRequest?.url || "";

      // ==========================
      // 🔥 401 HANDLING
      // ==========================
      // if (status === 401 && !originalRequest._retry401) {
      //   if (isRefreshing) {
      //     return new Promise((resolve, reject) => {
      //       failedQueue.push({ resolve, reject });
      //     }).then((token) => {
      //       originalRequest.headers = originalRequest.headers || {};
      //       originalRequest.headers.Authorization = `Bearer ${token}`;
      //       return instance(originalRequest);
      //     });
      //   }

      //   originalRequest._retry401 = true;
      //   isRefreshing = true;

      //   try {
      //     const newToken = await refreshAccessToken();

      //     processQueue(null, newToken);
      //     isRefreshing = false;

      //     originalRequest.headers = originalRequest.headers || {};
      //     originalRequest.headers.Authorization = `Bearer ${newToken}`;

      //     return instance(originalRequest);
      //   } catch (err) {
      //     processQueue(err, null);
      //     isRefreshing = false;

      //     deleteCookie("userTkey");
      //     window.location.href = "/SYM/sym_user_login";

      //     return Promise.reject(err);
      //   }
      // }


      const policy = retryPolicies.find(
        (p) => p.status_code === status && p.is_enable
      );

      if (!policy) {
        return Promise.reject(error);
      }

      if (
        policy.exclude_path &&
        policy.exclude_path.some((path) =>
          requestUrl.includes(path)
        )
      ) {
        console.log("Retry skipped due to exclude_path:", requestUrl);
        return Promise.reject(error);
      }

      originalRequest._retryCount = originalRequest._retryCount || 0;

      if (originalRequest._retryCount < policy.max_retry) {
        originalRequest._retryCount++;

        console.log(
          `Retry ${originalRequest._retryCount} of ${policy.max_retry}`
        );

        if (policy.wait_duration_in_ms > 0) {
          await sleep(policy.wait_duration_in_ms);
        }

        return instance(originalRequest);
      }

      return Promise.reject(error);
    }
  );
};

const refreshAccessToken = async () => {
  try {
    const response = await axios.post(
      `${ApiBaseAddress}/auth/api/v1/SYM/sym_login/RefreshToken`,
      {},
      {
        headers: {
          Authorization: `Bearer ${fetchToken()}`
        }
      }
    );

    const newToken = response.data?.token;

    if (newToken) {
      setCookie("userTkey", newToken);
      return newToken;
    }

    throw new Error("No token returned");
  } catch (err) {
    throw err;
  }
};

export const AxiosGlobal: AxiosInstance = axios.create({
  baseURL: ApiBaseAddress,
  withCredentials: false,
});

export const AxiosTransactions: AxiosInstance = axios.create({
  baseURL: ApiBaseAddress,
  withCredentials: false,
});

export const AxiosMaster: AxiosInstance = axios.create({
  baseURL: ApiBaseAddress,
  withCredentials: false,
});

export const AxiosCore: AxiosInstance = axios.create({
  baseURL: ApiBaseAddress,
  withCredentials: false,
});
export const AxiosPCore: AxiosInstance = axios.create({
  baseURL: ApiPharmacyBaseAddress,
  withCredentials: false,
});
// setupAxiosInterceptors(AxiosGlobal);
// setupAxiosInterceptors(AxiosTransactions);
// setupAxiosInterceptors(AxiosMaster);
setupAxiosInterceptors(AxiosCore);
setupAxiosInterceptors(AxiosPCore);