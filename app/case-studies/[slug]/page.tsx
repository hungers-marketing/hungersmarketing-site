import { SlugPageParamsProps } from "@/types";
import { Metadata } from "next";
import { PORTFOLIO, getPortfolioBySlug } from "@/data/portfolio";
import { createMetadata } from "@/lib/seo";
import { CASE_STUDY_SCOPE } from "@/data/proof";

export async function generateStaticParams() {
  return PORTFOLIO.map((item) => ({
    slug: item.slug,
  }));
}

import { CASE_STUDY_DETAILS } from "@/data/case-studies";

export async function generateMetadata({
  params,
}: SlugPageParamsProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getPortfolioBySlug(slug);
  if (!item) return {};

  const bespoke = CASE_STUDY_DETAILS[slug];

  const title = item.category === 'Custom Web Application'
    ? item.title
    : `${item.title} Shopify Case Study`;
  const description =
    bespoke?.metadata?.description ||
    CASE_STUDY_SCOPE[item.slug] || item.result;

  return createMetadata({
    path: `/case-studies/${item.slug}`,
    title,
    description,
    type: "article",
    image: item.image,
  });
}

import CaseStudyDetailPage from "@/components/public/case-studies/CaseStudyDetailPage";

export default async function CaseStudySlugPage({
  params,
}: SlugPageParamsProps) {
  const { slug } = await params;
  return <CaseStudyDetailPage slug={slug} />;
}
