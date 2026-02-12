import React, {useState} from "react";
import {useLocation, useNavigate} from "react-router-dom";
import {verifySignupOtp} from "../services/authApi";

export default function VerifyOtp() {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const {email, phone, password} = location.state || {};

  const handleVerify = async () => {
    if (otp.length !== 6) {
      alert("Enter 6-digit OTP");
      return;
    }

    setLoading(true);
    try {
      await verifySignupOtp({email, phone, password, otp});
      alert("Account created!");
      navigate("/login");
    } catch (err: any) {
      alert(err.response?.data?.error || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='max-w-sm mx-auto mt-20 space-y-4'>
      <h2 className='text-xl font-semibold'>Verify OTP</h2>

      <input
        placeholder='Enter OTP'
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />

      <button onClick={handleVerify} disabled={loading}>
        {loading ? "Verifying..." : "Verify OTP"}
      </button>
    </div>
  );
}
