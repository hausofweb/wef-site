import axios from "axios";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import type { ContactInfo } from "../types";

const footerLink = "transition-colors hover:text-primary hover:underline";

interface Props {
  active: string;
  contactInfo?: ContactInfo;
}

const Footer: React.FunctionComponent<Props> = ({ active, contactInfo }) => {
  const [email, setEmail] = useState("");
  const [disabled, setDisabled] = useState(false);

  const onClickHandler = async (e) => {
    // Prevent default button action
    e.preventDefault();
    setDisabled(true);

    // Form submit operation
    try {
      await axios
        .post("/api/newsletter", {
          email,
        })
        .then((response) => {
          if (response.status == 200) {
            switch (response.data.info) {
              case "User already subscribed": {
                setEmail("");
                document
                  .querySelector("#emailErrorText")
                  ?.classList.remove("hidden");
                setDisabled(false);
                break;
              }

              case "User added": {
                setEmail("");
                document
                  .querySelector("#confirmationText")
                  ?.classList.remove("hidden");
                setDisabled(false);
                break;
              }

              default: {
                break;
              }
            }
          }
        });
    } catch (error) {
      console.log(error);
      // Clear input field
      setEmail("");
      // Display error message and contactInform to try again
      document.querySelector("#serverErrorText")?.classList.remove("hidden");
      setDisabled(false);
    }
  };

  const onChangeHandler = (e) => {
    if (e.target.name == "emailAddress") {
      setEmail(e.target.value);
    }
  };

  return (
    <footer className="bg-dark mt-auto">
      <div className="text-light flex flex-col flex-wrap items-center justify-evenly gap-8 px-6 py-12 md:flex-row md:items-start">
        <p className="shrink-0 text-center text-3xl leading-tight font-bold md:text-4xl">
          World Eye <br /> Foundation
        </p>
        <div className="flex flex-col justify-evenly">
          <p className="mb-2 text-xl font-semibold">Contact Us</p>
          <ul className="font-extralight">
            <li className="py-2" style={{ width: "12rem" }}>
              {contactInfo?.fullAddress}
            </li>
            <li className="py-2">{contactInfo?.phoneNumber}</li>
            <li className="py-2">{contactInfo?.email}</li>
          </ul>
        </div>
        <div className="flex flex-col justify-evenly">
          <p className="mb-2 text-xl font-semibold">Important Links</p>
          <ul className="font-extralight">
            <Link
              href="/about-us/history"
              passHref
              className="text-inherit no-underline"
            >
              <li
                className={`${footerLink} py-2 ${
                  active == "about" ? "text-primary" : ""
                }`}
                id="about-us"
              >
                About Us
              </li>
            </Link>
            <Link href="/volunteering" className="text-inherit no-underline">
              <li
                className={`${footerLink} py-2 ${
                  active == "volunteering" ? "text-primary" : ""
                }`}
                id="get-involved"
              >
                Get Involved
              </li>
            </Link>
            <Link href="/donate" passHref className="text-inherit no-underline">
              <li
                className={`${footerLink} py-2 ${
                  active == "donate" ? "text-primary" : ""
                }`}
                id="donate"
              >
                Donate
              </li>
            </Link>
            <Link
              href="/about-us/contact-us"
              passHref
              className="text-inherit no-underline"
            >
              <li
                className={`${footerLink} py-2 ${
                  active == "contact" ? "text-primary" : ""
                }`}
                id="contact-us"
              >
                Contact Us
              </li>
            </Link>
          </ul>
        </div>
        <div className="flex flex-col justify-evenly">
          <div className="pb-2 text-xl font-semibold">Newsletter</div>
          <div className="pb-4 font-extralight">
            Sign up for updates of our upcoming projects
            <div
              className="text-primary hidden pt-2 text-center font-normal"
              id="confirmationText"
            >
              Sign up complete!
              <br /> Check your email to confirm sign up.
            </div>
            <div
              className="text-warning hidden pt-2 text-center font-normal"
              id="serverErrorText"
            >
              There was an error with the sign up! <br />
              Please refresh the page and try again.
            </div>
            <div
              className="text-warning hidden pt-2 text-center font-normal"
              id="emailErrorText"
            >
              You&apos;re already a member! <br />
              Enter a different email or unsubscribe and resubscribe.
            </div>
          </div>
          <form>
            <div className="flex">
              <Input
                type="email"
                className="min-w-0 flex-1 rounded-r-none"
                name="emailAddress"
                id="emailInput"
                placeholder="Email address"
                value={email}
                required
                onChange={onChangeHandler}
              />
              <Button
                className="rounded-l-none px-4"
                type="submit"
                aria-label="Subscribe"
                onClick={onClickHandler}
                disabled={disabled}
              >
                <i className="bi bi-envelope" />
              </Button>
            </div>
          </form>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
