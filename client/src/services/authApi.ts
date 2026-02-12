import {api} from "./api";

export const sendSignupOtp = (data: {
  email?: string;
  phone?: string;
  password: string;
}) => api.post("/auth/signup", data);

export const verifySignupOtp = (data: {
  email?: string;
  phone?: string;
  password: string;
  otp: string;
}) => api.post("/auth/verify-signup-otp", data);

export const loginUser = (data: {identifier: string; password: string}) =>
  api.post("/auth/login", data);

export const sendForgotOtp = (data: {identifier: string}) =>
  api.post("/auth/forgot-password", data);

export const resetPassword = (data: {
  identifier: string;
  otp: string;
  newPassword: string;
}) => api.post("/auth/reset-password", data);
