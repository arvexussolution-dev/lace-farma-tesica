import { localMedia } from "@/lib/local-media";
const desktop_00 = localMedia["scroll-sequence/desktop-balanced-00.webp"];
const desktop_01 = localMedia["scroll-sequence/desktop-balanced-01.webp"];
const desktop_02 = localMedia["scroll-sequence/desktop-balanced-02.webp"];
const desktop_03 = localMedia["scroll-sequence/desktop-balanced-03.webp"];
const desktop_04 = localMedia["scroll-sequence/desktop-balanced-04.webp"];
const desktop_05 = localMedia["scroll-sequence/desktop-balanced-05.webp"];
const desktop_06 = localMedia["scroll-sequence/desktop-balanced-06.webp"];
const desktop_07 = localMedia["scroll-sequence/desktop-balanced-07.webp"];
const desktop_08 = localMedia["scroll-sequence/desktop-balanced-08.webp"];
const desktop_09 = localMedia["scroll-sequence/desktop-balanced-09.webp"];
const desktop_10 = localMedia["scroll-sequence/desktop-balanced-10.webp"];
const desktop_11 = localMedia["scroll-sequence/desktop-balanced-11.webp"];
const desktop_12 = localMedia["scroll-sequence/desktop-balanced-12.webp"];
const desktop_13 = localMedia["scroll-sequence/desktop-balanced-13.webp"];
const desktop_14 = localMedia["scroll-sequence/desktop-balanced-14.webp"];
const desktop_15 = localMedia["scroll-sequence/desktop-balanced-15.webp"];
const desktop_16 = localMedia["scroll-sequence/desktop-balanced-16.webp"];
const desktop_17 = localMedia["scroll-sequence/desktop-balanced-17.webp"];
const desktop_18 = localMedia["scroll-sequence/desktop-balanced-18.webp"];
const desktop_19 = localMedia["scroll-sequence/desktop-balanced-19.webp"];
const desktop_20 = localMedia["scroll-sequence/desktop-balanced-20.webp"];
const desktop_21 = localMedia["scroll-sequence/desktop-balanced-21.webp"];
const desktop_22 = localMedia["scroll-sequence/desktop-balanced-22.webp"];
const desktop_23 = localMedia["scroll-sequence/desktop-balanced-23.webp"];
const desktop_24 = localMedia["scroll-sequence/desktop-balanced-24.webp"];
const desktop_25 = localMedia["scroll-sequence/desktop-balanced-25.webp"];
const mobile_00 = localMedia["scroll-sequence/mobile-balanced-00.webp"];
const mobile_01 = localMedia["scroll-sequence/mobile-balanced-01.webp"];
const mobile_02 = localMedia["scroll-sequence/mobile-balanced-02.webp"];
const mobile_03 = localMedia["scroll-sequence/mobile-balanced-03.webp"];
const mobile_04 = localMedia["scroll-sequence/mobile-balanced-04.webp"];
const mobile_05 = localMedia["scroll-sequence/mobile-balanced-05.webp"];
const mobile_06 = localMedia["scroll-sequence/mobile-balanced-06.webp"];
const mobile_07 = localMedia["scroll-sequence/mobile-balanced-07.webp"];
const mobile_08 = localMedia["scroll-sequence/mobile-balanced-08.webp"];
const mobile_09 = localMedia["scroll-sequence/mobile-balanced-09.webp"];
const mobile_10 = localMedia["scroll-sequence/mobile-balanced-10.webp"];
const mobile_11 = localMedia["scroll-sequence/mobile-balanced-11.webp"];
const mobile_12 = localMedia["scroll-sequence/mobile-balanced-12.webp"];
const mobile_13 = localMedia["scroll-sequence/mobile-balanced-13.webp"];
const mobile_14 = localMedia["scroll-sequence/mobile-balanced-14.webp"];
const mobile_15 = localMedia["scroll-sequence/mobile-balanced-15.webp"];
const mobile_16 = localMedia["scroll-sequence/mobile-balanced-16.webp"];
const mobile_17 = localMedia["scroll-sequence/mobile-balanced-17.webp"];
const mobile_18 = localMedia["scroll-sequence/mobile-balanced-18.webp"];
const mobile_19 = localMedia["scroll-sequence/mobile-balanced-19.webp"];
const mobile_20 = localMedia["scroll-sequence/mobile-balanced-20.webp"];
const mobile_21 = localMedia["scroll-sequence/mobile-balanced-21.webp"];
const mobile_22 = localMedia["scroll-sequence/mobile-balanced-22.webp"];
const mobile_23 = localMedia["scroll-sequence/mobile-balanced-23.webp"];
const mobile_24 = localMedia["scroll-sequence/mobile-balanced-24.webp"];
const mobile_25 = localMedia["scroll-sequence/mobile-balanced-25.webp"];

export const desktopScrollSheets = [
  desktop_00.url,
  desktop_01.url,
  desktop_02.url,
  desktop_03.url,
  desktop_04.url,
  desktop_05.url,
  desktop_06.url,
  desktop_07.url,
  desktop_08.url,
  desktop_09.url,
  desktop_10.url,
  desktop_11.url,
  desktop_12.url,
  desktop_13.url,
  desktop_14.url,
  desktop_15.url,
  desktop_16.url,
  desktop_17.url,
  desktop_18.url,
  desktop_19.url,
  desktop_20.url,
  desktop_21.url,
  desktop_22.url,
  desktop_23.url,
  desktop_24.url,
  desktop_25.url,
] as const;

export const mobileScrollSheets = [
  mobile_00.url,
  mobile_01.url,
  mobile_02.url,
  mobile_03.url,
  mobile_04.url,
  mobile_05.url,
  mobile_06.url,
  mobile_07.url,
  mobile_08.url,
  mobile_09.url,
  mobile_10.url,
  mobile_11.url,
  mobile_12.url,
  mobile_13.url,
  mobile_14.url,
  mobile_15.url,
  mobile_16.url,
  mobile_17.url,
  mobile_18.url,
  mobile_19.url,
  mobile_20.url,
  mobile_21.url,
  mobile_22.url,
  mobile_23.url,
  mobile_24.url,
  mobile_25.url,
] as const;

export const scrollSequence = {
  frameCount: 202,
  framesPerSheet: 8,
  sheetColumns: 2,
  sheetRows: 4,
  desktopFrame: { width: 960, height: 540 },
  mobileFrame: { width: 640, height: 360 },
} as const;
