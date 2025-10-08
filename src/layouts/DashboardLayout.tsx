import { Outlet, Link } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white flex flex-col p-4">
        <h2 className="text-xl font-bold mb-6">ChatApp</h2>
        <nav className="flex flex-col gap-3">
          <Link to="/app" className="hover:text-blue-400">
            🏠 Home
          </Link>
          <Link to="/app/notes" className="hover:text-blue-400">
            📝 Notes
          </Link>
          <Link to="/app/profile" className="hover:text-blue-400">
            👤 Profile
          </Link>
          <Link to="/app/settings" className="hover:text-blue-400">
            ⚙️ Settings
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-gray-100 p-6 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
