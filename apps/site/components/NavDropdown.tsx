import {
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

import type { Page } from "../types";
import NavLink from "./NavLink";

interface Props {
  active: string;
  links: Page;
}

// Open on click only, as before: Radix opens on hover by default.
const preventHover = (event: React.PointerEvent) => event.preventDefault();

const NavDropdown: React.FC<Props> = ({ links, active }) => (
  <NavigationMenuItem>
    <NavigationMenuTrigger
      onPointerMove={preventHover}
      onPointerLeave={preventHover}
    >
      {links.name}
    </NavigationMenuTrigger>
    <NavigationMenuContent onPointerLeave={preventHover}>
      <ul>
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
    </NavigationMenuContent>
  </NavigationMenuItem>
);

export default NavDropdown;
