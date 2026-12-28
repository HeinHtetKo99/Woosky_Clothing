import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { getItemAsync, setItemAsync, deleteItemAsync } from "expo-secure-store";

type State = {
    isLoggedIn: boolean;
    _hasHydrated: boolean;
    otpScreen: boolean;
    PasswordScreen: boolean;
    accessToken: string | null;
    refreshToken: string | null;
    randToken: string | null;
    phone: string | null;
    token: string | null;
}

type Action = {
  logIn: (tokens: {
    accessToken: string;
    refreshToken: string;
    randToken: string;
  }) => void;
  logOut: () => void;
  setHasHydrated: (value: boolean) => void;
  setOtpScreen: (phone: string, token: string) => void;
  setPasswordScreen: (token: string) => void;
  setAccessToken: (tokens: {
    accessToken: string;
    refreshToken: string;
    randToken: string;
  }) => void;
};

const initialState: State = {
    isLoggedIn: false,
    _hasHydrated: false,
    otpScreen: false,
    PasswordScreen: false,
    accessToken: null,
    refreshToken: null,
    randToken: null,
    phone: null,
    token: null,
}


export const AuthStore = create<State & Action>()(
  persist(
    (set) => ({
      ...initialState,
      logIn: ({ accessToken, refreshToken, randToken }) =>
        set((state) => ({
          ...state,
          isLoggedIn: true,
          otpScreen: false,
          PasswordScreen: false,
          accessToken,
          refreshToken,
          randToken,
        })),
      setAccessToken: ({ accessToken, refreshToken, randToken }) =>
        set((state) => ({
          ...state,
          accessToken,
          refreshToken,
          randToken,
        })),
      logOut: () => set((state) => ({ ...state, isLoggedIn: false })),
      setHasHydrated: (value) =>
        set((state) => ({ ...state, _hasHydrated: value })),
      setOtpScreen: (phone, token) =>
        set((state) => ({ ...state, otpScreen: true, phone, token })),
      setPasswordScreen: (token) =>
        set((state) => ({ ...state, PasswordScreen: true, token })),
    }),
    {
      name: "auth-store",
      storage: createJSONStorage(() => ({
        getItem: getItemAsync,
        setItem: setItemAsync,
        removeItem: deleteItemAsync,
      })),
      onRehydrateStorage: (state) => {
        return () => state.setHasHydrated(true);
      },
    },
  ),
);
