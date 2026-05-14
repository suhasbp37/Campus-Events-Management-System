import { NavLink } from "react-router-dom";

const linkClasses = ({ isActive }) =>
  isActive
    ? "block rounded-lg bg-teal-700 text-white px-4 py-2"
    : "block rounded-lg px-4 py-2 text-slate-700 hover:bg-teal-50";

const Sidebar = () => (
  <aside className="hidden md:block w-64 p-6 bg-white/70 backdrop-blur">
    <h2 className="text-xl font-semibold mb-6">Admin</h2>
    <nav className="space-y-2">
      <NavLink to="/admin" end className={linkClasses}>
        Admin Panel
      </NavLink>
    </nav>
  </aside>
);

export default Sidebar;
