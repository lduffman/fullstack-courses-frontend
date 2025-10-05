import type { FunctionComponent } from "react";
import NavBarItem from "./NavBarItem";
import { ModeToggle } from "./ToggleMode";

const NavBar: FunctionComponent = () => {
  const navItems = [
    { label: "Home", to: "/" },
    { label: "Demo", to: "/demo" },
  ];

  return (
    <nav className="relative w-full flex items-center bg-background/80 backdrop-blur shadow-sm px-4 py-2">
      <ul className="absolute left-1/2 -translate-x-1/2 flex space-x-6 list-none m-0 p-0">
        {navItems.map((item) => (
          <NavBarItem key={item.to} label={item.label} to={item.to} />
        ))}
      </ul>

      <div className="ml-auto">
        <ModeToggle />
      </div>
    </nav>
  );
};

export default NavBar;
