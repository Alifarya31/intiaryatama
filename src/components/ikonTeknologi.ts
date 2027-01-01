import claude from "@lobehub/icons-static-svg/icons/claude.svg" with { type: "text" };
import gemini from "@lobehub/icons-static-svg/icons/gemini.svg" with { type: "text" };
import ollama from "@lobehub/icons-static-svg/icons/ollama.svg" with { type: "text" };
import openai from "@lobehub/icons-static-svg/icons/openai.svg" with { type: "text" };
import qwen from "@lobehub/icons-static-svg/icons/qwen.svg" with { type: "text" };
import zai from "@lobehub/icons-static-svg/icons/zai.svg" with { type: "text" };
import {
  siAndroid,
  siFigma,
  siFirebase,
  siFlutter,
  siGo,
  siKotlin,
  siLaravel,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siReact,
  siVuedotjs,
} from "simple-icons";

type Ikon = { svg: string; hex: string };

/**
 * Logo brand, dipetakan dari nama di data/site.ts. Nama yang tidak ada di sini
 * (SQL Server) tampil sebagai kotak inisial. Hanya diimpor komponen server,
 * jadi tidak menambah JavaScript di browser.
 *
 * Model AI: @lobehub/icons-static-svg (MIT). Lainnya: simple-icons.
 */
export const ikonTeknologi: Record<string, Ikon | undefined> = {
  Claude: { svg: claude, hex: "D97757" },
  Gemini: { svg: gemini, hex: "8E75B2" },
  ChatGPT: { svg: openai, hex: "0f172a" },
  GLM: { svg: zai, hex: "0f172a" },
  Qwen: { svg: qwen, hex: "615CED" },
  Ollama: { svg: ollama, hex: "0f172a" },
  Flutter: siFlutter,
  Android: siAndroid,
  Kotlin: siKotlin,
  Figma: siFigma,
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
};

/** id simbol di dalam halaman, contoh "Next.js" → "logo-next-js". */
export const idIkon = (nama: string) => `logo-${nama.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

/** Semua logo sebagai <symbol>, ditanam sekali di halaman lalu dirujuk dengan <use>. */
export const simbolIkon = Object.entries(ikonTeknologi)
  .map(([nama, ikon]) => {
    const isi = ikon?.svg.replace(/^[\s\S]*?<svg[^>]*>|<title>[\s\S]*?<\/title>|<\/svg>\s*$/g, "");
    return `<symbol id="${idIkon(nama)}" viewBox="0 0 24 24">${isi}</symbol>`;
  })
  .join("");
