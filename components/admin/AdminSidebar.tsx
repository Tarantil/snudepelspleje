"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  CalendarClock,
  Scissors,
  Images,
  Menu,
  X,
} from "lucide-react";

import classes from "./AdminSidebar.module.css";

const navigation = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Bookinger", href: "/admin/bookings", icon: CalendarDays },
  { label: "Tilgængelighed", href: "/admin/calendar", icon: CalendarClock },
  { label: "Behandlinger", href: "/admin/services", icon: Scissors },
  { label: "Galleri", href: "/admin/works", icon: Images },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <div className={classes.mobileHeader}>
        <Link href="/" className={classes.mobileLogo}>
          <img src="/images/logo.svg" alt="Snudepelspleje" />
          <span>Snudepelspleje</span>
        </Link>

        <button
          type="button"
          className={classes.menuButton}
          onClick={() => setIsOpen(true)}
          aria-label="Åbn menu"
          aria-expanded={isOpen}
        >
          <Menu size={24} />
        </button>
      </div>

      {isOpen && (
        <button
          type="button"
          className={classes.overlay}
          onClick={closeMenu}
          aria-label="Luk menu"
        />
      )}

      <aside
        className={`${classes.sidebar} ${
          isOpen ? classes.mobileOpen : ""
        }`}
      >
        <div className={classes.sidebarHeader}>
          <Link href="/" className={classes.logo} onClick={closeMenu}>
            <img src="/images/logo.svg" alt="Snudepelspleje" />
            <span>Snudepelspleje</span>
          </Link>

          <button
            type="button"
            className={classes.closeButton}
            onClick={closeMenu}
            aria-label="Luk menu"
          >
            <X size={22} />
          </button>
        </div>

        <nav className={classes.nav}>
          {navigation.map((item) => {
            const Icon = item.icon;

            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={`${classes.link} ${
                  isActive ? classes.active : ""
                }`}
              >
                <Icon size={20} strokeWidth={1.6} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
