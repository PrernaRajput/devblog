import React, {useState} from "react";
import {sendForgotOtp} from "../services/authApi";
import {useNavigate} from "react-router-dom";

export default function ForgotPassword() {
  const [identifier, setIdentifier] = useState("");
  const navigate = useNavigate();

  const handleSendOtp = async () => {
    try {
      await sendForgotOtp({identifier});
      navigate("/reset-password", {state: {identifier}});
    } catch (err: any) {
      alert(err.response?.data?.error || "Failed to send OTP");
    }
  };

  return (
    <div className='max-w-sm mx-auto mt-20 space-y-4'>
      <h2 className='text-xl font-semibold'>Forgot Password</h2>

      <input
        placeholder='Email or Phone'
        value={identifier}
        onChange={(e) => setIdentifier(e.target.value)}
      />

      <button onClick={handleSendOtp}>Send OTP</button>
    </div>
  );
}
