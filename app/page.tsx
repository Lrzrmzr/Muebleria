import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Catalog } from "@/components/sections/Catalog";
import { Visualizer3D } from "@/components/sections/Visualizer3D";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { SITE } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FurnitureStore",
  name: SITE.name,
  description:
    "Muebles de calidad para tu hogar: salas, comedores, recámaras y colchones con entrega local.",
  telephone: `+${SITE.whatsappNumber}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.addressParts.street,
    addressLocality: SITE.addressParts.city,
    addressRegion: SITE.addressParts.state,
    postalCode: SITE.addressParts.zip,
    addressCountry: SITE.addressParts.country,
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <About />
      <Catalog />
      <Visualizer3D />
      <Gallery />
      <Testimonials />
      <Contact />
    </>
  );
}
