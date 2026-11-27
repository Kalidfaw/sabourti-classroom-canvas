/**
 * Real screenshots of the Sabourti desktop app, identified by their original filenames.
 *
 * Only the local 960px WebP copies are bundled (used on the page and in the full-size
 * viewer); the original uploads and the 1600px copies were not restored to this repo.
 * Alt text and captions live in `translations.ts` under `screenshots.<id>`.
 */

/** Sabourti screenshot identifiers (13 images, v2.0.0). */
export type ScreenshotId =
  | "dashboard"
  | "emptyBoard"
  | "lessonRecorder"
  | "lessonBrowser"
  | "lessonGeometry"
  | "mathInstruments"
  | "conversionTables"
  | "teacherTools"
  | "studentWheel"
  | "curtain"
  | "backgrounds"
  | "dasStudioIntegration"
  | "insertMedia";

/** Docs Asset Studio screenshot identifiers (10 images: 8 existing + 2 new). */
export type DocsAssetStudioScreenshotId =
  | "dasMainInterface"
  | "dasFileUpload"
  | "dasExtractedGallery"
  | "dasSelectionTools"
  | "dasImageSplitting"
  | "dasImageEditor"
  | "dasAppSettings"
  | "dasExportOptions"
  | "dasVideoPlayback"
  | "dasVideoExtraction";

/** Where on the page a screenshot is shown. Gallery groups live in the Showcase section. */
export type ScreenshotPlacement = "hero" | "lessons" | "geometry" | "measurement" | "teacher" | "download" | "das";

export type ShowcaseGroupId = Extract<ScreenshotPlacement, "lessons" | "geometry" | "measurement" | "teacher">;

export interface Screenshot {
  id: ScreenshotId;
  /** Original uploaded filename — the source of truth for what the image shows. */
  file: string;
  placement: ScreenshotPlacement;
  width: number;
  height: number;
  /** Full-size image for the enlarged viewer (falls back to the 960px copy; originals not in repo). */
  original: string;
  /** Scaled WebP copy for the page. */
  src: string;
  srcSet: string;
}

/** Docs Asset Studio screenshot: same shape, narrow id. */
export interface DocsAssetStudioScreenshot extends Omit<Screenshot, "id"> {
  id: DocsAssetStudioScreenshotId;
}

/** The fullscreen viewer can cycle through either app's screenshots. */
export type AnyScreenshot = Screenshot | DocsAssetStudioScreenshot;

/** Local 960px WebP copies, imported so Vite bundles them with hashed URLs. */
import dashboard960 from "../assets/screenshots/dashboard-960.webp";
import emptyBoard960 from "../assets/screenshots/empty-board-960.webp";
import lessonRecorder960 from "../assets/screenshots/Lesson_recorder-960.webp";
import lessonBrowser960 from "../assets/screenshots/lesson-browser-960.webp";
import lessonGeometry960 from "../assets/screenshots/lesson-geometry-960.webp";
import mathInstruments960 from "../assets/screenshots/Mathematical_instruments-960.webp";
import conversionTables960 from "../assets/screenshots/Conversion_Tables-960.webp";
import teacherTools960 from "../assets/screenshots/teacher-tools-960.webp";
import studentWheel960 from "../assets/screenshots/random-student-wheel-960.webp";
import curtain960 from "../assets/screenshots/curtain-960.webp";
import backgrounds960 from "../assets/screenshots/backgrounds-960.webp";
import dasStudioIntegration960 from "../assets/screenshots/das-studio-integration-960.webp";
import insertMedia960 from "../assets/screenshots/insert-media-960.webp";
import dasVideoPlayback960 from "../assets/screenshots/das-video-playback-960.webp";
import dasVideoExtraction960 from "../assets/screenshots/das-video-extraction-960.webp";
import dasMainInterface960 from "../assets/screenshots/main-interface-960.webp";
import dasFileUpload960 from "../assets/screenshots/file-upload-area-960.webp";
import dasExtractedGallery960 from "../assets/screenshots/extracted-images-gallery-960.webp";
import dasSelectionTools960 from "../assets/screenshots/image-selection-and-tools-960.webp";
import dasImageSplitting960 from "../assets/screenshots/image-splitting-960.webp";
import dasImageEditor960 from "../assets/screenshots/image-editor_2-960.webp";
import dasAppSettings960 from "../assets/screenshots/app-settings-960.webp";
import dasExportOptions960 from "../assets/screenshots/export-options-960.webp";

