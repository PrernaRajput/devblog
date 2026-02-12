import React from "react";
import {useState} from "react";
import {sendSignupOtp} from "../services/authApi";
import {useNavigate} from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSendOtp = async () => {
    if (!email && !phone) {
      alert("Email or phone required");
      return;
    }

    setLoading(true);
    try {
      await sendSignupOtp({email, phone, password});
      navigate("/verify-otp", {
        state: {email, phone, password},
      });
    } catch (err: any) {
      alert(err.response?.data?.error || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='max-w-sm mx-auto mt-20 space-y-4'>
      <h2 className='text-xl font-semibold'>Create Account</h2>

      <input
        placeholder='Email (optional)'
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        placeholder='Phone (optional)'
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <input
        type='password'
        placeholder='Password'
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleSendOtp} disabled={loading}>
        {loading ? "Sending..." : "Send OTP"}
      </button>
    </div>
  );
}
