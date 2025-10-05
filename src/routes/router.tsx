import { createBrowserRouter, Outlet } from "react-router-dom";
import Layout from "../components/layout/Layout";
import DemoPage from "../pages/DemoPage";
import { NotFoundPage } from "@/pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    id: "root",
    element: <Outlet/>,
    errorElement: <NotFoundPage/>,
    children: [
      {
        element: <Layout displayNavbar={true} />,
        children: [
          {
            id: "home",
            index: true,
            element: <h1>Home Page</h1>,
          },
          {
            id: "demo",
            path: "demo",
            element: <DemoPage />,
          }
        ]
      }
    ],
  }
]);