import React, {useEffect} from "react";
import {useDispatch} from "react-redux";
import {logout} from "../store/authSlice";
import {useNavigate} from "react-router-dom";
import {useQueryClient} from "@tanstack/react-query";

export default function Logout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  useEffect(() => {
    // Clear Redux state
    dispatch(logout());
    queryClient.clear();

    // Redirect to login
    navigate("/login", {replace: true});
  }, [dispatch, navigate, queryClient]);

  return <p className='text-center mt-20'>Logging out...</p>;
}
