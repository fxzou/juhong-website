import { Boxes, Factory, Gem, PackageCheck, ShieldCheck, Wrench } from "lucide-react";

export const factoryImages = {
  parkNamed: "/images/factory/factory-park-named.jpg",
  park: "/images/factory/factory-park.jpg",
  dieCasting: "/images/factory/die-casting-machine.jpg",
  moldMachine: "/images/factory/mold-making-machine.jpg",
  moldWorkshop: "/images/factory/mold-workshop.jpg",
  moldLibrary: "/images/factory/mold-library.jpg",
  polishing: "/images/factory/polishing-department.jpg",
  quality: "/images/factory/quality-inspection.jpg",
  material: "/images/factory/zinc-alloy-material.jpg",
  workshop: "/images/factory/production-workshop.jpg",
  manager: "/images/factory/plant-manager.jpg",
  injectionFactory: "/images/factory/injection-factory.jpg",
  injectionMoldWorkshop: "/images/factory/injection-mold-workshop.jpg",
};

export const factoryCapabilities = [
  {
    icon: Boxes,
    title: "Zamak Raw Material",
    text: "Stable zinc alloy material supply for premium cap weight and consistent finishing.",
    image: factoryImages.material,
  },
  {
    icon: Wrench,
    title: "Mold Development",
    text: "In-house mold workshop and ready mold library for faster sampling and custom shapes.",
    image: factoryImages.moldWorkshop,
  },
  {
    icon: Factory,
    title: "Die Casting",
    text: "Dedicated die-casting equipment for zamak perfume caps and metal accessories.",
    image: factoryImages.dieCasting,
  },
  {
    icon: Gem,
    title: "Polishing & Finishing",
    text: "Surface preparation for plating, painting, polishing, and luxury packaging finishes.",
    image: factoryImages.polishing,
  },
  {
    icon: ShieldCheck,
    title: "Quality Inspection",
    text: "Appearance, fit, surface, and packaging checks before shipment.",
    image: factoryImages.quality,
  },
  {
    icon: PackageCheck,
    title: "Export Packing",
    text: "Protective packing and export coordination for global fragrance packaging buyers.",
    image: factoryImages.workshop,
  },
];

export const factoryShowcase = [
  {
    title: "In-House Mold Workshop",
    text: "Ready mold storage and mold-making equipment help shorten sampling time for standard and customized perfume cap shapes.",
    image: factoryImages.moldLibrary,
  },
  {
    title: "Die-Casting Production",
    text: "Dedicated zamak die-casting equipment supports stable cap weight, structure, and repeatable metal parts for fragrance packaging orders.",
    image: factoryImages.dieCasting,
  },
  {
    title: "Surface & Final Inspection",
    text: "Polishing, surface preparation, and final appearance checks keep visible cap details consistent before export packing.",
    image: factoryImages.quality,
  },
];
