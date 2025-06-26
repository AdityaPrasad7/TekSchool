import { NavLink } from "react-router-dom";
import menu_data from "../../data/menu-data";

const Navbar = () => {
  
  return (
    <ul className="navbar-nav align-items-lg-center">
      {/* Logo only for mobile view */}
      <li className="d-block d-lg-none">
        {" "}
        {/* Show on small devices only */}
        <div className="logo p-0 mb-2">
          <NavLink to="/" className="d-block">
            <img
              src="/assets/images/logo/kodrBlack.png"
              alt="Kods Tech Logo"
              style={{ height: "8vh" }}
            />
          </NavLink>
        </div>
      </li>

      {/* Menu items */}
      {menu_data.map((menu) => (
        <li key={menu.id} className="nav-item">
          <NavLink className="nav-link" to={menu.link}>
            {menu.title}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};

export default Navbar;
