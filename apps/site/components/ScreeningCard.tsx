import Image from "next/legacy/image";

import type { Screening } from "../types";

interface Props {
  screening: Screening;
}

const ScreeningCard = ({ screening }: Props) => (
  <div className="p-4">
    <h2>{screening.location}</h2>
    <div className="-mx-3 flex flex-wrap">
      {screening.photosFromScreening.map((image) => (
        <div
          key={image.id}
          className="max-w-full flex-none px-3"
          style={{ width: "20em" }}
        >
          <Image
            src={image.url}
            width={image.width}
            height={image.height}
            alt={image.id}
            loading="lazy"
          />
        </div>
      ))}
    </div>
  </div>
);

export default ScreeningCard;
