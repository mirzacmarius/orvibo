import {
  OpenPanelComponent,
  type TrackProperties,
  useOpenPanel,
} from "@openpanel/nextjs";
import { logger } from "@v1/logger";

const isProd = process.env.NODE_ENV === "production";

const Provider = () => (
  <OpenPanelComponent
    clientId={process.env.NEXT_PUBLIC_OPENPANEL_CLIENT_ID!}
    trackAttributes
    trackScreenViews={isProd}
    trackOutgoingLinks={isProd}
  />
);

/** Call in a component; the function it returns can run in event handlers. */
const useTrack = () => {
  const { track: openTrack } = useOpenPanel();

  return (options: { event: string } & TrackProperties) => {
    if (!isProd) {
      logger.info({ track: options }, "Track");

      return;
    }

    const { event, ...rest } = options;

    openTrack(event, rest);
  };
};

export { Provider, useTrack };
