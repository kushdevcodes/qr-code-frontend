import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Menu, X, ChevronDown, LogOut, User } from "react-feather";

const Navbar = () => {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef<any>(null);
  const buttonRef = useRef<any>(null);
  const profileRef = useRef<any>(null);

  const handleLogout = () => {
    logout();
    setTimeout(() => {
      navigate("/");
    }, 50);
  };

  // Close profile dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target as Node)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Get user initials (for avatar)
  const getUserInitial = () => {
    // if (user?.name) return user.name.charAt(0).toUpperCase();
    if (user?.email) return user.email.charAt(0).toUpperCase();
    return "?";
  };

  return (
    <nav className="w-full bg-[#F5F5F5]/80 px-6 py-4 flex justify-between items-center z-50 rounded-2xl relative" aria-label="Main navigation">
      {/* Logo */}
      <button
        className="text-2xl font-bold text-gray-900 cursor-pointer flex items-center gap-3"
        onClick={() => navigate("/")}
      >
        <img src="/main-logo-small.png" alt="logo" className="w-7 h-7 object-contain" />
        <span>QR'S ONLY</span>
      </button>

      {/* Desktop Menu */}
      <div className="hidden md:flex space-x-4 items-center relative">
        {token ? (
          <>
            {user?.role === "admin" && (
              <button
                onClick={() => navigate("/admin/dashboard")}
                className="text-lg font-medium text-gray-800 hover:text-[#036AFF] transition-all cursor-pointer"
              >
                ADMIN
              </button>
            )}
            <button
              onClick={() => navigate("/blog")}
              className="text-lg font-medium text-gray-800 hover:text-[#036AFF] transition-all cursor-pointer"
            >
              BLOGS
            </button>
            <button
              onClick={() => navigate("/dashboard")}
              className="text-lg font-medium text-gray-800 hover:text-[#036AFF] transition-all cursor-pointer"
            >
              GO TO DASHBOARD
            </button>

            {/* Profile Circle */}
            <div
              className="relative"
              ref={profileRef}
            >
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 px-3 py-1.5 transition-all cursor-pointer w-8 h-8 rounded-full bg-[#036AFF] justify-center text-white font-semibold"
              >
                {getUserInitial()}

                {/* </div> */}
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-3 bg-white border w-36 border-gray-200 rounded-lg z-10 shadow-[0_0_20px_rgba(100,100,100,0.5)]">
                  <button
                    onClick={() => {
                      navigate("/account");
                      setProfileOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100 text-sm flex gap-2"
                  >
                    <User size={15} className="mt-0.5" />
                    <span>Account</span>
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 text-sm flex gap-2"
                  >
                    <LogOut size={15} className="mt-0.5" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <button
              onClick={() => navigate("/blog")}
              className="text-lg font-medium text-gray-800 hover:text-[#036AFF] transition-all cursor-pointer"
            >
              BLOGS
            </button>
            <button
              onClick={() => navigate("/login")}
              className="text-lg font-medium text-gray-800 hover:text-[#036AFF] transition-all cursor-pointer"
            >
              LOGIN
            </button>
            <button
              onClick={() => navigate("/register")}
              className="text-lg font-medium bg-[#036AFF] text-white px-5 py-2 rounded-xl shadow transition-all cursor-pointer hover:shadow-[0_0_20px_rgba(100,100,100,0.5)]"
            >
              REGISTER
            </button>
          </>
        )}
      </div>

      {/* Mobile Menu Button */}
      <div ref={buttonRef} className="md:hidden mt-2">
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div
          ref={dropdownRef}
          className="fixed inset-0 bg-gradient-to-r from-blue-200 to-pink-200 z-50 flex flex-col space-y-6 transition-all duration-300 px-4"
        >
          <div className="mt-4 mb-4 bg-[#F5F5F5]/80 px-6 py-4.5 flex justify-between items-center rounded-2xl">
            <button
              className="text-2xl font-bold text-gray-800 cursor-pointer flex items-center gap-3"
              onClick={() => navigate("/")}
            >
              <img
                src="/main-logo-small.png"
                alt="logo"
                className="w-7 h-7 object-contain"
              />
              <span>QR'S ONLY</span>
            </button>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-9 right-10"
          >
            <X size={32} />
          </button>

          {token ? (
            <>
              {user?.role === "admin" && (
                <button
                  onClick={() => {
                    navigate("/admin/dashboard");
                    setIsOpen(false);
                  }}
                  className="text-2xl font-semibold text-[#141414] hover:text-[#036AFF] transition-all"
                >
                  ADMIN
                </button>
              )}
              <button
                onClick={() => {
                  navigate("/blog");
                  setIsOpen(false);
                }}
                className="text-2xl font-semibold text-[#141414] hover:text-[#036AFF] transition-all"
              >
                BLOGS
              </button>
              <button
                onClick={() => {
                  navigate("/dashboard");
                  setIsOpen(false);
                }}
                className="text-2xl font-semibold text-[#141414] hover:text-[#036AFF] transition-all"
              >
                GO TO DASHBOARD
              </button>

              {/* Mobile Account & Logout */}
              <div className="flex flex-col gap-3 mt-4">
                <button
                  onClick={() => {
                    navigate("/account");
                    setIsOpen(false);
                  }}
                  className="text-2xl font-semibold text-[#141414] hover:text-[#036AFF] transition-all"
                >
                  ACCOUNT
                </button>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="text-2xl font-semibold text-[#e04343] transition-all"
                >
                  LOGOUT
                </button>
              </div>
            </>
          ) : (
            <>
              <button
                onClick={() => {
                  navigate("/login");
                  setIsOpen(false);
                }}
                className="text-2xl font-semibold text-[#141414] hover:text-[#036AFF] transition-all"
              >
                LOGIN
              </button>
              <button
                onClick={() => {
                  navigate("/register");
                  setIsOpen(false);
                }}
                className="text-2xl font-semibold bg-[#036AFF] text-white px-6 py-3 rounded-xl shadow-lg hover:bg-[#0056cc] transition-all"
              >
                REGISTER
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
