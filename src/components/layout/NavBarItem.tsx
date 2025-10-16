import type { FunctionComponent } from "react";
import { Link } from "react-router-dom";

export type NavBarItemProps = {
  label: string;
  to: string;
  icon?: React.ReactNode;
}

const NavBarItem: FunctionComponent<NavBarItemProps> = ({ label, to, icon }) => {

  return (
    <Link to={to} className="flex items-center text-sm font-medium text-muted-foreground hover:text-foreground hover:underline p-2">
      {icon && <span style={{ marginRight: '0.5rem' }}>{icon}</span>}
      <span>{label}</span>  
    </Link>
  )

};

export default NavBarItem;