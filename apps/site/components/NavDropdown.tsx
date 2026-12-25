import { useEffect, useId, useRef, useState } from "react";

import type { Page } from "../types";
import NavLink, { navLinkClasses } from "./NavLink";

interface Props {
  active: string;
  links: Page;
}

const NavDropdown: React.FC<Props> = ({ links, active }) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) {
      return;
    }

    const onPointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={toggleRef}
        type="button"
        className={`${navLinkClasses} text-secondary whitespace-nowrap`}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen(!open)}
      >
        {links.name}
        <i
          className={`bi bi-chevron-down ml-1.5 inline-block text-xs transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      <ul
        id={menuId}
        className={`${open ? "block" : "hidden"} min-w-48 py-1 pl-4 lg:absolute lg:top-full lg:left-0 lg:z-10 lg:mt-1 lg:rounded-lg lg:bg-white lg:py-2 lg:pl-0 lg:shadow-lg lg:ring-1 lg:ring-black/5`}
      >
        {links.sublinks?.map((sublink, index) => (
          <li key={index}>
            <NavLink
              title={sublink.name || ""}
              route={sublink.link || ""}
              active={active}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NavDropdown;
