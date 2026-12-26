import type { GetStaticProps, NextPage } from "next";
import Head from "next/head";
import Link from "next/link";

import { Button } from "@/components/ui/button";

import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import { getContactInfo } from "../lib/sanity";
import type { ContactInfo } from "../types";

interface Props {
  contactInfo: ContactInfo;
}

const FormSubmitted: NextPage<Props> = ({ contactInfo }) => (
  <div className="flex h-screen flex-col">
    <Head>
      <title>Form Submitted - World Eye Foundation</title>
      <meta
        name="description"
        content="Form Submitted - World Eye Foundation"
      />
      <link rel="icon" href="/wef_icon.png" />
    </Head>
    <NavBar contactInfo={contactInfo} active="/form-submitted" />
    <div className="mx-auto w-full max-w-3xl px-4 py-16 text-center">
      <h1 className="text-secondary mb-4 text-4xl font-bold tracking-tight md:text-5xl">
        We will be in touch!
      </h1>
      <h3 className="text-ink/75 mb-10 text-xl">
        We have received your submission, and will get back to you in due time.
      </h3>
      <Button asChild className="px-8">
        <Link href="/">Home</Link>
      </Button>
    </div>
    <Footer contactInfo={contactInfo} active="/form-submitted" />
  </div>
);

export default FormSubmitted;

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: { contactInfo: await getContactInfo() },
  revalidate: 300,
});
