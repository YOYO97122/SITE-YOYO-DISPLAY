import { Download } from "@/components/Download";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Compatibility, Features, HowItWorks, Overview } from "@/components/Sections";
import { site } from "@/config/site";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.name,
    description: site.description,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "macOS, Windows, Android",
    url: site.url,
  };

  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Overview />
        <Features />
        <Compatibility />
        <HowItWorks />
        <Download />
        <Faq />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
