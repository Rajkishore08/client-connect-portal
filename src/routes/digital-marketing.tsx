import { createFileRoute } from "@tanstack/react-router";
import { DigitalMarketingView } from "@/components/views/DigitalMarketingView";

export const Route = createFileRoute("/digital-marketing")({
  head: () => ({
    meta: [
      { title: "Top Digital Marketing Services USA | High-ROI SEO & PPC Agency" },
      {
        name: "description",
        content:
          "Premier digital marketing services in USA. Data-driven technical SEO, Google Ads PPC campaigns, conversion rate optimization, and transparent revenue reporting.",
      },
      {
        name: "keywords",
        content:
          "digital marketing services in usa, technical seo agency, google ads ppc agency usa, conversion rate optimization, lead generation agency",
      },
      { property: "og:title", content: "Top Digital Marketing Services USA | High-ROI SEO & PPC Agency" },
      {
        property: "og:description",
        content:
          "Scale business revenue with targeted Google & Meta PPC ads, technical SEO, and conversion-focused funnels.",
      },
      { property: "og:url", content: "https://www.oneworldsolutionsusa.com/digital-marketing" },
    ],
    links: [{ rel: "canonical", href: "https://www.oneworldsolutionsusa.com/digital-marketing" }],
  }),
  component: DigitalMarketingView,
});
