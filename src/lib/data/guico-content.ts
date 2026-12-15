import { CONSENT_TEXT_VERBATIM } from "@/data/mockData";

export type ProgramCategory =
  | "creative_program"
  | "development_program"
  | "growth_session"
  | "sharing_session";

export const BRAND_INFO = {
  masterBrand: "GUICO",
  tagline: "Learning and Development Center",
  aboutShort:
    "Pusat edukasi, pengembangan diri, dan kesejahteraan emosional non-klinis bagi remaja, orang tua, pendidik, sekolah, dan komunitas.",
  aboutFull:
    "GUICO Learning and Development Center adalah pusat edukasi, pengembangan diri, dan kesejahteraan emosional bagi remaja, orang tua, pendidik, lembaga, dan komunitas. Kami hadir sebagai partner dalam mengasah potensi minat bakat kreatif, menyusun perencanaan karir dan studi lanjut yang matang, memperkuat life skills dan soft skills aplikatif, serta menyediakan ruang aman (safe space) untuk pendampingan pertumbuhan personal yang positif secara non-klinis.",
  disclaimer: CONSENT_TEXT_VERBATIM,
} as const;
