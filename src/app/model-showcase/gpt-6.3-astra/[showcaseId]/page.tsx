import { notFound } from "next/navigation"

import {
  MODEL_NAME,
  isAstra63ShowcaseId,
  showcaseComponents,
  showcaseIds,
  showcaseTitles,
} from "@/components/model-showcases/gpt-6.3-astra"

export const dynamicParams = false

export function generateStaticParams() {
  return showcaseIds.map((showcaseId) => ({ showcaseId }))
}

type PageProps = { params: Promise<{ showcaseId: string }> }

export async function generateMetadata({ params }: PageProps) {
  const { showcaseId } = await params
  if (isAstra63ShowcaseId(showcaseId)) {
    return { title: `${MODEL_NAME} ${showcaseTitles[showcaseId]} | Muse Showcase` }
  }
  return { title: "Muse Showcase" }
}

export default async function Page({ params }: PageProps) {
  const { showcaseId } = await params
  if (!isAstra63ShowcaseId(showcaseId)) notFound()

  const Showcase = showcaseComponents[showcaseId]
  return <Showcase />
}
