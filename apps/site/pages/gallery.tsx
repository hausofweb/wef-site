import type { GetStaticProps, NextPage } from "next";
import Head from "next/head";
import Image from "next/legacy/image";

import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import { getContactInfo, getGallery } from "../lib/sanity";
import type { ContactInfo, Image as GalleryImage } from "../types";

interface Props {
  contactInfo: ContactInfo;
  gallery: GalleryImage[];
}

const Gallery: NextPage<Props> = ({ contactInfo, gallery }) => (
  <div className="flex h-screen flex-col">
    <Head>
      <title>Gallery- World Eye Foundation</title>
      <meta name="description" content="Gallery - World Eye Foundation" />
      <link rel="icon" href="/wef_icon.png" />
    </Head>

    <NavBar contactInfo={contactInfo} active="/gallery" />

    <h1 className="text-secondary pt-10 pb-6 text-center text-4xl font-bold tracking-tight md:text-5xl">
      Gallery
    </h1>

    <div className="mx-auto w-full max-w-6xl px-4 pb-12">
      <div className="gap-4 sm:columns-2 lg:columns-3">
        {gallery.map((image) => (
          <div
            key={image.id}
            className="mb-4 break-inside-avoid overflow-hidden rounded-lg"
          >
            <Image
              width={image.width}
              height={image.height}
              src={image.url}
              alt={image.id}
              layout="responsive"
            />
          </div>
        ))}
      </div>
    </div>

    <Footer contactInfo={contactInfo} active="gallery" />
  </div>
);

export default Gallery;

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: { contactInfo: await getContactInfo(), gallery: await getGallery() },
  revalidate: 300,
});
