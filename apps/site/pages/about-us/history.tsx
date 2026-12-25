import type { GetStaticProps, NextPage } from "next";
import { PortableText } from "next-sanity";
import Head from "next/head";

import Footer from "../../components/Footer";
import NavBar from "../../components/NavBar";
import { portableTextComponents } from "../../components/portable-text";
import { getArticle, getContactInfo } from "../../lib/sanity";
import type { Article, ContactInfo } from "../../types";

interface Props {
  contactInfo: ContactInfo;
  article: Article;
}

const history: NextPage<Props> = ({ article, contactInfo }) => (
  <div className="flex h-screen flex-col">
    <Head>
      <meta name="description" content="History - World Eye Foundation" />
      <link rel="icon" href="/wef_icon.png" />
      <title>History - World Eye Foundation</title>
    </Head>
    <NavBar active="/about-us/history" contactInfo={contactInfo} />
    <div className="mx-auto w-full max-w-4xl px-4 pb-12">
      <h1 className="text-secondary pt-10 pb-2 text-center text-4xl font-bold tracking-tight md:text-5xl">
        {article.title}
      </h1>
      <p className="text-ink/60 mb-8 text-center text-sm">
        Last updated: {new Date(article.updatedAt).toLocaleDateString()}
      </p>
      <PortableText
        components={portableTextComponents}
        value={article.content}
      />
    </div>

    <Footer active="/about-us/history" contactInfo={contactInfo} />
  </div>
);

export default history;

export const getStaticProps: GetStaticProps<Props> = async () => {
  const article = await getArticle("history");

  if (!article) {
    return { notFound: true, revalidate: 300 };
  }

  return {
    props: { article, contactInfo: await getContactInfo() },
    revalidate: 300,
  };
};
