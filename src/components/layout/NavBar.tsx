import { type FunctionComponent } from "react";
import NavBarItem from "@/components/layout/NavBarItem";
import { ModeToggle } from "@/components/layout/ToggleMode";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/auth.hooks";
import { FilmIcon, HomeIcon, MicroscopeIcon, SquareUserIcon } from "lucide-react";
import { Link } from "react-router-dom";

const NavBar: FunctionComponent = () => {
  const { isAuthenticated, logout } = useAuth();

  const navItems = [
    { label: "Home", to: "/", icon: <HomeIcon /> },
    { label: "Demo", to: "/demo", icon: <MicroscopeIcon /> },
    { label: "Library", to: "/library", icon: <FilmIcon /> },
    ...(isAuthenticated ? [{ label: "My Library", to: "/my-library", icon: <SquareUserIcon /> }] : []),
  ];

  return (
    <nav className="relative w-full flex items-center bg-background/80 backdrop-blur shadow-sm px-4 py-2">
      <ul className="absolute left-1/2 -translate-x-1/2 flex space-x-6 list-none m-0 p-0">
        {navItems.map((item) => (
          <NavBarItem key={item.to} label={item.label} to={item.to} icon={item.icon} />
        ))}
      </ul>

      <div className="ml-auto gap-4 flex items-center">
        <ModeToggle />
        {!isAuthenticated ?
          <Button asChild>
            <Link to="/login">Login</Link>
          </Button>
          :
          <Button variant="outline" className="cursor-pointer" onClick={logout}>
            Logout
          </Button>
        }
      </div>
    </nav>
  );
};

export default NavBar;
