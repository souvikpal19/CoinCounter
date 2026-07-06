// API Base URL - Update this when backend is ready
export const BASE_URL = "http://localhost:8000";

export const API_PATHS = {
  AUTH: {
    LOGIN: "/api/v1/auth/login",
    REGISTER: "/api/v1/auth/register",
    GET_USER: "/api/v1/auth/getUser",
  },
  INCOME: {
    ADD: "/api/v1/income/add",
    GET_ALL: "/api/v1/income/getAll",
    DELETE: (id) => `/api/v1/income/delete/${id}`,
  },
  EXPENSE: {
    ADD: "/api/v1/expense/add",
    GET_ALL: "/api/v1/expense/getAll",
    DELETE: (id) => `/api/v1/expense/delete/${id}`,
  },
  DASHBOARD: {
    GET_DATA: "/api/v1/dashboard",
  },
};
