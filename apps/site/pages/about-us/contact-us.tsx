import axios from "axios";
import type { GetStaticProps, NextPage } from "next";
import Head from "next/head";
import router from "next/router";
import { useState } from "react";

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
      <h1 className="pt-4 text-center">Contact Us</h1>
      <form
        className="page-container w-10/12 flex-none pb-4 md:w-8/12 lg:w-6/12 xl:w-4/12"
        id="contactForm"
        onSubmit={onSubmitHandler}
      >
        <div className="mb-4">
          <label htmlFor="name" className="mb-2">
            Name
          </label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="Name"
            value={name}
            required
            onChange={onChangeHandler}
          />
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="mb-2">
            Email
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            aria-describedby="emailHelp"
            name="Email"
            value={email}
            required
            onChange={onChangeHandler}
          />
          <div id="emailHelp" className="text-muted mt-1 text-[0.875em]">
            We&apos;ll never share your email with anyone else.
          </div>
        </div>
        <div className="mb-4">
          <label htmlFor="message" className="mb-2">
            Message
          </label>
          <textarea
            className="form-control"
            rows={3}
            id="message"
            name="Message"
            value={message}
            required
            onChange={onChangeHandler}
          />
        </div>
        <button
          type="submit"
          className="btn-primary text-white"
          disabled={disabled}
        >
          Submit
        </button>
        <h3
          className="text-warning sr-only py-2 text-center italic"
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
