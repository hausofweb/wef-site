import Link from "next/link";
import { useState } from "react";

import type { ContactInfo } from "../types";
import NavDropdown from "./NavDropdown";
import NavLink from "./NavLink";

const togglerLine = "my-[5px] h-[3px] w-10 rounded-[10px] bg-primary";

interface Props {
  active: string;
  contactInfo: ContactInfo;
}

const NavBar: React.FunctionComponent<Props> = ({ active, contactInfo }) => {
  const [menuOpen, setMenuOpen] = useState(false);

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

      <div className="border-rule mx-auto hidden w-full items-center justify-between border-b px-3 py-4 font-light text-black lg:flex">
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
          <div className="flex justify-evenly">
            <a href="#" className="px-2">
              <i className="bi bi-facebook" />
            </a>
            <a href="#" className="px-2">
              <i className="bi bi-twitter" />
            </a>
            <a href="#" className="px-2">
              <i className="bi bi-linkedin" />
            </a>
            <a href="#" className="px-2">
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

      <nav className="shadow-bs sticky top-0 z-1020 flex flex-wrap items-center justify-between py-2 lg:flex-nowrap lg:justify-start">
        <div className="mx-auto flex w-full flex-wrap items-center justify-between px-3 lg:flex-nowrap">
          <Link
            className="text-fs-2 mr-4 py-[0.3125rem] font-semibold whitespace-nowrap text-black no-underline"
            href="/"
          >
            World Eye Foundation
          </Link>
          <button
            className="text-secondary rounded-md border-0 bg-transparent px-3 py-1 text-[1.25rem] leading-none transition-shadow focus:shadow-[0_0_0_0.25rem_currentColor] focus:outline-0 lg:hidden"
            type="button"
            aria-controls="navbarNavAltMarkup"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <div className="flex flex-col">
              <span className={togglerLine} />
              <span className={togglerLine} />
              <span className={togglerLine} />
            </div>
          </button>
          <div
            className={`${menuOpen ? "block" : "hidden"} text-secondary grow basis-full items-center justify-end lg:flex lg:basis-auto`}
            id="navbarNavAltMarkup"
          >
            {/* Navbar links */}

            {pages.map((e, i) => {
              if (e.sublinks) {
                return <NavDropdown key={i} links={e} active={active} />;
              }

              return (
                <NavLink
                  key={i}
                  title={e.name}
                  route={e.link}
                  active={active}
                />
              );
            })}

            <Link
              href="/donate"
              passHref
              className="ms-4 w-1/4 flex-none p-2 sm:w-1/6"
            >
              <button className="btn-primary">Donate</button>
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default NavBar;
