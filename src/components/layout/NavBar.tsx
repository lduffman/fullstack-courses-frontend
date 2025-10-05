import type { FunctionComponent } from "react";
import NavBarItem from "./NavBarItem";


const NavBar: FunctionComponent = () => {

  const navItems = [
    { label: "Home", to: "/" },
    { label: "Demo", to: "/demo" },
  ];
  
  return (
    <nav>
      <ul>
        {navItems.map((item) => (
          <NavBarItem key={item.to} label={item.label} to={item.to} />
        ))}
      </ul>
    </nav>
  )
};

export default NavBar;