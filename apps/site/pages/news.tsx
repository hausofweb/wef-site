import type { GetStaticProps, NextPage } from "next";
import Head from "next/head";

import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import { getContactInfo } from "../lib/sanity";
import type { ContactInfo } from "../types";

interface Props {
  contactInfo: ContactInfo;
}

const News: NextPage<Props> = ({ contactInfo }) => (
  <div className="flex h-screen flex-col">
    <Head>
      <title>News - World Eye Foundation</title>
      <meta name="description" content="News - World Eye Foundation" />
      <link rel="icon" href="/wef_icon.png" />
    </Head>

    <NavBar contactInfo={contactInfo} active="/news" />

    <h1 className="text-secondary pt-10 pb-6 text-center text-4xl font-bold tracking-tight md:text-5xl">
      News
    </h1>

    <div className="px-4 pb-12 text-center text-2xl font-light md:text-3xl">
      Please check back later for a news update.
    </div>

    <Footer contactInfo={contactInfo} active="news" />
  </div>
);

export default News;

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: { contactInfo: await getContactInfo() },
  revalidate: 300,
});
