import React, {useState} from "react";
import {loginUser} from "../services/authApi";
import {useDispatch} from "react-redux";
import {loginSuccess, loginFailure, loginStart} from "../store/authSlice";
import {useNavigate, Link} from "react-router-dom";
import {useLocation} from "react-router-dom";

export default function Login() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";

  const handleLogin = async () => {
    try {
      dispatch(loginStart());

      const res = await loginUser({identifier, password});

      dispatch(
        loginSuccess({
          token: res.data.token,
          user: res.data.user,
        }),
      );
      navigate(from, {replace: true});
    } catch (err: any) {
      dispatch(loginFailure(err.response?.data?.error || "Login failed"));
    }
  };

  return (
    <div className='max-w-sm mx-auto mt-20 space-y-4'>
      <h2 className='text-xl font-semibold'>Login</h2>

      <input
        placeholder='Email or Phone'
        value={identifier}
        onChange={(e) => setIdentifier(e.target.value)}
      />

      <input
        type='password'
        placeholder='Password'
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>

      <Link to='/forgot-password' className='text-sm text-blue-600'>
        Forgot Password?
      </Link>
    </div>
  );
}
