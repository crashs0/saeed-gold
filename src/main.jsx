import { createRoot } from "react-dom/client";
import Gallery from "./Gallery.jsx";
import Home from "./Home.jsx";
import { getPage, siteUrl } from "./site.js";
import "./styles.css";

const page = getPage(window.location.pathname);
const inspiration = new URLSearchParams(window.location.search).get(
  "inspiration",
);
document.documentElement.lang = page.language;
document.documentElement.dir = page.arabic ? "rtl" : "ltr";
document.title = page.title;

const metadata = {
  'meta[name="description"]': page.description,
  'meta[property="og:title"]': page.title,
  'meta[property="og:description"]': page.description,
  'meta[property="og:url"]': siteUrl + page.path,
  'meta[property="og:image"]': siteUrl + page.socialImage,
  'link[rel="canonical"]': siteUrl + page.path,
  'link[hreflang="ar"]': siteUrl + page.arabicPath,
  'link[hreflang="en"]': siteUrl + page.englishPath,
  'link[hreflang="x-default"]': siteUrl + page.arabicPath,
};
for (const [selector, value] of Object.entries(metadata)) {
  const element = document.querySelector(selector);
  element?.setAttribute(element.tagName === "LINK" ? "href" : "content", value);
}

createRoot(document.getElementById("root")).render(
  page.gallery || page.missing ? (
    <Gallery page={page} />
  ) : (
    <Home page={page} inspiration={inspiration} />
  ),
);
