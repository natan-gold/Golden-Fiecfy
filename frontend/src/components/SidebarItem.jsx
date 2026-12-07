import { NavLink } from "react-router-dom";

function SidebarItem({ label, iconClass, to, onClick }) {
  const classes =
    "flex items-center gap-3 pl-8 text-zinc-400 hover:text-white transition-colors text-base font-bold cursor-pointer";

  if (to) {
    return (
      <NavLink
        to={to}
        className={({ isActive }) =>
          `${classes} ${isActive ? "text-white" : ""}`
        }
      >
        <span className="w-6 h-6 flex items-center justify-center text-xl">
          {iconClass}
        </span>
        {label}
      </NavLink>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      <span className="w-6 h-6 flex items-center justify-center text-xl">
        {iconClass}
      </span>
      {label}
    </button>
  );
}

export default SidebarItem;
