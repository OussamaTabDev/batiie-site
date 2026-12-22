/**
 * batiie release source of truth.
 *
 * The product currently ships under its working name "DIOSDownloader";
 * the next build ships as "batiie". To stay immune to that rename we
 * never hardcode asset file names in the UI. Instead:
 *
 *  - /api/latest-release (cached 1 h server-side) resolves the newest
 *    GitHub release and classifies each asset by FILE TYPE (.exe /
 *    .AppImage / .deb / .rpm / .tar.gz), so download links keep working
 *    whichever product name the files carry;
 *  - if the API is unreachable we fall back to GitHub's permanent
 *    "releases/latest/download/<name>" URLs built from the last known
 *    asset names below — slightly stale at worst, still a direct
 *    installer download with no trip to the releases page.
 *
 * When the repository itself moves, update REPO — everything follows.
 */

export const REPO = "OussamaTabDev/DIOS-downloader";
export const GITHUB_REPO_URL = `https://github.com/${REPO}`;
export const RELEASES_PAGE = `${GITHUB_REPO_URL}/releases`;
export const LATEST_RELEASE_API = `https://api.github.com/repos/${REPO}/releases/latest`;

/** Asset kinds the site offers, in the order the UI ranks them. */
export type AssetKind = "win" | "appimage" | "deb" | "rpm" | "portable";

/**
 * Last known asset names (v2.0.0 — the first build published under the
 * batiie name). Used ONLY when the GitHub API is unreachable. The
 * Windows installer is version-less, so its fallback URL keeps working
 * across releases; the Linux names carry a version and will lag behind
 * until the API answers again.
 */
export const FALLBACK_ASSETS: Record<AssetKind, string> = {
  win: "Batiie-Setup.exe",
  appimage: "Batiie-2.0.0-x86_64.AppImage",
  deb: "batiie_2.0.0_amd64.deb",
  rpm: "batiie-2.0.0-1.x86_64.rpm",
  portable: "Batiie-2.0.0-linux-x64.tar.gz",
};

export const FALLBACK_VERSION = "2.0.0";

/** Version-less companion files — their "latest/download" URL never goes stale. */
export const CHECKSUMS_FILE = "SHA256SUMS";
export const FALLBACK_CHECKSUMS_URL = assetUrl(CHECKSUMS_FILE);

/** GitHub's permanent redirect to the named asset in the newest release. */
export function assetUrl(fileName: string): string {
  return `https://github.com/${REPO}/releases/latest/download/${fileName}`;
}

/**
 * Classify a release asset by file type — deliberately name-agnostic,
 * so the DIOSDownloader → batiie rename needs zero changes here.
 */
export function classifyAsset(fileName: string): AssetKind | null {
  const n = fileName.toLowerCase();
  if (n.endsWith(".exe") || n.endsWith(".msi")) return "win";
  if (n.endsWith(".appimage")) return "appimage";
  if (n.endsWith(".deb")) return "deb";
  if (n.endsWith(".rpm")) return "rpm";
  if (n.endsWith(".tar.gz")) return "portable";
  return null;
}

export type ReleaseAsset = { name: string; url: string; sizeMB: number | null };

export type ReleaseInfo = {
  version: string;
  /** true → built from the fallback list (GitHub API unreachable) */
  stale: boolean;
  assets: Partial<Record<AssetKind, ReleaseAsset>>;
  checksumsUrl: string;
  page: string;
};

/** What we serve when GitHub's API can't be reached. */
export function fallbackRelease(): ReleaseInfo {
  const assets = Object.fromEntries(
    (Object.keys(FALLBACK_ASSETS) as AssetKind[]).map((k) => [
      k,
      { name: FALLBACK_ASSETS[k], url: assetUrl(FALLBACK_ASSETS[k]), sizeMB: null },
    ]),
  ) as ReleaseInfo["assets"];
  return {
    version: FALLBACK_VERSION,
    stale: true,
    assets,
    checksumsUrl: FALLBACK_CHECKSUMS_URL,
    page: RELEASES_PAGE,
  };
}

/** Direct-download URL for `kind`, freshest we can offer given `release`. */
export function assetHref(release: ReleaseInfo | null, kind: AssetKind): string {
  const a = release?.assets?.[kind];
  return a?.url ?? assetUrl(FALLBACK_ASSETS[kind]);
}

/** Direct URL for the SHA256SUMS companion file. */
export function checksumsHref(release: ReleaseInfo | null): string {
  return release?.checksumsUrl ?? FALLBACK_CHECKSUMS_URL;
}
