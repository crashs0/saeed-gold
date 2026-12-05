import { works } from "./galleryData.js";

export const siteUrl = "https://saeedgold.com";
export const whatsapp = "https://wa.me/966560080038";
export const instagram = "https://www.instagram.com/saeed_alshathly";
export const tiktok = "https://www.tiktok.com/@saeed.alshazly";
export const email = "support@saeedgold.com";

export const sitePaths = [
  "",
  "gallery/",
  ...works.map(({ slug }) => `gallery/${slug}/`),
].flatMap((path) => [`/${path}`, `/en/${path}`]);

export function getPage(pathname) {
  const path = pathname.replace(/\/index\.html$/, "/").replace(/\/?$/, "/");
  const language = path.startsWith("/en/") ? "en" : "ar";
  const arabic = language === "ar";
  const prefix = arabic ? "" : "/en";
  const section = path.slice(prefix.length);
  const gallery = section.startsWith("/gallery/");
  const slug = gallery ? section.split("/")[2] : "";
  const work = slug ? works.find((item) => item.slug === slug) : undefined;
  const homeDescription = arabic
    ? "مجوهرات حسب الطلب من سعيد جولد. استعرض التصاميم وشارك فكرتك لطلب قطعة مصممة لك."
    : "Explore Saeed Gold designs and share your idea for a custom piece of jewelry.";
  const description = !work
    ? homeDescription
    : work.slug === "diriyah-bracelet"
      ? arabic
        ? "سوار مستوحى من المشهد المعماري للدرعية."
        : "A bracelet inspired by Diriyah’s architectural landscape."
      : arabic
        ? `شاهد تصميم ${work.ar} من معرض سعيد جولد.`
        : `Explore ${work.en} from the Saeed Gold design gallery.`;
  const title = work
    ? `${work[language]} | ${arabic ? "سعيد جولد" : "Saeed Gold"}`
    : gallery
      ? arabic
        ? "معرض تصاميم سعيد جولد"
        : "Saeed Gold Design Gallery"
      : arabic
        ? "Saeed Gold — مجوهرات حسب الطلب"
        : "Saeed Gold — Custom Jewelry";

  return {
    language,
    arabic,
    title,
    description,
    path,
    gallery,
    work,
    missing: !sitePaths.includes(path),
    home: `${prefix}/`,
    galleryUrl: `${prefix}/gallery/`,
    alternate: arabic ? `/en${section}` : section,
    arabicPath: section,
    englishPath: `/en${section}`,
    socialImage: `/${work?.image ?? "hero"}-960.webp`,
  };
}
