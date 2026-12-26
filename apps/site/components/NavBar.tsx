import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

import type { ContactInfo } from "../types";
import NavDropdown from "./NavDropdown";
import NavLink from "./NavLink";

const togglerLine = "my-1 h-1 w-8 rounded-full bg-primary";

interface Props {
  active: string;
  contactInfo: ContactInfo;
}

const NavBar: React.FunctionComponent<Props> = ({ active, contactInfo }) => {
  const pages = [
    {
      link: "/",
      name: "Home",
    },
    {
      name: "About Us",
      sublinks: [
        {
          link: "/about-us/history",
          name: "History",
        },
        {
          link: "/about-us/vision-and-mission",
          name: "Vision and Mission",
        },
        {
          link: "/about-us/our-team",
          name: "Our Team",
        },
        {
          link: "/about-us/partners",
          name: "Partners",
        },
        {
          link: "/about-us/contact-us",
          name: "Contact Us",
        },
      ],
    },
    {
      name: "Our Work",
      sublinks: [
        {
          link: "/our-work/screenings",
          name: "Screenings",
        },
      ],
    },
    {
      link: "/gallery",
      name: "Gallery",
    },
    {
      name: "Get Involved",
      sublinks: [
        {
          link: "/donate",
          name: "Donate",
        },
        {
          link: "/about-us/contact-us",
          name: "Contact Us",
        },
      ],
    },
    {
      link: "/news",
      name: "News",
    },
  ];

  return (
    <div className="bg-light">
      {/* Header bar to navbar */}

      <div className="mx-auto hidden w-full items-center justify-between border-b border-gray-200 px-4 py-3 text-sm font-light text-black lg:flex">
        <div className="flex w-1/2 flex-none justify-evenly">
          <a
            href={`tel:${contactInfo.phoneNumber || ""}`}
            className="text-black no-underline"
          >
            {contactInfo.phoneNumber || "+44 000 000 0000"}
          </a>
          <span>|</span>

          <a
            className="text-black no-underline"
            href={`mailto:${contactInfo.email}?subject=Touching Base with World Eye Foundation`}
          >
            {contactInfo.email || "test@email.com"}
          </a>
          <span>|</span>
          <div className="text-primary flex justify-evenly">
            <a href="#" className="hover:text-primary-hover px-2">
              <i className="bi bi-facebook" />
            </a>
            <a href="#" className="hover:text-primary-hover px-2">
              <i className="bi bi-twitter" />
            </a>
            <a href="#" className="hover:text-primary-hover px-2">
              <i className="bi bi-linkedin" />
            </a>
            <a href="#" className="hover:text-primary-hover px-2">
              <i className="bi bi-google" />
            </a>
          </div>
        </div>
        <div>
          <a href="#emailInput" className="text-black no-underline">
            Subscribe Now
          </a>
        </div>
      </div>

      {/* MAIN NAVBAR */}

      <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between py-3 shadow-md lg:flex-nowrap lg:justify-start">
        <Collapsible className="group/collapsible mx-auto flex w-full flex-wrap items-center justify-between px-4 lg:flex-nowrap">
          <Link
            className="mr-4 py-1 text-2xl font-bold tracking-tight whitespace-nowrap text-black lg:text-3xl"
            href="/"
          >
            World Eye Foundation
          </Link>
          <CollapsibleTrigger
            className="text-secondary focus-visible:ring-primary/30 rounded-md px-2 py-1 transition-shadow focus-visible:ring-4 focus-visible:outline-none lg:hidden"
            aria-controls="navbarNavAltMarkup"
            aria-label="Toggle navigation"
          >
            <div className="flex flex-col">
              <span className={togglerLine} />
              <span className={togglerLine} />
              <span className={togglerLine} />
            </div>
          </CollapsibleTrigger>
          {/* Not CollapsibleContent: it unmounts the links while closed, and desktop always shows them. */}
          <div
            className="text-secondary hidden grow basis-full items-center justify-end max-lg:group-data-open/collapsible:block lg:flex lg:basis-auto"
            id="navbarNavAltMarkup"
          >
            <NavigationMenu className="max-w-none flex-none justify-start">
              <NavigationMenuList className="flex-col items-stretch lg:flex-row lg:items-center">
                {pages.map((e, i) => {
                  if (e.sublinks) {
                    return <NavDropdown key={i} links={e} active={active} />;
                  }

                  return (
                    <NavigationMenuItem key={i}>
                      <NavLink title={e.name} route={e.link} active={active} />
                    </NavigationMenuItem>
                  );
                })}
              </NavigationMenuList>
            </NavigationMenu>

            <Button asChild className="mx-4 my-2 lg:my-0 lg:mr-0 lg:ml-4">
              <Link href="/donate">Donate</Link>
            </Button>
          </div>
        </Collapsible>
      </div>
    </div>
  );
};

export default NavBar;
