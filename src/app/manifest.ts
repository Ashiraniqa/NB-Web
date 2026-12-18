import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "NB",
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ff9e4a",
    theme_color: "#ff9e4a",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
