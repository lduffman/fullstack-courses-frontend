import type { FunctionComponent } from "react";
import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";

export type LayoutProps = {
  displayNavbar?: boolean;
};

const Layout: FunctionComponent<LayoutProps> = ({ displayNavbar }) => {
  return (
    <div className="min-h-screen min-w-[375px] flex flex-col bg-background text-foreground">
      {/* Navbar */}
      {displayNavbar && (
        <header className="sticky top-0 z-50 bg-background/80 shadow-sm backdrop-blur min-h-[3rem] flex items-center justify-center">
          <NavBar />
        </header>
      )}

      {/* Page Content */}
      <main className="flex-1 w-full bg-muted mx-auto flex items-center justify-center px-[1rem]">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
