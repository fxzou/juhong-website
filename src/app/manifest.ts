import { MetadataRoute } from "next";
import { company } from "@/lib/company";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${company.brandName} - Zamak Perfume Cap Manufacturer`,
    short_name: company.shortName,
    description:
      "Direct zamak and zinc alloy perfume cap manufacturer with custom design and OEM/ODM services for fragrance packaging buyers.",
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
