import { NavLink } from "react-router-dom";
// internal
import Navbar from "./navbar";
import useSticky from "../../hooks/use-sticky";
import LoginModal from "../../components/common/login-modal";

const HeaderOne = () => {
  const { sticky } = useSticky();
  return (
    <>
      <header
        className={`theme-main-menu menu-overlay menu-style-two sticky-menu ${
          sticky ? "fixed" : ""
        }`}
      >
        <div className="inner-content gap-fix">
          <div className="top-header position-relative">
            <div className="d-flex align-items-center w-100 justify-content-between">
              <div className="logo order-lg-0">
                <NavLink to="/" className="d-flex align-items-center">
                  <img
                    src="/assets/images/logo/teksLogo.png"
                    alt="logo"
                    style={{ height: "6vh",marginTop:"1rem" }}
                  />
                </NavLink>
              </div>

              <div className="right-widget order-lg-3 d-flex align-items-center">
                <ul className="d-flex align-items-center style-none">
                  {/* <li className="d-flex align-items-center login-btn-one me-3 me-md-0">
                    <img src="/assets/images/icon/icon_16.svg" alt="icon" className="lazy-img icon me-2" />
                    <a href="#" data-bs-toggle="modal" data-bs-target="#loginModal" className="fw-500">Login</a>
                  </li> */}
                  <li className="d-none d-md-inline-block ms-3">
                    <a
                      href="#"
                      data-bs-toggle="modal"
                      data-bs-target="#loginModal"
                      className="signup-btn-one icon-link"
                    >
                      <span>Free Demo</span>
                      {/* <div className="icon rounded-circle d-flex align-items-center justify-content-center"><i className="bi bi-arrow-right"></i></div> */}
                    </a>
                  </li>
                </ul>
              </div>
              <nav className="navbar navbar-expand-lg p-0 m-0 order-lg-2">
                <button
                  className="navbar-toggler d-block d-lg-none"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#navbarNav"
                  aria-controls="navbarNav"
                  aria-expanded="false"
                  aria-label="Toggle navigation"
                >
                  <span></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                  {/* header navbar start */}
                
                  <Navbar/>
                  {/* header navbar end */}
                </div>
              </nav>
            </div>
          </div>
        </div>
      </header>

      {/* login modal start */}
      <LoginModal/>
      {/* login modal end */}
    </>
  );
};

export default HeaderOne;
