import Image from "next/legacy/image";
import Link from "next/link";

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
    <div className="shadow-bs relative mx-auto my-4 w-10/12 flex-none rounded-md px-3 pb-4 lg:w-full">
      <div className="hidden lg:block">
        <Image
          src="/h1_hero.png"
          alt="Boy smiling with notebook"
          width={1922}
          height={844}
        />
      </div>
      <div className="flex flex-col items-center lg:absolute lg:top-1/2 lg:left-[35%] lg:block lg:-translate-x-1/2 lg:-translate-y-1/2">
        <h1 className="display-2 text-secondary text-center font-semibold lg:text-left">
          Our Helping To
          <br />
          The World
        </h1>
        <p className="w-3/4 flex-none text-center font-light">
          {contactInfo.taglineText}
        </p>
        <div className="flex w-3/4 flex-col items-center justify-center md:flex-row">
          <button className="btn-primary px-6 py-2">
            <Link href="/donate" className="text-white no-underline">
              Donate
            </Link>
          </button>
          <a
            className="text-secondary px-4 py-4 font-light md:py-0"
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
