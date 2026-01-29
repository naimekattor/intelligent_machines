import { getPortfolioItem, portfolioItems } from "@/lib/portfolio-data"
import { notFound } from "next/navigation"
import { PortfolioContent } from "./PortfolioContent"

export async function generateStaticParams() {
  return portfolioItems.map((item) => ({
    slug: item.slug,
  }))
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const resolvedParams = await params
  const slug = resolvedParams.slug
  const item = getPortfolioItem(slug)

  if (!item) {
    notFound()
  }

  return <PortfolioContent item={item} slug={slug} />
}
