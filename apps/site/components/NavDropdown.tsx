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
        className={`${navLinkClasses} text-secondary border-0 bg-transparent whitespace-nowrap after:ml-[0.255em] after:inline-block after:border-[0.3em] after:border-b-0 after:border-transparent after:border-t-current after:align-[0.255em] after:content-['']`}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen(!open)}
      >
        {links.name}
      </button>
      <ul
        id={menuId}
        className={`${open ? "block" : "hidden"} bg-light text-body absolute top-full left-0 z-1000 m-0 mt-0.5 min-w-40 list-none rounded-md border-0 bg-clip-padding px-0 py-2 text-left text-base`}
      >
        {links.sublinks?.map((sublink, index) => (
          <li key={index}>
            <NavLink
              title={sublink.name || ""}
              route={sublink.link || ""}
              active={active}
              classes="pl-2"
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NavDropdown;
