import React from "react";
import {useState} from "react";
import {useLocation, useNavigate} from "react-router-dom";
import {resetPassword} from "../services/authApi";

export default function ResetPassword() {
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const {identifier} = location.state || {};

  const handleReset = async () => {
    try {
      await resetPassword({identifier, otp, newPassword});
      alert("Password updated");
      navigate("/login");
    } catch (err: any) {
      alert(err.response?.data?.error || "Invalid OTP");
    }
  };

  return (
    <div className='max-w-sm mx-auto mt-20 space-y-4'>
      <h2 className='text-xl font-semibold'>Reset Password</h2>

      <input
        placeholder='OTP'
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />

      <input
        type='password'
        placeholder='New Password'
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
      />

      <button onClick={handleReset}>Reset Password</button>
    </div>
  );
}
