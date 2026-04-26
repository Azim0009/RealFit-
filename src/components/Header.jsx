import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const PHONE_CALL = "+992550542222";

const links = [
  { to: "/", label: "Главная" },
  { to: "/about", label: "О зале" },
  { to: "/contact", label: "Контакты" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center font-display text-primary-dark text-lg shadow-glow group-hover:scale-110 transition-transform">
            R
          </div>
          <span className="font-display text-2xl tracking-wider">
            Real<span className="text-primary">FIT</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `text-sm font-medium uppercase tracking-widest transition-colors ${
                  isActive ? "text-primary" : "text-muted hover:text-primary"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* 🔥 КНОПКА ЗВОНОК */}
        <a
          href={`tel:${PHONE_CALL}`}
          className="hidden md:inline-flex items-center rounded-full bg-primary px-6 py-2.5 text-sm font-bold uppercase tracking-wider text-primary-dark shadow-glow hover:scale-105 transition-transform"
        >
          Записаться
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden rounded-md p-2 text-foreground hover:bg-surface"
          aria-label="Открыть меню"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl">
          <nav className="flex flex-col p-6 gap-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `text-sm font-medium uppercase tracking-widest ${
                    isActive ? "text-primary" : "text-muted hover:text-primary"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}

            {/* 🔥 MOBILE CALL BUTTON */}
            <a
              href={`tel:${PHONE_CALL}`}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wider text-primary-dark"
            >
              Записаться
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}