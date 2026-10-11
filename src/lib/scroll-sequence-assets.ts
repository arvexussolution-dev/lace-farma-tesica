import desktop_00 from "@/assets/scroll-sequence/desktop-balanced-00.webp.asset.json";
import desktop_01 from "@/assets/scroll-sequence/desktop-balanced-01.webp.asset.json";
import desktop_02 from "@/assets/scroll-sequence/desktop-balanced-02.webp.asset.json";
import desktop_03 from "@/assets/scroll-sequence/desktop-balanced-03.webp.asset.json";
import desktop_04 from "@/assets/scroll-sequence/desktop-balanced-04.webp.asset.json";
import desktop_05 from "@/assets/scroll-sequence/desktop-balanced-05.webp.asset.json";
import desktop_06 from "@/assets/scroll-sequence/desktop-balanced-06.webp.asset.json";
import desktop_07 from "@/assets/scroll-sequence/desktop-balanced-07.webp.asset.json";
import desktop_08 from "@/assets/scroll-sequence/desktop-balanced-08.webp.asset.json";
import desktop_09 from "@/assets/scroll-sequence/desktop-balanced-09.webp.asset.json";
import desktop_10 from "@/assets/scroll-sequence/desktop-balanced-10.webp.asset.json";
import desktop_11 from "@/assets/scroll-sequence/desktop-balanced-11.webp.asset.json";
import desktop_12 from "@/assets/scroll-sequence/desktop-balanced-12.webp.asset.json";
import desktop_13 from "@/assets/scroll-sequence/desktop-balanced-13.webp.asset.json";
import desktop_14 from "@/assets/scroll-sequence/desktop-balanced-14.webp.asset.json";
import desktop_15 from "@/assets/scroll-sequence/desktop-balanced-15.webp.asset.json";
import desktop_16 from "@/assets/scroll-sequence/desktop-balanced-16.webp.asset.json";
import desktop_17 from "@/assets/scroll-sequence/desktop-balanced-17.webp.asset.json";
import desktop_18 from "@/assets/scroll-sequence/desktop-balanced-18.webp.asset.json";
import desktop_19 from "@/assets/scroll-sequence/desktop-balanced-19.webp.asset.json";
import desktop_20 from "@/assets/scroll-sequence/desktop-balanced-20.webp.asset.json";
import desktop_21 from "@/assets/scroll-sequence/desktop-balanced-21.webp.asset.json";
import desktop_22 from "@/assets/scroll-sequence/desktop-balanced-22.webp.asset.json";
import desktop_23 from "@/assets/scroll-sequence/desktop-balanced-23.webp.asset.json";
import desktop_24 from "@/assets/scroll-sequence/desktop-balanced-24.webp.asset.json";
import desktop_25 from "@/assets/scroll-sequence/desktop-balanced-25.webp.asset.json";
import mobile_00 from "@/assets/scroll-sequence/mobile-balanced-00.webp.asset.json";
import mobile_01 from "@/assets/scroll-sequence/mobile-balanced-01.webp.asset.json";
import mobile_02 from "@/assets/scroll-sequence/mobile-balanced-02.webp.asset.json";
import mobile_03 from "@/assets/scroll-sequence/mobile-balanced-03.webp.asset.json";
import mobile_04 from "@/assets/scroll-sequence/mobile-balanced-04.webp.asset.json";
import mobile_05 from "@/assets/scroll-sequence/mobile-balanced-05.webp.asset.json";
import mobile_06 from "@/assets/scroll-sequence/mobile-balanced-06.webp.asset.json";
import mobile_07 from "@/assets/scroll-sequence/mobile-balanced-07.webp.asset.json";
import mobile_08 from "@/assets/scroll-sequence/mobile-balanced-08.webp.asset.json";
import mobile_09 from "@/assets/scroll-sequence/mobile-balanced-09.webp.asset.json";
import mobile_10 from "@/assets/scroll-sequence/mobile-balanced-10.webp.asset.json";
import mobile_11 from "@/assets/scroll-sequence/mobile-balanced-11.webp.asset.json";
import mobile_12 from "@/assets/scroll-sequence/mobile-balanced-12.webp.asset.json";
import mobile_13 from "@/assets/scroll-sequence/mobile-balanced-13.webp.asset.json";
import mobile_14 from "@/assets/scroll-sequence/mobile-balanced-14.webp.asset.json";
import mobile_15 from "@/assets/scroll-sequence/mobile-balanced-15.webp.asset.json";
import mobile_16 from "@/assets/scroll-sequence/mobile-balanced-16.webp.asset.json";
import mobile_17 from "@/assets/scroll-sequence/mobile-balanced-17.webp.asset.json";
import mobile_18 from "@/assets/scroll-sequence/mobile-balanced-18.webp.asset.json";
import mobile_19 from "@/assets/scroll-sequence/mobile-balanced-19.webp.asset.json";
import mobile_20 from "@/assets/scroll-sequence/mobile-balanced-20.webp.asset.json";
import mobile_21 from "@/assets/scroll-sequence/mobile-balanced-21.webp.asset.json";
import mobile_22 from "@/assets/scroll-sequence/mobile-balanced-22.webp.asset.json";
import mobile_23 from "@/assets/scroll-sequence/mobile-balanced-23.webp.asset.json";
import mobile_24 from "@/assets/scroll-sequence/mobile-balanced-24.webp.asset.json";
import mobile_25 from "@/assets/scroll-sequence/mobile-balanced-25.webp.asset.json";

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
