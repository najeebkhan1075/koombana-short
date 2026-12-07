import React from "react";
import { Composition } from "remotion";
import { KoombanaShort, KOOMBANA_FRAMES } from "./videos/koombana/Bridge";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="KoombanaShort" component={KoombanaShort} durationInFrames={KOOMBANA_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
