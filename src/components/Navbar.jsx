import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { MoreVertical } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const user = localStorage.getItem("user");

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const navItems = [
    { name: "Home", path: "/home" }, // ⚠️ updated
    { name: "Types", path: "/cybercrimes" },
    { name: "Safety Tips", path: "/tips" },
    { name: "Cases", path: "/cases" },
    { name: "Quiz", path: "/quiz" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="bg-blue-600 text-white fixed top-0 left-0 w-full z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold">Cyber Crime Awareness</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          
          {/* Show nav only if logged in */}
          {user &&
            navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`hover:underline ${
                  location.pathname === item.path
                    ? "underline font-semibold"
                    : ""
                }`}
              >
                {item.name}
              </Link>
            ))}

          {/* Logout Button */}
          {user && (
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded ml-3 hover:bg-red-600"
            >
              Logout 🚪
            </button>
          )}

          {/* Login Button (only when NOT logged in) */}
          {!user && (
            <button
              onClick={() => navigate("/")}
              className="bg-green-500 px-3 py-1 rounded"
            >
              Login
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        {user && (
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              <MoreVertical size={28} />
            </button>
          </div>
        )}
      </div>

      {/* Mobile Dropdown */}
      {isOpen && user && (
        <div className="md:hidden bg-blue-700 flex flex-col space-y-2 p-4">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={`hover:underline ${
                location.pathname === item.path
                  ? "underline font-semibold"
                  : ""
              }`}
            >
              {item.name}
            </Link>
          ))}

          {/* Logout in mobile */}
          <button
            onClick={handleLogout}
            className="bg-red-500 px-3 py-2 rounded mt-2"
          >
            Logout 🚪
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;