import type { Metadata } from "next";
import ProductLandingPage from "@/components/ProductLandingPage";
export const metadata: Metadata = {
  title: "D-Model Floor Mount Digital Kiosk | BrainADZ Live",
  description:
    "Freestanding digital signage for promotions and business information.",
  alternates: { canonical: "/d-model-floor-mount-digital-kiosk-landing" },
};
export default function Page() {
  return (
    <ProductLandingPage
      title="D-Model Floor Mount Digital Kiosk"
      description="Share promotional videos, images, launches and business information on a professional freestanding display in customer-facing spaces."
      image="/overview/d-model-standee1.webp"
      heroImage="/hero/d-type.webp"
      thankYouHref="/d-model-floor-mount-digital-kiosk-landing/thank-you"
      applications={[
        "Retail spaces",
        "Reception areas",
        "Showrooms",
        "Events and promotions",
      ]}
      features={[
        "Professional digital display",
        "Dynamic promotional content",
        "Local media playback",
        "Optional cloud content management",
      ]}
      variants={[
        {
          name: '22" D-Model Floor Mount Digital Kiosk',
          image: "/overview/d-model-standee1.webp",
          features: [
            "Freestanding D-model format",
            "Interactive wayfinding application",
            "Content and branding options",
          ],
          specifications: [
            ["Screen size", '22"'],
            ["Mounting", "Floor mount"],
            ["Use", "Interactive wayfinding and digital content"],
            ["Content", "Directions, maps, promotions and information"],
            ["Customization", "Branding and deployment options"],
          ],
        },
        {
          name: '32" D-Model Floor Mount Digital Kiosk',
          image: "/overview/d-model-standee2.webp",
          features: [
            "Freestanding D-model format",
            "Interactive wayfinding application",
            "Content and branding options",
          ],
          specifications: [
            ["Screen size", '32"'],
            ["Mounting", "Floor mount"],
            ["Use", "Interactive wayfinding and digital content"],
            ["Content", "Directions, maps, promotions and information"],
            ["Customization", "Branding and deployment options"],
          ],
        },
        {
          name: '43" D-Model Floor Mount Digital Kiosk',
          image: "/overview/d-model-standee3.webp",
          features: [
            "Freestanding D-model format",
            "Interactive wayfinding application",
            "Content and branding options",
          ],
          specifications: [
            ["Screen size", '43"'],
            ["Mounting", "Floor mount"],
            ["Use", "Interactive wayfinding and digital content"],
            ["Content", "Directions, maps, promotions and information"],
            ["Customization", "Branding and deployment options"],
          ],
        },
        {
          name: '55" D-Model Floor Mount Digital Kiosk',
          image: "/products/D-type-Standee.webp",
          features: [
            "Freestanding D-model format",
            "Interactive wayfinding application",
            "Content and branding options",
          ],
          specifications: [
            ["Screen size", '55"'],
            ["Mounting", "Floor mount"],
            ["Use", "Interactive wayfinding and digital content"],
            ["Content", "Directions, maps, promotions and information"],
            ["Customization", "Branding and deployment options"],
          ],
        },
      ]}
      details={[
        ["Display", "Freestanding D-type digital signage unit"],
        ["Content", "Video, images, campaigns and business information"],
        ["Playback", "Local media playback based on the configured setup"],
        ["Software", "Signage application available when required"],
        ["Cloud control", "Optional remote content management"],
        [
          "Customization",
          "Enclosure finish, branding and deployment planning based on your requirements",
        ],
      ]}
    />
  );
}
