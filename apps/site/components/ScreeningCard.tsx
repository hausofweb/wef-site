import Image from "next/legacy/image";

import type { Screening } from "../types";

interface Props {
  screening: Screening;
}

const ScreeningCard = ({ screening }: Props) => (
  <div className="py-6">
    <h2 className="text-secondary mb-4 text-2xl font-bold">
      {screening.location}
    </h2>
    <div className="gap-4 sm:columns-2 lg:columns-3">
      {screening.photosFromScreening.map((image) => (
        <div
          key={image.id}
          className="mb-4 break-inside-avoid overflow-hidden rounded-lg"
        >
          <Image
            src={image.url}
            width={image.width}
            height={image.height}
            alt={image.id}
            layout="responsive"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  </div>
);

export default ScreeningCard;
