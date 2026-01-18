import { Link, Outlet, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useState } from "react";
import CartDrawer from "../components/CartDrawer";
import { useAuthStore } from "../store/useAuthStore";

const MainLayout = () => {
  const { darkMode, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();
  const { role, logout } = useAuthStore();

  return (
    <div className="min-h-screen text-gray-900 transition-colors duration-300 bg-gray-100 dark:bg-gray-900 dark:text-white">
      <nav className="flex items-center justify-between px-6 py-4 shadow-md">
        
        {/* 🔹 Left menu */}
        <div className="flex items-center gap-4">
          <Link className="transition hover:text-blue-500" to="/">Home</Link>
          <Link className="transition hover:text-blue-500" to="/projects">Projects</Link>
          <Link className="transition hover:text-blue-500" to="/contact">Contact</Link>
          <Link className="transition hover:text-blue-500" to="/catalog">Catalog</Link>
          <Link
                className="font-semibold hover:text-blue-500 hover:underline"
                to="/dashboard"
              >
                Dashboard
              </Link>

          {/* 👑 Admin-only menu */}
          {role === "admin" && (
            <>
              <Link
                className="font-semibold text-red-500 hover:underline"
                to="/admin"
              >
                Admin
              </Link>
            </>
          )}
        </div>

        {/* 🔹 Right menu */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setOpen(true)}
            className="px-4 py-2 text-white bg-green-500 rounded-lg"
          >
            Cart
          </button>

          <button
            onClick={toggleTheme}
            className="px-4 py-2 text-white transition bg-blue-500 rounded hover:bg-blue-600"
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>

          {/* 🔓 Logout */}
          <button
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="px-4 py-2 text-white transition bg-gray-500 rounded hover:bg-gray-600"
          >
            Logout
          </button>
        </div>
      </nav>

      <main className="p-6">
        <Outlet />
      </main>

      <CartDrawer open={open} onClose={() => setOpen(false)} />
    </div>
  );
};

export default MainLayout;