import Image from "next/legacy/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";

interface Props {
  contactInfo;
}

const MainJumbotron: React.FC<Props> = ({ contactInfo }) => {
  if (!contactInfo) {
    contactInfo = {
      mainText:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Rem vitae laborum eum officiis repudiandae! Earum voluptate natus qui, ut molestias, distinctio consequatur accusamus vitae incidunt repellat nisi molestiae? Quos, id.",
      phone: "+44 000 000 0000",
    };
  }

  return (
    <div className="relative mx-auto my-6 w-11/12 flex-none rounded-xl px-4 py-10 shadow-lg lg:my-4 lg:w-full lg:py-0">
      <div className="hidden lg:block">
        <Image
          src="/h1_hero.png"
          alt="Boy smiling with notebook"
          width={1922}
          height={844}
        />
      </div>
      <div className="flex flex-col items-center lg:absolute lg:top-1/2 lg:left-[35%] lg:block lg:-translate-x-1/2 lg:-translate-y-1/2">
        <h1 className="text-secondary mb-4 text-center text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-left lg:text-6xl xl:text-7xl">
          Our Helping To
          <br />
          The World
        </h1>
        <p className="mb-6 w-3/4 flex-none text-center text-lg font-light">
          {contactInfo.taglineText}
        </p>
        <div className="flex w-3/4 flex-col items-center justify-center gap-2 md:flex-row md:gap-6">
          <Button asChild className="px-8">
            <Link href="/donate">Donate</Link>
          </Button>
          <a
            className="text-secondary py-2 font-light underline-offset-4 hover:underline"
            href={`tel:${contactInfo.phoneNumber}`}
          >
            <i className="bi bi-telephone text-secondary pe-1" />
            {contactInfo.phoneNumber}
          </a>
        </div>
      </div>
    </div>
  );
};

export default MainJumbotron;
