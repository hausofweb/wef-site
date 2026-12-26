import Image from "next/legacy/image";

import { Card, CardContent } from "@/components/ui/card";

import type { Profile } from "../types";

interface Props {
  Profile: Profile;
}

const BioCard: React.FunctionComponent<Props> = ({ Profile }) => {
  if (!Profile) {
    return (
      <div className="text-3xl font-light">
        The card was not rendered properly. Missing profile
      </div>
    );
  }

  return (
    <div className="flex w-full max-w-sm flex-col items-center px-3 py-4">
      <Card className="min-w-0 items-center gap-0 pt-6 pb-0 break-words shadow-sm">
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
        <CardContent className="flex-auto p-6">
          <h4 className="text-secondary text-xl font-bold">{Profile.name}</h4>
          <p className="text-ink/60 mb-3 text-sm">{Profile.position}</p>
          <div className="text-center">
            <div>{Profile.smallProfileBlurb}</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BioCard;
