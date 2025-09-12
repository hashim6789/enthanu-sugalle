import { create } from "zustand";
import { persist, createJSONStorage, devtools } from "zustand/middleware";
import {
  loginService,
  signupService,
  logoutService,
  fetchMeService,
} from "@/services";
import { showSuccessToast, showErrorToast, getAxiosErrorMessage } from "@/lib";
import { authMessages } from "@/constants";
import { LoginFormValues, SignupFormValues } from "@/schemas";
import { IUser } from "@/types";

interface AuthState {
  user: IUser | null;
  isAuthenticated: boolean;
  login: (credentials: LoginFormValues) => Promise<void>;
  signup: (credentials: SignupFormValues) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: IUser) => void;
  fetchMe: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set) => ({
        user: null,
        isAuthenticated: false,

        login: async (credentials) => {
          try {
            const response = await loginService(credentials);
            set({
              user: response.data,
              isAuthenticated: true,
            });
            showSuccessToast(authMessages.LOGIN_SUCCESS);
            console.log("Login response:", response.data);
          } catch (error: unknown) {
            showErrorToast(
              getAxiosErrorMessage(error, authMessages.LOGIN_ERROR)
            );
            console.error("Login error:", error);
          }
        },

        signup: async (credentials) => {
          try {
            const response = await signupService(credentials);
            set({
              user: response.data,
              isAuthenticated: true,
            });
            showSuccessToast(authMessages.SIGNUP_SUCCESS);
            console.log("Signup response:", response.data);
          } catch (error: unknown) {
            showErrorToast(
              getAxiosErrorMessage(error, authMessages.SIGNUP_ERROR)
            );
            console.error("Signup error:", error);
          }
        },

        logout: async () => {
          try {
            await logoutService();
            set({
              user: null,
              isAuthenticated: false,
            });
            showSuccessToast(authMessages.LOGOUT_SUCCESS);
          } catch (error: unknown) {
            showErrorToast(
              getAxiosErrorMessage(error, authMessages.LOGOUT_ERROR)
            );
            console.error("Logout error:", error);
          }
        },

        setUser: (user) =>
          set({
            user,
            isAuthenticated: true,
          }),

        fetchMe: async () => {
          try {
            const response = await fetchMeService();
            set({
              user: response.data,
              isAuthenticated: true,
            });
          } catch (error: unknown) {
            // showErrorToast(
            //   getAxiosErrorMessage(error, authMessages.FETCH_ME_ERROR)
            // );
            set({
              user: null,
              isAuthenticated: false,
            });
            console.error("FetchMe error:", error);
          }
        },
      }),
      {
        name: "auth-storage",
        storage: createJSONStorage(() => localStorage),
      }
    )
  )
);
