import axios from "axios";
import type { GetStaticProps, NextPage } from "next";
import Head from "next/head";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import { getContactInfo } from "../lib/sanity";
import type { ContactInfo } from "../types";

interface Props {
  contactInfo: ContactInfo;
}

const DonateComplete: NextPage<Props> = ({ contactInfo }) => {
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
    <div className="flex h-screen flex-col">
      <Head>
        <title>Thank you! - World Eye Foundation</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <meta
          name="description"
          content="Thank you for your support! - World Eye Foundation"
        />
      </Head>
      <NavBar contactInfo={contactInfo} active="" />
      <div className="mx-auto flex w-full max-w-xl flex-col justify-center px-4 py-12">
        <h1 className="text-secondary text-center text-4xl font-bold tracking-tight md:text-5xl">
          Thank you for your donation!
        </h1>
        <p className="pt-4 pb-6 text-center text-lg">
          We are extremely thankful for your support. Sign up below to receive
          updates regarding our progress. Thank you again!
        </p>
        <form>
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
      <Footer contactInfo={contactInfo} active="" />
    </div>
  );
};

export default DonateComplete;

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: { contactInfo: await getContactInfo() },
  revalidate: 300,
});
