import axios from "axios";
import type { GetStaticProps, NextPage } from "next";
import Head from "next/head";
import router from "next/router";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import Footer from "../../components/Footer";
import NavBar from "../../components/NavBar";
import { getContactInfo } from "../../lib/sanity";
import type { ContactInfo } from "../../types";

interface Props {
  contactInfo: ContactInfo;
}

const ContactUs: NextPage<Props> = ({ contactInfo }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [disabled, setDisabled] = useState(false);

  const onChangeHandler = (e) => {
    switch (e.target.id) {
      case "name": {
        setName(e.target.value);
        break;
      }

      case "email": {
        setEmail(e.target.value);
        break;
      }

      case "message": {
        setMessage(e.target.value);
        break;
      }

      default: {
        break;
      }
    }
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setDisabled(true);

    await axios
      .post("/api/contact", {
        email,
        message,
        name,
      })
      .then((res) => {
        console.log(res);

        if (res.status === 200) {
          router.push("/form-submitted");
        } else {
          document.querySelector("#errorMsg")?.classList.remove("sr-only");
          setDisabled(false);
        }
      });
  };

  return (
    <div className="flex h-screen flex-col">
      <Head>
        <title>Partners - World Eye Foundation</title>
        <meta name="description" content="Partners - World Eye Foundation" />
        <link rel="icon" href="/wef_icon.png" />
      </Head>
      <NavBar active="/about-us/contact-us" contactInfo={contactInfo} />
      <h1 className="text-secondary pt-10 pb-6 text-center text-4xl font-bold tracking-tight md:text-5xl">
        Contact Us
      </h1>
      <form
        className="mx-auto w-full max-w-lg flex-none px-4 pb-12"
        id="contactForm"
        onSubmit={onSubmitHandler}
      >
        <div className="mb-4">
          <label htmlFor="name" className="mb-2 block font-medium">
            Name
          </label>
          <Input
            type="text"
            id="name"
            name="Name"
            value={name}
            required
            onChange={onChangeHandler}
          />
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="mb-2 block font-medium">
            Email
          </label>
          <Input
            type="email"
            id="email"
            aria-describedby="emailHelp"
            name="Email"
            value={email}
            required
            onChange={onChangeHandler}
          />
          <div id="emailHelp" className="text-ink/70 mt-1 text-sm">
            We&apos;ll never share your email with anyone else.
          </div>
        </div>
        <div className="mb-4">
          <label htmlFor="message" className="mb-2 block font-medium">
            Message
          </label>
          <Textarea
            rows={3}
            id="message"
            name="Message"
            value={message}
            required
            onChange={onChangeHandler}
          />
        </div>
        <Button type="submit" disabled={disabled}>
          Submit
        </Button>
        <h3
          className="sr-only py-2 text-center text-lg font-semibold text-red-700 italic"
          id="errorMsg"
        >
          Apologies, there was an error with the submission.
          <br />
          Please try again later.
        </h3>
      </form>

      <Footer active="/about-us/contact-us" contactInfo={contactInfo} />
    </div>
  );
};

export default ContactUs;

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: { contactInfo: await getContactInfo() },
  revalidate: 300,
});
