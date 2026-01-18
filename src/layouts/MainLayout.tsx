import { Link } from "react-router-dom";
import { Outlet } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const MainLayout = () => {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen text-gray-900 transition-colors duration-300 bg-gray-100 dark:bg-gray-900 dark:text-white">
      <nav className="flex items-center justify-between px-6 py-4 shadow-md">
        <div className="flex gap-4">
          <Link className="transition hover:text-blue-500" to="/">Home</Link>
          <Link className="transition hover:text-blue-500" to="/projects">Projects</Link>
          <Link className="transition hover:text-blue-500" to="/contact">Contact</Link>
          <Link className="transition hover:text-blue-500" to="/catalog">Catalog</Link>
        </div>

        <button
          onClick={toggleTheme}
          className="px-4 py-2 text-white transition bg-blue-500 rounded hover:bg-blue-600"
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

      </nav>

      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;