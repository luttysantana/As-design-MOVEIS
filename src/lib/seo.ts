export const SITE_URL = "https://designmoveis.company";

export const OG_IMAGE =
  "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/d4d5bb7cb7677b420e76b685c7911c33/id-preview-dd06d83a--4aaf6c38-0633-465a-a3ca-3f2ad9ca1b48.lovable.app-1786116833739.png";

export function canonical(path: string) {
  return `${SITE_URL}${path}`;
}

/** BreadcrumbList JSON-LD: Início > página atual. */
export function breadcrumb(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Início",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name,
        item: `${SITE_URL}${path}`,
      },
    ],
  };
}
