import { createBrowserRouter, Outlet } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import DemoPage from "@/pages/DemoPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import HomePage from "@/pages/HomePage";
import LoginPage from "@/pages/LoginPage";
import { RegisterPage } from "@/pages/RegisterPage";
import { AuthGuard } from "./AuthGuard";
import { LibraryPage } from "@/pages/LibraryPage";
import { UserLibraryPage } from "@/pages/UserLibraryPage";
import { MoviePage } from "@/pages/MoviePage";

export const router = createBrowserRouter([
  {
    id: "root",
    element: <Outlet />,
    errorElement: <NotFoundPage />,
    children: [
      // Public routes
      {
        element: <Layout displayNavbar={true} />,
        children: [
          {
            id: "home",
            index: true,
            element: <HomePage />,
          },
          {
            id: "demo",
            path: "demo",
            element: <DemoPage />,
          },
          {
            id: "login",
            path: "login",
            element: <LoginPage />
          },
          {
            id: "register",
            path: "register",
            element: <RegisterPage />
          },
          {
            id: "library",
            path: "library",
            element: <LibraryPage />,
          },
          {
            id: "movie",
            path: "movies/:movieId",
            element: <MoviePage />,
          },
          {
            id: "authenticated_routes",
            element: <AuthGuard />,
            children: [
              // Protected routes
              {
                id: "my_library",
                path: "my-library",
                element: <UserLibraryPage />,
              }
            ]
          }
        ],
      },
      {
        id: "not-found",
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  }
]);