import desktop_sheet_00 from "@/assets/scroll-sequence/desktop-hq-sheet-00.webp.asset.json";
import desktop_sheet_01 from "@/assets/scroll-sequence/desktop-hq-sheet-01.webp.asset.json";
import desktop_sheet_02 from "@/assets/scroll-sequence/desktop-hq-sheet-02.webp.asset.json";
import desktop_sheet_03 from "@/assets/scroll-sequence/desktop-hq-sheet-03.webp.asset.json";
import desktop_sheet_04 from "@/assets/scroll-sequence/desktop-hq-sheet-04.webp.asset.json";
import desktop_sheet_05 from "@/assets/scroll-sequence/desktop-hq-sheet-05.webp.asset.json";
import desktop_sheet_06 from "@/assets/scroll-sequence/desktop-hq-sheet-06.webp.asset.json";
import desktop_sheet_07 from "@/assets/scroll-sequence/desktop-hq-sheet-07.webp.asset.json";
import desktop_sheet_08 from "@/assets/scroll-sequence/desktop-hq-sheet-08.webp.asset.json";
import desktop_sheet_09 from "@/assets/scroll-sequence/desktop-hq-sheet-09.webp.asset.json";
import desktop_sheet_10 from "@/assets/scroll-sequence/desktop-hq-sheet-10.webp.asset.json";
import desktop_sheet_11 from "@/assets/scroll-sequence/desktop-hq-sheet-11.webp.asset.json";
import desktop_sheet_12 from "@/assets/scroll-sequence/desktop-hq-sheet-12.webp.asset.json";
import mobile_sheet_00 from "@/assets/scroll-sequence/mobile-sheet-00.webp.asset.json";
import mobile_sheet_01 from "@/assets/scroll-sequence/mobile-sheet-01.webp.asset.json";
import mobile_sheet_02 from "@/assets/scroll-sequence/mobile-sheet-02.webp.asset.json";
import mobile_sheet_03 from "@/assets/scroll-sequence/mobile-sheet-03.webp.asset.json";
import mobile_sheet_04 from "@/assets/scroll-sequence/mobile-sheet-04.webp.asset.json";
import mobile_sheet_05 from "@/assets/scroll-sequence/mobile-sheet-05.webp.asset.json";
import mobile_sheet_06 from "@/assets/scroll-sequence/mobile-sheet-06.webp.asset.json";
import mobile_sheet_07 from "@/assets/scroll-sequence/mobile-sheet-07.webp.asset.json";
import mobile_sheet_08 from "@/assets/scroll-sequence/mobile-sheet-08.webp.asset.json";
import mobile_sheet_09 from "@/assets/scroll-sequence/mobile-sheet-09.webp.asset.json";
import mobile_sheet_10 from "@/assets/scroll-sequence/mobile-sheet-10.webp.asset.json";
import mobile_sheet_11 from "@/assets/scroll-sequence/mobile-sheet-11.webp.asset.json";
import mobile_sheet_12 from "@/assets/scroll-sequence/mobile-sheet-12.webp.asset.json";

export const desktopScrollSheets = [
  desktop_sheet_00.url,
  desktop_sheet_01.url,
  desktop_sheet_02.url,
  desktop_sheet_03.url,
  desktop_sheet_04.url,
  desktop_sheet_05.url,
  desktop_sheet_06.url,
  desktop_sheet_07.url,
  desktop_sheet_08.url,
  desktop_sheet_09.url,
  desktop_sheet_10.url,
  desktop_sheet_11.url,
  desktop_sheet_12.url,
] as const;

export const mobileScrollSheets = [
  mobile_sheet_00.url,
  mobile_sheet_01.url,
  mobile_sheet_02.url,
  mobile_sheet_03.url,
  mobile_sheet_04.url,
  mobile_sheet_05.url,
  mobile_sheet_06.url,
  mobile_sheet_07.url,
  mobile_sheet_08.url,
  mobile_sheet_09.url,
  mobile_sheet_10.url,
  mobile_sheet_11.url,
  mobile_sheet_12.url,
] as const;

export const scrollSequence = {
  frameCount: 202,
  framesPerSheet: 16,
  sheetColumns: 4,
  sheetRows: 4,
  desktopFrame: { width: 1280, height: 720 },
  mobileFrame: { width: 640, height: 360 },
} as const;
