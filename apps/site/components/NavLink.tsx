import Link from "next/link";

import { NavigationMenuLink } from "@/components/ui/navigation-menu";

interface Props {
  active: string;
  title: string;
  route: string;
}

const NavLink: React.FunctionComponent<Props> = ({ title, route, active }) => (
  <NavigationMenuLink asChild active={active === route}>
    <Link href={route}>{title}</Link>
  </NavigationMenuLink>
);

export default NavLink;
