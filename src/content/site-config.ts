/**
 * Editable product details for the Sabourti website.
 *
 * Leave a value as `null` until the real detail is confirmed: the site then shows a clear
 * "coming soon / to be confirmed" placeholder instead of an invented value.
 * Real app screenshots are listed in `screenshots.ts`.
 */

export type Localized = { ar: string; fr: string };

export interface DownloadInfo {
  /** Direct URL to the release asset (e.g. a GitHub release). */
  url: string | null;
  /** Current version, e.g. "1.0.0". */
  version: string | null;
  /** File size, e.g. "12 MB". */
  fileSize: string | null;
  /** Minimum system requirements, in both languages. */
  requirements: Localized | null;
  /** SHA-256 checksum of the file, when available. */
  hash?: string | null;
}

/** Applications that ship from this site, each with a portable build and an installer. */
export type AppKey = "sabourti" | "docsAssetStudio";

/** Browser build of an app, hosted as static files inside this site (not a route). */
export interface WebAppInfo {
  /** Absolute path of the hosted entry point, with a trailing slash. */
  url: string;
}

export const siteConfig: {
  download: DownloadInfo;
  /** Per-app download info. `null` fields render as "coming soon / to be confirmed" placeholders. */
  apps: Record<
    AppKey,
    { portable: DownloadInfo; installer: DownloadInfo; android?: DownloadInfo; web?: WebAppInfo }
  >;
} = {
  download: {
    url: null,
    version: null,
    fileSize: null,
    requirements: null,
  },
  apps: {
    sabourti: {
      portable: {
        url: "https://github.com/Kalidfaw/sabourti-classroom-canvas/releases/download/sabourati-v2.0.0/Sabourati-Portable-2.0.0-x64.zip",
        version: "2.0.0",
        fileSize: "149 MB",
        requirements: null,
      },
      installer: {
        url: "https://github.com/Kalidfaw/sabourti-classroom-canvas/releases/download/sabourati-v2.0.0/Sabourati-Setup-2.0.0-x64.exe",
        version: "2.0.0",
        fileSize: "117 MB",
        requirements: null,
      },
      web: { url: "/apps/sabourti/online/index.html" },
    },
    docsAssetStudio: {
      portable: {
        url: "https://github.com/Kalidfaw/sabourti-classroom-canvas/releases/download/docs-asset-studio-v2.0.0/Docs.Asset.Studio.Setup.2.0.0.zip",
        version: "2.0.0",
        fileSize: "138 MB",
        requirements: null,
      },
      installer: {
        url: "https://github.com/Kalidfaw/sabourti-classroom-canvas/releases/download/docs-asset-studio-v2.0.0/Docs.Asset.Studio.Setup.2.0.0.exe",
        version: "2.0.0",
        fileSize: "109 MB",
        requirements: null,
      },
      android: {
        url: "https://github.com/Kalidfaw/sabourti-classroom-canvas/releases/download/docs-asset-studio-v1.0.0/Docs.Asset.Studio-1.0.0-.apk",
        version: "1.0.0",
        fileSize: "5.11 MB",
        requirements: null,
        hash: "477f65a0dc7805cdd8550867c3cb55c4ca5d8071a6aeafb7ee67e9de920f9631",
      },
    },
  },
};

/** Where download buttons point: the installer when available, otherwise the download section. */
export function getDownloadHref(url: string | null): string {
  return url && url.trim().length > 0 ? url : "#download";
}
