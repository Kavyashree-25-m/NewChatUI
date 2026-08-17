import { Link, useLocation, useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../services/authService";

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = getCurrentUser();

  const publicPage = ["/", "/login", "/register", "/verify-otp"].includes(
    location.pathname,
  );

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="app-header">
      <div className="header-container">
        <Link to="/" className="brand">
          <span className="brand-mark">C</span>
          <span>
            <strong>ChatUI</strong>
            <small>DPDP Assessment</small>
          </span>
        </Link>

        {!publicPage && user ? (
          <div className="header-actions">
            <Link to="/profile" className="header-user">
              <span className="user-avatar">
                {user.name?.charAt(0).toUpperCase() || "U"}
              </span>
              <span>{user.name}</span>
            </Link>

            <button className="text-button" onClick={handleLogout}>
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login" className="text-link">
            Login
          </Link>
        )}
      </div>
    </header>
  );
}
