import type { GetStaticProps, NextPage } from "next";
import Head from "next/head";
import { ReactElement } from "react";

import BioCard from "../../components/BioCard";
import Footer from "../../components/Footer";
import NavBar from "../../components/NavBar";
import { getContactInfo, getProfiles } from "../../lib/sanity";
import type { Profile, ContactInfo } from "../../types";

interface Props {
  contactInfo: ContactInfo;
  profiles: Profile[];
}

const partners: NextPage<Props> = ({ profiles, contactInfo }) => {
  if (profiles.length > 0) {
    return (
      <div className="flex h-screen flex-col">
        <Head>
          <title>Partners - World Eye Foundation</title>
          <meta name="description" content="Partners - World Eye Foundation" />
          <link rel="icon" href="/wef_icon.png" />
        </Head>

        <NavBar active="/about-us/partners" contactInfo={contactInfo} />
        <h1 className="text-secondary pt-10 pb-6 text-center text-4xl font-bold tracking-tight md:text-5xl">
          Partners
        </h1>
        <div className="mx-auto flex w-full max-w-5xl flex-wrap justify-evenly px-4 pb-12">
          {profiles.map((e, i) => (
            <BioCard Profile={e} key={i} />
          ))}
        </div>

        <Footer contactInfo={contactInfo} active="/about-us/partners" />
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col">
      <Head>
        <title>Partners - World Eye Foundation</title>
        <meta name="description" content="Partners - World Eye Foundation" />
        <link rel="icon" href="/wef_icon.png" />
      </Head>

      <NavBar active="/about-us/partners" contactInfo={contactInfo} />
      <h1 className="text-secondary pt-10 pb-6 text-center text-4xl font-bold tracking-tight md:text-5xl">
        Partners
      </h1>
      <div className="px-4 pt-6 pb-12 text-center text-2xl font-light md:text-3xl">
        Unfortunately, this page is currently getting updated. Please check back
        soon.
      </div>

      <Footer contactInfo={contactInfo} active="/about-us/partners" />
    </div>
  );
};

export default partners;

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: {
    contactInfo: await getContactInfo(),
    profiles: await getProfiles("partners"),
  },
  revalidate: 300,
});