/**
 * Local 960px WebP copies keyed by the base name of the original file (no extension).
 * Only the 960px copies are available in this repository; the original uploads
 * and the 1600px copies were not restored, so the viewer shows the 960px image.
 */
const localImages: Record<string, string> = {
  "صفحة الرئيسية": dashboard960,
  "سبورة جديدة جاهزة للدرس": emptyBoard960,
  "تسجيل الدرس وإعادة تشغيله من البداية": lessonRecorder960,
  "عارض جديد للدروس مع امكانية تحديد ملفات الدروس و الصول إليها بسهولة و لا حاجة إلى برنامج PowerPoint":
    lessonBrowser960,
  "الأشكال الهندسية": lessonGeometry960,
  "المنقلة والبركار والمسطرة الرقمية  و الكوس": mathInstruments960,
  "جداول التحويل المدرسية الكتل والمساحات والسعات": conversionTables960,
  "أدوات الأستاذ": teacherTools960,
  "عجلة الاختيار العشوائي مع استيراد أسماء التلاميذ من Excel CSV": studentWheel960,
  "الستارة اسحب الحواف لكشف المحتوى تدريجياً": curtain960,
  "خلفيات متعددة": backgrounds960,
  "استديو معالجة المستندات و الإدراج المباشر على السبورة": dasStudioIntegration960,
  "إدراج الجداول و الملاحظات المختلفة و الصور و الفيديوهات": insertMedia960,
  "المشاهدة والتعديل": dasVideoPlayback960,
  "استخراج الفيديوهات من المستندات و الملفات": dasVideoExtraction960,
  "main-interface": dasMainInterface960,
  "file-upload-area": dasFileUpload960,
  "extracted-images-gallery": dasExtractedGallery960,
  "image-selection-and-tools": dasSelectionTools960,
  "image-splitting": dasImageSplitting960,
  "image-editor_2": dasImageEditor960,
  "app-settings": dasAppSettings960,
  "export-options": dasExportOptions960,
};

/** Sabourti screenshot entries (13 images), in page order. */
const entries: Array<Pick<Screenshot, "id" | "file" | "placement" | "width" | "height">> = [
  { id: "dashboard", file: "صفحة الرئيسية.png", placement: "hero", width: 1870, height: 927 },
  { id: "emptyBoard", file: "سبورة جديدة جاهزة للدرس.png", placement: "lessons", width: 1600, height: 1000 },
  { id: "lessonRecorder", file: "تسجيل الدرس وإعادة تشغيله من البداية.png", placement: "lessons", width: 1868, height: 928 },
  {
    id: "lessonBrowser",
    file: "عارض جديد للدروس مع امكانية تحديد ملفات الدروس و الصول إليها بسهولة و لا حاجة إلى برنامج PowerPoint.png",
    placement: "lessons",
    width: 1830,
    height: 925,
  },
  { id: "lessonGeometry", file: "الأشكال الهندسية.png", placement: "geometry", width: 1600, height: 1000 },
  {
    id: "mathInstruments",
    file: "المنقلة والبركار والمسطرة الرقمية  و الكوس.png",
    placement: "measurement",
    width: 1872,
    height: 929,
  },
  {
    id: "conversionTables",
    file: "جداول التحويل المدرسية الكتل والمساحات والسعات.png",
    placement: "measurement",
    width: 1872,
    height: 930,
  },
  { id: "teacherTools", file: "أدوات الأستاذ.png", placement: "teacher", width: 1863, height: 926 },
  {
    id: "studentWheel",
    file: "عجلة الاختيار العشوائي مع استيراد أسماء التلاميذ من Excel CSV.png",
    placement: "teacher",
    width: 1600,
    height: 1000,
  },
  {
    id: "curtain",
    file: "الستارة اسحب الحواف لكشف المحتوى تدريجياً.png",
    placement: "teacher",
    width: 1600,
    height: 1000,
  },
  { id: "backgrounds", file: "خلفيات متعددة.png", placement: "lessons", width: 1600, height: 1000 },
  {
    id: "dasStudioIntegration",
    file: "استديو معالجة المستندات و الإدراج المباشر على السبورة.png",
    placement: "lessons",
    width: 960,
    height: 478,
  },
  {
    id: "insertMedia",
    file: "إدراج الجداول و الملاحظات المختلفة و الصور و الفيديوهات.png",
    placement: "lessons",
    width: 1830,
    height: 925,
  },
];

