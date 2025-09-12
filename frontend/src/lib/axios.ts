import axios from "axios";

export const axiosInstance = axios.create({
  baseURL:
    import.meta.env.NEXT_PUBLIC_API_BASE_URL || "https://localhost:3000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export function getAxiosErrorMessage(
  error: unknown,
  fallback = "Something went wrong"
) {
  if (axios.isAxiosError(error) && error.response?.data?.error) {
    return error.response.data.error;
  }
  return fallback;
}
