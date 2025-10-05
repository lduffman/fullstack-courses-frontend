import type { FunctionComponent } from "react";
import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";

export type LayoutProps = {
  diplayNavbar?: boolean;
}

const Layout: FunctionComponent<LayoutProps> = ({ diplayNavbar }) => {

  return (
    <main style={{ padding: '1rem' }}>
      {diplayNavbar && <NavBar />}
      <Outlet />
    </main>
  )
};

export default Layout;