import {
  siAndroid,
  siClaude,
  siFigma,
  siFirebase,
  siFlutter,
  siGo,
  siGooglegemini,
  siKotlin,
  siLaravel,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOllama,
  siPostgresql,
  siQwen,
  siReact,
  siSanity,
  siSupabase,
  siVuedotjs,
  siZdotai,
  type SimpleIcon,
} from "simple-icons";

/**
 * Logo brand dari paket simple-icons, dipetakan dari nama di data/site.ts.
 * Nama yang tidak ada di sini (ChatGPT, SQL Server) tampil sebagai inisial.
 * Hanya diimpor komponen server, jadi tidak menambah JavaScript di browser.
 */
export const ikonTeknologi: Record<string, SimpleIcon | undefined> = {
  Claude: siClaude,
  Gemini: siGooglegemini,
  // GLM dibuat oleh Z.ai; simple-icons hanya punya logo perusahaannya
  GLM: siZdotai,
  Qwen: siQwen,
  Ollama: siOllama,
  Flutter: siFlutter,
  Android: siAndroid,
  Kotlin: siKotlin,
  Figma: siFigma,
  Sanity: siSanity,
  React: siReact,
  Go: siGo,
  Firebase: siFirebase,
  "Node.js": siNodedotjs,
  Laravel: siLaravel,
  Vue: siVuedotjs,
  "Next.js": siNextdotjs,
  MongoDB: siMongodb,
  MySQL: siMysql,
  PostgreSQL: siPostgresql,
  Supabase: siSupabase,
};

/** id simbol di sprite /ikon-teknologi.svg, contoh "Next.js" → "next-js". */
export const idIkon = (nama: string) => nama.toLowerCase().replace(/[^a-z0-9]+/g, "-");