/** All Sabourti screenshots in page order (also the viewer's order). */
export const screenshots: Screenshot[] = entries.map((e) => {
  const base = e.file.replace(/\.[^.]+$/, "");
  const src = localImages[base];
  if (!src) throw new Error(`Missing screenshot asset: ${e.file}`);
  return {
    ...e,
    original: src,
    src,
    srcSet: `${src} 960w`,
  };
});

/** Showcase groups (lessons, geometry, measurement, teacher). */
export const showcaseGroups: ShowcaseGroupId[] = ["lessons", "geometry", "measurement", "teacher"];

/** Filter screenshots by placement. */
export function screenshotsFor(placement: ScreenshotPlacement): Screenshot[] {
  return screenshots.filter((s) => s.placement === placement);
}

/** Get a screenshot by its ID. */
export function getScreenshot(id: ScreenshotId): Screenshot {
  const shot = screenshots.find((s) => s.id === id);
  if (!shot) throw new Error(`Unknown screenshot: ${id}`);
  return shot;
}

/** Docs Asset Studio screenshot entries (8 existing + 2 new), in page order. */
const dasEntries: Array<Pick<DocsAssetStudioScreenshot, "id" | "file" | "placement" | "width" | "height">> = [
  { id: "dasMainInterface", file: "main-interface.png", placement: "das", width: 960, height: 478 },
  { id: "dasFileUpload", file: "file-upload-area.png", placement: "das", width: 960, height: 331 },
  { id: "dasExtractedGallery", file: "extracted-images-gallery.png", placement: "das", width: 960, height: 479 },
  { id: "dasSelectionTools", file: "image-selection-and-tools.png", placement: "das", width: 960, height: 515 },
  { id: "dasImageSplitting", file: "image-splitting.png", placement: "das", width: 960, height: 519 },
  { id: "dasImageEditor", file: "image-editor_2.png", placement: "das", width: 960, height: 520 },
  { id: "dasAppSettings", file: "app-settings.png", placement: "das", width: 960, height: 667 },
  { id: "dasExportOptions", file: "export-options.png", placement: "das", width: 960, height: 514 },
  { id: "dasVideoPlayback", file: "المشاهدة والتعديل.png", placement: "das", width: 960, height: 478 },
  {
    id: "dasVideoExtraction",
    file: "استخراج الفيديوهات من المستندات و الملفات.png",
    placement: "das",
    width: 960,
    height: 479,
  },
];

/** Docs Asset Studio screenshots, in page order (also the viewer's order). */
export const docsAssetStudioScreenshots: DocsAssetStudioScreenshot[] = dasEntries.map((e) => {
  const base = e.file.replace(/\.[^.]+$/, "");
  const src = localImages[base];
  if (!src) throw new Error(`Missing screenshot asset: ${e.file}`);
  return {
    ...e,
    original: src,
    src,
    srcSet: `${src} 960w`,
  };
});

/** Get a Docs Asset Studio screenshot by its ID. */
export function getDocsAssetStudioScreenshot(id: DocsAssetStudioScreenshotId): DocsAssetStudioScreenshot {
  const shot = docsAssetStudioScreenshots.find((s) => s.id === id);
  if (!shot) throw new Error(`Unknown Docs Asset Studio screenshot: ${id}`);
  return shot;
}
