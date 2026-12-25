import type { GetStaticProps, NextPage } from "next";
import { PortableText } from "next-sanity";
import Head from "next/head";
import React from "react";

import Footer from "../../components/Footer";
import NavBar from "../../components/NavBar";
import { portableTextComponents } from "../../components/portable-text";
import { getArticle, getContactInfo } from "../../lib/sanity";
import type { Article, ContactInfo } from "../../types";

interface Props {
  contactInfo: ContactInfo;
  article: Article;
}

const visionAndMission: NextPage<Props> = ({ article, contactInfo }) => (
  <div className="flex h-screen flex-col">
    <Head>
      <title>Vision & Mission - World Eye Foundation</title>
      <meta
        name="description"
        content="Vision and Mission - World Eye Foundation"
      />
      <link rel="icon" href="/wef_icon.png" />
    </Head>
    <NavBar active="/about-us/vision-and-mission" contactInfo={contactInfo} />
    <div className="mx-auto w-full max-w-4xl px-4 pb-12">
      <h1 className="text-secondary pt-10 pb-6 text-center text-4xl font-bold tracking-tight md:text-5xl">
        {article.title}
      </h1>
      <PortableText
        components={portableTextComponents}
        value={article.content}
      />
    </div>

    <Footer contactInfo={contactInfo} active="/about-us/vision-and-mission" />
  </div>
);

export default visionAndMission;

export const getStaticProps: GetStaticProps<Props> = async () => {
  const article = await getArticle("visionAndMission");

  if (!article) {
    return { notFound: true, revalidate: 300 };
  }

  return {
    props: { article, contactInfo: await getContactInfo() },
    revalidate: 300,
  };
};
