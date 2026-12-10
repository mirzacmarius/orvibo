import { OpenPanel, type TrackProperties } from "@openpanel/nextjs";
import { logger } from "@v1/logger";
import { waitUntil } from "@vercel/functions";

interface Props {
  userId?: string;
  fullName?: string | null;
}

export const setupAnalytics = async (options?: Props) => {
  const { userId, fullName } = options ?? {};

  const client = new OpenPanel({
    clientId: process.env.NEXT_PUBLIC_OPENPANEL_CLIENT_ID!,
    clientSecret: process.env.OPENPANEL_SECRET_KEY!,
  });

  if (userId && fullName) {
    const [firstName, lastName] = fullName.split(" ");

    const identifyPromise = client.identify({
      profileId: userId,
      firstName,
      lastName,
    });

    waitUntil(identifyPromise);
  }

  return {
    track: (trackOptions: { event: string } & TrackProperties) => {
      if (process.env.NODE_ENV !== "production") {
        logger.info({ track: trackOptions }, "Track");

        return;
      }

      const { event, ...rest } = trackOptions;

      waitUntil(client.track(event, rest));
    },
  };
};
