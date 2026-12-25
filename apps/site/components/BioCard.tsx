import Image from "next/legacy/image";

import type { Profile } from "../types";

interface Props {
  Profile: Profile;
}

const BioCard: React.FunctionComponent<Props> = ({ Profile }) => {
  if (!Profile) {
    return (
      <div className="display-3 font-light">
        The card was not rendered properly. Missing profile
      </div>
    );
  }

  return (
    <div
      className="page-container flex flex-col items-center py-4"
      style={{ width: "24rem" }}
    >
      <div className="border-rule-translucent text-body relative flex min-w-0 flex-col items-center rounded-md border bg-white bg-clip-border pt-4 break-words">
        <div>
          <Image
            src={Profile.profilePicture.url}
            alt={`Image of ${Profile.name}`}
            height={200}
            width={200}
            loading="lazy"
            className="w-full rounded-full"
          />
        </div>
        <div className="flex-auto p-4">
          <h4 className="mb-2">{Profile.name}</h4>
          <p className="text-muted -mt-1 mb-2">{Profile.position}</p>
          <div className="text-center">
            <div>{Profile.smallProfileBlurb}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BioCard;
