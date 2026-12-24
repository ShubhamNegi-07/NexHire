import { Link, useLocation } from "react-router";
import { BookOpenIcon, LayoutDashboardIcon } from "lucide-react";
import { UserButton } from "@clerk/clerk-react";
import BrandLogo from "./BrandLogo";

const sections = [
  { label: "Problems", to: "/problems", detail: "/problem/", icon: BookOpenIcon },
  { label: "Dashboard", to: "/dashboard", detail: "/session/", icon: LayoutDashboardIcon },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav aria-label="Main navigation" className="shrink-0 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-2">
        <Link to="/" className="text-xl text-base-content">
          <BrandLogo />
        </Link>
        <div className="flex items-center gap-1 sm:gap-3">
          <div className="flex items-center gap-1 rounded-full bg-neutral p-1 shadow-sm">
            {sections.map(({ label, to, detail, icon: Icon }) => {
              const active = pathname === to || pathname.startsWith(detail);
              return (
                <Link key={to} to={to} aria-label={label}
                  aria-current={pathname === to ? "page" : active ? "location" : undefined}
                  className={`flex min-h-10 min-w-10 items-center justify-center gap-2 rounded-full px-2 sm:px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${active
                    ? "bg-[var(--nh-lime)] text-neutral"
                    : "text-neutral-content hover:bg-white/10"}`}>
                  <Icon aria-hidden="true" className="size-4" />
                  <span className="hidden sm:inline">{label}</span>
                </Link>
              );
            })}
          </div>
          <UserButton />
        </div>
      </div>
    </nav>
  );
}
