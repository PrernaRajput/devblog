import React from "react";
import {Routes, Route} from "react-router-dom";
import Home from "./Home";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Signup from "./Signup";
import VerifyOtp from "./VerifyOtp";
import ForgotPassword from "./ForgotPassword";
import ResetPassword from "./ResetPassword";
import BlogEditor from "./BlogEditor";
import AuthGuard from "../routes/AuthGuard";
import BlogDetail from "./BlogDetail";
import Logout from "./Logout";

export default function App() {
  return (
    <Routes>
      <Route path='/login' element={<Login />} />
      <Route path='/logout' element={<Logout />} />
      <Route path='/signup' element={<Signup />} />
      <Route path='/verify-otp' element={<VerifyOtp />} />
      <Route path='/login' element={<Login />} />
      <Route path='/forgot-password' element={<ForgotPassword />} />
      <Route path='/reset-password' element={<ResetPassword />} />

      <Route element={<AuthGuard />}>
        <Route path='/' element={<Home />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/editor' element={<BlogEditor />} />
        <Route path='/blog' element={<BlogDetail />} />
      </Route>
    </Routes>
  );
}
