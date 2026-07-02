import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PerfumeCaps - Premium Zinc Alloy Perfume Cap Manufacturer",
    short_name: "PerfumeCaps",
    description:
      "Professional zinc alloy perfume cap manufacturer with 15+ years experience. Custom design, OEM/ODM services for global perfume brands.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#D4AF37",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
