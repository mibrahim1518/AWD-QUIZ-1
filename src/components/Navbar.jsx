import { NavLink, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const navLinkBase = "px-3 py-2 rounded-md text-sm font-medium transition-colors"
const navLinkActive = "bg-primary text-white"
const navLinkInactive = "text-foreground hover:bg-muted"

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
      <div className="container-px">
        <div className="flex h-16 items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2">
            <img src="/images/logo-mark.jpg" alt="ClinicConnect logo" className="h-5 w-5" width={20} height={20} />
            <span className="text-lg font-semibold">ClinicConnect</span>
          </NavLink>
          <nav className="flex items-center gap-2">
            {[
              { to: "/", label: "Home" },
              { to: "/clinics", label: "Clinics" },
              { to: "/doctors", label: "Doctors" },
              { to: "/appointment", label: "Book" },
              { to: "/history", label: "History" },
              { to: "/about", label: "About" },
              { to: "/contact", label: "Contact" },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `${navLinkBase} ${isActive ? navLinkActive : navLinkInactive}`}
              >
                {item.label}
              </NavLink>
            ))}
            {isAuthenticated ? (
              <>
                <div className="px-3 py-2 text-sm text-foreground">
                  <span className="text-foreground/70">Welcome, </span>
                  <span className="font-medium">{user?.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-3 py-2 rounded-md text-sm font-medium text-foreground hover:bg-muted transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className={({ isActive }) => `${navLinkBase} ${isActive ? navLinkActive : navLinkInactive}`}
                >
                  Login
                </NavLink>
                <NavLink
                  to="/signup"
                  className={({ isActive }) => `${navLinkBase} ${isActive ? navLinkActive : navLinkInactive}`}
                >
                  Sign Up
                </NavLink>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}
