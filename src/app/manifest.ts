import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lablo — Engineering Labs, Made Clear",
    short_name: "Lablo",
    description: "Engineering lab programs, explanations, and viva preparation.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f7f2",
    theme_color: "#172b24",
    icons: [
      { src: "/icon1", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon2", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
