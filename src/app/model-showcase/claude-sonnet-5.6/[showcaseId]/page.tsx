import { notFound } from "next/navigation"

import {
  MODEL_NAME,
  isClaudeSonnet56ShowcaseId,
  showcaseComponents,
  showcaseIds,
  showcaseTitles,
} from "@/components/model-showcases/claude-sonnet-5.6"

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

  if (isClaudeSonnet56ShowcaseId(showcaseId)) {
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

  if (!isClaudeSonnet56ShowcaseId(showcaseId)) {
    notFound()
  }

  const Showcase = showcaseComponents[showcaseId]
  return <Showcase />
}
