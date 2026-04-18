"use client";

import Link from "next/link";
import { navItems, userNavItems } from "../lib/home-data";

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <nav className="navbar">
          <div className="navbar-brand">
            <Link href="/">
              <span className="brand-logo">Ruby</span>
              <span className="brand-text">China</span>
            </Link>
          </div>
          <div className="navbar-menu">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="navbar-item"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="navbar-user">
            {userNavItems.map((item) => (
              <Link key={item.href} href={item.href} className="navbar-user-item">
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}