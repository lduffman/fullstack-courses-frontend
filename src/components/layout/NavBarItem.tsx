import type { FunctionComponent } from "react";
import { Link } from "react-router-dom";

export type NavBarItemProps = {
  label: string;
  to: string;
  icon?: React.ReactNode;
}

const NavBarItem: FunctionComponent<NavBarItemProps> = ({ label, to, icon }) => {

  return (
    <Link to={to} style={{ margin: '0 1rem' }}>
      {icon && <span style={{ marginRight: '0.5rem' }}>{icon}</span>}
      <span>{label}</span>  
    </Link>
  )

};

export default NavBarItem;