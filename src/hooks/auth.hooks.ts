import { useAppDispatch, useAppSelector } from "@/store/redux.hooks"
import { logout } from "@/store/slices/auth.slice";
import { clearUser } from "@/store/slices/user.slice";
import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

export const useAuth = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isAuthenticated, token, userId } = useAppSelector((state) => state.auth);
  
  const logoutUser = useCallback(() => {
    dispatch(logout());
    dispatch(clearUser())
    navigate("/login", { replace: true });
  }, [dispatch, navigate]); 

  return {
    logout: logoutUser,
    isAuthenticated,
    token,
    userId
  };
};