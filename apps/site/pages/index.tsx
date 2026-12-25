import type { GetStaticProps } from "next";

import Footer from "../components/Footer";
import Header from "../components/Header";
import MainJumbotron from "../components/Index/MainJumbotron";
import NavBar from "../components/NavBar";
import { getContactInfo } from "../lib/sanity";
import type { ContactInfo } from "../types";

interface Props {
  contactInfo: ContactInfo;
}

export default function Home({ contactInfo }: Props) {
  return (
    <div>
      <Header title="World Eye Foundation" description="World Eye Foundation" />
      <div className="flex h-screen flex-col">
        <NavBar active="/" contactInfo={contactInfo} />

        <MainJumbotron contactInfo={contactInfo} />

        <Footer active="home" contactInfo={contactInfo} />
      </div>
    </div>
  );
}

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: { contactInfo: await getContactInfo() },
  revalidate: 300,
});
