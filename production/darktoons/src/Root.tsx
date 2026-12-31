import React from "react";
import { Composition } from "remotion";
import { Demo, DEMO_MOODS } from "./demo/Demo";
import { DemoCast } from "./demo/DemoCast";
import { DemoMove, MOVE_FRAMES } from "./demo/DemoMove";
import { GulfFilm, PART1_FRAMES } from "./gulf/Film";
import { GulfCut } from "./gulf/Cutout";
import { GulfDark } from "./gulf/Dark";
import { DARK_FRAMES, GulfDarkFilm, GulfPart2, GulfPart3, GulfPart4, PART2_FRAMES, PART3_FRAMES, PART4_FRAMES } from "./gulf/DarkFilm";
import { GulfMapFilm, MAP_FRAMES } from "./gulf/MapFilm";
import { GulfLook } from "./gulf/Look";
import { SUB } from "./inkbeat/core/frame";
import { SLACK_FRAMES, SlackFilm } from "./startup/SlackFilm";
import { CRAIGSLIST_FRAMES, CRAIGSLIST_PART, CraigslistFilm } from "./startup/craigslist/CraigslistFilm";
import { CraigslistThumb } from "./startup/craigslist/CraigslistThumb";
import { PS_FRAMES, PS_PART, PlayStationFilm } from "./startup/playstation/PlayStationFilm";
import { PlayStationThumb } from "./startup/playstation/PlayStationThumb";
import { NF_FRAMES, NF_PART, NetflixFilm } from "./startup/netflix/NetflixFilm";
import { NetflixThumb } from "./startup/netflix/NetflixThumb";
import { SX_FRAMES, SX_PART, SpanxFilm } from "./startup/spanx/SpanxFilm";
import { SpanxThumb } from "./startup/spanx/SpanxThumb";
import { WEB_FRAMES, WEB_PART, WebFilm } from "./startup/web/WebFilm";
import { WebThumb } from "./startup/web/WebThumb";
import { WA_FRAMES, WA_PART, WhatsAppFilm } from "./startup/whatsapp/WhatsAppFilm";
import { WhatsAppThumb } from "./startup/whatsapp/WhatsAppThumb";
import { DB_FRAMES, DB_PART, DropboxFilm } from "./startup/dropbox/DropboxFilm";
import { DropboxThumb } from "./startup/dropbox/DropboxThumb";
import { KD_FRAMES, KD_PART, KodakFilm } from "./startup/kodak/KodakFilm";
import { KodakThumb } from "./startup/kodak/KodakThumb";
import { MC_FRAMES, MC_PART, McDonaldsFilm } from "./startup/mcdonalds/McDonaldsFilm";
import { McDonaldsThumb } from "./startup/mcdonalds/McDonaldsThumb";
import { AB_FRAMES, AB_PART, AirbnbFilm } from "./startup/airbnb/AirbnbFilm";
import { AirbnbThumb } from "./startup/airbnb/AirbnbThumb";
import { IG_FRAMES, IG_PART, InstagramFilm } from "./startup/instagram/InstagramFilm";
import { InstagramThumb } from "./startup/instagram/InstagramThumb";
import { FX_FRAMES, FX_PART, FedexFilm } from "./startup/fedex/FedexFilm";
import { FedexThumb } from "./startup/fedex/FedexThumb";
import { YH_FRAMES, YH_PART, YahooFilm } from "./startup/yahoo/YahooFilm";
import { YahooThumb } from "./startup/yahoo/YahooThumb";

