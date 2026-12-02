import type { Metadata } from "next";
import ProductLandingPage from "@/components/ProductLandingPage";
export const metadata: Metadata = {
  title: "Self Ordering Kiosk | BrainADZ Live",
  description: "A guided self-service ordering experience for customers.",
  alternates: { canonical: "/self-ordering-kiosk-landing" },
};
export default function Page() {
  return (
    <ProductLandingPage
      title="Self Ordering Kiosk"
      description="Let customers browse items, select options, review orders and complete a guided ordering journey on one digital interface."
      image="/overview/self-ordering-kiosk.webp"
      heroImage="/hero/self-ordering.webp"
      thankYouHref="/self-ordering-kiosk-landing/thank-you"
      applications={[
        "Restaurants",
        "Cafes",
        "QSR outlets",
        "Food courts",
        "Entertainment counters",
      ]}
      features={[
        "Customer self-service",
        "Structured ordering flow",
        "Optional payment and POS integrations",
        "Brand-aligned interface",
      ]}
      variants={[
        {
          name: '21.5" Floor-Mount Self-Ordering Kiosk',
          image: "/products/Selforder-Kiosk.webp",
          features: [
            "PCAP touch screen",
            "Elegant MS frame",
            "QR code or card payment option",
            "Bill receipt",
            "Floor-mount format",
          ],
          specifications: [
            ["Screen size", '21.5"'],
            ["Mounting", "Floor mount"],
            ["Touch", "PCAP touch screen"],
            ["Frame", "MS frame"],
            ["Payment", "QR code or card option"],
            ["Receipt", "Bill receipt option"],
          ],
        },
        {
          name: '32" Floor-Mount Self-Ordering Kiosk',
          image: "/products/Selforder-Kiosk.webp",
          features: [
            "PCAP touch screen",
            "Elegant MS frame",
            "QR code or card payment option",
            "Bill receipt",
            "Floor-mount format",
          ],
          specifications: [
            ["Screen size", '32"'],
            ["Mounting", "Floor mount"],
            ["Touch", "PCAP touch screen"],
            ["Frame", "MS frame"],
            ["Payment", "QR code or card option"],
            ["Receipt", "Bill receipt option"],
          ],
        },
        {
          name: '21.5" Wall-Mount Self-Ordering Kiosk',
          image: "/overview/self-ordering-kiosk.webp",
          features: [
            "PCAP touch screen",
            "Elegant MS frame",
            "QR code or card payment option",
            "Bill receipt",
            "Wall-mount format",
          ],
          specifications: [
            ["Screen size", '21.5"'],
            ["Mounting", "Wall mount"],
            ["Touch", "PCAP touch screen"],
            ["Frame", "MS frame"],
            ["Payment", "QR code or card option"],
            ["Receipt", "Bill receipt option"],
          ],
        },
        {
          name: '32" Wall-Mount Self-Ordering Kiosk',
          image: "/overview/self-ordering-kiosk.webp",
          features: [
            "PCAP touch screen",
            "Elegant MS frame",
            "QR code or card payment option",
            "Bill receipt",
            "Wall-mount format",
          ],
          specifications: [
            ["Screen size", '32"'],
            ["Mounting", "Wall mount"],
            ["Touch", "PCAP touch screen"],
            ["Frame", "MS frame"],
            ["Payment", "QR code or card option"],
            ["Receipt", "Bill receipt option"],
          ],
        },
      ]}
      details={[
        ["Product", "Self-service ordering kiosk solution"],
        [
          "Customer flow",
          "Browse, select, customize, review and confirm an order",
        ],
        [
          "Interface",
          "Categories, products, images, options and offers configured for your business",
        ],
        ["Payment", "Optional integration with a selected payment provider"],
        [
          "Systems",
          "Optional POS, kitchen or backend integration where supported",
        ],
        [
          "Customization",
          "Branding, ordering flow and deployment planning based on your requirements",
        ],
      ]}
    />
  );
}
