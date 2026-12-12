import { NavLink } from "react-router";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Personal Goals", path: "/goals" },
  { name: "Contact", path: "/contact" },
  { name: "Test", path: "/test" },
  { name: "Test2", path: "/test2" },
];

function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-lg border-b border-white/10">

      <nav className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap justify-between items-center gap-4">

        <NavLink
          to="/"
          className="text-2xl font-heading font-bold text-primary"
        >
          JN<span className="text-white">.</span>
        </NavLink>

        <div className="flex flex-wrap gap-6">

          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `font-body text-sm transition-colors duration-300 ${
                  isActive
                    ? "text-primary"
                    : "text-text-muted hover:text-primary"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

        </div>

      </nav>
    </header>
  );
}

export default Navbar;