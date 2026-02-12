import {createSlice, PayloadAction} from "@reduxjs/toolkit";
import {RootState} from "./store";

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthState {
  token: string | null;
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  token: localStorage.getItem("token"),
  user: localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user") as string)
    : null,
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginStart(state) {
      state.isLoading = true;
      state.error = null;
    },

    loginSuccess(state, action: PayloadAction<{token: string; user: User}>) {
      state.isLoading = false;
      state.token = action.payload.token;
      state.user = action.payload.user;

      localStorage.setItem("token", action.payload.token);
      localStorage.setItem("user", JSON.stringify(action.payload.user.email));
    },

    loginFailure(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },

    logout(state) {
      state.token = null;
      state.user = null;
      state.error = null;
      state.isLoading = false;

      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
  },
});

export const {loginStart, loginSuccess, loginFailure, logout} =
  authSlice.actions;

export default authSlice.reducer;

export const selectAuth = (state: RootState) => state.auth;

export const selectToken = (state: RootState) => state.auth.token;

export const selectUser = (state: RootState) => state.auth.user;

export const selectIsAuthenticated = (state: RootState) =>
  Boolean(state.auth.token);

export const selectAuthLoading = (state: RootState) => state.auth.isLoading;

export const selectAuthError = (state: RootState) => state.auth.error;
