/**
 * Brand-icon resolver backed by the `simple-icons` npm package.
 * Icons are bundled at build time (no CDN / no network). Only the icons listed
 * here are sent to the browser, so add new ones to the import and to BRAND.
 *
 * Returns the raw SVG path + brand hex for a given simple-icons slug,
 * or null when no brand icon exists (e.g. Zustand, NeonDB), in which case the
 * UI is text-only unless the data picks one of the neutral `generic*` icons.
 */
import {
  siAngular,
  siBootstrap,
  siCapacitor,
  siClaude,
  siDocker,
  siExpo,
  siExpress,
  siFastapi,
  siFirebase,
  siGit,
  siGoogle,
  siHtml5,
  siIonic,
  siJavascript,
  siJsonwebtokens,
  siMongodb,
  siMui,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNgrx,
  siNodedotjs,
  siOpenai,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siReactivex,
  siReactquery,
  siRedis,
  siRedux,
  siRender,
  siShadcnui,
  siSocketdotio,
  siSqlite,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
} from "simple-icons";

export type BrandIcon = { path: string; hex: string; title: string };

const BRAND: Record<string, BrandIcon | undefined> = {
  siAngular,
  siBootstrap,
  siCapacitor,
  siClaude,
  siDocker,
  siExpo,
  siExpress,
  siFastapi,
  siFirebase,
  siGit,
  siGoogle,
  siHtml5,
  siIonic,
  siJavascript,
  siJsonwebtokens,
  siMongodb,
  siMui,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNgrx,
  siNodedotjs,
  siOpenai,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siReactivex,
  siReactquery,
  siRedis,
  siRedux,
  siRender,
  siShadcnui,
  siSocketdotio,
  siSqlite,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
};

/* Neutral stand-ins for tools without a logo in simple-icons. */
const GENERIC: Record<string, BrandIcon> = {
  genericLayers: {
    title: "",
    hex: "6e6e76",
    path: "M12 2 2 7l10 5 10-5L12 2ZM2 12l10 5 10-5-2.5-1.25L12 14.5l-7.5-3.75L2 12Zm0 5 10 5 10-5-2.5-1.25L12 19.5l-7.5-3.75L2 17Z",
  },
  genericDatabase: {
    title: "",
    hex: "6e6e76",
    path: "M12 2C7 2 3 3.6 3 5.5S7 9 12 9s9-1.6 9-3.5S17 2 12 2ZM3 8.5v4C3 14.4 7 16 12 16s9-1.6 9-3.5v-4C19 10.2 15.7 11 12 11S5 10.2 3 8.5Zm0 7v3C3 20.4 7 22 12 22s9-1.6 9-3.5v-3C19 17.2 15.7 18 12 18s-7-.8-9-2.5Z",
  },
  genericRoute: {
    title: "",
    hex: "6e6e76",
    path: "M5 9a3 3 0 1 0 2.83 4H11v5a2 2 0 0 0 2 2h3.17a3 3 0 1 0 0-2H13V6h3.17a3 3 0 1 0 0-2H13a2 2 0 0 0-2 2v5H7.83A3 3 0 0 0 5 9Z",
  },
};

export function getIcon(slug?: string | null): BrandIcon | null {
  if (!slug) return null;
  if (GENERIC[slug]) return GENERIC[slug];
  const icon = BRAND[slug];
  if (!icon || !icon.path) return null;
  return { path: icon.path, hex: icon.hex, title: icon.title };
}
