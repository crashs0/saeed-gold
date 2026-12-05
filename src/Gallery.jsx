import { Play } from "lucide-react";
import { images, works } from "./galleryData.js";

export default function Gallery({ page }) {
  const { arabic, home, galleryUrl, alternate, language, work, description } =
    page;

  return (
    <>
      <nav className="static-nav" aria-label={arabic ? "التنقل" : "Navigation"}>
        <a href={home}>{arabic ? "سعيد جولد" : "Saeed Gold"}</a>
        <a href={galleryUrl}>{arabic ? "معرض الصور" : "Gallery"}</a>
        <a href={alternate} lang={arabic ? "en" : "ar"}>
          {arabic ? "English" : "العربية"}
        </a>
      </nav>
      <main className="section-wrap gallery-section">
        {page.missing ? (
          <>
            <h1>{arabic ? "الصفحة غير موجودة" : "Page not found"}</h1>
            <a href={galleryUrl}>
              {arabic ? "العودة إلى المعرض" : "Back to the gallery"}
            </a>
          </>
        ) : work ? (
          <>
            <div className="work-detail">
              <img
                {...images[work.image]}
                sizes="(max-width: 700px) 92vw, 50vw"
                alt={work[language]}
              />
              <div>
                <h1>{work[language]}</h1>
                <p>{description}</p>
                <a
                  className="btn btn-dark"
                  href={`${home}?inspiration=${encodeURIComponent(work.slug)}#custom-request`}
                >
                  {arabic
                    ? "صمّم قطعة مستوحاة منها"
                    : "Start a design inspired by this piece"}
                </a>
              </div>
            </div>
            {work.video && <WorkVideo work={work} arabic={arabic} />}
          </>
        ) : (
          <>
            <h1>{page.title}</h1>
            <div className="gallery-grid">
              {works.map((item) => (
                <a
                  key={item.slug}
                  className="gallery-item"
                  href={`${galleryUrl}${item.slug}/`}
                  aria-describedby={
                    item.video ? `video-${item.slug}` : undefined
                  }
                >
                  <span className="gallery-thumb">
                    <img
                      {...images[item.image]}
                      sizes="(max-width: 650px) 50vw, (max-width: 960px) 33vw, (max-width: 1200px) 25vw, 280px"
                      alt=""
                      loading="lazy"
                    />
                    {item.video && (
                      <span className="gallery-video-icon" aria-hidden="true">
                        <Play size={14} />
                      </span>
                    )}
                  </span>
                  <span className="gallery-name">{item[language]}</span>
                  {item.video && (
                    <span hidden id={`video-${item.slug}`}>
                      {arabic ? "يتضمن فيديو" : "Includes video"}
                    </span>
                  )}
                </a>
              ))}
            </div>
          </>
        )}
      </main>
    </>
  );
}

function WorkVideo({ work, arabic }) {
  return (
    <section
      className="work-video"
      id="video"
      aria-labelledby="work-video-title"
    >
      <h2 id="work-video-title">
        {arabic ? "شاهد تفاصيل السوار" : "See the bracelet details"}
      </h2>
      <video
        controls
        playsInline
        preload="none"
        poster={images[work.image].src}
        width="1000"
        height="800"
        aria-labelledby="work-video-title"
      >
        <source src={work.video} type="video/mp4" />
        <a href={work.video}>{arabic ? "افتح المقطع" : "Open the video"}</a>
      </video>
      <p>
        {arabic
          ? "مقطع قصير يقرّب نقش الدرعية الذهبي ثم يعرض السوار كاملًا."
          : "A short video that zooms in on the gold Diriyah motif and then shows the full bracelet."}
      </p>
    </section>
  );
}
