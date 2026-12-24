// Shapes shared by the site's scripts. Each script is a plain <script> in the page, so instead of
// imports they meet on one global object, VP: data.ts fills in the lists and guide.ts the helpers.

type ModName = "Shopfront" | "Townhall" | "Charter" | "Void Sovereign";

/** [page file name, title in the sidebar] */
type GuidePage = [page: string, title: string];
/** [guide title, its pages in order] */
type Guide = [title: string, pages: GuidePage[]];
/** [mod, command as typed, what it does] */
type Command = [mod: ModName, command: string, what: string];
/** [mod, picture under /images, name, one line about it] */
type Shot = [mod: ModName, file: string, name: string, about: string];

/** A server or modpack that uses the mods. Listed on /servers. */
interface Listing {
  kind: "server" | "modpack";
  name: string;
  /** one or two sentences, in the owner's words */
  about: string;
  /** which of the mods it runs; leave empty if not known */
  mods: ModName[];
  /** for servers: the address players join with */
  address?: string;
  /** a page to visit: the CurseForge page for a modpack, a website or Discord for a server */
  link?: string;
  /** a square picture, a full URL or a path on this site */
  icon?: string;
  /** who runs it */
  by?: string;
  /** Minecraft version and loader, e.g. "1.21.1 NeoForge" */
  version?: string;
}

interface Site {
  url: string;
  name: string;
  repo: string;
  discord: string;
  paypal: string;
  versions: Record<string, string>;
  /** a mod without a page here isn't on CurseForge yet */
  curseforge: Record<string, string>;
  trailers: Record<string, string>;
}

/** One release, as tools/build.mjs reads it out of a guide's changelog.md */
interface Release {
  mod: string;
  name: ModName;
  version: string;
  title: string;
  date: string;
  anchor: string;
  intro: string;
  parts: string[];
}

/** One searchable section of a guide (assets/data/search.json) */
interface SearchEntry {
  /** mod */ m: string;
  /** page */ p: string;
  /** page title */ t: string;
  /** section heading */ h: string;
  /** section anchor */ a: string;
  /** section text */ x: string;
}

interface VPData {
  GUIDES: Record<string, Guide>;
  CMDS: Command[];
  SHOTS: Shot[];
  SITE: Site;
  LISTINGS: Listing[];
}

interface VPHelpers {
  esc(s: unknown): string;
  stripTags(s: string): string;
  slug(t: string): string;
  guidePath(mod: string, page: string): string;
  guideFile(mod: string, page: string): string;
  pageTitle(mod: string, page: string): string;
  docTitle(mod: string, page: string, h1: string): string;
  cleanMarkdown(md: string): string;
  finishGuideHTML(html: string, mod: string, page: string, updated?: string): string;
  sectionsOf(html: string): [id: string, title: string][];
  sideHTML(mod: string, page: string, sections?: [string, string][]): string;
  slotHTML(mod: string): string;
  marked(text: string, words?: unknown): string;
  cmdHTML(cmd: Command, words?: unknown): string;
  shotHTML(shot: Shot, i: number): string;
  newsHTML(r: Release): string;
  releaseHTML(r: Release, i?: number, all?: Release[]): string;
  listingHTML(l: Listing, i: number): string;
}

type VPApi = VPData & VPHelpers;

declare var VP: VPApi;
/** the Markdown library, from assets/js/vendor/marked.min.js */
declare const marked: { parse(md: string): string };
/** Node's module object, when tools/build.mjs loads data.ts's output */
declare var module: { exports: unknown } | undefined;

interface Window {
  VP: VPApi;
  vpToast(text: string, title?: string): void;
  vpGo(url: string, replace?: boolean): void;
  /** opens /config; .text(file) gives a config file's text, for tools/build.mjs */
  vpConfigEditor: ((anchor?: string) => Promise<void>) & { text?: (file?: string) => string };
  /** pieces of the config page that tools/build.mjs puts into the built page */
  vpConfigParts: object;
  /** opens /rewards, the Townhall reward file editor */
  vpRewards(): Promise<void>;
  /** open /setup, /permissions and /blocks, and the "since my version" box on /updates (tools.ts) */
  vpSetup(): void;
  vpPermissions(): Promise<void>;
  vpBlocks(): Promise<void>;
  vpSince(): Promise<void>;
  /** fills a calculator box on /charter/costs */
  vpCalculator(el: HTMLElement): Promise<void>;
  /** the calculator's maths, for checking it against Charter's own numbers */
  vpCalcMaths: object;
}
