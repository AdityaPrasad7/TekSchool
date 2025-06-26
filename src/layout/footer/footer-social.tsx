import { NavLink } from "react-router-dom";


const FooterSocial = () => {
  return (
    <>
      <li>
        <NavLink to="https://www.linkedin.com/in/kodr-tech-b11546340" target="_blank">
          <i className="bi bi-linkedin"></i>
        </NavLink>
      </li>
      <li>
        <NavLink to="https://www.instagram.com/kodr.tech" target="_blank">
          <i className="bi bi-instagram"></i>
        </NavLink>
      </li>
      <li>
        <NavLink to="https://wa.me/918080187187" target="_blank">
          <i className="bi bi-whatsapp"></i>
        </NavLink>
      </li>
    </>
  );
};

export default FooterSocial;
