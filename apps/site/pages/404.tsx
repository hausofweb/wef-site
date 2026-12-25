import type { GetStaticProps, NextPage } from "next";
import Head from "next/head";

import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import { getContactInfo } from "../lib/sanity";
import type { ContactInfo } from "../types";

interface Props {
  contactInfo: ContactInfo;
}

const Custom404: NextPage<Props> = ({ contactInfo }) => (
  <div className="flex h-screen flex-col">
    <Head>
      <title>Page Not Found</title>
      <meta
        name="description"
        content="Page Not Found - World Eye Foundation"
      />
      <link rel="icon" href="/wef_icon.png" />
    </Head>

    <NavBar contactInfo={contactInfo} active="" />

    <div className="px-4 py-16 text-center">
      <h1 className="text-secondary mb-4 text-4xl font-bold tracking-tight md:text-5xl">
        Sorry, this page was not found!
      </h1>
      <h3 className="text-ink/75 text-xl">Navigate above to another page.</h3>
    </div>

    <Footer contactInfo={contactInfo} active="" />
  </div>
);

export default Custom404;

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: { contactInfo: await getContactInfo() },
  revalidate: 300,
});
