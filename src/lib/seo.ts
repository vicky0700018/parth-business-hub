/** Per-page head tags. Admin pages pass index=false so the demo back office stays out of search. */
export function pageMeta(title: string, description: string, index = true) {
  const full = `${title} | Parth and Multiservices LLP`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(index ? [] : [{ name: "robots", content: "noindex" }]),
    ],
  };
}
