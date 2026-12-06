import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rick and Morty Explorer",
    short_name: "R & M",
    description: "Browse every Rick and Morty character and episode, online or offline.",
    start_url: "/characters",
    scope: "/",
    display: "standalone",
    background_color: "#0f1419",
    theme_color: "#0f1419",
    icons: [
      { src: "/icons/logo192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/logo384.png", sizes: "384x384", type: "image/png" },
      { src: "/icons/logo512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable.png", sizes: "256x256", type: "image/png", purpose: "maskable" },
    ],
  };
}
