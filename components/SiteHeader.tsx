"use client";

import Link from "next/link";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faBars, faXmark } from "@fortawesome/free-solid-svg-icons";

const links = [
  { href: "/#collections", label: "Collections" },
  { href: "/#weaves", label: "Weaves" },
  { href: "/#craft", label: "Our craft" },
  { href: "/#inquiry", label: "Inquiry" }
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Aevora Atelier home" onClick={closeMenu}>
        AEVORA <span>ATELIER</span>
      </Link>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} aria-hidden="true" />
      </button>
      <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
        {links.map((link) => (
          <Link href={link.href} key={link.href} onClick={closeMenu}>
            {link.label}
          </Link>
        ))}
        <Link href="/about" onClick={closeMenu}>About</Link>
        <Link className="nav-cta" href="/#inquiry" onClick={closeMenu}>
          Request swatches <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
        </Link>
      </nav>
    </header>
  );
}
