import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import RelatedLinks from "@/components/common/RelatedLinks";
import { getPortfolioBySlug } from "@/data/portfolio";
import { getServiceBySlug } from "@/data/services";
import { breadcrumbSchema, caseStudySchema } from "@/lib/schema";
import { CASE_STUDY_DETAILS } from "@/data/case-studies";
import CaseStudyHero from "./CaseStudyHero";
import CaseStudyNarrative from "./CaseStudyNarrative";
import CaseStudySidebar from "./CaseStudySidebar";
import CaseStudyCta from "./CaseStudyCta";

interface CaseStudyDetailPageProps {
  slug: string;
}

export default function CaseStudyDetailPage({ slug }: CaseStudyDetailPageProps) {
  const item = getPortfolioBySlug(slug);
  if (!item) notFound();

  const serviceSlugs =
    item.slug === "perfect-white-tee"
      ? ["performance-marketing", "shopify-development"]
      : item.slug === "pakistan-skills-bridge-institute"
        ? ["app-development", "web-development"]
        : item.slug === "techsolutions"
          ? ["web-development", "graphic-ui-ux-design"]
          : ["shopify-development", "graphic-ui-ux-design"];

  const servicesUsed = serviceSlugs
    .map((serviceSlug) => getServiceBySlug(serviceSlug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service))
    .map((service) => ({
      title: service.title,
      description: service.shortDesc,
      href: `/services/${service.slug}`,
    }));

  const bespoke = CASE_STUDY_DETAILS[item.slug] || {};
  const heroTitle =
    "heroTitle" in bespoke ? bespoke.heroTitle : `${item.title} — ${item.metric}`;
  const timeline = "timeline" in bespoke ? bespoke.timeline : "90 Days";
  const focus = "focus" in bespoke ? bespoke.focus : `${item.metric} Scale`;
  const coreService = "coreService" in bespoke ? bespoke.coreService : item.category;
  const imageAlt =
    "imageAlt" in bespoke
      ? bespoke.imageAlt
      : `${item.title} Shopify case study and ecommerce marketing results preview`;
  const imageCaption =
    "imageCaption" in bespoke ? bespoke.imageCaption : "D2C E-commerce Focus";
  const imageHeading =
    "imageHeading" in bespoke
      ? bespoke.imageHeading
      : `${item.client} - Launching Profitable Funnels`;
  const valueTitle =
    "valueTitle" in bespoke ? bespoke.valueTitle : "What We Delivered";
  const valueBody =
    "valueBody" in bespoke
      ? bespoke.valueBody
      : "We replicate these consolidated structure and creative testing blueprints across all D2C e-commerce stores we develop or market.";
  const ctaLabel = "ctaLabel" in bespoke ? bespoke.ctaLabel : "Replicate These Results";
  const storeLink = "storeLink" in bespoke ? bespoke.storeLink : undefined;
  const ctaHeading =
    "ctaHeading" in bespoke
      ? bespoke.ctaHeading
      : "Want similar work for your ecommerce store?";
  const ctaSubheading =
    "ctaSubheading" in bespoke
      ? bespoke.ctaSubheading
      : "Get an in-depth, complimentary 30-minute growth auditing session where we break down your ad account, site speed, and CRO leaks.";

  return (
    <>
      <JsonLd
        schema={[
          caseStudySchema(item),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Case Studies", path: "/case-studies" },
            { name: item.title, path: `/case-studies/${item.slug}` },
          ]),
        ]}
      />

      <CaseStudyHero
        item={item}
        bespoke={bespoke}
        heroTitle={heroTitle}
        coreService={coreService}
        timeline={timeline}
        focus={focus}
      />

      <section className="py-12 bg-black">
        <div className="container-max">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
            <CaseStudyNarrative bespoke={bespoke} />
            <CaseStudySidebar
              item={item}
              bespoke={bespoke}
              imageAlt={imageAlt}
              imageCaption={imageCaption}
              imageHeading={imageHeading}
              valueTitle={valueTitle}
              valueBody={valueBody}
            />
          </div>
        </div>
      </section>

      <RelatedLinks
        eyebrow="Services Used"
        title="Growth services behind this work"
        items={servicesUsed}
      />

      <CaseStudyCta
        ctaLabel={ctaLabel}
        ctaHeading={ctaHeading}
        ctaSubheading={ctaSubheading}
        storeLink={storeLink}
      />
    </>
  );
}
