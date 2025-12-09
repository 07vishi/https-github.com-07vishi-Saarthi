import { MobileShell } from "@/components/mobile-shell"
import { LandmarkDetail } from "@/components/landmark-detail"

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function LandmarkPage({ params }: PageProps) {
  const { id } = await params
  return (
    <MobileShell>
      <LandmarkDetail id={id} />
    </MobileShell>
  )
}
