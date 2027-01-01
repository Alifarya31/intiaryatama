import {
  siFigma,
  siFirebase,
  siFlutter,
  siGo,
  siKotlin,
  siLaravel,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siReact,
  siSupabase,
} from "simple-icons";

/** Logo brand dari simple-icons. Hanya dipakai di server, jadi tidak menambah JavaScript di browser. */
export const ikonTeknologi = {
  "Next.js": siNextdotjs,
  React: siReact,
  Laravel: siLaravel,
  Go: siGo,
  "Node.js": siNodedotjs,
  Flutter: siFlutter,
  Kotlin: siKotlin,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  Supabase: siSupabase,
  Firebase: siFirebase,
  Figma: siFigma,
};

export type NamaTeknologi = keyof typeof ikonTeknologi;

/** id simbol di sprite /ikon-teknologi.svg, contoh "Next.js" → "next-js". */
export const idIkon = (nama: string) => nama.toLowerCase().replace(/[^a-z0-9]+/g, "-");
