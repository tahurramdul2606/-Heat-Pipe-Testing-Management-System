
import { FiBell, FiUser, FiCalendar } from "react-icons/fi";
import { useLocation } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {

  const location = useLocation();

  const pageTitles = {
    "/": "Dashboard",
    "/batches": "Batch Management",
    "/create-batch": "Create Batch",
    "/reports": "Testing Reports"
  };

  const pageTitle =
    pageTitles[location.pathname] || "Batch Details";

  return (
    <header className="top-navbar">

      <div className="navbar-left">
        <div className="breadcrumb-text">
          <span>Home</span>
          <span className="breadcrumb-divider">/</span>
          <strong>{pageTitle}</strong>
        </div>

        <h2>{pageTitle}</h2>
      </div>

      <div className="navbar-right">

        <div className="navbar-date">
          <FiCalendar />
          <span>
            {new Date().toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric"
            })}
          </span>
        </div>

        <button className="navbar-icon-btn" aria-label="Notifications">
          <FiBell />
          <span className="notification-dot"></span>
        </button>

        <div className="navbar-profile">
          <div className="profile-icon">
            <FiUser />
          </div>

          <div className="profile-info">
            <strong>Engineer</strong>
            <span>Testing Department</span>
          </div>
        </div>

      </div>

    </header>
  );
}

export default Navbar;
