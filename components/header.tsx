"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Mic, X } from "lucide-react";
import { Brand } from "./brand";

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Brand />
        <button
          className="menu-toggle icon-btn"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="main-nav"
          className={open ? "nav open" : "nav"}
          aria-label="Main navigation"
          onClick={() => setOpen(false)}
        >
          <Link href="/#how-it-works">How it works</Link>
          <Link
            className={path.startsWith("/library") ? "active" : ""}
            href="/library"
          >
            Knowledge Library
          </Link>
          <Link className="btn primary small" href="/capture">
            <Mic size={16} />
            Start a conversation
          </Link>
        </nav>
      </div>
    </header>
  );
}
