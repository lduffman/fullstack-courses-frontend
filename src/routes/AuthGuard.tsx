import { useAuth } from "@/hooks/auth.hooks";
import { getAuthFromLocalStorage } from "@/utils/common.utils";
import { useEffect, type FunctionComponent } from "react";
import { Outlet } from "react-router-dom";

export const AuthGuard: FunctionComponent = () => {

  const { isAuthenticated, token, userId, logout } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      // Check if token and userId are present
      if (!token || !userId) {
        // Try to get them from localStorage
        const auth = getAuthFromLocalStorage();
        if (!auth.token || !auth.userId) {
          // If not present in localStorage, log out the user
          // logout(); // Uncomment this line if you want to log out the user
          console.warn("No valid auth found, logging out");
          logout();
        }
      }
    } else {
      logout();
    }
  }, [isAuthenticated, logout, token, userId]);

  return (<Outlet/>);
};