import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "LUMI:2 OFFICIAL",
    short_name: "LUMI:2",
    start_url: "/ja",
    display: "browser",
    background_color: "#090D1C",
    theme_color: "#090D1C",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/brand/favicon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
