import { notFound } from "next/navigation"

import {
  MODEL_NAME,
  isGemini4NeonShowcaseId,
  showcaseComponents,
  showcaseIds,
  showcaseTitles,
} from "@/components/model-showcases/gemini-4-neon"

export const dynamicParams = false

export function generateStaticParams() {
  return showcaseIds.map((showcaseId) => ({ showcaseId }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ showcaseId: string }>
}) {
  const { showcaseId } = await params

  if (isGemini4NeonShowcaseId(showcaseId)) {
    return { title: `${MODEL_NAME} ${showcaseTitles[showcaseId]} | Muse Showcase` }
  }

  return { title: "Muse Showcase" }
}

export default async function Page({
  params,
}: {
  params: Promise<{ showcaseId: string }>
}) {
  const { showcaseId } = await params

  if (!isGemini4NeonShowcaseId(showcaseId)) {
    notFound()
  }

  const Showcase = showcaseComponents[showcaseId]
  return <Showcase />
}
