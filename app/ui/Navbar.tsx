"use client";

import Link from "next/link";
import { topicFilters } from "../lib/home-data";

export default function Navbar() {
  return (
    <nav className="navbar-topic">
      <div className="navbar-topic-inner">
        {topicFilters.map((item, index) => (
          <Link
            key={item.href}
            href={item.href}
            className={`navbar-topic-item ${index === 0 ? "active" : ""}`}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}