import type { GetStaticProps, NextPage } from "next";
import Head from "next/head";

import BioCard from "../../components/BioCard";
import Footer from "../../components/Footer";
import NavBar from "../../components/NavBar";
import { getContactInfo, getProfiles } from "../../lib/sanity";
import type { Profile, ContactInfo } from "../../types";

interface Props {
  profiles: Profile[];
  contactInfo: ContactInfo;
}

const ourTeam: NextPage<Props> = ({ profiles, contactInfo }) => {
  const pgData = "";

  if (!profiles) {
    return (
      <div className="flex h-screen flex-col">
        <Head>
          <title>Our Team - World Eye Foundation</title>
          <meta name="description" content="Our Team - World Eye Foundation" />
          <link rel="icon" href="/wef_icon.png" />
        </Head>
        <NavBar active="/about-us/our-team" contactInfo={contactInfo} />
        <h1 className="text-secondary pt-10 pb-6 text-center text-4xl font-bold tracking-tight md:text-5xl">
          Our Team
        </h1>
        <div className="px-4 pt-6 text-center text-2xl font-light md:text-3xl">
          Unfortunately, this page is currently getting updated. Please check
          back soon.
        </div>

        <Footer contactInfo={contactInfo} active="/about-us/our-team" />
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col">
      <Head>
        <title>Our Team - World Eye Foundation</title>
        <meta name="description" content="Our Team - World Eye Foundation" />
        <link rel="icon" href="/wef_icon.png" />
      </Head>

      <NavBar active="/about-us/our-team" contactInfo={contactInfo} />

      <div className="flex flex-col items-center pb-12">
        <h1 className="text-secondary pt-10 pb-6 text-center text-4xl font-bold tracking-tight md:text-5xl">
          Our Team
        </h1>

        <div className="flex w-full max-w-5xl flex-wrap justify-evenly px-4">
          {profiles.map((e, i) => (
            <BioCard Profile={e} key={i} />
          ))}
        </div>
      </div>

      <Footer contactInfo={contactInfo} active="/about-us/our-team" />
    </div>
  );
};

export default ourTeam;

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: {
    contactInfo: await getContactInfo(),
    profiles: await getProfiles("ourTeam"),
  },
  revalidate: 300,
});
