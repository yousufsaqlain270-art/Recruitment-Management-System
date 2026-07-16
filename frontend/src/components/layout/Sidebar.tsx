import { Link } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/dashboard" },
  { name: "Active Roles", path: "/active-roles" },
  { name: "My Roles", path: "/my-roles" },
  { name: "Reports", path: "/reports" },
  { name: "Settings", path: "/settings" },
];

function Sidebar() {
  return (
    <aside className="w-64 bg-slate-800 text-white min-h-screen p-6">

      <h1 className="text-2xl font-bold mb-1 text-blue-400">
        RMS
      </h1>

      <p className="text-xs text-slate-400 mb-8">
        Recruitment Management System
      </p>

      <nav className="space-y-2">

        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="block rounded-lg px-4 py-3 hover:bg-slate-700 transition"
          >
            {item.name}
          </Link>
        ))}

      </nav>

      <div className="mt-auto pt-10">
        <hr className="border-slate-700 mb-4" />

        <p className="text-xs text-slate-400">
          Version 1.0
        </p>
      </div>

    </aside>
  );
}

export default Sidebar;