// DemoHero: a low hero framing with foreground props. Demo: one still. Demo-<mood>: the same frame in each act light. DemoWide: the whole set.
// DemoCast: the three example characters in a row (a landscape family sheet).
// DemoMove: a 3 s beat-rig move (sharp). DemoMoveSub: the same at SUB × fps for motion blur (average with ffmpeg tmix).
export const Root: React.FC = () => (
  <>
    <Composition id="Demo" component={Demo} durationInFrames={30} fps={30} width={1080} height={1920} defaultProps={{ mood: "day", wide: false }} />
    <Composition id="DemoHero" component={Demo} durationInFrames={30} fps={30} width={1080} height={1920} defaultProps={{ mood: "dusk", wide: false, hero: true }} />
    <Composition id="DemoWide" component={Demo} durationInFrames={30} fps={30} width={1080} height={1920} defaultProps={{ mood: "day", wide: true }} />
    {DEMO_MOODS.map((m) => (
      <Composition key={m} id={`Demo-${m}`} component={Demo} durationInFrames={30} fps={30} width={1080} height={1920} defaultProps={{ mood: m, wide: false }} />
    ))}
    <Composition id="DemoCast" component={DemoCast} durationInFrames={30} fps={30} width={1920} height={1080} defaultProps={{ mood: "day" }} />
    <Composition id="GulfFilm" component={GulfFilm} durationInFrames={PART1_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ audio: true }} />
    <Composition id="CutMap" component={GulfCut} durationInFrames={30} fps={30} width={1920} height={1080} defaultProps={{ shot: "map" as const }} />
    <Composition id="CutOffice" component={GulfCut} durationInFrames={30} fps={30} width={1920} height={1080} defaultProps={{ shot: "office" as const }} />
    <Composition id="DarkOffice" component={GulfDark} durationInFrames={30} fps={30} width={1920} height={1080} defaultProps={{ shot: "office" as const }} />
    <Composition id="DarkMap" component={GulfDark} durationInFrames={30} fps={30} width={1920} height={1080} defaultProps={{ shot: "map" as const }} />
    <Composition id="DarkFilm" component={GulfDarkFilm} durationInFrames={DARK_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ audio: true }} />
    <Composition id="MapFilm" component={GulfMapFilm} durationInFrames={MAP_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ audio: true }} />
    <Composition id="Part2" component={GulfPart2} durationInFrames={PART2_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ audio: true }} />
    <Composition id="Part3" component={GulfPart3} durationInFrames={PART3_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ audio: true }} />
    <Composition id="Part4" component={GulfPart4} durationInFrames={PART4_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ audio: true }} />
    <Composition id="GulfMap" component={GulfLook} durationInFrames={30} fps={30} width={1920} height={1080} defaultProps={{ shot: "map" as const }} />
    <Composition id="GulfProps" component={GulfLook} durationInFrames={30} fps={30} width={1920} height={1080} defaultProps={{ shot: "props" as const }} />
    <Composition id="GulfClose" component={GulfLook} durationInFrames={30} fps={30} width={1920} height={1080} defaultProps={{ shot: "close" as const }} />
    <Composition id="DemoMove"component={DemoMove} durationInFrames={MOVE_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ sub: false }} />
    <Composition id="DemoMoveSub" component={DemoMove} durationInFrames={MOVE_FRAMES * SUB} fps={30 * SUB} width={1080} height={1920} defaultProps={{ sub: true }} />
    {/* Startup stories (vertical 9:16): full film with voice + 4 render parts for parallel CI (see production/README.md) */}
    <Composition id="SlackFilm" component={SlackFilm} durationInFrames={SLACK_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ from: 0, audio: true }} />
    {Array.from({ length: 24 }, (_, i) => {
      const from = i * 76;
      const count = Math.min(76, SLACK_FRAMES - from);
      return <Composition key={i} id={`SlackPart${i + 1}`} component={SlackFilm} durationInFrames={count} fps={30} width={1080} height={1920} defaultProps={{ from, audio: false }} />;
    })}
    <Composition id="CraigslistFilm" component={CraigslistFilm} durationInFrames={CRAIGSLIST_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ from: 0, audio: true }} />
    <Composition id="CraigslistThumb" component={CraigslistThumb} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="PlayStationFilm" component={PlayStationFilm} durationInFrames={PS_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ from: 0, audio: true }} />
    <Composition id="PlayStationThumb" component={PlayStationThumb} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="NetflixFilm" component={NetflixFilm} durationInFrames={NF_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ from: 0, audio: true }} />
    <Composition id="NetflixThumb" component={NetflixThumb} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="SpanxFilm" component={SpanxFilm} durationInFrames={SX_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ from: 0, audio: true }} />
    <Composition id="SpanxThumb" component={SpanxThumb} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="WebFilm" component={WebFilm} durationInFrames={WEB_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ from: 0, audio: true }} />
    <Composition id="WebThumb" component={WebThumb} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="WhatsAppFilm" component={WhatsAppFilm} durationInFrames={WA_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ from: 0, audio: true }} />
    <Composition id="WhatsAppThumb" component={WhatsAppThumb} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="DropboxFilm" component={DropboxFilm} durationInFrames={DB_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ from: 0, audio: true }} />
    <Composition id="DropboxThumb" component={DropboxThumb} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="KodakFilm" component={KodakFilm} durationInFrames={KD_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ from: 0, audio: true }} />
    <Composition id="KodakThumb" component={KodakThumb} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="McDonaldsFilm" component={McDonaldsFilm} durationInFrames={MC_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ from: 0, audio: true }} />
    <Composition id="McDonaldsThumb" component={McDonaldsThumb} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="AirbnbFilm" component={AirbnbFilm} durationInFrames={AB_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ from: 0, audio: true }} />
    <Composition id="AirbnbThumb" component={AirbnbThumb} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="InstagramFilm" component={InstagramFilm} durationInFrames={IG_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ from: 0, audio: true }} />
    <Composition id="InstagramThumb" component={InstagramThumb} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="FedexFilm" component={FedexFilm} durationInFrames={FX_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ from: 0, audio: true }} />
    <Composition id="FedexThumb" component={FedexThumb} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="YahooFilm" component={YahooFilm} durationInFrames={YH_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ from: 0, audio: true }} />
    <Composition id="YahooThumb" component={YahooThumb} durationInFrames={1} fps={30} width={1080} height={1920} />
    {Array.from({ length: 24 }, (_, i) => {
      const from = i * YH_PART;
      const count = Math.min(YH_PART, YH_FRAMES - from);
      return <Composition key={`yh-${i}`} id={`YahooPart${i + 1}`} component={YahooFilm} durationInFrames={count} fps={30} width={1080} height={1920} defaultProps={{ from, audio: false }} />;
    })}
    {Array.from({ length: 24 }, (_, i) => {
      const from = i * FX_PART;
      const count = Math.min(FX_PART, FX_FRAMES - from);
      return <Composition key={`fx-${i}`} id={`FedexPart${i + 1}`} component={FedexFilm} durationInFrames={count} fps={30} width={1080} height={1920} defaultProps={{ from, audio: false }} />;
    })}
    {Array.from({ length: 24 }, (_, i) => {
      const from = i * IG_PART;
      const count = Math.min(IG_PART, IG_FRAMES - from);
      return <Composition key={`ig-${i}`} id={`InstagramPart${i + 1}`} component={InstagramFilm} durationInFrames={count} fps={30} width={1080} height={1920} defaultProps={{ from, audio: false }} />;
    })}
    {Array.from({ length: 24 }, (_, i) => {
      const from = i * AB_PART;
      const count = Math.min(AB_PART, AB_FRAMES - from);
      return <Composition key={`ab-${i}`} id={`AirbnbPart${i + 1}`} component={AirbnbFilm} durationInFrames={count} fps={30} width={1080} height={1920} defaultProps={{ from, audio: false }} />;
    })}
    {Array.from({ length: 24 }, (_, i) => {
      const from = i * MC_PART;
      const count = Math.min(MC_PART, MC_FRAMES - from);
      return <Composition key={`mc-${i}`} id={`McDonaldsPart${i + 1}`} component={McDonaldsFilm} durationInFrames={count} fps={30} width={1080} height={1920} defaultProps={{ from, audio: false }} />;
    })}
    {Array.from({ length: 24 }, (_, i) => {
      const from = i * KD_PART;
      const count = Math.min(KD_PART, KD_FRAMES - from);
      return <Composition key={`kd-${i}`} id={`KodakPart${i + 1}`} component={KodakFilm} durationInFrames={count} fps={30} width={1080} height={1920} defaultProps={{ from, audio: false }} />;
    })}
    {Array.from({ length: 24 }, (_, i) => {
      const from = i * DB_PART;
      const count = Math.min(DB_PART, DB_FRAMES - from);
      return <Composition key={`db-${i}`} id={`DropboxPart${i + 1}`} component={DropboxFilm} durationInFrames={count} fps={30} width={1080} height={1920} defaultProps={{ from, audio: false }} />;
    })}
    {Array.from({ length: 24 }, (_, i) => {
      const from = i * WA_PART;
      const count = Math.min(WA_PART, WA_FRAMES - from);
      return <Composition key={`wa-${i}`} id={`WhatsAppPart${i + 1}`} component={WhatsAppFilm} durationInFrames={count} fps={30} width={1080} height={1920} defaultProps={{ from, audio: false }} />;
    })}
    {Array.from({ length: 24 }, (_, i) => {
      const from = i * WEB_PART;
      const count = Math.min(WEB_PART, WEB_FRAMES - from);
      return <Composition key={`web-${i}`} id={`WebPart${i + 1}`} component={WebFilm} durationInFrames={count} fps={30} width={1080} height={1920} defaultProps={{ from, audio: false }} />;
    })}
    {Array.from({ length: 24 }, (_, i) => {
      const from = i * SX_PART;
      const count = Math.min(SX_PART, SX_FRAMES - from);
      return <Composition key={`sx-${i}`} id={`SpanxPart${i + 1}`} component={SpanxFilm} durationInFrames={count} fps={30} width={1080} height={1920} defaultProps={{ from, audio: false }} />;
    })}
    {Array.from({ length: 24 }, (_, i) => {
      const from = i * NF_PART;
      const count = Math.min(NF_PART, NF_FRAMES - from);
      return <Composition key={`nf-${i}`} id={`NetflixPart${i + 1}`} component={NetflixFilm} durationInFrames={count} fps={30} width={1080} height={1920} defaultProps={{ from, audio: false }} />;
    })}
    {Array.from({ length: 24 }, (_, i) => {
      const from = i * PS_PART;
      const count = Math.min(PS_PART, PS_FRAMES - from);
      return <Composition key={`ps-${i}`} id={`PlayStationPart${i + 1}`} component={PlayStationFilm} durationInFrames={count} fps={30} width={1080} height={1920} defaultProps={{ from, audio: false }} />;
    })}
    {Array.from({ length: 24 }, (_, i) => {
      const from = i * CRAIGSLIST_PART;
      const count = Math.min(CRAIGSLIST_PART, CRAIGSLIST_FRAMES - from);
      return <Composition key={`cl-${i}`} id={`CraigslistPart${i + 1}`} component={CraigslistFilm} durationInFrames={count} fps={30} width={1080} height={1920} defaultProps={{ from, audio: false }} />;
    })}
  </>
);
