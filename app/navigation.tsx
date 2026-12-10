"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "#about", label: "Profile" },
  { href: "#experience", label: "Experience" },
  { href: "#tools", label: "Toolkit" },
  { href: "#contact", label: "Contact" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = links.map(({ href }) => document.querySelector<HTMLElement>(href));
    let frame = 0;

    function updateSection() {
      frame = 0;
      const readingLine = (header.current?.offsetHeight ?? 64) + window.innerHeight * .25;
      let current = "";
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= readingLine) current = "#" + section.id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = "#contact";
      setCurrentSection(current);
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateSection);
    }

    updateSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }

    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [open]);

  return (
    <header ref={header} className="site-header">
      <div className="shell flex min-h-[64px] items-center justify-between gap-5">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <span className="monogram" aria-hidden="true">AS</span>
          Ajay Shalot
        </a>
        <button
          ref={toggle}
          className="menu-toggle md:hidden"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
        </button>
        <nav id="site-navigation" aria-label="Main navigation" className={`navigation ${open ? "is-open" : ""}`}>
          {links.map(({ href, label }) => (
            <a key={href} href={href} aria-current={currentSection === href ? "location" : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
