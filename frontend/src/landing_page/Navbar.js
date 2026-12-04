import React, { useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import AuthContext from "./Context/AuthContext";

function Navbar() {
  const {user, setUser} = useContext(AuthContext);
  const [cookies, removeCookie] = useCookies([]);
  const navigate = useNavigate();

  const Logout = async () => {
    try{
      await axios.post("/logout");

      removeCookie("token", { path: "/" });
      setUser(null); // clear context user
      navigate("/");
    }catch (err){
      console.log("Logout Failed: ",err)
    }
  };

  return (
    <nav className="navbar navbar-expand-lg dc-navbar">
      <div className="container py-2">
        <Link className="navbar-brand" to="/">
          <img src="Media/Images/logo.png" alt="DhanCore Logo" className="dc-logo" />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto align-items-lg-center mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/About">
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/Pricing">
                Pricing
              </Link>
            </li>
            <li className="nav-item">
              <a href="/dashboard" className="nav-link">
                Dashboard
              </a>
            </li>
            <li className="nav-item">
              {!user ? (
                <Link className="btn btn-primary nav-btn" to="/Signup">
                  Sign up / Login
                </Link>
              ) : (
                <button type="button" className="btn btn-outline-secondary nav-btn" onClick={Logout}>
                  Logout
                </button>
              )}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
