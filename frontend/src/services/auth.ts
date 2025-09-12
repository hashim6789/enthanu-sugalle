import { apiEndpoints } from "@/constants";
import { axiosInstance } from "@/lib";
import { LoginFormValues, SignupFormValues } from "@/schemas";
import { IUser } from "@/types";

export const loginService = async (data: LoginFormValues) => {
  return axiosInstance.post<IUser>(apiEndpoints.LOGIN, data);
};

export const signupService = async (data: SignupFormValues) => {
  return axiosInstance.post<IUser>(apiEndpoints.SIGNUP, data);
};

export const logoutService = async () => {
  return axiosInstance.post<IUser>(apiEndpoints.LOGOUT);
};

export const fetchMeService = async () => {
  return axiosInstance.get<IUser>(apiEndpoints.FETCH_ME);
};
